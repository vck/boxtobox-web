import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'

export default function NotFound() {
  usePageMeta({
    title: 'Halaman tidak ditemukan · boxtobox',
    description: 'Halaman yang kamu cari tidak ada.',
  })

  return (
    <section className="bg-night pb-24 pt-32 lg:pb-32 lg:pt-40">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <p className="font-sans text-label font-bold uppercase text-accent">404</p>
        <h1 className="mt-4 max-w-2xl text-balance font-display text-h1 font-bold text-content lg:text-display">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-5 max-w-md font-sans text-body text-muted">
          Halaman yang kamu cari mungkin sudah dipindah atau tidak pernah ada.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-3 rounded-pill bg-accent px-7 py-3.5 font-sans text-button font-bold uppercase text-night no-underline transition-transform duration-200 hover:scale-[1.03]"
          >
            Kembali ke beranda
          </Link>
          <Link
            to="/skema"
            className="inline-flex items-center gap-3 rounded-pill border border-line-light px-7 py-3.5 font-sans text-button font-bold uppercase text-content no-underline transition-colors hover:border-content hover:bg-content hover:text-night"
          >
            Lihat skema
          </Link>
        </div>
      </div>
    </section>
  )
}
