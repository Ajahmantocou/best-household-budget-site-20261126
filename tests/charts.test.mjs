// Unit tests for the pure SVG chart builders in app/charts.js.
import test from 'node:test';
import assert from 'node:assert/strict';

import { barChart, donutChart } from '../app/charts.js';

test('barChart scales bars to the largest value and marks over-budget rows red', () => {
  const html = barChart([
    { label: 'Dapur', spent: 500000, budget: 1000000, color: '#1d5c43' },
    { label: 'Transport', spent: 1200000, budget: 1000000, color: '#2563eb' },
  ]);
  // Largest value is 1.200.000, so the 500.000 bar is 500000/1200000 * 560 wide.
  assert.ok(html.includes(`width="${(500000 / 1200000) * 560}"`));
  assert.ok(html.includes('fill="#1d5c43"')); // within budget keeps its colour
  assert.ok(html.includes('fill="#b91c1c"')); // over budget turns red
  assert.ok(html.includes('viewBox="0 0 980 76"')); // 2 rows * 34 + 8
  assert.ok(html.includes('Melewati anggaran')); // legend
});

test('barChart handles no rows and zero spending without NaN', () => {
  assert.ok(!barChart([]).includes('NaN'));
  const html = barChart([{ label: 'Listrik', spent: 0, budget: 0, color: '#000000' }]);
  assert.ok(!html.includes('NaN'));
  assert.ok(html.includes('width="2"')); // minimum visible bar width
});

test('donutChart renders segments, percentages and the total', () => {
  const html = donutChart([
    { label: 'Kebutuhan', value: 750000, color: '#1d5c43' },
    { label: 'Keinginan', value: 250000, color: '#d97706' },
  ], 1000000);
  assert.ok(html.includes('Kebutuhan'));
  assert.ok(html.includes('(75%)'));
  assert.ok(html.includes('(25%)'));
  assert.ok(html.includes('Rp 1 jt')); // formatted total in the centre
  assert.equal((html.match(/<circle/g) || []).length, 3); // background ring + 2 segments
});

test('donutChart with a zero total does not divide by zero', () => {
  const html = donutChart([{ label: 'Kebutuhan', value: 0, color: '#1d5c43' }], 0);
  assert.ok(!html.includes('NaN'));
  assert.ok(html.includes('(0%)'));
});

test('chart labels are HTML-escaped like everywhere else in the app', () => {
  const label = 'Tabungan & <cicilan>';
  const bar = barChart([{ label, spent: 1, budget: 2, color: '#1d5c43' }]);
  const donut = donutChart([{ label, value: 1, color: '#1d5c43' }], 1);
  for (const html of [bar, donut]) {
    assert.ok(!html.includes('<cicilan>'), 'raw label must not be injected as markup');
    assert.ok(html.includes('Tabungan &#38; &#60;cicilan&#62;'));
  }
});
