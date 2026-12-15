import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeRoi, parseField } from '../../lib/practice-growth/roi.ts';

test('default referral-only case', () => {
  const r = computeRoi({ R: 3000, C: 2100, N: 5, M: 6, S: 2000, A: 0 });
  assert.deepEqual([r.revenue, r.gross, r.net, r.total, r.roi, r.breakEven], [15000, 4500, 2500, 15000, 1.25, 3]);
});
test('with ad spend', () => {
  const r = computeRoi({ R: 3000, C: 2100, N: 4, M: 6, S: 2000, A: 1000 });
  assert.deepEqual([r.net, r.total, r.roi, r.breakEven], [600, 3600, 0.2, 4]);
});
test('negative margin: break-even not reachable', () => {
  const r = computeRoi({ R: 1000, C: 1200, N: 3, M: 6, S: 500, A: 0 });
  assert.equal(r.breakEven, null);
  assert.ok(r.net < 0);
});
test('zero cost: ROI n/a, break-even 0', () => {
  const r = computeRoi({ R: 1000, C: 500, N: 2, M: 12, S: 0, A: 0 });
  assert.equal(r.roi, null);
  assert.equal(r.breakEven, 0);
});
test('exact break-even is not rounded up', () => {
  assert.equal(computeRoi({ R: 1000, C: 0, N: 1, M: 1, S: 3000, A: 0 }).breakEven, 3);
});
test('parseField', () => {
  assert.equal(parseField('$3,000', { min: 0 }), 3000);
  assert.equal(parseField('abc', { min: 0 }), null);
  assert.equal(parseField('-5', { min: 0 }), null);
  assert.equal(parseField('2.5', { min: 1, int: true }), null);
  assert.equal(parseField('121', { min: 1, max: 120 }), null);
});
