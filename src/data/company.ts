export interface CompanyData {
  meta: {
    name: string
    shortName: string
    tagline: string
    description: string
    thesis: string
    quote: string
    price: string
    location: string
    email: string
  }
  stats: { value: string; label: string }[]
  steps: { index: string; title: string; body: string }[]
  booth: { label: string; value: string }[]
  events: {
    types: { label: string; note: string }[]
    considerations: string[]
    note: string
  }
  unitEconomics: {
    label: string
    value: string
    note?: string
    tone?: 'deduction' | 'total'
  }[]
  scenarios: {
    name: string
    sessions: string
    profit: string
    payback: string
    featured?: boolean
  }[]
  capital: {
    total: string
    rows: { label: string; value: string }[]
  }
  opex: {
    total: string
    rows: { label: string; value: string }[]
  }
  schemes: Scheme[]
  risks: { risk: string; mitigation: string }[]
  assumptions: string[]
  nextSteps: string[]
}

export interface Scheme {
  id: 'cafe' | 'mitra-kamera' | 'mitra-pi-monitor'
  label: string
  name: string
  category: string
  tagline: string
  description: string
  fields: string[]
  useCases: string[]
  facts: { label: string; value: string }[]
  investment: string
  monthly: string
  payback: string
  scenarioMonthly: { scenario: string; value: string }[]
}

export type SchemeId = Scheme['id']

export const companyData: CompanyData = {
  meta: {
    name: 'boxtobox',
    shortName: 'boxtobox',
    tagline: 'Photobox self-service untuk cafe dan acara.',
    description:
      'Sesi foto tanpa operator dengan kamera Nikon untuk cafe dan acara. Dua lembar cetak instan, file foto lewat QR, bayar pakai QRIS.',
    thesis: 'Foto bagus. Cetak instan. Tanpa operator.',
    quote:
      'Tamu memilih paket di layar sentuh, bayar lewat QRIS, foto, lalu membawa pulang cetakan dan file foto.',
    price: 'Rp35.000',
    location: 'Indonesia',
    email: 'halo@boxtobox.id',
  },

  stats: [
    { value: '2 lembar', label: 'cetak instan' },
    { value: '±87%', label: 'margin per sesi' },
    { value: '5%', label: 'bagi hasil cafe' },
    { value: '2 tahun', label: 'garansi printer' },
  ],

  steps: [
    {
      index: '01',
      title: 'Pilih paket',
      body: 'Tamu memilih paket dan frame di layar sentuh.',
    },
    {
      index: '02',
      title: 'Bayar QRIS',
      body: 'Scan pakai e-wallet atau m-banking.',
    },
    {
      index: '03',
      title: 'Konfirmasi otomatis',
      body: 'Sistem menerima notifikasi lunas, sesi langsung terbuka.',
    },
    {
      index: '04',
      title: 'Sesi foto',
      body: 'Hitung mundur, lalu kamera memotret otomatis.',
    },
    {
      index: '05',
      title: 'Cetak + QR',
      body: 'Dua lembar foto tercetak, QR untuk mengunduh file foto.',
    },
    {
      index: '06',
      title: 'Tercatat',
      body: 'Transaksi tercatat otomatis di dashboard, bisa dilihat pengelola dan mitra.',
    },
  ],

  booth: [
    { label: 'Ukuran', value: '1,5 × 1 × 2 m' },
    { label: 'Modul kamera', value: 'Tebal ±40 cm' },
    { label: 'Kamera', value: 'Nikon dan ring light' },
    { label: 'Layar', value: 'Sentuh' },
    { label: 'Printer', value: 'Epson L8050' },
    { label: 'Komputer', value: 'Raspberry Pi' },
    { label: 'Pencahayaan', value: 'Ring light dan 2 panel LED' },
    { label: 'Tirai', value: 'Blackout di rel melingkar' },
    { label: 'Garansi printer', value: '2 tahun' },
    { label: 'Mobilitas', value: 'Bisa dibongkar dan dipindah' },
  ],

  events: {
    types: [
      { label: 'Wisuda', note: 'Sesi cepat untuk ramai pengunjung.' },
      { label: 'Konser', note: 'Booth foto di area acara.' },
      { label: 'Bazaar', note: 'Atraksi tambahan di stan.' },
      { label: 'Acara kantor', note: 'Gathering, launching, atau perayaan.' },
    ],
    considerations: [
      'Durasi dan tanggal acara',
      'Perkiraan jumlah pengunjung',
      'Lokasi, listrik, dan akses masuk',
      'Kebutuhan pendampingan dan transportasi',
    ],
    note: 'Sewa dan bagi hasil menyesuaikan acara. Tidak ada paket tetap; angka akhir dihitung dengan tim boxtobox.',
  },

  unitEconomics: [
    { label: 'Harga per sesi', value: 'Rp35.000' },
    { label: 'Bagi hasil cafe 5%', value: '−Rp1.750', tone: 'deduction' },
    { label: 'Kertas dan tinta (2 lembar)', value: '−Rp2.150', tone: 'deduction' },
    {
      label: 'Biaya tetap per sesi',
      value: '−Rp680',
      note: 'Server VPS dan perawatan',
      tone: 'deduction',
    },
    {
      label: 'Laba per sesi',
      value: 'Rp30.420',
      note: 'Margin ±87%',
      tone: 'total',
    },
  ],

  scenarios: [
    {
      name: 'Pesimis',
      sessions: '8 sesi per hari',
      profit: 'Rp7,2 jt',
      payback: '5,3 bulan',
    },
    {
      name: 'Moderat',
      sessions: '15 sesi per hari',
      profit: 'Rp13,7 jt',
      payback: '2,7 bulan',
      featured: true,
    },
    {
      name: 'Optimis',
      sessions: '25 sesi per hari',
      profit: 'Rp23,0 jt',
      payback: '1,6 bulan',
    },
  ],

  capital: {
    total: '±Rp37,6 jt',
    rows: [
      { label: 'Kamera Nikon, lensa, dan dummy battery', value: 'Rp10,30 jt' },
      { label: 'Rangka dan box', value: 'Rp7,34 jt' },
      { label: 'Raspberry Pi dan monitor sentuh', value: 'Rp5,79 jt' },
      { label: 'Printer Epson L8050, tinta, dan kertas', value: 'Rp5,66 jt' },
      { label: 'Lain-lain dan dana tak terduga', value: 'Rp3,72 jt' },
      { label: 'Jaringan dan listrik', value: 'Rp1,69 jt' },
      { label: 'Pencahayaan', value: 'Rp1,57 jt' },
      { label: 'Tirai', value: 'Rp1,57 jt' },
    ],
  },

  opex: {
    total: 'Rp2.059.000',
    rows: [
      { label: 'Kertas foto dan tinta', value: 'Rp966.000' },
      { label: 'Bagi hasil cafe 5%', value: 'Rp787.500' },
      { label: 'Perawatan dan cadangan', value: 'Rp200.000' },
      { label: 'Server (VPS)', value: 'Rp105.000' },
      { label: 'Biaya QRIS', value: 'Rp0' },
    ],
  },

  schemes: [
    {
      id: 'cafe',
      label: 'A',
      name: 'Kerja sama cafe',
      category: 'Cafe',
      tagline: 'Tempat, listrik, dan WiFi. Dapat 5% dari tiap transaksi.',
      description:
        'Cafe menyediakan lokasi, listrik, dan WiFi. boxtobox membuat software, merakit booth, dan mengurus operasional. Cafe menerima 5% dari setiap transaksi, sudah termasuk biaya listrik dan WiFi. Tanpa modal dan tanpa tugas operasional.',
      fields: ['Tanpa modal', 'Tanpa tugas operasional', 'Bagi hasil 5%'],
      useCases: [
        'Spot foto baru untuk pengunjung',
        'Pendapatan tambahan tanpa modal',
        'Booth bisa dibongkar dan dipindah jika tidak cocok',
      ],
      facts: [
        { label: 'Bagi hasil', value: '5% per transaksi' },
        { label: 'Modal cafe', value: 'Rp0' },
        { label: 'Operasional', value: 'Ditanggung pengelola' },
        { label: 'Perjanjian', value: 'Tertulis, bermaterai' },
      ],
      investment: 'Rp0',
      monthly: '5% per transaksi',
      payback: 'Langsung',
      scenarioMonthly: [],
    },
    {
      id: 'mitra-kamera',
      label: 'B',
      name: 'Mitra bawa kamera',
      category: 'Mitra modal',
      tagline: 'Bawa kamera Nikon senilai Rp10,3 jt. Terima bagi hasil bulanan.',
      description:
        'Mitra membawa kamera Nikon, lensa, dan dummy battery. Nilai barang disepakati dengan harga pasar. Laba bersih dipotong biaya pengelola 15% lebih dulu, lalu sisanya dibagi sesuai porsi modal.',
      fields: ['Modal barang', 'Bagi hasil bulanan', 'Investor pasif'],
      useCases: [
        'Perkiraan bagian Rp3,18 jt per bulan pada skenario moderat',
        'Balik modal ±3,2 bulan',
        'Laporan keuangan tiap bulan',
      ],
      facts: [
        { label: 'Nilai barang', value: 'Rp10,3 jt' },
        { label: 'Porsi modal', value: '27,4%' },
        { label: 'Bagian per bulan', value: 'Rp3,18 jt' },
        { label: 'Balik modal', value: '3,2 bulan' },
      ],
      investment: 'Rp10,3 jt',
      monthly: 'Rp3,18 jt',
      payback: '3,2 bulan',
      scenarioMonthly: [
        { scenario: 'Pesimis · 8 sesi', value: 'Rp1,67 jt' },
        { scenario: 'Moderat · 15 sesi', value: 'Rp3,18 jt' },
        { scenario: 'Optimis · 25 sesi', value: 'Rp5,36 jt' },
      ],
    },
    {
      id: 'mitra-pi-monitor',
      label: 'C',
      name: 'Mitra bawa Pi dan monitor',
      category: 'Mitra modal',
      tagline: 'Bawa Raspberry Pi dan monitor sentuh senilai Rp5,6 jt.',
      description:
        'Mitra membawa Raspberry Pi dan monitor sentuh. Nilai barang disepakati dengan harga pasar. Laba bersih dipotong biaya pengelola 15% lebih dulu, lalu sisanya dibagi sesuai porsi modal.',
      fields: ['Modal barang', 'Bagi hasil bulanan', 'Investor pasif'],
      useCases: [
        'Perkiraan bagian Rp1,75 jt per bulan pada skenario moderat',
        'Balik modal ±3,2 bulan',
        'Laporan keuangan tiap bulan',
      ],
      facts: [
        { label: 'Nilai barang', value: 'Rp5,6 jt' },
        { label: 'Porsi modal', value: '15%' },
        { label: 'Bagian per bulan', value: 'Rp1,75 jt' },
        { label: 'Balik modal', value: '3,2 bulan' },
      ],
      investment: 'Rp5,6 jt',
      monthly: 'Rp1,75 jt',
      payback: '3,2 bulan',
      scenarioMonthly: [
        { scenario: 'Pesimis · 8 sesi', value: 'Rp0,91 jt' },
        { scenario: 'Moderat · 15 sesi', value: 'Rp1,75 jt' },
        { scenario: 'Optimis · 25 sesi', value: 'Rp2,93 jt' },
      ],
    },
  ],

  risks: [
    {
      risk: 'Booth sepi',
      mitigation: 'Box dibongkar lalu dipindah ke cafe lain atau lokasi acara.',
    },
    {
      risk: 'Alat rusak',
      mitigation: 'Garansi printer 2 tahun dan dana perawatan Rp200 ribu per bulan.',
    },
    {
      risk: 'Masalah teknis',
      mitigation: 'Sistem memantau kamera dan printer, lalu mengirim notifikasi ke HP.',
    },
    {
      risk: 'Kebijakan cafe berubah',
      mitigation: 'Perjanjian tertulis, termasuk bagi hasil dan durasi.',
    },
  ],

  assumptions: [
    'Angka 15 sesi per hari belum terbukti. Pakai skenario pesimis (8 sesi) saat bicara dengan calon mitra.',
    'Belum termasuk penyusutan atau biaya ganti alat (kamera, printer), pajak, dan biaya payment gateway.',
    'Nilai Raspberry Pi dan monitor tercatat Rp5,79 jt di rincian modal dan Rp5,6 jt di skema kerja sama. Angka ini perlu disamakan.',
    'Harga tukang, tirai, dan UPS masih perkiraan. Perbarui setelah ada penawaran.',
    'Biaya QRIS Rp0 masih bergantung pada aturan MDR dan provider yang dipakai.',
    'Hitungan sewa acara belum masuk unit economics di halaman ini. Durasi, transportasi, dan pendampingan dihitung terpisah dengan tim.',
  ],

  nextSteps: [
    'Pilih skema kerja sama dan sepakati nilai barang.',
    'Tandatangani perjanjian tertulis.',
    'Cari cafe dan sepakati bagi hasil dengan pemiliknya.',
    'Rakit box, pasang sistem, lalu uji coba.',
    'Jalankan satu bulan, lalu evaluasi angka dan bagi hasil pertama.',
  ],
}
