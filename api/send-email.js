// Vercel serverless function: sends the contact form through EmailJS.
// The EmailJS keys are read on the server only (Vercel → Settings →
// Environment Variables) and never reach the browser. See .env.example.

const LIMITS = { name: 120, email: 200, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const env = {
    serviceId: process.env.EMAILJS_SERVICE_ID,
    templateId: process.env.EMAILJS_TEMPLATE_ID,
    publicKey: process.env.EMAILJS_PUBLIC_KEY,
    privateKey: process.env.EMAILJS_PRIVATE_KEY,
  };
  if (Object.values(env).some((v) => !v)) {
    console.error('[send-email] EmailJS environment variables are missing.');
    return res.status(500).json({ ok: false, error: 'The form is not set up yet. Please email me directly.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body || '{}');
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid request.' });
    }
  }
  body = body && typeof body === 'object' ? body : {};

  // Honeypot: a hidden field people never fill in. Bots that do get a quiet "ok".
  if (body.company) return res.status(200).json({ ok: true });

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const message = String(body.message ?? '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  }
  if (!EMAIL.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return res.status(400).json({ ok: false, error: 'That message is too long.' });
  }

  try {
    const resp = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: env.serviceId,
        template_id: env.templateId,
        user_id: env.publicKey,
        accessToken: env.privateKey,
        template_params: { name, email, message, time: new Date().toUTCString() },
      }),
    });
    if (!resp.ok) {
      console.error('[send-email] EmailJS error:', resp.status, await resp.text());
      return res.status(502).json({ ok: false, error: 'The message could not be sent. Please email me directly.' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('[send-email] Request failed:', err);
    return res.status(502).json({ ok: false, error: 'The message could not be sent. Please email me directly.' });
  }
}
