# Dossier — DompetKita

Entri untuk bounty Make.fun **"Make the best household budget site"**
(`best-household-budget-site-20261126-1457`).

## Apa yang dibangun

DompetKita adalah situs anggaran rumah tangga berbahasa Indonesia yang berjalan
penuh dari file statis (`app/`), tanpa build step dan tanpa satu pun permintaan
jaringan. Lima halaman, semuanya dicapai lewat link di navigasi atas dan bawah:

1. **Beranda (`#/`)** — ringkasan bulan berjalan: penghasilan, terpakai, sisa,
   progres 50/30/20, enam pos pengeluaran terbesar (grafik batang vs anggaran),
   lima transaksi terbaru, progres dana darurat.
2. **Kalkulator anggaran (`#/anggaran`)** — penghasilan dan pembagian 50/30/20
   bisa diubah (persen per kelompok, nominal tiap pos); total, persen, dan
   selisih terhitung langsung; anggaran bisa disimpan di peramban.
3. **Pelacak pengeluaran (`#/pengeluaran`)** — 19 transaksi contoh November 2026;
   tambah/hapus transaksi, saring per kategori, cari teks, donat per kelompok,
   batang per kategori vs anggaran. Tersimpan di localStorage.
4. **Kalkulator tabungan (`#/tabungan`)** — dua tujuan (dana darurat, liburan)
   dengan progres; kalkulator dana darurat (kebutuhan × bulan, terkumpul,
   setoran → tanggal tercapai); kalkulator tujuan bebas.
5. **Tips hemat (`#/tips`)** — enam kebiasaan dengan rupiah yang dihemat dan
   kalkulator kopi (biaya setahun di luar vs dari rumah).

## Asumsi angka contoh

Satu keluarga contoh dipakai di seluruh situs, dan semua angkanya konsisten
karena berasal dari satu sumber (`app/data.js`):

- **Keluarga Santoso, Bandung, 4 orang** (Budi & Sari, anak 10 dan 7 tahun).
  Dipilih keluarga menengah Indonesia agar angkanya terasa nyata: sewa rumah
  kontrakan, motor sebagai kendaraan utama, SPP sekolah, les privat sebagai
  penghasilan kedua.
- **Penghasilan Rp 13.300.000/bulan**: Budi Rp 9.000.000 (karyawan swasta),
  Sari Rp 4.300.000 (guru honorer + les privat). Sekitar 1,7× UMR Bandung —
  cukup untuk menabung 20% tanpa hidup pas-pasan.
- **Anggaran 50/30/20** dari Rp 13.300.000: Kebutuhan Rp 6.650.000, Keinginan
  Rp 3.990.000, Tabungan & cicilan Rp 2.660.000. Jumlah ketiga kelompok sama
  dengan penghasilan (tidak ada rupiah yang tidak punya tugas).
- **Transaksi 1–25 November 2026** (19 transaksi, total Rp 9.449.000) dihitung
  per kategori dan per kelompok agar cocok dengan anggaran: dapur Rp 2.435.000
  dari Rp 2.600.000, sewa lunas Rp 1.800.000, dana darurat + investasi +
  cicilan sudah dibayar penuh Rp 2.660.000. Sisa Rp 3.851.000 untuk 5 hari
  terakhir bulan ini — realistis untuk belanja dapur dan bensin akhir bulan.
- **Dana darurat Rp 39.900.000** = 6 bulan kebutuhan (6 × Rp 6.650.000).
  Terkumpul Rp 18.450.000 (46%); setoran Rp 1.300.000/bulan menyisakan
  Rp 21.450.000 → 17 bulan lagi (April 2028).
- **Liburan Yogyakarta Rp 6.000.000** (kereta + 3 malam + makan, 4 orang).
  Terkumpul Rp 2.550.000; setor Rp 850.000/bulan → 5 bulan lagi (April 2027).
- **Tips hemat** memakai angka dari anggaran yang sama: makan di luar 4×
  sebulan ≈ Rp 180.000 sekali; kopi Rp 18.000 × 22 hari kerja; belanja dapur
  menyisakan Rp 165.000 dari anggaran. Total potensi hemat lima kebiasaan:
  Rp 1.666.000/bulan.

## Cara run

```sh
node serve.ts            # http://localhost:8080
```

atau sajikan `app/` dengan server statis apa pun, lalu buka `app/index.html`.
Tidak ada dependensi, tidak ada build step, tidak ada jaringan.

## Cara membuat dossier penyerahan

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` menyalin `app/` dan `screenshots/` ke output dan menulis
`dossier.json` dengan `buildDossier` dari `vendor/makefun-frontend.ts`.
Dua kali jalan menghasilkan byte identik (sha256 diverifikasi saat QA).

## Screenshot

Diambil dari kode situs sendiri di Chrome headless (lihat `shots.json`):

| File | Tampilan | Ukuran |
| --- | --- | --- |
| `1-dashboard.jpg` | Beranda | 1280×800 |
| `2-anggaran.jpg` | Kalkulator anggaran | 1280×800 |
| `3-pengeluaran.jpg` | Pelacak pengeluaran | 1280×800 |
| `4-tabungan-phone.jpg` | Kalkulator tabungan | 390×844 (ponsel) |

## Desain

Palet hijau daun + krem hangat + kuning kunyit; judul serif (Georgia), isi
font sistem. Grafik batang dan donat digambar sebagai SVG murni dari data
yang sama dengan tabel — tidak ada library, tidak ada gambar eksternal.
Layout satu kolom di ponsel (≤760px), navigasi tetap terlihat, semua kontrol
tetap bisa dipakai dengan jempol.
