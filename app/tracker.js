// Pelacak pengeluaran: tambah dan hapus transaksi, saring per kategori,
// cari berdasarkan teks, total terhitung otomatis. Tersimpan di localStorage.

import { BUDGET_GROUPS, CATEGORY_COLORS, GROUP_COLORS, spentByCategory, spentByGroup, totalSpent, categoryBudget } from './data.js';
import { fmtIDR, fmtShort, fmtPct, fmtDate, escapeHtml } from './format.js';
import { donutChart, barChart } from './charts.js';
import { loadTransactions, saveTransactions, resetTransactions } from './store.js';

let transactions = [];
let filterCategory = 'semua';
let searchText = '';

function filtered() {
  const q = searchText.trim().toLowerCase();
  return transactions.filter((t) => {
    if (filterCategory !== 'semua' && t.category !== filterCategory) return false;
    if (q && !(t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))) return false;
    return true;
  });
}

function renderList() {
  const list = filtered();
  const listEl = document.getElementById('tx-list');
  const totalEl = document.getElementById('tx-filter-total');
  if (totalEl) {
    totalEl.textContent = `Menampilkan ${list.length} dari ${transactions.length} transaksi — total ${fmtIDR(list.reduce((s, t) => s + t.amount, 0))}`;
  }
  if (!listEl) return;
  if (list.length === 0) {
    listEl.innerHTML = '<li class="empty">Tidak ada transaksi yang cocok. Ubah saringan atau kata pencarianmu.</li>';
    return;
  }
  listEl.innerHTML = [...list]
    .sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id))
    .map((t) => `<li>
      <span class="tx-date">${fmtDate(t.date)}</span>
      <span class="tx-desc">${escapeHtml(t.desc)}</span>
      <span class="tx-cat">${escapeHtml(t.category)}</span>
      <strong class="tx-amount">${fmtIDR(t.amount)}</strong>
      <button type="button" class="btn small danger" data-delete="${t.id}" aria-label="Hapus ${escapeHtml(t.desc)}">Hapus</button>
    </li>`)
    .join('');
  listEl.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      transactions = transactions.filter((t) => t.id !== btn.dataset.delete);
      saveTransactions(transactions);
      renderSummary();
      renderList();
    });
  });
}

function renderSummary() {
  const byCat = spentByCategory(transactions);
  const byGroup = spentByGroup(transactions);
  const total = totalSpent(transactions);
  const donutEl = document.getElementById('tx-donut');
  if (donutEl) {
    donutEl.innerHTML = donutChart(
      [
        { label: 'Kebutuhan', value: byGroup.kebutuhan, color: GROUP_COLORS.kebutuhan },
        { label: 'Keinginan', value: byGroup.keinginan, color: GROUP_COLORS.keinginan },
        { label: 'Tabungan & cicilan', value: byGroup.tabungan, color: GROUP_COLORS.tabungan },
      ],
      total,
    );
  }
  const chartEl = document.getElementById('tx-barchart');
  if (chartEl) {
    const rows = BUDGET_GROUPS.flatMap((g) => g.items.map((i) => ({
      label: i.label,
      spent: byCat[i.label] || 0,
      budget: i.amount,
      color: CATEGORY_COLORS[i.label] || '#1d5c43',
    }))).sort((a, b) => b.spent - a.spent);
    chartEl.innerHTML = barChart(rows);
  }
  const spentEl = document.getElementById('tx-total-spent');
  if (spentEl) spentEl.textContent = fmtIDR(total);
  const remainEl = document.getElementById('tx-remaining');
  if (remainEl) remainEl.textContent = fmtIDR(13300000 - total);
}

export function trackerView() {
  transactions = loadTransactions();
  const categories = BUDGET_GROUPS.flatMap((g) => g.items.map((i) => i.label));
  const options = ['<option value="semua">Semua kategori</option>']
    .concat(categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`))
    .join('');
  const total = totalSpent(transactions);

  return `
  <h1>Pelacak pengeluaran</h1>
  <p class="lede">Setiap rupiah yang keluar dicatat di sini. Tambah transaksi baru, hapus yang salah catat, saring per kategori — total dan grafiknya berubah seketika. Catatan tersimpan di peramban ini.</p>

  <div class="stat-row">
    <div class="stat"><span class="stat-label">Terpakai November 2026</span><strong id="tx-total-spent">${fmtIDR(total)}</strong><span class="stat-sub">${transactions.length} transaksi, 1–25 November</span></div>
    <div class="stat highlight"><span class="stat-label">Sisa dari penghasilan ${fmtIDR(13300000)}</span><strong id="tx-remaining">${fmtIDR(13300000 - total)}</strong><span class="stat-sub">Untuk 5 hari terakhir bulan ini</span></div>
    <div class="stat"><span class="stat-label">Rata-rata per hari</span><strong>${fmtIDR(Math.round(total / 25))}</strong><span class="stat-sub">Total dibagi 25 hari yang sudah lewat</span></div>
  </div>

  <section class="two-col">
    <div>
      <h2>Per kelompok</h2>
      <div id="tx-donut"></div>
    </div>
    <div>
      <h2>Tambah transaksi</h2>
      <form id="tx-form" class="tx-form">
        <label>Tanggal <input type="date" id="tx-date" value="2026-11-25" required></label>
        <label>Deskripsi <input type="text" id="tx-desc" placeholder="cth. Belanja mingguan Pasar Baru" maxlength="80" required></label>
        <label>Kategori
          <select id="tx-category">${categories.map((c) => `<option>${escapeHtml(c)}</option>`).join('')}</select>
        </label>
        <label>Jumlah (Rp) <input type="number" id="tx-amount" min="1000" step="1000" placeholder="150000" required></label>
        <button type="submit" class="btn primary">Tambah transaksi</button>
        <p class="form-note" id="tx-form-note" role="status"></p>
      </form>
      <p><button type="button" class="btn ghost" id="tx-reset">Reset ke contoh awal (19 transaksi)</button></p>
    </div>
  </section>

  <section>
    <h2>Per kategori vs anggaran</h2>
    <p>Batang hijau adalah yang terpakai, garis putus-putus adalah batas anggarannya. Dapur hampir habis (Rp 2.435.000 dari Rp 2.600.000) — belanja minggu terakhir harus hemat.</p>
    <div id="tx-barchart"></div>
  </section>

  <section>
    <h2>Semua transaksi</h2>
    <div class="filters">
      <label>Saring <select id="tx-filter">${options}</select></label>
      <label>Cari <input type="search" id="tx-search" placeholder="cth. pasar, listrik, bioskop"></label>
    </div>
    <p class="muted" id="tx-filter-total"></p>
    <ul class="tx-list" id="tx-list"></ul>
  </section>`;
}

export function bindTracker() {
  renderSummary();
  renderList();

  document.getElementById('tx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('tx-date').value;
    const desc = document.getElementById('tx-desc').value.trim();
    const category = document.getElementById('tx-category').value;
    const amount = Math.round(Number(document.getElementById('tx-amount').value) || 0);
    const note = document.getElementById('tx-form-note');
    if (!date || !desc || amount <= 0) {
      note.textContent = 'Isi tanggal, deskripsi, dan jumlah yang benar dulu.';
      return;
    }
    transactions.push({ id: 't' + Date.now().toString(36), date, desc, category, amount });
    saveTransactions(transactions);
    document.getElementById('tx-desc').value = '';
    document.getElementById('tx-amount').value = '';
    note.textContent = `Ditambahkan: ${desc} — ${fmtIDR(amount)}. Total bulan ini sekarang ${fmtIDR(totalSpent(transactions))}.`;
    renderSummary();
    renderList();
  });

  document.getElementById('tx-filter').addEventListener('change', (e) => {
    filterCategory = e.target.value;
    renderList();
  });
  document.getElementById('tx-search').addEventListener('input', (e) => {
    searchText = e.target.value;
    renderList();
  });
  document.getElementById('tx-reset').addEventListener('click', () => {
    transactions = resetTransactions();
    filterCategory = 'semua';
    searchText = '';
    document.getElementById('tx-filter').value = 'semua';
    document.getElementById('tx-search').value = '';
    renderSummary();
    renderList();
  });
}
