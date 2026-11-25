// Tips hemat keluarga — enam kebiasaan dengan angka nyata Keluarga Santoso —
// plus kalkulator kopi: berapa harga kebiasaan ngopi setahun.

import { TIPS } from './data.js';
import { fmtIDR } from './format.js';

export function tipsView() {
  const cards = TIPS.map((t) => `<article class="tip-card">
    <h3>${t.title}</h3>
    ${t.save > 0 ? `<p class="save-badge">Hemat ${fmtIDR(t.save)}/bulan</p>` : '<p class="save-badge neutral">Bukan soal uang — soal ketenangan</p>'}
    <p>${t.body}</p>
  </article>`).join('');

  return `
  <h1>Tips hemat untuk keluarga</h1>
  <p class="lede">Bukan teori — ini kebiasaan yang benar-benar dijalankan Keluarga Santoso bulan ini, lengkap dengan rupiah yang dihemat. Total potensi hematnya: <strong>${fmtIDR(720000 + 396000 + 165000 + 85000 + 300000)}</strong> sebulan.</p>

  <div class="card-grid tips-grid">${cards}</div>

  <section>
    <h2>Kalkulator kopi: kebiasaan kecil, tagihan besar</h2>
    <p>Budi dulu beli kopi kafe tiap hari kerja. Hitung berapa kebiasaan ngopimu setahun — lalu bandingkan dengan kopi dari rumah.</p>
    <form id="coffee-form" class="calc-form">
      <label>Harga satu gelas kopi di luar (Rp)
        <input type="number" id="coffee-price" min="0" step="1000" value="18000" required>
      </label>
      <label>Berapa gelas per minggu?
        <input type="number" id="coffee-per-week" min="0" max="21" step="1" value="5" required>
      </label>
      <label>Harga kopi dari rumah per gelas (Rp)
        <input type="number" id="coffee-home" min="0" step="500" value="3000" required>
      </label>
      <button type="submit" class="btn primary">Hitung biaya setahun</button>
    </form>
    <div class="result" id="coffee-result" role="status" aria-live="polite"></div>
    <p class="muted">Contoh Budi: Rp 18.000 &times; 5 gelas seminggu = Rp 90.000 seminggu, Rp 390.000 sebulan (4,33 minggu), Rp 4.680.000 setahun. Kopi rumah Rp 3.000 segelas cuma Rp 780.000 setahun — selisihnya Rp 3.900.000, hampir cukup untuk setengah biaya liburan Yogyakarta.</p>
  </section>

  <section class="explain">
    <h2>Aturan main hemat keluarga</h2>
    <ol>
      <li><strong>Bayar diri sendiri dulu.</strong> Dana darurat dan investasi auto-debet tanggal 5, sebelum uang sempat dibelanjakan.</li>
      <li><strong>Satu rekening, satu tugas.</strong> Rekening gaji untuk belanja, rekening terpisah untuk dana darurat — supaya tidak tercampur.</li>
      <li><strong>Rapat uang 15 menit tiap Minggu malam.</strong> Budi dan Sari membuka pelacak ini bersama, cek sisa anggaran, dan sepakati belanja minggu depan.</li>
      <li><strong>Tidak ada belanja rahasia.</strong> Semua transaksi dicatat, termasuk jajan anak — yang tidak dicatat, tidak terkendali.</li>
    </ol>
    <p><a href="#/">Kembali ke dashboard &rarr;</a></p>
  </section>`;
}

export function bindTips() {
  document.getElementById('coffee-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const price = Number(document.getElementById('coffee-price').value) || 0;
    const perWeek = Number(document.getElementById('coffee-per-week').value) || 0;
    const home = Number(document.getElementById('coffee-home').value) || 0;
    const weeksPerYear = 52;
    const weeksPerMonth = 52 / 12;
    const outMonth = price * perWeek * weeksPerMonth;
    const outYear = price * perWeek * weeksPerYear;
    const homeYear = home * perWeek * weeksPerYear;
    const saveYear = outYear - homeYear;
    const result = document.getElementById('coffee-result');
    if (perWeek <= 0 || price <= 0) {
      result.innerHTML = '<p>Isi harga kopi dan jumlah gelas per minggu dulu.</p>';
      return;
    }
    result.innerHTML = `<p><strong>Kopi di luar: ${fmtIDR(Math.round(outMonth))} sebulan, ${fmtIDR(Math.round(outYear))} setahun.</strong></p>
    <p>Kopi dari rumah dengan frekuensi yang sama: ${fmtIDR(Math.round(homeYear))} setahun. Pindah ke kopi rumah menghemat <strong>${fmtIDR(Math.round(saveYear))} setahun</strong> — cukup untuk ${(saveYear / 6000000 * 100).toFixed(0)}% biaya liburan Yogyakarta Keluarga Santoso.</p>`;
  });
}
