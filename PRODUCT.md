# boxtobox — Product Knowledge

Panduan internal: apa yang dijual, bagaimana bisnisnya berjalan, dan bentuk kerja sama. Versi 1 · Desember 2026. Semua angka adalah proyeksi dari asumsi yang bisa diubah, bukan jaminan.

> **Internal only.** Jangan menampilkan angka modal, opex, margin, proyeksi, harga sesi, atau rincian spesifikasi booth di website publik. Website hanya memakai copy kualitatif; hitungan dibahas langsung dengan tim.
>
> **Skema publik:** Acara, Cafe, Investor. Skema mitra bawa kamera dan mitra bawa Pi + monitor tetap internal dan tidak ditampilkan di website.

## 1. Ringkasan

boxtobox adalah photobox self-service yang ditempatkan di dalam cafe atau disewakan untuk acara seperti wisuda dan konser. Tamu memilih paket di layar sentuh, bayar lewat QRIS, foto, lalu langsung mendapat cetakan dan soft file. Tidak perlu operator dan tidak ada uang tunai.

Pihak yang terlibat:

- **Pengelola** membuat software, merakit booth, dan mengurus operasional.
- **Cafe** menyediakan lokasi, listrik, dan WiFi, lalu mendapat bagi hasil 5% per transaksi.
- **Mitra modal** (opsional) membawa barang atau modal, dan menerima bagi hasil bulanan sebagai investor pasif.
- **Penyelenggara acara** menyewa booth untuk acara tertentu; hitungan sewa dan bagi hasil dibahas dengan tim.

## 2. Apa yang dijual

**Produk utama: satu sesi foto self-service.**

- Harga: **Rp35.000 per sesi**.
- Tamu memilih paket dan frame di layar sentuh.
- Hasil: **2 lembar foto tercetak** langsung di tempat, plus **QR code** untuk download soft file.
- Kualitas: kamera Nikon, ring light, dan backdrop, jadi hasilnya jauh di atas foto HP.

Selain ditempatkan di cafe, booth bisa disewa untuk acara. Paket dan hitungan sewa belum ditetapkan; angkanya dihitung per acara bersama tim.

**Nilai untuk tiap pihak**

| Pihak | Yang didapat |
| --- | --- |
| Tamu cafe | Foto berkualitas, cetak instan, tanpa antre operator, bayar praktis lewat QRIS |
| Cafe | Atraksi tambahan untuk pengunjung, tanpa modal, plus 5% dari tiap transaksi |
| Mitra modal | Bagi hasil bulanan tanpa ikut mengurus operasional harian |
| Penyelenggara acara | Booth foto lengkap untuk tamu acara, dengan hitungan sewa per acara |

**Target pasar utama:** pengunjung cafe usia muda, plus penyelenggara acara seperti wisuda, konser, bazaar, dan acara kantor.

*Catatan: jenis paket dan pilihan frame belum dirinci di materi saat ini. Daftar paket, harga tiap paket, dan desain frame perlu ditetapkan sebelum launching.*

## 3. Spesifikasi booth

- **Ukuran:** 1,5 × 1 × 2 m, dengan tirai blackout di rel melingkar agar cahaya di dalam konsisten.
- **Modul kamera (tebal ±40 cm):** kamera Nikon, ring light, layar sentuh, tombol, slot hasil print.
- **Kabinet:** printer Epson L8050 dan Raspberry Pi.
- **Pencahayaan:** ring light dan dua panel LED.
- **Garansi:** printer 2 tahun.
- **Mobilitas:** box bisa dibongkar dan dipindah ke cafe lain atau lokasi acara.

## 4. Alur transaksi (6 langkah)

1. **Pilih paket.** Tamu memilih paket dan frame di layar sentuh.
2. **Bayar QRIS.** Scan dengan e-wallet atau m-banking apa saja.
3. **Konfirmasi otomatis.** Sistem menerima notifikasi lunas, sesi langsung terbuka.
4. **Sesi foto.** Hitung mundur, kamera menjepret sesuai settingan sistem.
5. **Cetak + QR.** Dua lembar foto tercetak, QR untuk download soft file.
6. **Tercatat.** Transaksi masuk otomatis ke dashboard yang bisa dilihat pengelola dan mitra.

Semua pembayaran non-tunai, jadi angka penjualan bisa dicek kapan saja.

## 5. Model bisnis

**Sumber pendapatan:** penjualan sesi foto Rp35.000 per transaksi, ditambah sewa booth untuk acara. Satu booth menghasilkan satu aliran pendapatan per lokasi; booth yang sama bisa dipindah ke cafe lain atau dibawa ke acara.

**Unit economics per sesi**

| Komponen | Jumlah |
| --- | --- |
| Harga per sesi | Rp35.000 |
| Bagi hasil cafe 5% | −Rp1.750 |
| Kertas + tinta (2 lembar) | −Rp2.150 |
| Biaya tetap per sesi* | −Rp680 |
| **Laba per sesi** | **Rp30.420** (margin ±87%) |

*Server VPS + perawatan Rp305 rb/bulan ÷ 450 sesi. Listrik dan internet ditanggung cafe. Biaya QRIS dihitung Rp0 karena aturan BI sejak 1 Okt 2026 (MDR 0% untuk transaksi sampai Rp100 ribu); biaya layanan payment gateway tetap perlu dicek.

**Modal awal: ±Rp37,6 juta** (sudah termasuk dana tak terduga 10%)

| Kategori | Biaya |
| --- | --- |
| Kamera Nikon + lensa + dummy battery | Rp10,30 jt |
| Rangka & box | Rp7,34 jt |
| Raspberry Pi + monitor sentuh | Rp5,79 jt |
| Printer Epson L8050 + tinta + kertas | Rp5,66 jt |
| Lain-lain + dana tak terduga | Rp3,72 jt |
| Jaringan & listrik | Rp1,69 jt |
| Pencahayaan | Rp1,57 jt |
| Tirai | Rp1,57 jt |

Rincian 31 item ada di spreadsheet anggaran. Sebagian harga sudah dicek di toko online, sebagian masih perkiraan (ongkos tukang, tirai, UPS).

**Biaya operasional bulanan (skenario moderat): Rp2,06 jt**

| Biaya | Per bulan |
| --- | --- |
| Kertas foto + tinta | Rp966.000 |
| Bagi hasil cafe 5% | Rp787.500 |
| Perawatan & cadangan | Rp200.000 |
| Server (VPS) | Rp105.000 |
| Biaya QRIS | Rp0 |
| **Total** | **Rp2.059.000** |

**Proyeksi laba bersih per bulan**

| Skenario | Sesi/hari | Laba bersih/bulan | Balik modal |
| --- | --- | --- | --- |
| Pesimis | 8 | Rp7,2 jt | 5,3 bulan |
| Moderat | 15 | Rp13,7 jt | 2,7 bulan |
| Optimis | 25 | Rp23,0 jt | 1,6 bulan |

Asumsi moderat: 15 sesi/hari × Rp35.000 × 30 hari = pendapatan kotor Rp15,75 jt/bulan. Biaya tetap murni hanya ±Rp305 rb/bulan, sehingga risiko rugi bulanan kecil.

## 6. Bentuk kerja sama

### A. Kerja sama dengan cafe

- Cafe menyediakan tempat, listrik, dan WiFi.
- Cafe menerima **5% dari setiap transaksi**, sudah termasuk biaya listrik dan WiFi.
- Tanpa modal dari cafe, tanpa tugas operasional.
- Dituangkan dalam kontrak tertulis: besaran bagi hasil, durasi, dan kebijakan jika cafe berubah.

### B. Kerja sama modal dengan mitra

Laba bersih dipotong dulu **fee pengelola 15%** (untuk yang membuat software dan mengurus booth). Sisanya dibagi sesuai **porsi modal**. Nilai barang dari mitra disepakati dengan harga pasar. Mitra tidak perlu ikut operasional harian.

| Skenario moderat (15 sesi/hari) | 1: Modal 100% pengelola | 2: Mitra bawa kamera | 3: Mitra bawa Pi + monitor |
| --- | --- | --- | --- |
| Modal pengelola | Rp37,6 jt | Rp27,3 jt | Rp32,0 jt |
| Modal mitra | – | Rp10,3 jt | Rp5,6 jt |
| Porsi modal | 100 : 0 | 72,6 : 27,4 | 85 : 15 |
| Bagian pengelola/bulan | Rp13,7 jt | Rp10,5 jt | Rp11,9 jt |
| Bagian mitra/bulan | – | Rp3,2 jt | Rp1,7 jt |
| Balik modal mitra | – | 3,2 bulan | 3,2 bulan |

**Bagian mitra per bulan di tiap skenario permintaan**

| Skema | Pesimis (8 sesi) | Moderat (15 sesi) | Optimis (25 sesi) |
| --- | --- | --- | --- |
| 2: bawa kamera (Rp10,3 jt) | Rp1,67 jt | Rp3,18 jt | Rp5,36 jt |
| 3: bawa Pi + monitor (Rp5,6 jt) | Rp0,91 jt | Rp1,75 jt | Rp2,93 jt |
| Balik modal mitra | 6,2 bulan | 3,2 bulan | 1,9 bulan |

Di skenario moderat, dalam 12 bulan mitra menerima sekitar Rp38,2 jt (skema 2) atau Rp20,9 jt (skema 3). Balik modal mitra sama di kedua skema karena bagiannya sebanding dengan nilai barang; yang berbeda hanya besar uang bulanannya.

## 7. Transparansi dan risiko

**Transparansi**

- Semua pembayaran lewat QRIS dan tercatat otomatis.
- Dashboard bisa diakses pengelola dan mitra kapan saja.
- Laporan keuangan dan bagi hasil dikirim tiap bulan.
- Perjanjian kerja sama tertulis dan bermaterai.

**Risiko dan mitigasi**

| Risiko | Cara mengatasi |
| --- | --- |
| Booth sepi | Box dibongkar dan dipindah ke cafe lain |
| Alat rusak | Garansi printer 2 tahun, dana perawatan Rp200 rb/bulan |
| Masalah teknis | Sistem memantau kamera dan printer, notifikasi ke HP |
| Kebijakan cafe berubah | Kontrak tertulis, termasuk bagi hasil dan durasi |

**Poin yang wajib masuk perjanjian:** nilai barang, siapa menanggung kerusakan, aturan jika salah satu pihak keluar, kepemilikan software, dan jadwal bagi hasil.

## 8. Asumsi yang perlu dicek

- **Volume 15 sesi/hari belum divalidasi.** Pakai skenario pesimis (8 sesi) sebagai angka dasar saat bicara dengan calon mitra.
- **Belum ada** penyusutan atau biaya ganti alat (kamera, printer), pajak, dan biaya payment gateway.
- **Pi + monitor:** Rp5,79 jt di rincian modal, tetapi Rp5,6 jt di skema kerja sama. Samakan angkanya.
- **Harga estimasi** (tukang, tirai, UPS) perlu diperbarui setelah ada penawaran.
- **Biaya QRIS Rp0** bergantung pada aturan MDR dan provider yang dipakai.

## 9. Cara menjelaskan boxtobox (talking points)

**Ke cafe**

- Atraksi baru untuk pengunjung muda, tanpa modal dan tanpa kerja tambahan.
- Dapat 5% dari tiap transaksi, dan semua angka bisa dicek di dashboard.
- Booth tidak memakan banyak ruang dan bisa dipindah jika tidak cocok.

**Ke calon mitra modal**

- Investor pasif: tidak perlu mengurus operasional harian.
- Biaya tetap kecil (±Rp305 rb/bulan), jadi risiko rugi bulanan rendah.
- Bagian dihitung dari nilai barang yang dibawa dan dibayar tiap bulan, lengkap dengan laporan.
- Katakan jujur: angka adalah proyeksi, dan asumsi bisa diubah bersama di spreadsheet.

**Ke tamu**

- Foto kualitas kamera, langsung tercetak dalam dua lembar, plus soft file lewat QR.
- Bayar cukup scan QRIS.

## 10. Langkah berikutnya

1. Pilih skema kerja sama dan sepakati nilai barang.
2. Tanda tangan perjanjian tertulis.
3. Cari cafe dan sepakati bagi hasil dengan pemiliknya.
4. Rakit box, pasang sistem, uji coba.
5. Jalan satu bulan, lalu evaluasi angka dan bagi hasil pertama.
