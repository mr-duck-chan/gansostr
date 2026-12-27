import assert from 'node:assert/strict';
import test from 'node:test';
import language from '../api/language.js';

test('country defaults and browser fallback', () => {
  for (const [country, expected] of [['PE', 'es'], ['ES', 'es'], ['GQ', 'es'], ['US', 'en'], ['BR', 'en'], ['XX', 204], [undefined, 204]]) {
    const response = {
      setHeader: (name, value) => assert.deepEqual([name, value], ['Cache-Control', 'private, no-store']),
      status: code => ({ end: () => code }),
      json: value => value,
    };
    assert.equal(language({ headers: { 'x-vercel-ip-country': country } }, response), expected);
  }
});
