// @ts-check
/**
 * Centralized Resend sender for Pages Functions. Imported by
 * `functions/api/contact.js`; files under `functions/_lib/` are not routes
 * (leading `_`), so this never becomes an endpoint.
 *
 * Single source of truth for: env defaults, HTML escaping, subject and the
 * official SDK call. Validation, honeypot and throttling stay in the
 * caller, next to the request.
 */

import { Resend } from 'resend';

export function resolveMailEnv(env) {
	const fromEmail = (env?.CONTACT_FROM_EMAIL ?? 'tecnologia@trebor-dev.com').trim();
	const toEmail = (env?.CONTACT_TO_EMAIL ?? fromEmail).trim();
	return { fromEmail, toEmail };
}

export function escapeHtml(value) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&#39;');
}

export async function sendContactEmail(env, { name, message }) {
	const apiKey = env?.RESEND_API_KEY;
	const { fromEmail, toEmail } = resolveMailEnv(env);
	if (!apiKey || !fromEmail || !toEmail) {
		console.error('contact send: missing RESEND_API_KEY or mail env');
		return { ok: false, status: 503 };
	}

	const subject = `Contacto · ${name}`.slice(0, 120);
	const text = `${message}\n\n— ${name}`;
	const html = `<p>${escapeHtml(message).replaceAll('\n', '<br>')}</p><p>— ${escapeHtml(name)}</p>`;

	const resend = new Resend(apiKey);
	// SDK returns { data, error } instead of throwing on API errors; only
	// network failures throw, which the caller maps to 502.
	let result;
	try {
		result = await resend.emails.send(
			{
				from: `Trebor <${fromEmail}>`,
				to: [toEmail],
				subject,
				text,
				html,
			},
			{
				idempotencyKey: crypto.randomUUID(),
				signal: AbortSignal.timeout(10_000),
			},
		);
	} catch (error) {
		console.error('contact send: upstream network error', error?.name ?? 'unknown');
		return { ok: false, status: 502 };
	}

	if (result.error) {
		console.error(
			'contact send: resend rejected',
			result.error.statusCode ?? 'unknown',
			`${result.error.name ?? ''} ${result.error.message ?? ''}`.trim().slice(0, 200),
		);
		return { ok: false, status: 502 };
	}

	return { ok: true, status: 200 };
}
