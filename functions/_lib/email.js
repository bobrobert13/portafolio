// @ts-check
/**
 * Centralized Resend sender for Pages Functions. Imported by
 * `functions/api/contact.js`; files under `functions/_lib/` are not routes
 * (leading `_`), so this never becomes an endpoint.
 *
 * One place owns: env defaults, HTML escaping, subject, and the HTTPS call
 * (so retries reuse the same Idempotency-Key contract). Validation,
 * honeypot and throttling stay in the caller, next to the request.
 */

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
		return { ok: false, status: 503 };
	}

	const subject = `Contacto · ${name}`.slice(0, 120);
	const text = `${message}\n\n— ${name}`;
	const html = `<p>${escapeHtml(message).replaceAll('\n', '<br>')}</p><p>— ${escapeHtml(name)}</p>`;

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
				subject,
				text,
				html,
			}),
			signal: AbortSignal.timeout(10_000),
		});
	} catch {
		return { ok: false, status: 502 };
	}

	if (!upstream.ok) {
		console.error('contact send failed', upstream.status);
		return { ok: false, status: 502 };
	}

	return { ok: true, status: 200 };
}
