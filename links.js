/** links.js — builds contact links from known-safe parts only. */

/** Keeps digits only, so a stored number can never inject anything into a URL. */
export function digitsOnly(value) {
  return String(value ?? '').replace(/\D/g, '');
}

export function whatsappLink(number, text = '') {
  const base = `https://wa.me/${digitsOnly(number)}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telLink(number) {
  return `tel:+91${digitsOnly(number).slice(-10)}`;
}

export function instagramLink(handle) {
  return `https://www.instagram.com/${String(handle).replace(/[^\w.]/g, '').replace(/\.{2,}/g, '')}/`;
}

export function youtubeLink(handle) {
  return `https://www.youtube.com/@${String(handle).replace(/[^\w.-]/g, '')}`;
}

export function mapsLink(address, shortUrl = '') {
  if (/^https:\/\/maps\.app\.goo\.gl\/[\w-]+$/.test(shortUrl)) return shortUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
