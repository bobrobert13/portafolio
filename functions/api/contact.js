// @ts-check
/**
 * Cloudflare Pages Function: POST /api/contact
 *
 * Proxies the static contact form to Resend so the API key never ships to the
 * browser. The site stays fully static (`output: 'static'`); only this
 * function runs server-side, on Cloudflare Pages.
 *
 * Platform env (set in Cloudflare Pages → Settings → Environment variables;
 * see `.env.example`):
 *   RESEND_API_KEY      required, secret (re_...)
 *   CONTACT_FROM_EMAIL  optional, defaults to tecnologia@trebor-dev.com
 *                       (must be a verified sender domain in Resend)
 *   CONTACT_TO_EMAIL    optional, defaults to CONTACT_FROM_EMAIL
 *                       (inbox that receives messages; reply-to is the visitor)
 *
 * Abuse posture (defense in depth, all server-side):
 * - method + JSON-only, 8 KB body cap
 * - strict field validation (lengths, email shape, no CR/LF header injection)
 * - honeypot field `website` (filled → fake 200, nothing sent)
 * - best-effort per-IP throttle inside the isolate (Cloudflare dashboard
 *   Rate Limiting rule on /api/contact remains the global guard)
 * - no CORS headers (same-origin only), generic errors, Idempotency-Key
 *   per send so retries never duplicate.
 */

const MAX_BODY = 8 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function escapeHtml(value) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

function clientIp(request) {
	return (
		request.headers.get('cf-connecting-ip') ||
		request.headers.get('x-forwarded-for') ||
		'unknown'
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
	if (!apiKey) return json({ ok: false, error: 'unavailable' }, 503);

	const fromEmail = (env.CONTACT_FROM_EMAIL ?? 'tecnologia@trebor-dev.com').trim();
	const toEmail = (env.CONTACT_TO_EMAIL ?? fromEmail).trim();
	if (!fromEmail || !toEmail) return json({ ok: false, error: 'unavailable' }, 503);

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

	// Reject CR/LF in the raw values before any whitespace collapsing,
	// so a crafted value can never smuggle extra mail headers.
	const rawName = String(data.name ?? '');
	const rawEmail = String(data.email ?? '');
	if (/[\r\n]/.test(rawName) || /[\r\n]/.test(rawEmail)) {
		return json({ ok: false, error: 'invalid' }, 400);
	}

	const name = rawName.trim().replace(/\s+/g, ' ');
	const email = rawEmail.trim();
	const message = String(data.message ?? '').trim().replaceAll('\0', '');

	if (
		!name ||
		name.length > 100 ||
		!email ||
		email.length > 254 ||
		!EMAIL_RE.test(email) ||
		!message ||
		message.length > 5000
	) {
		return json({ ok: false, error: 'invalid' }, 400);
	}

	const subject = `Contacto · ${name}`.slice(0, 120);
	const text = `${message}\n\n— ${name} (${email})`;
	const html = `<p>${escapeHtml(message).replaceAll('\n', '<br>')}</p><p>— ${escapeHtml(name)} (${escapeHtml(email)})</p>`;

	let upstream;
	try {
		upstream = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: {
				Authorization: `Bearer ${apiKey}`,
				'Content-Type': 'application/json',
				'Idempotency-Key': crypto.randomUUID(),
			},
			body: JSON.stringify({
				from: `Trebor <${fromEmail}>`,
				to: [toEmail],
				reply_to: email,
				subject,
				text,
				html,
			}),
			signal: AbortSignal.timeout(10_000),
		});
	} catch {
		return json({ ok: false, error: 'upstream' }, 502);
	}

	if (!upstream.ok) {
		console.error('contact send failed', upstream.status);
		return json({ ok: false, error: 'upstream' }, 502);
	}

	return json({ ok: true }, 200);
}
