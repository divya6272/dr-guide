/**
 * dom.js — tiny element builder. Everything is created with createElement and
 * text nodes (never innerHTML), so no text from content or the AI can become markup.
 */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs ?? {})) {
    if (value === false || value == null) continue;
    if (name === 'class') el.className = value;
    else if (name.startsWith('on') && typeof value === 'function') el.addEventListener(name.slice(2), value);
    else el.setAttribute(name, value === true ? '' : String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

export function mount(el, ...nodes) {
  el.replaceChildren(...nodes.flat(Infinity).filter((n) => n != null && n !== false));
}

const SVG_NS = 'http://www.w3.org/2000/svg';
const ICONS = {
  understand: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  recovery: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  precautions: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  physio: '<path d="M12 21s-7-4.6-9-9.2C1.6 8 4 5 7 5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 3 0 5.4 3 4 6.8C19 16.4 12 21 12 21z"/>',
  online: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
};

/** Small outline icon, built from fixed shapes defined above (no external input). */
export function icon(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'icon');
  const wrap = document.createElementNS(SVG_NS, 'g');
  const doc = new DOMParser().parseFromString(`<svg xmlns="${SVG_NS}">${ICONS[name] ?? ''}</svg>`, 'image/svg+xml');
  for (const node of [...doc.documentElement.children]) wrap.append(document.importNode(node, true));
  svg.append(wrap);
  return svg;
}
