import { Link } from 'react-router-dom'
import { companyData } from '../data/company'
import BrandMark from './BrandMark'

const columns = [
  {
    title: 'Jelajahi',
    links: [
      { label: 'Cara kerja', to: '/#cara-kerja' },
      { label: 'Booth', to: '/#booth' },
      { label: 'Acara', to: '/#acara' },
      { label: 'Investasi', to: '/#investasi' },
    ],
  },
  {
    title: 'Skema',
    links: [
      { label: 'Semua skema', to: '/skema' },
      { label: 'Kerja sama cafe', to: '/skema/cafe' },
      { label: 'Mitra bawa kamera', to: '/skema/mitra-kamera' },
      { label: 'Mitra bawa Pi dan monitor', to: '/skema/mitra-pi-monitor' },
    ],
  },
  {
    title: 'Perusahaan',
    links: [
      { label: 'Tentang', to: '/tentang' },
      { label: 'Kontak', to: '/#kontak' },
    ],
  },
]

export default function Footer() {
  const { meta } = companyData

  return (
    <footer className="relative overflow-hidden border-t border-line/60 bg-surface">
      <div className="relative mx-auto w-full max-w-shell px-6 pt-16 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 border-b border-line/40 pb-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center no-underline" aria-label="boxtobox, beranda">
              <BrandMark />
            </Link>
            <p className="mt-5 max-w-xs font-sans text-caption text-muted">
              {meta.tagline} Tanpa operator, cetak instan, file foto lewat QR.
            </p>
            <a
              href={`mailto:${meta.email}`}
              className="mt-5 inline-flex font-sans text-caption text-near no-underline transition-colors hover:text-accent"
            >
              {meta.email}
            </a>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="font-sans text-label font-bold uppercase text-muted">
                {column.title}
              </p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="font-sans text-caption text-muted no-underline transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-label font-bold uppercase text-muted">
            &copy; {new Date().getFullYear()} {meta.name}
          </p>
          <p className="font-sans text-small text-muted/70">
            Semua angka adalah proyeksi, bukan jaminan.
          </p>
        </div>
      </div>
    </footer>
  )
}
