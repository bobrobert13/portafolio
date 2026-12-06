// @ts-check
/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Thin route: validates, rate-limits and honeypots, then delegates the
 * Resend call to `../_lib/email.js` (single source of truth for sending).
 * The site stays fully static (`output: 'static'`); only this function
 * runs server-side, on Cloudflare Pages.
 *
 * Platform env (set in Cloudflare Pages → Settings → Environment variables;
 * see `.env.example`):
 *   RESEND_API_KEY      required, secret (re_...)
 *   CONTACT_FROM_EMAIL  optional, defaults to tecnologia@trebor-dev.com
 *                       (must be a verified sender domain in Resend)
 *   CONTACT_TO_EMAIL    optional, defaults to CONTACT_FROM_EMAIL
 *
 * Why HTTPS instead of SMTP (nodemailer): SMTP needs raw TCP (`node:net`);
 * Workers now polyfill it behind `nodejs_compat`, but it pulls a Node SMTP
 * stack into the isolate, slower TLS handshakes and port filtering for
 * marginal benefit over one `POST https://api.resend.com/emails`. The envs
 * stay the same shape (key + from/to) whichever transport you pick.
 *
 * Abuse posture (server-side, defense in depth):
 * - method + JSON-only, 8 KB body cap
 * - strict field validation (lengths, no CR/LF header injection)
 * - honeypot field `website` (filled → fake 200, nothing sent)
 * - best-effort per-IP throttle inside the isolate (Cloudflare dashboard
 *   Rate Limiting rule on /api/contact remains the global guard)
 * - no CORS headers (same-origin only), generic errors, Idempotency-Key
 *   per send so retries never duplicate.
 */

import { resolveMailEnv, sendContactEmail } from '../_lib/email.js';

const MAX_BODY = 8 * 1024;

// Best-effort per-isolate throttle. Cloudflare isolates are short-lived, so
// this is a bonus, not the global rate limit (dashboard rule covers that).
const attempts = new Map();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

function json(body, status) {
	return new Response(JSON.stringify(body), {
		status,
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'no-store',
			'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
		},
	});
}

function clientIp(request) {
	return (
		request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for') || 'unknown'
	);
}

function isRateLimited(ip) {
	const now = Date.now();
	// Prune expired windows so the map stays bounded.
	for (const [key, entry] of attempts) {
		if (now - entry.firstSeen > RATE_WINDOW_MS) attempts.delete(key);
	}
	const key = ip || 'unknown';
	const entry = attempts.get(key);
	if (!entry || now - entry.firstSeen > RATE_WINDOW_MS) {
		attempts.set(key, { count: 1, firstSeen: now });
		return false;
	}
	entry.count += 1;
	return entry.count > RATE_MAX;
}

export async function onRequestPost(request, env) {
	const apiKey = env?.RESEND_API_KEY;
	if (!apiKey) {
		console.error('contact: missing RESEND_API_KEY in Pages env');
		return json({ ok: false, error: 'unavailable' }, 503);
	}

	const { fromEmail, toEmail } = resolveMailEnv(env);
	if (!fromEmail || !toEmail) {
		console.error('contact: missing CONTACT_FROM_EMAIL/CONTACT_TO_EMAIL');
		return json({ ok: false, error: 'unavailable' }, 503);
	}

	if (isRateLimited(clientIp(request))) {
		return json({ ok: false, error: 'rate_limited' }, 429);
	}

	const raw = await request.text();
	if (raw.length > MAX_BODY) return json({ ok: false, error: 'too_large' }, 413);

	let data;
	try {
		data = JSON.parse(raw);
	} catch {
		return json({ ok: false, error: 'invalid' }, 400);
	}

	// Honeypot: real visitors never fill `website`. Fake success so bots
	// learn nothing.
	if (typeof data.website === 'string' && data.website.trim() !== '') {
		return json({ ok: true }, 200);
	}

	// Reject CR/LF in the raw name before whitespace collapsing, so a
	// crafted value can never smuggle extra mail headers.
	const rawName = String(data.name ?? '');
	if (/[\r\n]/.test(rawName)) {
		return json({ ok: false, error: 'invalid' }, 400);
	}

	const name = rawName.trim().replace(/\s+/g, ' ');
	const message = String(data.message ?? '')
		.trim()
		.replaceAll('\0', '');

	if (!name || name.length > 100 || !message || message.length > 5000) {
		return json({ ok: false, error: 'invalid' }, 400);
	}

	const result = await sendContactEmail(env, { name, message });
	if (!result.ok) {
		return json(
			{ ok: false, error: result.status === 503 ? 'unavailable' : 'upstream' },
			result.status,
		);
	}

	return json({ ok: true }, 200);
}
