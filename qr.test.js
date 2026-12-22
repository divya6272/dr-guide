import test from 'node:test';
import assert from 'node:assert/strict';
import qrcode from '../vendor/qrcode.mjs';
import { toMatrix, matrixToPath, totalSize } from '../lib/qr.js';
import { SITE } from '../content/content.js';

test('toMatrix builds a square matrix with the three finder patterns', () => {
  const m = toMatrix(qrcode, SITE.registerUrl);
  const n = m.length;
  assert.ok(n >= 21 && (n - 17) % 4 === 0, `valid QR size, got ${n}`);
  assert.ok(m.every((row) => row.length === n));
  for (const [r, c] of [[0, 0], [0, n - 1], [n - 1, 0]]) assert.equal(m[r][c], true, 'finder corner');
  for (let i = 0; i < 7; i += 1) {
    assert.equal(m[0][i], true, 'finder top edge');
    assert.equal(m[6][i], true, 'finder bottom edge');
    assert.equal(m[i][0], true, 'finder left edge');
  }
  assert.equal(m[1][1], false); // hollow ring inside the finder pattern
});

test('toMatrix is deterministic and rejects empty text', () => {
  assert.deepEqual(toMatrix(qrcode, 'https://example.com'), toMatrix(qrcode, 'https://example.com'));
  assert.throws(() => toMatrix(qrcode, '   '), /empty/);
  assert.throws(() => toMatrix(qrcode, null), /empty/);
});

test('matrixToPath merges runs and offsets by the quiet zone', () => {
  const m = [[true, true, false], [false, true, false], [true, false, true]];
  assert.equal(matrixToPath(m, 1), 'M1 1h2v1h-2zM2 2h1v1h-1zM1 3h1v1h-1zM3 3h1v1h-1z');
  assert.equal(totalSize(m, 4), 11);
});
