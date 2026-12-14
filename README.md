# DompetKita — Anggaran Rumah Tangga Keluarga Santoso

Situs anggaran rumah tangga yang berjalan penuh di peramban dari file statis,
tanpa satu pun permintaan jaringan. Dibangun untuk bounty Make.fun
"Make the best household budget site" (best-household-budget-site-20261126-1457).

## Yang ada di situs ini

- **Beranda (Dashboard)** — ringkasan November 2026: penghasilan, terpakai,
  sisa, progres anggaran 50/30/20, enam pos pengeluaran terbesar, transaksi
  terbaru, dan progres dana darurat.
- **Kalkulator anggaran** — masukkan penghasilan, atur pembagian 50/30/20
  (persen per kelompok dan nominal tiap pos bisa diubah), total dan selisih
  terhitung langsung, bisa disimpan di peramban.
- **Pelacak pengeluaran** — tambah dan hapus transaksi, saring per kategori,
  cari berdasarkan teks, donat per kelompok dan batang per kategori vs anggaran.
  Semua tersimpan di localStorage.
- **Kalkulator tabungan & dana darurat** — target dana darurat dari kebutuhan
  bulanan × jumlah bulan, tanggal tercapai dari setoran bulanan, plus kalkulator
  tujuan bebas (liburan, DP, dan lain-lain).
- **Tips hemat keluarga** — enam kebiasaan dengan rupiah yang dihemat, plus
  kalkulator kopi (biaya ngopi setahun: di luar vs dari rumah).

Semua kontrol berfungsi: tidak ada tombol pajangan, tidak ada placeholder.

## Contoh rumah tangga (semua angka konsisten)

**Keluarga Santoso, Bandung — 4 orang** (Budi & Sari, anak 10 dan 7 tahun),
bulan November 2026.

- Penghasilan: **Rp 13.300.000/bulan** — gaji Budi Rp 9.000.000 +
  gaji Sari (guru + les privat) Rp 4.300.000.
- Anggaran 50/30/20: Kebutuhan Rp 6.650.000 (dapur 2.600.000, sewa 1.800.000,
  listrik & air 600.000, transport 850.000, internet & pulsa 300.000, sekolah
  & les 500.000); Keinginan Rp 3.990.000 (makan di luar 950.000, hiburan
  500.000, pakaian 650.000, liburan 850.000, hobi & olahraga 540.000, jajan
  anak 500.000); Tabungan & cicilan Rp 2.660.000 (dana darurat 1.300.000,
  investasi 800.000, cicilan motor 560.000).
- Terpakai 1–25 November: **Rp 9.449.000** (19 transaksi tercatat), sisa
  **Rp 3.851.000** untuk 5 hari terakhir bulan ini.
- Dana darurat: target Rp 39.900.000 (6 × kebutuhan), terkumpul Rp 18.450.000
  (46%), setoran Rp 1.300.000/bulan → tercapai sekitar April 2028 (17 bulan).
- Liburan Yogyakarta: target Rp 6.000.000, terkumpul Rp 2.550.000, setor
  Rp 850.000/bulan → tercapai sekitar April 2027 (5 bulan).

Angka-angka ini hidup di satu tempat (`app/data.js`) dan dipakai semua halaman,
jadi dashboard, kalkulator, pelacak, dan tips tidak pernah bertentangan.

## Cara menjalankan

```sh
node serve.ts          # lalu buka http://localhost:8080
```

Atau sajikan folder `app/` dengan server statis apa pun. Buka
`app/index.html` di Chrome desktop maupun ponsel — situs bekerja tanpa jaringan.

## Cara kerja program (main.ts)

`main.ts` (Node 22, standard library saja) menyalin `app/` dan `screenshots/`
ke direktori output (`/output`, atau `$MAKEFUN_OUTPUT_DIR` di luar grader)
dan menulis `dossier.json` dengan `buildDossier` dari
`vendor/makefun-frontend.ts` (salinan kit, tidak diubah):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Dua kali jalan menghasilkan byte yang identik (diverifikasi dengan sha256).

## Struktur

```
main.ts                  program penyerahan (menyalin app/ + screenshots/, menulis dossier.json)
serve.ts                 server statis kecil untuk pengembangan lokal
shots.json               daftar tampilan yang diabadikan di screenshots/
app/
  index.html             kerangka halaman + navigasi
  style.css              seluruh gaya (tanpa font/gambar eksternal)
  main.js                router hash + pengikat halaman
  data.js                SATU sumber angka contoh (penghasilan, anggaran, transaksi, tujuan, tips)
  format.js              format rupiah, tanggal, dan persen
  charts.js              grafik batang & donat SVG murni (tanpa library)
  store.js               localStorage untuk transaksi & anggaran kustom
  dashboard.js           tampilan beranda
  budget.js              kalkulator anggaran 50/30/20
  tracker.js             pelacak pengeluaran (tambah/hapus/saring/cari)
  savings.js             kalkulator dana darurat & tujuan tabungan
  tips.js                tips hemat + kalkulator kopi
vendor/
  makefun-frontend.ts    library dossier dari kit (tidak diubah)
screenshots/            4 render asli situs di Chrome headless
```

## Screenshot

1. `1-dashboard.jpg` — dashboard desktop 1280×800
2. `2-anggaran.jpg` — kalkulator anggaran desktop 1280×800
3. `3-pengeluaran.jpg` — pelacak pengeluaran desktop 1280×800
4. `4-tabungan-phone.jpg` — kalkulator tabungan di ponsel 390×844

Diambil dari kode situs sendiri di Chrome headless (lihat `shots.json`).

## Verifikasi (QA)

Diuji di Chrome headless (Chrome for Testing 159) dengan Playwright, 26 Nov 2026:

- `main.ts` dijalankan 2× — seluruh output byte-identik (sha256 diverifikasi).
- 22/22 tes interaksi lolos: dashboard menampilkan angka contoh dengan benar;
  kalkulator anggaran menghitung ulang saat penghasilan diubah ke Rp 15.000.000
  (50/30/20 → Rp 7.500.000 / Rp 4.500.000 / Rp 3.000.000); pelacak menambah
  transaksi (total Rp 9.449.000 → Rp 9.549.000), menghapusnya kembali,
  menyaring "Hiburan" (2 transaksi) dan mencari "bioskop" (1 transaksi);
  kalkulator dana darurat menghasilkan April 2028, liburan April 2027;
  kalkulator kopi menghasilkan Rp 4.680.000/tahun di luar vs hemat Rp 3.900.000
  dari rumah. Reset mengembalikan contoh awal.
- 35 request jaringan tercatat selama pengujian — semuanya ke localhost,
  tidak ada yang ke luar. Tidak ada console error maupun page error.
- 4 screenshot terverifikasi sebagai render asli kode situs (1280×800 ×3 dan
  390×844 ×1, masing-masing di bawah 256 KiB) dan diperiksa secara visual.

## Tes unit

```sh
npm test
```

Tes deterministik (test runner bawaan Node, tanpa dependensi): `tests/format-data.test.mjs` — format rupiah/persen/tanggal Indonesia termasuk kasus tepi (nol, negatif, bukan angka, pembagi nol), serta invarian data contoh (total anggaran sama dengan penghasilan, pembagian tepat 50/30/20, agregasi pengeluaran per kategori/grup yang saling konsisten); `tests/charts.test.mjs` — skala dan warna melewati-anggaran grafik batang, donat termasuk total nol, dan escape HTML pada label grafik.

## Lisensi

MIT — lihat `LICENSE`.
