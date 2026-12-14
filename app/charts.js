// Grafik SVG murni — tanpa library, tanpa network. Dipakai di dashboard dan
// halaman pelacak: batang horizontal per kategori dan donat per kelompok.

import { fmtShort, fmtPct, escapeHtml } from './format.js';

export function barChart(rows, opts = {}) {
  const max = Math.max(...rows.map((r) => Math.max(r.spent, r.budget)), 1);
  const height = rows.length * 34 + 8;
  const labelW = opts.labelWidth || 150;
  const barW = 560;
  const lines = rows
    .map((r, i) => {
      const y = 8 + i * 34;
      const spentW = Math.max(2, (r.spent / max) * barW);
      const budgetX = labelW + (r.budget / max) * barW;
      const over = r.spent > r.budget;
      return `<text x="0" y="${y + 15}" class="chart-label">${escapeHtml(r.label)}</text>`
        + `<rect x="${labelW}" y="${y}" width="${spentW}" height="18" rx="4" fill="${over ? '#b91c1c' : escapeHtml(r.color)}" />`
        + `<line x1="${budgetX}" y1="${y - 3}" x2="${budgetX}" y2="${y + 21}" stroke="#78350f" stroke-width="2" stroke-dasharray="3 2" />`
        + `<text x="${labelW + spentW + 8}" y="${y + 15}" class="chart-value">${fmtShort(r.spent)} / ${fmtShort(r.budget)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 980 ${height}" role="img" aria-label="Grafik pengeluaran per kategori" class="chart">${lines}</svg>`
    + `<p class="chart-legend"><span class="legend-swatch" style="background:#1d5c43"></span> Terpakai &nbsp; <span class="legend-line"></span> Batas anggaran &nbsp; <span class="legend-swatch" style="background:#b91c1c"></span> Melewati anggaran</p>`;
}

export function donutChart(segments, total) {
  const cx = 90;
  const cy = 90;
  const r = 70;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const arcs = segments
    .map((s) => {
      const frac = total > 0 ? s.value / total : 0;
      const len = frac * circ;
      const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${escapeHtml(s.color)}" stroke-width="30" stroke-dasharray="${Math.max(0, len - 2)} ${circ - Math.max(0, len - 2) + 2}" stroke-dashoffset="${-offset}" />`;
      offset += len;
      return el;
    })
    .join('');
  const legend = segments
    .map(
      (s) => `<li><span class="legend-swatch" style="background:${escapeHtml(s.color)}"></span> ${escapeHtml(s.label)} — <strong>${fmtShort(s.value)}</strong> (${fmtPct(s.value, total)})</li>`,
    )
    .join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 180 180" role="img" aria-label="Donat pengeluaran per kelompok" class="donut"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e7e0d2" stroke-width="30" />${arcs}<text x="90" y="84" text-anchor="middle" class="donut-total">Total</text><text x="90" y="106" text-anchor="middle" class="donut-amount">${fmtShort(total)}</text></svg><ul class="donut-legend">${legend}</ul></div>`;
}
