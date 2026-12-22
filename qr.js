/** qr.js — turns text into a QR module matrix and merges it into SVG path data. Pure. */

/**
 * @param {Function} qrcode  the qrcode-generator factory (injected so this file stays testable)
 * @param {string} text
 * @returns {boolean[][]} matrix[row][col] = dark module
 */
export function toMatrix(qrcode, text) {
  if (typeof text !== 'string' || !text.trim()) throw new Error('QR text is empty.');
  const qr = qrcode(0, 'Q'); // auto size, quartile error correction
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, c) => qr.isDark(r, c)));
}

/** One SVG path made of horizontal runs ("M x y h w v1 h-w z"), offset by the quiet zone. */
export function matrixToPath(matrix, quiet = 4) {
  const parts = [];
  matrix.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!row[x]) { x += 1; continue; }
      let end = x;
      while (end < row.length && row[end]) end += 1;
      parts.push(`M${x + quiet} ${y + quiet}h${end - x}v1h-${end - x}z`);
      x = end;
    }
  });
  return parts.join('');
}

/** Side length in modules including the quiet zone. */
export function totalSize(matrix, quiet = 4) {
  return matrix.length + quiet * 2;
}
