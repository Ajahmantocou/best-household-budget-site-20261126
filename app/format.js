// Format angka dan tanggal untuk seluruh situs (satu tempat, satu gaya).

export function fmtIDR(n) {
  const v = Math.round(Number(n) || 0);
  return 'Rp ' + v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function fmtNum(n) {
  return (Math.round(Number(n) || 0)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// "Rp 1,3 jt" — versi ringkas untuk label grafik.
export function fmtShort(n) {
  const v = Number(n) || 0;
  if (v >= 1000000) {
    const jt = v / 1000000;
    return 'Rp ' + (Number.isInteger(jt) ? jt : jt.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (v >= 1000) return 'Rp ' + Math.round(v / 1000) + ' rb';
  return 'Rp ' + Math.round(v);
}

export function fmtPct(part, whole) {
  if (!whole) return '0%';
  const p = (part / whole) * 100;
  return (Number.isInteger(p) ? p : p.toFixed(1).replace('.', ',')) + '%';
}

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

export function fmtDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

// Tanggal selesai "bulan ke-n dari November 2026": 17 bulan lagi -> April 2028.
export function monthFromNow(months) {
  const base = new Date(2026, 10, 1); // November 2026
  const t = new Date(base.getFullYear(), base.getMonth() + months, 1);
  return `${MONTHS_ID[t.getMonth()]} ${t.getFullYear()}`;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
