// Kalkulator tabungan & dana darurat: kapan target tercapai, dihitung dari
// target, uang yang sudah terkumpul, dan setoran per bulan.

import { SAVINGS_GOALS } from './data.js';
import { fmtIDR, fmtPct, monthFromNow } from './format.js';

function monthsToFinish(target, saved, monthly) {
  if (monthly <= 0) return null;
  const remaining = target - saved;
  if (remaining <= 0) return 0;
  return Math.ceil(remaining / monthly);
}

function finishLine(goal) {
  const months = monthsToFinish(goal.target, goal.saved, goal.monthly);
  if (months === 0) return 'Target sudah tercapai.';
  if (months === null) return 'Isi setoran bulanan untuk melihat kapan tercapai.';
  return `Sisa ${fmtIDR(goal.target - goal.saved)} — dengan setoran ${fmtIDR(goal.monthly)} sebulan, tercapai dalam <strong>${months} bulan</strong>, sekitar <strong>${monthFromNow(months)}</strong>.`;
}

export function savingsView() {
  const cards = SAVINGS_GOALS.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    return `<article class="goal-card">
      <h3>${g.label}</h3>
      <p class="big-num">${fmtIDR(g.saved)} <span class="muted">dari ${fmtIDR(g.target)}</span></p>
      <div class="progress tall"><div class="progress-fill" style="width:${pct}%;background:#2563eb"></div></div>
      <p>${fmtPct(g.saved, g.target)} terkumpul. ${finishLine(g)}</p>
      <p class="muted">${g.note}</p>
    </article>`;
  }).join('');

  return `
  <h1>Kalkulator tabungan &amp; dana darurat</h1>
  <p class="lede">Dana darurat adalah tabungan yang paling penting: uang untuk keadaan yang tidak direncanakan. Target Keluarga Santoso adalah 6 bulan kebutuhan — ${fmtIDR(39900000)} — dan sudah terkumpul 46%.</p>

  <section>
    <h2>Tujuan tabungan keluarga</h2>
    <div class="card-grid">${cards}</div>
  </section>

  <section>
    <h2>Hitung dana daruratmu</h2>
    <p>Masukkan pengeluaran kebutuhanmu sebulan, berapa bulan yang ingin ditanggung, berapa yang sudah terkumpul, dan setoran bulananmu. Tanggal selesainya langsung terhitung.</p>
    <form id="ef-form" class="calc-form">
      <label>Pengeluaran kebutuhan per bulan (Rp)
        <input type="number" id="ef-needs" min="0" step="50000" value="6650000" required>
        <span class="muted">Keluarga Santoso: ${fmtIDR(6650000)} — belanja, sewa, listrik, transport, internet, sekolah.</span>
      </label>
      <label>Berapa bulan ingin ditanggung?
        <select id="ef-months">
          <option value="3">3 bulan — minimum</option>
          <option value="6" selected>6 bulan — disarankan</option>
          <option value="9">9 bulan — lebih aman</option>
          <option value="12">12 bulan — sangat aman</option>
        </select>
      </label>
      <label>Sudah terkumpul (Rp)
        <input type="number" id="ef-saved" min="0" step="50000" value="18450000" required>
      </label>
      <label>Setoran per bulan (Rp)
        <input type="number" id="ef-monthly" min="0" step="50000" value="1300000" required>
      </label>
      <button type="submit" class="btn primary">Hitung kapan tercapai</button>
    </form>
    <div class="result" id="ef-result" role="status" aria-live="polite"></div>
  </section>

  <section>
    <h2>Hitung tujuan apa pun</h2>
    <p>Punya target lain — DP rumah, umroh, laptop anak? Masukkan angkanya di sini.</p>
    <form id="goal-form" class="calc-form">
      <label>Nama tujuan <input type="text" id="goal-name" value="Liburan keluarga" maxlength="60" required></label>
      <label>Target (Rp) <input type="number" id="goal-target" min="0" step="100000" value="6000000" required></label>
      <label>Sudah terkumpul (Rp) <input type="number" id="goal-saved" min="0" step="50000" value="2550000" required></label>
      <label>Setoran per bulan (Rp) <input type="number" id="goal-monthly" min="0" step="50000" value="850000" required></label>
      <button type="submit" class="btn primary">Hitung</button>
    </form>
    <div class="result" id="goal-result" role="status" aria-live="polite"></div>
  </section>

  <section class="explain">
    <h2>Kenapa 6 bulan?</h2>
    <p>Tiga bulan cukup kalau pekerjaanmu sangat stabil. Enam bulan adalah standar untuk keluarga dengan dua anak dan satu cicilan berjalan — cukup untuk melewati PHK atau sakit panjang tanpa berutang. Keluarga Santoso memilih 6 bulan karena hanya Budi yang bekerja tetap, sementara penghasilan Sari dari les privat bisa naik-turun.</p>
    <p><a href="#/tips">Lihat cara mempercepat setoran dana darurat &rarr;</a></p>
  </section>`;
}

export function bindSavings() {
  document.getElementById('ef-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const needs = Number(document.getElementById('ef-needs').value) || 0;
    const months = Number(document.getElementById('ef-months').value) || 6;
    const saved = Number(document.getElementById('ef-saved').value) || 0;
    const monthly = Number(document.getElementById('ef-monthly').value) || 0;
    const target = needs * months;
    const result = document.getElementById('ef-result');
    if (needs <= 0 || monthly <= 0) {
      result.innerHTML = '<p>Isi pengeluaran kebutuhan dan setoran bulanan dengan angka di atas nol.</p>';
      return;
    }
    const left = monthsToFinish(target, saved, monthly);
    if (left === 0) {
      result.innerHTML = `<p><strong>Target ${fmtIDR(target)} sudah tercapai.</strong> Dana daruratmu cukup untuk ${months} bulan kebutuhan. Pertahankan, jangan dipakai untuk keinginan.</p>`;
    } else {
      result.innerHTML = `<p><strong>Target dana darurat: ${fmtIDR(target)}</strong> (${months} bulan &times; ${fmtIDR(needs)}).</p>
      <p>Sudah terkumpul ${fmtIDR(saved)} (${fmtPct(saved, target)}). Sisa ${fmtIDR(target - saved)}, dengan setoran ${fmtIDR(monthly)} sebulan akan tercapai dalam <strong>${left} bulan</strong>, sekitar <strong>${monthFromNow(left)}</strong>.</p>
      <p>Tips: naikkan setoran Rp 200.000 saja memangkas ${Math.max(0, left - monthsToFinish(target, saved, monthly + 200000))} bulan dari waktu tunggu.</p>`;
    }
  });

  document.getElementById('goal-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('goal-name').value.trim() || 'Tujuanmu';
    const target = Number(document.getElementById('goal-target').value) || 0;
    const saved = Number(document.getElementById('goal-saved').value) || 0;
    const monthly = Number(document.getElementById('goal-monthly').value) || 0;
    const result = document.getElementById('goal-result');
    if (target <= 0 || monthly <= 0) {
      result.innerHTML = '<p>Isi target dan setoran bulanan dengan angka di atas nol.</p>';
      return;
    }
    const left = monthsToFinish(target, saved, monthly);
    if (left === 0) {
      result.innerHTML = `<p><strong>${name}: target ${fmtIDR(target)} sudah tercapai.</strong> Selamat — waktunya menikmati hasil menabungmu.</p>`;
    } else {
      result.innerHTML = `<p><strong>${name}: ${fmtIDR(saved)} dari ${fmtIDR(target)}</strong> (${fmtPct(saved, target)} terkumpul).</p>
      <p>Sisa ${fmtIDR(target - saved)}. Dengan setoran ${fmtIDR(monthly)} sebulan, tercapai dalam <strong>${left} bulan</strong>, sekitar <strong>${monthFromNow(left)}</strong>.</p>`;
    }
  });
}
