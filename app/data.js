// Data contoh Keluarga Santoso — satu sumber angka untuk seluruh situs.
// Semua angka di sini konsisten satu sama lain dan dipakai oleh semua halaman:
// penghasilan Rp 13.300.000, alokasi 50/30/20, terpakai November Rp 9.449.000,
// sisa Rp 3.851.000. Ubah angka di sini, seluruh situs ikut berubah.

export const HOUSEHOLD = {
  name: 'Keluarga Santoso',
  city: 'Bandung',
  members: 4,
  membersText: 'Budi & Sari, dua anak (10 dan 7 tahun)',
  month: 'November 2026',
  monthLabel: 'Nov 2026',
  currency: 'IDR',
};

export const INCOME_SOURCES = [
  { label: 'Gaji Budi (karyawan swasta)', amount: 9000000 },
  { label: 'Gaji Sari (guru honorer + les privat)', amount: 4300000 },
];

export const MONTHLY_INCOME = INCOME_SOURCES.reduce((s, x) => s + x.amount, 0); // 13.300.000

// Anggaran 50/30/20 dari Rp 13.300.000:
// Kebutuhan 50% = 6.650.000, Keinginan 30% = 3.990.000, Tabungan 20% = 2.660.000.
export const BUDGET_GROUPS = [
  {
    id: 'kebutuhan',
    label: 'Kebutuhan',
    pct: 50,
    note: 'Yang wajib dibayar tiap bulan agar rumah tangga berjalan.',
    items: [
      { id: 'dapur', label: 'Belanja dapur', amount: 2600000, note: 'Pasar + supermarket, 4x seminggu' },
      { id: 'sewa', label: 'Sewa rumah', amount: 1800000, note: 'Kontrakan 2 kamar, dibayar tiap tanggal 5' },
      { id: 'listrik-air', label: 'Listrik & air', amount: 600000, note: 'Token PLN + PDAM' },
      { id: 'transport', label: 'Transport', amount: 850000, note: 'Bensin 2 motor + ojek sesekali' },
      { id: 'internet', label: 'Internet & pulsa', amount: 300000, note: 'Wi-Fi rumah + pulsa 4 kartu' },
      { id: 'sekolah', label: 'Sekolah & les', amount: 500000, note: 'SPP + les matematika si sulung' },
    ],
  },
  {
    id: 'keinginan',
    label: 'Keinginan',
    pct: 30,
    note: 'Yang bikin hidup menyenangkan — boleh dipangkas saat ketat.',
    items: [
      { id: 'makan-luar', label: 'Makan di luar', amount: 950000, note: 'Maksimal 2x seminggu sekeluarga' },
      { id: 'hiburan', label: 'Hiburan', amount: 500000, note: 'Streaming + bioskop sebulan sekali' },
      { id: 'pakaian', label: 'Pakaian', amount: 650000, note: 'Baju anak yang cepat besar' },
      { id: 'liburan', label: 'Tabungan liburan', amount: 850000, note: 'Disisihkan untuk liburan Yogyakarta' },
      { id: 'hobi', label: 'Hobi & olahraga', amount: 540000, note: 'Badminton + alat lukis si bungsu' },
      { id: 'jajan', label: 'Jajan anak', amount: 500000, note: 'Uang saku sekolah, Rp 10.000/hari/anak' },
    ],
  },
  {
    id: 'tabungan',
    label: 'Tabungan & cicilan',
    pct: 20,
    note: 'Dibayar ke diri sendiri dulu, di awal bulan.',
    items: [
      { id: 'dana-darurat', label: 'Dana darurat', amount: 1300000, note: 'Target 6 bulan kebutuhan: Rp 39.900.000' },
      { id: 'investasi', label: 'Investasi', amount: 800000, note: 'Reksa dana pasar uang, auto-debet tgl 5' },
      { id: 'cicilan', label: 'Cicilan motor', amount: 560000, note: 'Sisa 14 bulan lagi, lunas Jan 2028' },
    ],
  },
];

export const GROUP_COLORS = {
  kebutuhan: '#1d5c43',
  keinginan: '#d97706',
  tabungan: '#2563eb',
};

export const CATEGORY_COLORS = {
  'Belanja dapur': '#1d5c43',
  'Sewa rumah': '#0f766e',
  'Listrik & air': '#65a30d',
  Transport: '#0891b2',
  'Internet & pulsa': '#7c3aed',
  'Sekolah & les': '#db2777',
  'Makan di luar': '#d97706',
  Hiburan: '#ea580c',
  Pakaian: '#b45309',
  'Tabungan liburan': '#ca8a04',
  'Hobi & olahraga': '#a16207',
  'Jajan anak': '#92400e',
  'Dana darurat': '#2563eb',
  Investasi: '#1d4ed8',
  'Cicilan motor': '#1e40af',
};

// Transaksi nyata bulan November 2026 (1–25 Nov). Jumlah per kategori:
// Dapur 2.435.000, Sewa 1.800.000, Listrik & air 395.000, Transport 330.000,
// Internet 300.000, Sekolah 500.000, Makan di luar 285.000, Hiburan 329.000,
// Pakaian 320.000, Jajan 95.000, Dana darurat 1.300.000, Investasi 800.000,
// Cicilan 560.000. Total terpakai Rp 9.449.000; sisa Rp 3.851.000.
export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Belanja mingguan Pasar Baru', category: 'Belanja dapur', amount: 585000 },
  { id: 't02', date: '2026-11-02', desc: 'Token listrik PLN 200 ribu + admin', category: 'Listrik & air', amount: 250000 },
  { id: 't03', date: '2026-11-03', desc: 'Bensin motor (Pertalite)', category: 'Transport', amount: 120000 },
  { id: 't04', date: '2026-11-05', desc: 'Sewa rumah bulan November', category: 'Sewa rumah', amount: 1800000 },
  { id: 't05', date: '2026-11-05', desc: 'Setor dana darurat (auto-debet)', category: 'Dana darurat', amount: 1300000 },
  { id: 't06', date: '2026-11-05', desc: 'Beli reksa dana pasar uang', category: 'Investasi', amount: 800000 },
  { id: 't07', date: '2026-11-06', desc: 'Makan malam keluarga di warung Sunda', category: 'Makan di luar', amount: 285000 },
  { id: 't08', date: '2026-11-07', desc: 'Belanja mingguan supermarket', category: 'Belanja dapur', amount: 612000 },
  { id: 't09', date: '2026-11-09', desc: 'SPP sekolah si sulung', category: 'Sekolah & les', amount: 500000 },
  { id: 't10', date: '2026-11-10', desc: 'Cicilan motor bulan ke-10', category: 'Cicilan motor', amount: 560000 },
  { id: 't11', date: '2026-11-10', desc: 'Langganan streaming 1 bulan', category: 'Hiburan', amount: 149000 },
  { id: 't12', date: '2026-11-11', desc: 'Paket internet rumah 50 Mbps', category: 'Internet & pulsa', amount: 300000 },
  { id: 't13', date: '2026-11-14', desc: 'Belanja mingguan Pasar Baru', category: 'Belanja dapur', amount: 598000 },
  { id: 't14', date: '2026-11-15', desc: 'Tagihan air PDAM', category: 'Listrik & air', amount: 145000 },
  { id: 't15', date: '2026-11-16', desc: 'Baju seragam olahraga si bungsu', category: 'Pakaian', amount: 320000 },
  { id: 't16', date: '2026-11-18', desc: 'Bensin + servis ringan motor', category: 'Transport', amount: 210000 },
  { id: 't17', date: '2026-11-20', desc: 'Nonton bioskop sekeluarga', category: 'Hiburan', amount: 180000 },
  { id: 't18', date: '2026-11-21', desc: 'Belanja mingguan supermarket', category: 'Belanja dapur', amount: 640000 },
  { id: 't19', date: '2026-11-23', desc: 'Jajan anak sekolah (seminggu)', category: 'Jajan anak', amount: 95000 },
];

// Tujuan tabungan. Dana darurat: target 6 x kebutuhan (6 x 6.650.000 = 39.900.000),
// terkumpul 18.450.000, setor 1.300.000/bulan -> sisa 21.450.000 -> 17 bulan lagi.
// Liburan Yogyakarta: target 6.000.000, terkumpul 2.550.000, setor 850.000/bulan
// -> sisa 3.450.000 -> 5 bulan lagi (April 2027).
export const SAVINGS_GOALS = [
  {
    id: 'darurat',
    label: 'Dana darurat',
    target: 39900000,
    saved: 18450000,
    monthly: 1300000,
    note: 'Target 6 bulan kebutuhan (6 × Rp 6.650.000). Dipakai hanya untuk keadaan darurat: sakit, PHK, atau perbaikan rumah mendadak.',
  },
  {
    id: 'liburan',
    label: 'Liburan keluarga ke Yogyakarta',
    target: 6000000,
    saved: 2550000,
    monthly: 850000,
    note: 'Tiket kereta + 3 malam penginapan + makan untuk 4 orang. Berangkat April 2027 kalau setoran jalan terus.',
  },
];

export const TIPS = [
  {
    title: 'Masak di rumah 5 hari seminggu',
    save: 720000,
    body: 'Sekali makan di luar untuk 4 orang habis sekitar Rp 180.000. Kurangi dari 8 kali jadi 4 kali sebulan, dan Rp 720.000 itu pindah ke tabungan liburan. Keluarga Santoso sudah membuktikannya: makan di luar bulan ini baru Rp 285.000 dari anggaran Rp 950.000.',
  },
  {
    title: 'Bawa bekal kopi dari rumah',
    save: 396000,
    body: 'Kopi kafe Rp 18.000 segelas, 22 hari kerja sebulan, jadi Rp 396.000 sebulan atau Rp 4.752.000 setahun. Kopi tubruk dari rumah cuma sekitar Rp 3.000 segelas. Coba hitung sendiri di kalkulator kopi di bawah.',
  },
  {
    title: 'Belanja mingguan pakai daftar',
    save: 165000,
    body: 'Belanja dapur Keluarga Santoso bulan ini Rp 2.435.000 dari anggaran Rp 2.600.000 — masih sisa Rp 165.000. Kuncinya: daftar belanja ditulis sebelum ke pasar, dan tidak belanja saat lapar. Barang yang tidak ada di daftar, tidak dibeli.',
  },
  {
    title: 'Matikan AC satu jam lebih awal',
    save: 85000,
    body: 'AC adalah penyumbang tagihan listrik terbesar. Mematikan AC satu jam sebelum bangun dan mengganti semua lampu ke LED memangkas tagihan sekitar Rp 85.000 sebulan — cukup untuk menambah setoran dana darurat.',
  },
  {
    title: 'Aturan 24 jam untuk keinginan',
    save: 300000,
    body: 'Barang keinginan di atas Rp 300.000 wajib ditunggu 24 jam sebelum dibeli. Separuh keinginan hilang sendiri keesokan harinya. Bulan ini aturan itu menyelamatkan sekitar Rp 300.000 dari belanja impulsif pakaian dan hobi.',
  },
  {
    title: 'Dana darurat dulu, investasi kemudian',
    save: 0,
    body: 'Dana darurat Keluarga Santoso baru 46% dari target Rp 39.900.000. Sampai target tercapai, setoran Rp 1.300.000 sebulan jalan terus dan investasi tetap Rp 800.000 — jangan dibalik. Investasi tanpa bantalan darurat berakhir dijual rugi saat ada musibah.',
  },
];

export function groupTotal(group) {
  return group.items.reduce((s, i) => s + i.amount, 0);
}

export function budgetTotal() {
  return BUDGET_GROUPS.reduce((s, g) => s + groupTotal(g), 0);
}

export function categoryToGroup(category) {
  for (const g of BUDGET_GROUPS) {
    if (g.items.some((i) => i.label === category)) return g.id;
  }
  return null;
}

export function categoryBudget(category) {
  for (const g of BUDGET_GROUPS) {
    const item = g.items.find((i) => i.label === category);
    if (item) return item.amount;
  }
  return 0;
}

export function spentByCategory(transactions) {
  const out = {};
  for (const t of transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
}

export function spentByGroup(transactions) {
  const out = { kebutuhan: 0, keinginan: 0, tabungan: 0 };
  for (const t of transactions) {
    const g = categoryToGroup(t.category);
    if (g) out[g] += t.amount;
  }
  return out;
}

export function totalSpent(transactions) {
  return transactions.reduce((s, t) => s + t.amount, 0);
}
