/** Vercel serverless function: POST /api/book. All logic lives in lib/booking-core.js. */
import { handleBooking } from '../lib/booking-core.js';
import { createRateLimiter } from '../lib/rate-limit.js';
import { PLANS } from '../content/content.js';

const limiter = createRateLimiter({ max: 5, windowMs: 60 * 60 * 1000 });

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'method' });
  }
  const ip = String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? 'unknown').split(',')[0].trim();
  const { status, json } = await handleBooking({ body: req.body, ip, env: process.env, fetchImpl: fetch, limiter, plans: PLANS });
  return res.status(status).json(json);
}
