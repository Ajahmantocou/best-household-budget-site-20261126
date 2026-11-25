// Beranda / Dashboard: ringkasan bulan November 2026 dalam sekali pandang.

import { HOUSEHOLD, BUDGET_GROUPS, GROUP_COLORS, CATEGORY_COLORS, SAVINGS_GOALS, spentByCategory, spentByGroup, totalSpent, groupTotal } from './data.js';
import { fmtIDR, fmtShort, fmtPct, fmtDate } from './format.js';
import { barChart } from './charts.js';
import { loadTransactions } from './store.js';

export function dashboardView() {
  const tx = loadTransactions();
  const spent = totalSpent(tx);
  const income = 13300000;
  const remaining = income - spent;
  const byGroup = spentByGroup(tx);
  const byCat = spentByCategory(tx);

  const groupCards = BUDGET_GROUPS.map((g) => {
    const budget = groupTotal(g);
    const used = byGroup[g.id] || 0;
    const pct = Math.min(100, Math.round((used / budget) * 100));
    const over = used > budget;
    return `<article class="group-card">
      <h3><span class="dot" style="background:${GROUP_COLORS[g.id]}"></span>${g.label} <span class="group-pct">${g.pct}%</span></h3>
      <p class="big-num">${fmtIDR(used)} <span class="muted">dari ${fmtIDR(budget)}</span></p>
      <div class="progress"><div class="progress-fill ${over ? 'over' : ''}" style="width:${pct}%;background:${over ? '#b91c1c' : GROUP_COLORS[g.id]}"></div></div>
      <p class="card-note">${over ? 'Melewati anggaran — lihat rinciannya.' : pct >= 90 ? 'Hampir habis, hati-hati sampai akhir bulan.' : 'Masih dalam anggaran.'} ${fmtPct(used, budget)} terpakai.</p>
      <p><a href="#/anggaran">Lihat anggaran ${g.label.toLowerCase()} &rarr;</a></p>
    </article>`;
  }).join('');

  const topCats = BUDGET_GROUPS.flatMap((g) => g.items.map((i) => ({
    label: i.label,
    spent: byCat[i.label] || 0,
    budget: i.amount,
    color: CATEGORY_COLORS[i.label] || '#1d5c43',
  }))).sort((a, b) => b.spent - a.spent).slice(0, 6);

  const recent = [...tx].sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)).slice(0, 5);
  const recentRows = recent.map((t) => `<li><span class="tx-date">${fmtDate(t.date)}</span><span class="tx-desc">${t.desc}</span><span class="tx-cat">${t.category}</span><strong class="tx-amount">${fmtIDR(t.amount)}</strong></li>`).join('');

  const goal = SAVINGS_GOALS[0];
  const goalPct = Math.round((goal.saved / goal.target) * 100);

  return `
  <section class="hero">
    <p class="eyebrow">Anggaran ${HOUSEHOLD.month} &middot; ${HOUSEHOLD.city}</p>
    <h1>Uang ${HOUSEHOLD.name} terkendali, tanpa tebak-tebakan.</h1>
    <p class="lede">Satu halaman untuk melihat penghasilan, pengeluaran, dan tabungan keluarga berempat — semua angka nyata bulan ini, dihitung otomatis dari catatan harian.</p>
    <div class="stat-row">
      <div class="stat"><span class="stat-label">Penghasilan bulan ini</span><strong>${fmtIDR(income)}</strong><span class="stat-sub">Budi ${fmtIDR(9000000)} + Sari ${fmtIDR(4300000)}</span></div>
      <div class="stat"><span class="stat-label">Terpakai (1–25 Nov)</span><strong>${fmtIDR(spent)}</strong><span class="stat-sub">${fmtPct(spent, income)} dari penghasilan</span></div>
      <div class="stat highlight"><span class="stat-label">Sisa untuk 5 hari lagi</span><strong>${fmtIDR(remaining)}</strong><span class="stat-sub">Cukup untuk dapur &amp; transport akhir bulan</span></div>
    </div>
  </section>

  <section>
    <h2>Anggaran 50/30/20 bulan ini</h2>
    <p>Dari penghasilan ${fmtIDR(income)}: separuh untuk kebutuhan, 30% untuk keinginan, 20% untuk tabungan dan cicilan. Ubah angkanya di <a href="#/anggaran">kalkulator anggaran</a>.</p>
    <div class="card-grid">${groupCards}</div>
  </section>

  <section>
    <h2>Ke mana uang paling banyak pergi</h2>
    <p>Enam pos terbesar bulan ini. Garis putus-putus menandai batas anggaran tiap pos.</p>
    ${barChart(topCats)}
    <p><a href="#/pengeluaran">Lihat semua 15 kategori di pelacak pengeluaran &rarr;</a></p>
  </section>

  <section class="two-col">
    <div>
      <h2>Transaksi terbaru</h2>
      <ul class="tx-list">${recentRows}</ul>
      <p><a href="#/pengeluaran">Semua ${tx.length} transaksi bulan ini &rarr;</a></p>
    </div>
    <div>
      <h2>Dana darurat: ${goalPct}% dari target</h2>
      <p class="big-num">${fmtIDR(goal.saved)} <span class="muted">dari ${fmtIDR(goal.target)}</span></p>
      <div class="progress tall"><div class="progress-fill" style="width:${goalPct}%;background:#2563eb"></div></div>
      <p>Targetnya 6 bulan kebutuhan (6 &times; ${fmtIDR(6650000)}). Dengan setoran ${fmtIDR(1300000)} sebulan, target tercapai sekitar <strong>April 2028</strong> — 17 bulan lagi.</p>
      <p><a href="#/tabungan">Hitung dana daruratmu &rarr;</a></p>
    </div>
  </section>

  <section>
    <h2>Mulai dari sini</h2>
    <div class="card-grid">
      <article class="tool-card"><h3><a href="#/anggaran">Kalkulator anggaran</a></h3><p>Masukkan penghasilanmu, atur pembagian 50/30/20, dan lihat alokasi tiap pos langsung terhitung.</p></article>
      <article class="tool-card"><h3><a href="#/pengeluaran">Pelacak pengeluaran</a></h3><p>Catat belanja harian, saring per kategori, cari transaksi lama, dan lihat totalnya berubah otomatis.</p></article>
      <article class="tool-card"><h3><a href="#/tabungan">Kalkulator tabungan</a></h3><p>Berapa lama dana daruratmu terkumpul? Masukkan target dan setoran bulanan, tanggal selesainya langsung keluar.</p></article>
      <article class="tool-card"><h3><a href="#/tips">Tips hemat keluarga</a></h3><p>Enam kebiasaan yang menghemat ${fmtIDR(720000 + 396000 + 165000 + 85000 + 300000)} sebulan — lengkap dengan kalkulator kopi.</p></article>
    </div>
  </section>`;
}
