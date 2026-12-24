/**
 * booking.js — validation and the notification email for appointment requests.
 * Shared by the browser (to show errors early) and the server (the real check).
 * Pure functions only.
 */

export const PLAN_IDS = Object.freeze(['webinar', 'personal', 'treatment']);

/** Returns a 10-digit Indian mobile number, or '' when the input is not one. */
export function normalizePhone(input) {
  let digits = String(input ?? '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : '';
}

const clean = (value, max) => String(value ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

/**
 * @param {object} raw  { plan, name, phone, when, consent }
 * @returns {{ok:true, value:{plan,name,phone,when}} | {ok:false, errors:Record<string,boolean>}}
 */
export function validateBooking(raw = {}) {
  const errors = {};
  const plan = PLAN_IDS.includes(raw.plan) ? raw.plan : '';
  const name = clean(raw.name, 60);
  const phone = normalizePhone(raw.phone);
  const when = plan === 'webinar' ? '' : clean(raw.when, 100);

  if (!plan) errors.plan = true;
  if (name.length < 2 || !/^[\p{L}\p{M} .'-]+$/u.test(name)) errors.name = true;
  if (!phone) errors.phone = true;
  if (raw.consent !== true) errors.consent = true;

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { plan, name, phone, when } };
}

/** Plain-text email for the clinic. The subject has no personal data (it shows in phone notifications). */
export function buildEmail(value, plans, now = new Date()) {
  const plan = plans.find((p) => p.id === value.plan);
  const stamp = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' }).format(now);
  return {
    subject: `New booking request: ${plan.title.en} (${plan.fee.en})`,
    text: [
      'A new booking request came from the website.',
      '',
      `Session: ${plan.title.en} (${plan.fee.en})`,
      `Name: ${value.name}`,
      `Phone: +91 ${value.phone}`,
      `Preferred day or time: ${value.when || 'not given (Sunday webinar is fixed)'}`,
      `Received: ${stamp} IST`,
      '',
      'Please contact the person on this number to confirm.',
    ].join('\n'),
  };
}
