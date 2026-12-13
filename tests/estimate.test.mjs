import test from 'node:test';
import assert from 'node:assert/strict';
import { estimatePrice } from '../docs/estimate.mjs';

test('estimates from median comparable price per square foot', () => {
  assert.equal(estimatePrice('harbor', 1500).total, 450000);
  assert.equal(estimatePrice('harbor', 1600).total, 480000);
  assert.equal(estimatePrice('maple', 1600).total, 352000);
});
test('accepts inclusive demo bounds', () => {
  assert.equal(estimatePrice('harbor', 500).total, 150000);
  assert.equal(estimatePrice('harbor', 4000).total, 1200000);
});
test('rejects invalid numbers and invented market keys', () => {
  for (const area of [499, 4001, NaN, Infinity, 1000.5, '1500']) {
    assert.throws(() => estimatePrice('harbor', area), RangeError);
  }
  assert.throws(() => estimatePrice('__proto__', 1500), RangeError);
});
