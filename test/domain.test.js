import test from 'node:test';
import assert from 'node:assert/strict';
import { score, insights } from '../src/shared/domain.js';
import { seedItems } from '../src/server/seed.js';

test('every seed record gets a bounded score and a label', () => {
  const items = seedItems();
  for (const item of items) {
    const result = score(item, items);
    assert.ok(result.score >= 0 && result.score <= 100);
    assert.ok(result.label);
    assert.ok(Array.isArray(result.tips));
  }
});

test('insights work with and without data', () => {
  for (const list of [[], seedItems()]) {
    const notes = insights(list);
    assert.ok(notes.length > 0);
    notes.forEach((n) => assert.doesNotMatch(n, /NaN|undefined|Infinity/));
  }
});
