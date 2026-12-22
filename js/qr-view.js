/** qr-view.js — draws the registration QR as SVG (on screen) or PNG (download). */
import qrcode from '../vendor/qrcode.mjs';
import { toMatrix, matrixToPath, totalSize } from '../lib/qr.js';

const SVG_NS = 'http://www.w3.org/2000/svg';
const DARK = '#0b2447';
const QUIET = 4;

export const buildMatrix = (text) => toMatrix(qrcode, text);

export function qrSvgElement(matrix, label) {
  const size = totalSize(matrix, QUIET);
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);
  svg.setAttribute('shape-rendering', 'crispEdges');
  const bg = document.createElementNS(SVG_NS, 'rect');
  bg.setAttribute('width', String(size));
  bg.setAttribute('height', String(size));
  bg.setAttribute('fill', '#fff');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', matrixToPath(matrix, QUIET));
  path.setAttribute('fill', DARK);
  svg.append(bg, path);
  return svg;
}

/** PNG data URL, large enough to print on a poster. */
export function qrPngDataUrl(matrix, scale = 14) {
  const size = totalSize(matrix, QUIET);
  const canvas = document.createElement('canvas');
  canvas.width = size * scale;
  canvas.height = size * scale;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = DARK;
  matrix.forEach((row, y) => row.forEach((dark, x) => {
    if (dark) ctx.fillRect((x + QUIET) * scale, (y + QUIET) * scale, scale, scale);
  }));
  return canvas.toDataURL('image/png');
}
