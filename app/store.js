// Penyimpanan lokal: transaksi dan anggaran kustom tersimpan di localStorage,
// jadi catatan keluarga tidak hilang saat halaman ditutup. Data awal (seed)
// adalah transaksi November 2026 dari data.js; tombol "Reset ke contoh awal"
// mengembalikan semuanya.

import { SEED_TRANSACTIONS, BUDGET_GROUPS, MONTHLY_INCOME } from './data.js';

const TX_KEY = 'dompetkita.transactions.v1';
const BUDGET_KEY = 'dompetkita.budget.v1';

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Penyimpanan penuh atau dimatikan: situs tetap jalan di memori.
  }
}

export function loadTransactions() {
  const saved = readJson(TX_KEY);
  if (Array.isArray(saved) && saved.length > 0) return saved;
  const seed = SEED_TRANSACTIONS.map((t) => ({ ...t }));
  writeJson(TX_KEY, seed);
  return seed;
}

export function saveTransactions(list) {
  writeJson(TX_KEY, list);
}

export function resetTransactions() {
  const seed = SEED_TRANSACTIONS.map((t) => ({ ...t }));
  writeJson(TX_KEY, seed);
  return seed;
}

// Anggaran kustom: { income, groups: [{id, items:[{id, amount}]}] }.
// Tanpa kustomisasi, pakai angka bawaan dari data.js.
export function loadBudget() {
  const saved = readJson(BUDGET_KEY);
  if (saved && typeof saved.income === 'number' && Array.isArray(saved.groups)) return saved;
  return {
    income: MONTHLY_INCOME,
    groups: BUDGET_GROUPS.map((g) => ({
      id: g.id,
      items: g.items.map((i) => ({ id: i.id, amount: i.amount })),
    })),
  };
}

export function saveBudget(budget) {
  writeJson(BUDGET_KEY, budget);
}

export function resetBudget() {
  try {
    localStorage.removeItem(BUDGET_KEY);
  } catch {
    // Abaikan.
  }
  return loadBudget();
}

// Gabungkan anggaran kustom dengan label dan catatan dari data.js.
export function effectiveBudget() {
  const custom = loadBudget();
  return {
    income: custom.income,
    groups: BUDGET_GROUPS.map((g) => {
      const cg = custom.groups.find((x) => x.id === g.id) || { items: [] };
      return {
        ...g,
        items: g.items.map((item) => {
          const ci = cg.items.find((x) => x.id === item.id);
          return { ...item, amount: ci ? ci.amount : item.amount };
        }),
      };
    }),
  };
}
