// Kalkulator anggaran: masukkan penghasilan, atur pembagian 50/30/20,
// dan alokasi tiap pos terhitung langsung. Semua perubahan bisa disimpan.

import { BUDGET_GROUPS, GROUP_COLORS, spentByGroup } from './data.js';
import { fmtIDR, fmtPct, escapeHtml } from './format.js';
import { loadTransactions, effectiveBudget, saveBudget, resetBudget } from './store.js';

let draft = null;

function groupSum(g) {
  return g.items.reduce((s, i) => s + i.amount, 0);
}

function refreshSummary() {
  const total = draft.groups.reduce((s, g) => s + groupSum(g), 0);
  const el = document.getElementById('budget-summary');
  if (!el) return;
  const diff = draft.income - total;
  const pctSum = draft.groups.reduce((s, g) => s + (groupSum(g) / draft.income) * 100, 0);
  el.innerHTML = `<div class="stat"><span class="stat-label">Penghasilan</span><strong>${fmtIDR(draft.income)}</strong></div>
    <div class="stat"><span class="stat-label">Total dialokasikan</span><strong>${fmtIDR(total)}</strong><span class="stat-sub">${pctSum.toFixed(1).replace('.', ',')}% dari penghasilan</span></div>
    <div class="stat ${diff < 0 ? 'alert' : 'highlight'}"><span class="stat-label">${diff < 0 ? 'Kelebihan alokasi' : 'Belum dialokasikan'}</span><strong>${fmtIDR(Math.abs(diff))}</strong><span class="stat-sub">${diff === 0 ? 'Pas: seluruh penghasilan sudah punya tugas.' : diff < 0 ? 'Alokasi melebihi penghasilan — kurangi salah satu pos.' : 'Sisa ini bisa masuk ke tabungan atau dana darurat.'}</span></div>`;
  draft.groups.forEach((g) => {
    const pctEl = document.getElementById(`pct-${g.id}`);
    if (pctEl && document.activeElement !== pctEl) {
      pctEl.value = ((groupSum(g) / draft.income) * 100).toFixed(1).replace(/\.0$/, '');
    }
    const totalEl = document.getElementById(`gtotal-${g.id}`);
    if (totalEl) totalEl.textContent = fmtIDR(groupSum(g));
  });
}

function scaleGroup(groupId, newPct) {
  const g = draft.groups.find((x) => x.id === groupId);
  if (!g) return;
  const target = Math.round((draft.income * newPct) / 100);
  const current = groupSum(g);
  if (current <= 0) {
    const per = Math.floor(target / g.items.length);
    g.items.forEach((i, idx) => { i.amount = idx === g.items.length - 1 ? target - per * (g.items.length - 1) : per; });
    return;
  }
  let acc = 0;
  g.items.forEach((i, idx) => {
    if (idx === g.items.length - 1) i.amount = target - acc;
    else { i.amount = Math.round((i.amount / current) * target); acc += i.amount; }
  });
}

export function budgetView() {
  draft = effectiveBudget();
  const byGroup = spentByGroup(loadTransactions());

  const groupsHtml = draft.groups.map((g) => {
    const orig = BUDGET_GROUPS.find((x) => x.id === g.id);
    const total = groupSum(g);
    const spent = byGroup[g.id] || 0;
    const itemsHtml = g.items.map((item) => {
      const o = orig.items.find((x) => x.id === item.id);
      return `<li class="budget-item">
        <label for="amt-${item.id}">${escapeHtml(item.label)} <span class="muted">${escapeHtml(o.note)}</span></label>
        <span class="money-input"><span>Rp</span><input id="amt-${item.id}" type="number" min="0" step="10000" value="${item.amount}" data-group="${g.id}" data-item="${item.id}" inputmode="numeric" aria-label="Anggaran ${escapeHtml(item.label)}"></span>
      </li>`;
    }).join('');
    return `<article class="budget-group">
      <header>
        <h3><span class="dot" style="background:${GROUP_COLORS[g.id]}"></span>${g.label}</h3>
        <p class="muted">${escapeHtml(orig.note)}</p>
      </header>
      <div class="group-controls">
        <label for="pct-${g.id}">Bagian dari penghasilan</label>
        <span class="pct-input"><input id="pct-${g.id}" type="number" min="0" max="100" step="1" value="${orig.pct}" data-group="${g.id}" inputmode="decimal" aria-label="Persen ${g.label}"> <strong>%</strong></span>
        <span class="group-total">Total <strong id="gtotal-${g.id}">${fmtIDR(total)}</strong></span>
        <span class="group-spent">Terpakai bulan ini: <strong>${fmtIDR(spent)}</strong> (${fmtPct(spent, total)})</span>
      </div>
      <ul class="budget-items">${itemsHtml}</ul>
    </article>`;
  }).join('');

  return `
  <h1>Kalkulator anggaran bulanan</h1>
  <p class="lede">Aturan 50/30/20: 50% kebutuhan, 30% keinginan, 20% tabungan dan cicilan. Masukkan penghasilan keluargamu, geser pembagiannya, dan lihat tiap pos terhitung seketika — contoh di bawah ini memakai angka Keluarga Santoso.</p>

  <div class="income-box">
    <label for="income-input"><strong>Penghasilan keluarga per bulan</strong></label>
    <span class="money-input big"><span>Rp</span><input id="income-input" type="number" min="0" step="100000" value="${draft.income}" inputmode="numeric"></span>
    <p class="muted">Contoh: Budi ${fmtIDR(9000000)} + Sari ${fmtIDR(4300000)} = ${fmtIDR(13300000)}.</p>
  </div>

  <div class="stat-row" id="budget-summary"></div>

  <div class="budget-actions">
    <button type="button" class="btn" data-action="apply-503020">Terapkan 50/30/20</button>
    <button type="button" class="btn primary" data-action="save-budget">Simpan anggaran ini</button>
    <button type="button" class="btn ghost" data-action="reset-budget">Reset ke contoh awal</button>
    <span class="save-note" id="save-note" role="status"></span>
  </div>

  ${groupsHtml}

  <section class="explain">
    <h2>Cara membaca hasilmu</h2>
    <ul>
      <li><strong>Kebutuhan di atas 50%</strong> berarti anggaranmu ketat — cari pos yang bisa dinegosiasi, biasanya internet, langganan, atau sewa saat perpanjangan kontrak.</li>
      <li><strong>Tabungan di bawah 20%</strong> bukan kegagalan: mulai dari 10% pun jauh lebih baik daripada 0%. Naikkan 1% tiap kali ada kenaikan gaji.</li>
      <li><strong>Sisa belum dialokasikan</strong> bukan uang bebas — beri tugas: dana darurat dulu sampai 6 bulan kebutuhan terkumpul.</li>
    </ul>
    <p><a href="#/pengeluaran">Bandingkan dengan pengeluaran nyatamu &rarr;</a></p>
  </section>`;
}

export function bindBudget() {
  refreshSummary();
  const incomeInput = document.getElementById('income-input');
  incomeInput.addEventListener('input', () => {
    draft.income = Math.max(0, Number(incomeInput.value) || 0);
    refreshSummary();
  });
  document.querySelectorAll('[data-group][data-item]').forEach((input) => {
    input.addEventListener('input', () => {
      const g = draft.groups.find((x) => x.id === input.dataset.group);
      const item = g.items.find((x) => x.id === input.dataset.item);
      item.amount = Math.max(0, Number(input.value) || 0);
      refreshSummary();
    });
  });
  document.querySelectorAll('input[id^="pct-"]').forEach((input) => {
    input.addEventListener('change', () => {
      const pct = Math.min(100, Math.max(0, Number(input.value) || 0));
      scaleGroup(input.dataset.group, pct);
      document.querySelectorAll('[data-group][data-item]').forEach((el) => {
        const g = draft.groups.find((x) => x.id === el.dataset.group);
        const item = g.items.find((x) => x.id === el.dataset.item);
        el.value = item.amount;
      });
      refreshSummary();
    });
  });
  document.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const note = document.getElementById('save-note');
      if (btn.dataset.action === 'apply-503020') {
        [50, 30, 20].forEach((pct, i) => scaleGroup(draft.groups[i].id, pct));
        document.querySelectorAll('input[id^="pct-"]').forEach((el, i) => { el.value = [50, 30, 20][i]; });
        document.querySelectorAll('[data-group][data-item]').forEach((el) => {
          const g = draft.groups.find((x) => x.id === el.dataset.group);
          el.value = g.items.find((x) => x.id === el.dataset.item).amount;
        });
        refreshSummary();
        note.textContent = 'Pembagian 50/30/20 diterapkan. Klik "Simpan anggaran ini" untuk menyimpannya.';
      }
      if (btn.dataset.action === 'save-budget') {
        saveBudget({ income: draft.income, groups: draft.groups.map((g) => ({ id: g.id, items: g.items.map((i) => ({ id: i.id, amount: i.amount })) })) });
        note.textContent = 'Anggaran tersimpan di peramban ini.';
      }
      if (btn.dataset.action === 'reset-budget') {
        resetBudget();
        draft = effectiveBudget();
        document.getElementById('income-input').value = draft.income;
        document.querySelectorAll('input[id^="pct-"]').forEach((el, i) => { el.value = [50, 30, 20][i]; });
        document.querySelectorAll('[data-group][data-item]').forEach((el) => {
          const g = draft.groups.find((x) => x.id === el.dataset.group);
          el.value = g.items.find((x) => x.id === el.dataset.item).amount;
        });
        refreshSummary();
        note.textContent = 'Kembali ke contoh Keluarga Santoso.';
      }
    });
  });
}
