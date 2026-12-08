export interface CompanyData {
  meta: {
    name: string
    shortName: string
    tagline: string
    description: string
    thesis: string
    quote: string
    location: string
    email: string
  }
  steps: { index: string; title: string; body: string }[]
  booth: {
    intro: string
    points: { title: string; body: string }[]
  }
  events: {
    types: { label: string; note: string }[]
    considerations: string[]
    note: string
  }
  schemes: Scheme[]
  risks: { risk: string; mitigation: string }[]
  assumptions: string[]
  nextSteps: string[]
}

export interface Scheme {
  id: 'event' | 'cafe' | 'investor'
  label: string
  name: string
  category: string
  tagline: string
  description: string
  fields: string[]
  useCases: string[]
  bring: string[]
}

export type SchemeId = Scheme['id']

export const companyData: CompanyData = {
  meta: {
    name: 'boxtobox',
    shortName: 'boxtobox',
    tagline: 'Photobox self-service untuk cafe dan acara.',
    description:
      'Sesi foto tanpa operator untuk cafe dan acara. Dua lembar cetak instan, file foto lewat QR, bayar pakai QRIS.',
    thesis: 'Foto bagus. Cetak instan. Tanpa operator.',
    quote:
      'Tamu memilih paket di layar sentuh, bayar lewat QRIS, foto, lalu membawa pulang cetakan dan file foto.',
    location: 'Indonesia',
    email: 'halo@boxtobox.id',
  },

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

  booth: {
    intro:
      'Booth ringkas dengan tirai, kamera, layar sentuh, dan printer. Semua alat sudah terpasang, jadi tamu tinggal masuk dan foto.',
    points: [
      {
        title: 'Tanpa operator',
        body: 'Tamu memilih paket, bayar QRIS, lalu foto sendiri. Tidak perlu antre operator.',
      },
      {
        title: 'Cetak di tempat',
        body: 'Dua lembar foto tercetak langsung. File foto bisa diunduh lewat QR.',
      },
      {
        title: 'Bisa dipindah',
        body: 'Booth bisa dibongkar dan dipindah ke cafe lain atau lokasi acara.',
      },
    ],
  },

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
    note: 'Sewa dan bagi hasil menyesuaikan acara. Tidak ada paket tetap; hitungan akhir dibahas dengan tim boxtobox.',
  },

  schemes: [
    {
      id: 'event',
      label: 'A',
      name: 'Sewa booth untuk acara',
      category: 'Acara',
      tagline: 'Booth foto untuk wisuda, konser, bazaar, atau acara kantor.',
      description:
        'Booth disewa untuk acara. Durasi, lokasi, jumlah pengunjung, transportasi, dan pendampingan menyesuaikan kebutuhan. Hitungan sewa dibahas dengan tim.',
      fields: ['Sewa per acara', 'Booth lengkap', 'Pendampingan opsional'],
      useCases: [
        'Spot foto untuk tamu acara',
        'Booth bisa dibawa ke lokasi acara',
        'Hitungan menyesuaikan durasi dan kebutuhan',
      ],
      bring: ['Tanggal dan durasi acara', 'Lokasi dan akses masuk', 'Perkiraan jumlah tamu'],
    },
    {
      id: 'cafe',
      label: 'B',
      name: 'Kerja sama cafe',
      category: 'Cafe',
      tagline: 'Tempat, listrik, dan WiFi. Dapat bagi hasil dari tiap transaksi.',
      description:
        'Cafe menyediakan lokasi, listrik, dan WiFi. boxtobox membuat software, merakit booth, dan mengurus operasional. Cafe menerima bagi hasil dari setiap transaksi, sudah termasuk biaya listrik dan WiFi. Tanpa modal dan tanpa tugas operasional.',
      fields: ['Tanpa modal', 'Tanpa tugas operasional', 'Bagi hasil transaksi'],
      useCases: [
        'Spot foto baru untuk pengunjung',
        'Pendapatan tambahan tanpa modal',
        'Booth bisa dibongkar dan dipindah jika tidak cocok',
      ],
      bring: ['Lokasi', 'Listrik', 'WiFi'],
    },
    {
      id: 'investor',
      label: 'C',
      name: 'Investor',
      category: 'Investor',
      tagline: 'Ikut mendukung booth, terima bagi hasil bulanan.',
      description:
        'Investor ikut mendukung pengadaan atau operasional booth. Nilai kerja sama, porsi, dan bagi hasil disepakati dengan tim. Investor tidak perlu ikut operasional harian.',
      fields: ['Modal kerja', 'Bagi hasil bulanan', 'Investor pasif'],
      useCases: [
        'Ikut mendukung booth di cafe atau acara',
        'Bagi hasil bulanan',
        'Laporan keuangan tiap bulan',
      ],
      bring: ['Modal kerja', 'Kesepakatan porsi', 'Perjanjian tertulis'],
    },
  ],

  risks: [
    {
      risk: 'Booth sepi',
      mitigation: 'Box dibongkar lalu dipindah ke cafe lain atau lokasi acara.',
    },
    {
      risk: 'Alat rusak',
      mitigation: 'Garansi printer dan dana perawatan bulanan.',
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
    'Jumlah pengunjung dan sesi per hari belum terbukti. Hitungan dibuat dengan asumsi konservatif.',
    'Penyusutan alat, pajak, dan biaya payment gateway dihitung terpisah.',
    'Nilai kerja sama investor disepakati dengan tim.',
    'Harga komponen dan jasa masih bisa berubah.',
    'Biaya QRIS mengikuti aturan provider yang dipakai.',
    'Hitungan sewa acara dibahas terpisah dengan tim; durasi, transportasi, dan pendampingan menyesuaikan acara.',
  ],

  nextSteps: [
    'Pilih skema kerja sama dan sepakati bentuk kerja samanya.',
    'Tandatangani perjanjian tertulis.',
    'Cari cafe dan sepakati bagi hasil dengan pemiliknya.',
    'Rakit booth, pasang sistem, lalu uji coba.',
    'Jalankan uji coba, lalu evaluasi hasil dan bagi hasil pertama.',
  ],
}
