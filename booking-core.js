/**
 * booking-core.js — the whole /api/book flow with injected dependencies:
 * parse -> honeypot -> rate limit -> validate -> email the clinic.
 * Nothing is stored. Personal details are never logged.
 */
import { validateBooking, buildEmail } from './booking.js';

const RESEND_URL = 'https://api.resend.com/emails';

function parseBody(raw) {
  if (typeof raw === 'string') {
    try { return JSON.parse(raw); } catch { return null; }
  }
  return raw && typeof raw === 'object' ? raw : null;
}

/**
 * @returns {Promise<{status:number, json:object}>}
 *   json = { ok:true, delivered:true } | { ok:true, delivered:false, reason } | { ok:false, error, errors? }
 */
export async function handleBooking({ body, ip, env = {}, fetchImpl, limiter, plans, now = new Date(), timeoutMs = 15000 }) {
  const data = parseBody(body);
  if (!data) return { status: 400, json: { ok: false, error: 'invalid' } };

  // Hidden field that real people never fill in. Bots do. Pretend nothing happened.
  if (typeof data.website === 'string' && data.website.trim()) return { status: 200, json: { ok: true, delivered: false, reason: 'ignored' } };

  if (limiter && !limiter.check(ip)) return { status: 429, json: { ok: false, error: 'rate' } };

  const check = validateBooking(data);
  if (!check.ok) return { status: 400, json: { ok: false, error: 'invalid', errors: check.errors } };

  if (!env.RESEND_API_KEY || !env.BOOKING_TO_EMAIL) return { status: 200, json: { ok: true, delivered: false, reason: 'not_configured' } };

  const { subject, text } = buildEmail(check.value, plans, now);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchImpl(RESEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.RESEND_API_KEY}` },
      body: JSON.stringify({ from: env.BOOKING_FROM || 'Anksh Bookings <onboarding@resend.dev>', to: [env.BOOKING_TO_EMAIL], subject, text }),
      signal: controller.signal,
    });
    if (res.ok) return { status: 200, json: { ok: true, delivered: true } };
    console.error('booking email rejected, status', res.status);
  } catch {
    console.error('booking email request failed');
  } finally {
    clearTimeout(timer);
  }
  return { status: 502, json: { ok: false, error: 'send_failed' } };
}
