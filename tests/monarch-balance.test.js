/**
 * Tests for the balance helpers in content-scripts/monarch.js — run with: node --test tests/
 * No dependencies; uses Node's built-in test runner.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseOptionalBalance, accountBalance } = require('../content-scripts/monarch.js');

test('holdings tracking: uses displayBalance over a stale non-zero currentBalance (issue #31)', () => {
  const node = { manualInvestmentsTrackingMethod: 'holdings', currentBalance: 812394.33, displayBalance: 967574.32 };
  assert.equal(accountBalance(node), 967574.32);
});

test('holdings tracking: currentBalance of zero still uses displayBalance', () => {
  const node = { manualInvestmentsTrackingMethod: 'holdings', currentBalance: 0, displayBalance: 66608 };
  assert.equal(accountBalance(node), 66608);
});

test('holdings tracking: displayBalance of zero is used (every holding sold)', () => {
  const node = { manualInvestmentsTrackingMethod: 'holdings', currentBalance: 5000, displayBalance: 0 };
  assert.equal(accountBalance(node), 0);
});

test('holdings tracking: missing displayBalance falls back to currentBalance', () => {
  const node = { manualInvestmentsTrackingMethod: 'holdings', currentBalance: 1234.5, displayBalance: null };
  assert.equal(accountBalance(node), 1234.5);
});

test('balance tracking and synced accounts keep using currentBalance', () => {
  assert.equal(accountBalance({ manualInvestmentsTrackingMethod: 'balances', currentBalance: 100, displayBalance: 200 }), 100);
  assert.equal(accountBalance({ manualInvestmentsTrackingMethod: null, currentBalance: 100, displayBalance: 200 }), 100);
  assert.equal(accountBalance({ currentBalance: 100, displayBalance: 200 }), 100);
});

test('other accounts: zero currentBalance still falls back to displayBalance', () => {
  assert.equal(accountBalance({ currentBalance: 0, displayBalance: 250 }), 250);
  assert.equal(accountBalance({ currentBalance: null, displayBalance: 250 }), 250);
  assert.equal(accountBalance({ currentBalance: null, displayBalance: null }), 0);
});

test('parseOptionalBalance handles numbers, currency strings, parentheses and null', () => {
  assert.equal(parseOptionalBalance(42.5), 42.5);
  assert.equal(parseOptionalBalance('$1,234.56'), 1234.56);
  assert.equal(parseOptionalBalance('(50)'), -50);
  assert.equal(parseOptionalBalance('−75'), -75);
  assert.equal(parseOptionalBalance(null), null);
  assert.equal(parseOptionalBalance(NaN), null);
  assert.equal(parseOptionalBalance('n/a'), null);
});
