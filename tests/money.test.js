import test from 'node:test';
import assert from 'node:assert/strict';
import { toCents, lineCost, formatMoney } from '../src/utils/money.js';

test('converts currency to whole cents', () => {
  assert.equal(toCents('12.50'), 1250);
  assert.equal(toCents('0.29'), 29);
  assert.equal(toCents(''), 0);
});

test('calculates material costs without floating point drift', () => {
  assert.equal(lineCost({ quantity: '3', unitPrice: '0.10' }), 30);
  assert.equal(lineCost({ quantity: '2', unitPrice: '12.50' }), 2500);
  assert.equal(lineCost({ quantity: '1', unitPrice: '0' }), 0);
  assert.equal(formatMoney(5500), '$55.00');
});
