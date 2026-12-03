import test from 'node:test';
import assert from 'node:assert/strict';
import { detectLocale, localize } from '../src/locale.js';

test('a stored choice wins over the browser languages', () => {
  assert.equal(detectLocale('en', ['de-DE']), 'en');
  assert.equal(detectLocale('de', ['en-US']), 'de');
});

test('the first supported browser language decides, otherwise English', () => {
  assert.equal(detectLocale(null, ['de-AT', 'en']), 'de');
  assert.equal(detectLocale(null, ['fr-FR', 'de']), 'de');
  assert.equal(detectLocale('xx', ['EN-gb']), 'en');
  assert.equal(detectLocale(null, ['fr-FR']), 'en');
  assert.equal(detectLocale(null, []), 'en');
});

test('content values may be shared or translated', () => {
  assert.equal(localize('Unity', 'en'), 'Unity');
  assert.equal(localize({ de: 'Jahr', en: 'Year' }, 'en'), 'Year');
  assert.equal(localize({ de: 'Nur Deutsch' }, 'en'), 'Nur Deutsch');
  assert.deepEqual(localize(['a', 'b'], 'de'), ['a', 'b']);
});
