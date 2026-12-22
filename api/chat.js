/** Vercel serverless function: POST /api/chat. All logic lives in lib/chat-core.js. */
import { handleChat } from '../lib/chat-core.js';
import { createRateLimiter } from '../lib/rate-limit.js';
import * as content from '../content/content.js';

const limiters = {
  ask: createRateLimiter({ max: 8, windowMs: 10 * 60 * 1000 }),
  reply: createRateLimiter({ max: 20, windowMs: 10 * 60 * 1000 }),
};

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const ip = String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? 'unknown').split(',')[0].trim();
  const { status, json } = await handleChat({ body: req.body, ip, env: process.env, fetchImpl: fetch, limiters, content });
  return res.status(status).json(json);
}
