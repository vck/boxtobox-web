import { Link } from 'react-router-dom'
import BrandMark from '../components/BrandMark'
import { Reveal, SectionLabel } from '../components/Reveal'
import { companyData } from '../data/company'
import { usePageMeta } from '../hooks/usePageMeta'

const principles = [
  {
    index: '01',
    title: 'Tanpa operator',
    body: 'Tamu memilih paket, bayar QRIS, dan foto sendiri. Tidak ada antre operator dan tidak ada uang tunai.',
  },
  {
    index: '02',
    title: 'Semua tercatat',
    body: 'Pembayaran non-tunai masuk otomatis ke dashboard. Pengelola dan mitra bisa melihat angka kapan saja.',
  },
  {
    index: '03',
    title: 'Bisa dipindah',
    body: 'Box bisa dibongkar dan dipindah ke cafe lain atau dibawa ke acara. Risiko lokasi tidak mengunci modal.',
  },
]

const transparency = [
  {
    title: 'Pembayaran QRIS',
    body: 'Semua transaksi non-tunai dan tercatat otomatis, baik di cafe maupun acara.',
  },
  {
    title: 'Dashboard',
    body: 'Pengelola dan mitra bisa melihat angka kapan saja.',
  },
  {
    title: 'Laporan bulanan',
    body: 'Laporan keuangan dan bagi hasil dikirim tiap bulan.',
  },
  {
    title: 'Kontrak tertulis',
    body: 'Perjanjian kerja sama tertulis dan bermaterai.',
  },
]

const markNotes = [
  {
    title: 'Kotak',
    body: 'Booth adalah kotak yang bisa dibongkar dan dipindah.',
  },
  {
    title: 'Lensa',
    body: 'Kamera, ring light, dan layar ada di modul yang sama.',
  },
  {
    title: 'Titik hijau',
    body: 'Momen yang tercetak dan file foto lewat QR.',
  },
]

export default function AboutPage() {
  const { meta, risks, assumptions, nextSteps } = companyData

  usePageMeta({
    title: 'Tentang · boxtobox',
    description:
      'boxtobox adalah photobox self-service di dalam cafe. Tanpa operator, semua tercatat, dan booth bisa dipindah.',
  })

  return (
    <>
      <section className="border-b border-line/60 bg-night pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <SectionLabel>Tentang boxtobox</SectionLabel>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-16">
            <div>
              <h1 className="max-w-4xl text-balance font-display text-display font-bold text-content">
                {meta.thesis}
              </h1>
              <p className="mt-8 max-w-xl font-sans text-body-lg text-muted">
                {meta.quote}
              </p>
            </div>

            <div className="lg:border-l lg:border-line/60 lg:pl-10">
              <p className="max-w-sm font-sans text-caption text-muted">
                {meta.description}
              </p>

              <div className="mt-6 flex flex-col gap-2 font-sans text-caption text-muted">
                <span>{meta.location}</span>
                <a
                  href={`mailto:${meta.email}`}
                  className="text-content no-underline transition-colors hover:text-accent"
                >
                  {meta.email}
                </a>
              </div>

              <Link
                to="/skema"
                className="mt-6 inline-flex items-center gap-2 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
              >
                Lihat skema <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="border-t border-line/60 pt-12">
            <Reveal>
              <SectionLabel>Prinsip</SectionLabel>
              <h2 className="mt-3 max-w-2xl text-balance font-display text-h2 font-bold text-content">
                Tiga hal yang kami jaga.
              </h2>
            </Reveal>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {principles.map((principle, i) => (
                <Reveal key={principle.index} delay={i * 50} className="h-full">
                  <article className="flex h-full flex-col rounded-md border border-line/60 bg-surface p-6">
                    <span className="font-sans text-small font-bold tabular-nums text-accent">
                      {principle.index}
                    </span>
                    <h3 className="mt-5 font-display text-h3 font-bold text-content">
                      {principle.title}
                    </h3>
                    <p className="mt-3 font-sans text-caption text-muted">
                      {principle.body}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-surface py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Transparansi</SectionLabel>
              <h2 className="mt-3 max-w-xl text-balance font-display text-h2 font-bold text-content">
                Bisa dicek, bukan diklaim.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-caption text-muted">
              Semua angka keluar dari sistem yang sama, jadi tidak ada laporan
              yang disusun manual.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line/60 bg-line/60 sm:grid-cols-2">
            {transparency.map((item) => (
              <div key={item.title} className="bg-night p-6 lg:p-7">
                <p className="font-sans text-label font-bold uppercase text-content">
                  {item.title}
                </p>
                <p className="mt-3 font-sans text-caption text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-night py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="border-t border-line/60 pt-12">
            <Reveal>
              <SectionLabel>Logo</SectionLabel>
              <h2 className="mt-3 max-w-2xl text-balance font-display text-h2 font-bold text-content lg:text-h1">
                Logo ini mengikuti bentuk booth.
              </h2>
            </Reveal>

            <Reveal delay={80} className="mt-10">
              <div className="flex items-center justify-center rounded-md border border-line/60 bg-surface px-6 py-12 sm:px-12 lg:py-20">
                <BrandMark tone="dark" size="display" />
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line/60 bg-line/60 sm:grid-cols-3">
              {markNotes.map((note) => (
                <div key={note.title} className="bg-surface p-6">
                  <h3 className="font-display text-feature font-bold text-content">
                    {note.title}
                  </h3>
                  <p className="mt-2 font-sans text-caption text-muted">{note.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-surface py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Asumsi yang perlu dicek</SectionLabel>
              <h2 className="mt-3 max-w-xl text-balance font-display text-h2 font-bold text-content">
                Kami tulis yang belum pasti.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-caption text-muted">
              Pakai skenario pesimis saat bicara dengan calon mitra. Hitungan
              acara dibahas terpisah dengan tim, dan semua angka di situs ini
              adalah proyeksi.
            </p>
          </div>

          <ol className="mt-8 divide-y divide-line/40 border-y border-line/40">
            {assumptions.map((assumption, i) => (
              <li key={assumption} className="flex items-start gap-4 py-4">
                <span className="shrink-0 font-sans text-caption font-bold tabular-nums text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-sans text-caption text-muted">{assumption}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line/60 bg-night py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <SectionLabel>Risiko dan mitigasi</SectionLabel>
              <h2 className="mt-3 max-w-xl text-balance font-display text-h2 font-bold text-content">
                Yang bisa salah dan cara menanganinya.
              </h2>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-md border border-line/60">
            {risks.map((item) => (
              <div
                key={item.risk}
                className="grid grid-cols-1 border-b border-line/50 last:border-b-0 sm:grid-cols-[0.8fr_1.2fr]"
              >
                <div className="bg-surface p-5 lg:p-6">
                  <p className="font-display text-feature font-bold text-content">
                    {item.risk}
                  </p>
                </div>
                <div className="bg-night p-5 lg:p-6">
                  <p className="font-sans text-caption text-muted">{item.mitigation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-surface py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <Reveal>
            <SectionLabel>Langkah berikutnya</SectionLabel>
            <h2 className="mt-3 max-w-2xl text-balance font-display text-h2 font-bold text-content">
              Dari kesepakatan ke booth pertama.
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {nextSteps.map((step, i) => (
              <Reveal key={step} delay={i * 40} className="h-full">
                <div className="flex h-full flex-col rounded-md border border-line/60 bg-night p-5">
                  <span className="font-sans text-caption font-bold tabular-nums text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-3 font-sans text-caption text-content">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night pb-24 lg:pb-32">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <Reveal>
            <div className="overflow-hidden rounded-md border border-line/60 bg-surface p-8 lg:p-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <SectionLabel>Mulai</SectionLabel>
                  <h2 className="mt-3 max-w-xl font-display text-h2 font-bold text-content">
                    Pasang booth di cafe kamu?
                  </h2>
                  <p className="mt-3 max-w-md font-sans text-caption text-muted">
                    Ceritakan lokasi, rencana acara, atau barang yang mau kamu
                    bawa. Kami bantu susun skema dan angkanya.
                  </p>
                </div>
                <Link
                  to="/#kontak"
                  className="inline-flex shrink-0 items-center gap-3 rounded-pill bg-accent px-7 py-3.5 font-sans text-button font-bold uppercase text-night no-underline transition-transform duration-200 hover:scale-[1.03]"
                >
                  Hubungi kami <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
