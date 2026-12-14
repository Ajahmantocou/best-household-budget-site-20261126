// Unit tests for the pure formatting helpers and the sample-data invariants.
// Run with: npm test   (node --test, no dependencies)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeHtml,
  fmtDate,
  fmtIDR,
  fmtNum,
  fmtPct,
  fmtShort,
  monthFromNow,
} from '../app/format.js';
import {
  BUDGET_GROUPS,
  MONTHLY_INCOME,
  SEED_TRANSACTIONS,
  budgetTotal,
  categoryBudget,
  categoryToGroup,
  groupTotal,
  spentByCategory,
  spentByGroup,
  totalSpent,
} from '../app/data.js';

test('fmtIDR groups thousands with dots and rounds to whole rupiah', () => {
  assert.equal(fmtIDR(0), 'Rp 0');
  assert.equal(fmtIDR(13300000), 'Rp 13.300.000');
  assert.equal(fmtIDR(999), 'Rp 999');
  assert.equal(fmtIDR(1000), 'Rp 1.000');
  assert.equal(fmtIDR(1500.6), 'Rp 1.501');
  assert.equal(fmtIDR(-2500000), 'Rp -2.500.000');
  assert.equal(fmtIDR('bukan angka'), 'Rp 0');
  assert.equal(fmtIDR(undefined), 'Rp 0');
});

test('fmtNum is fmtIDR without the currency prefix', () => {
  assert.equal(fmtNum(9449000), '9.449.000');
  assert.equal(fmtNum(0), '0');
});

test('fmtShort uses Indonesian rb/jt abbreviations with comma decimals', () => {
  assert.equal(fmtShort(500), 'Rp 500');
  assert.equal(fmtShort(1500), 'Rp 2 rb');
  assert.equal(fmtShort(1000000), 'Rp 1 jt');
  assert.equal(fmtShort(1300000), 'Rp 1,3 jt');
  assert.equal(fmtShort(0), 'Rp 0');
});

test('fmtPct never divides by zero', () => {
  assert.equal(fmtPct(50, 100), '50%');
  assert.equal(fmtPct(1, 3), '33,3%');
  assert.equal(fmtPct(100, 0), '0%');
  assert.equal(fmtPct(0, 0), '0%');
});

test('fmtDate and monthFromNow render Indonesian month names', () => {
  assert.equal(fmtDate('2026-11-05'), '5 November 2026');
  assert.equal(fmtDate('2027-01-31'), '31 Januari 2027');
  // Base month is November 2026 (see format.js).
  assert.equal(monthFromNow(0), 'November 2026');
  assert.equal(monthFromNow(17), 'April 2028');
  assert.equal(monthFromNow(5), 'April 2027');
});

test('escapeHtml neutralises markup-significant characters', () => {
  assert.equal(escapeHtml('<b>"x" & \'y\'</b>'), '&#60;b&#62;&#34;x&#34; &#38; &#39;y&#39;&#60;/b&#62;');
  assert.equal(escapeHtml('teks biasa'), 'teks biasa');
});

test('sample budget follows 50/30/20 of the monthly income exactly', () => {
  assert.equal(MONTHLY_INCOME, 13300000);
  assert.equal(budgetTotal(), MONTHLY_INCOME);
  const pcts = BUDGET_GROUPS.map((g) => g.pct);
  assert.deepEqual(pcts, [50, 30, 20]);
  for (const group of BUDGET_GROUPS) {
    assert.equal(groupTotal(group), (MONTHLY_INCOME * group.pct) / 100, group.id);
  }
});

test('category lookups resolve to their group and budget, unknown to null/0', () => {
  assert.equal(categoryToGroup('Belanja dapur'), 'kebutuhan');
  assert.equal(categoryToGroup('Hiburan'), 'keinginan');
  assert.equal(categoryToGroup('Dana darurat'), 'tabungan');
  assert.equal(categoryToGroup('Kategori asing'), null);
  assert.equal(categoryBudget('Belanja dapur'), 2600000);
  assert.equal(categoryBudget('Kategori asing'), 0);
});

test('spending aggregations agree with each other on the seed data', () => {
  const byCategory = spentByCategory(SEED_TRANSACTIONS);
  const byGroup = spentByGroup(SEED_TRANSACTIONS);
  const total = totalSpent(SEED_TRANSACTIONS);
  assert.equal(Object.values(byCategory).reduce((a, b) => a + b, 0), total);
  assert.equal(Object.values(byGroup).reduce((a, b) => a + b, 0), total);
  assert.equal(totalSpent([]), 0);
  assert.deepEqual(spentByGroup([]), { kebutuhan: 0, keinginan: 0, tabungan: 0 });
  // Unknown categories count toward the total but toward no group.
  const odd = [{ category: 'Kategori asing', amount: 12345 }];
  assert.equal(totalSpent(odd), 12345);
  assert.deepEqual(spentByGroup(odd), { kebutuhan: 0, keinginan: 0, tabungan: 0 });
});
