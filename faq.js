/**
 * faq.js — keyword matching used as a fallback when the AI is unavailable.
 * Works for English, Hindi and Hinglish keywords. Pure and DOM-free.
 */

export function tokenize(text) {
  if (typeof text !== 'string') return [];
  return text.toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
}

/** Returns the FAQ entry with the most keyword hits, or null when nothing matches. */
export function matchFaq(question, faqs) {
  const tokens = new Set(tokenize(question));
  const flat = tokenize(question).join(' ');
  let best = null;
  let bestScore = 0;
  for (const faq of faqs) {
    let score = 0;
    for (const raw of faq.keywords) {
      const keyword = raw.toLowerCase().normalize('NFC');
      const hit = keyword.includes(' ') ? flat.includes(keyword) : tokens.has(keyword);
      if (hit) score += 1;
    }
    if (score > bestScore) {
      best = faq;
      bestScore = score;
    }
  }
  return bestScore >= 1 ? best : null;
}
