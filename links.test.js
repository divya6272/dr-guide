import test from 'node:test';
import assert from 'node:assert/strict';
import { digitsOnly, whatsappLink, telLink, instagramLink, youtubeLink, mapsLink } from '../lib/links.js';

test('whatsappLink encodes the message and strips non-digits from the number', () => {
  assert.equal(whatsappLink('+91 94797-37922', 'Hi DR & more'), 'https://wa.me/919479737922?text=Hi%20DR%20%26%20more');
  assert.equal(whatsappLink('919479737922'), 'https://wa.me/919479737922');
  assert.equal(digitsOnly('9479"><script>'), '9479');
});

test('other links only keep safe characters', () => {
  assert.equal(telLink('9479737922'), 'tel:+919479737922');
  assert.equal(instagramLink('ankshphysiotherapy'), 'https://www.instagram.com/ankshphysiotherapy/');
  assert.equal(instagramLink('a/../b?x=1'), 'https://www.instagram.com/abx1/');
  assert.equal(youtubeLink('ankshphysiotherapy'), 'https://www.youtube.com/@ankshphysiotherapy');
  assert.match(mapsLink('Indore, MP 452010'), /query=Indore%2C%20MP%20452010$/);
  assert.equal(mapsLink('x', 'https://maps.app.goo.gl/5PacWMkcCjf7Z4Th9'), 'https://maps.app.goo.gl/5PacWMkcCjf7Z4Th9');
  assert.match(mapsLink('Indore', 'https://evil.example/x'), /google\.com\/maps\/search/); // only the known Google short link is trusted
});
