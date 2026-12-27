import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

test('all portfolio entries have English copy', () => {
  const read = file => JSON.parse(readFileSync(new URL('../src/infoToShow/' + file, import.meta.url)));
  const english = read('english.json');
  for (const { id, colorType } of read('Nodes.json').DataScience.nodes) {
    assert.ok(english[id]?.description, id);
    if (colorType === 'exp') assert.ok(english[id].period, id);
    if (['exp', 'proy'].includes(colorType)) assert.ok(english[id].summary && english[id].name, id);
  }
});
