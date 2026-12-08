import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SchemeList from '../components/SchemeList'
import { SchemeSymbol } from '../components/SchemeSymbol'
import { companyData } from '../data/company'
import { usePageMeta } from '../hooks/usePageMeta'

export default function SchemesPage() {
  const { schemes, meta } = companyData

  usePageMeta({
    title: 'Skema kerja sama · boxtobox',
    description:
      'Tiga cara masuk: sewa booth untuk acara, kerja sama cafe, atau investor. Hitungan dan bagi hasil dibahas dengan tim.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Skema"
        title="Tiga cara masuk."
        description="Sewa booth untuk acara, kerja sama cafe, atau dukungan investor. Pilih sesuai kebutuhan dan bentuk kerja sama yang kamu mau."
        meta={
          <p className="font-sans text-label font-bold uppercase text-muted">
            {meta.location}, bagi hasil bulanan
          </p>
        }
      />

      <section className="bg-night pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <SchemeList />

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-caption text-muted">
              Mau menyewa booth untuk acara? Hitungan sewa dan bagi hasil dibuat
              terpisah dengan tim.
            </p>
            <Link
              to="/#acara"
              className="inline-flex shrink-0 items-center gap-2 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
            >
              Lihat acara <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-surface py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Yang disiapkan
              </p>
              <h2 className="mt-3 max-w-xl text-balance font-display text-h2 font-bold text-content">
                Modalnya berbeda, caranya tetap jelas.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-caption text-muted">
              Pilih sesuai yang mau kamu bawa. Hitungan modal dan bagi hasil
              dibahas dengan tim.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {schemes.map((scheme) => (
              <article
                key={scheme.id}
                className="rounded-md border border-line/60 bg-night p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center text-accent">
                    <SchemeSymbol id={scheme.id} className="h-5 w-5" />
                  </span>
                  <span className="font-sans text-label font-bold uppercase text-muted">
                    {scheme.category}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-feature font-bold text-content">
                  {scheme.name}
                </h3>
                <ul className="mt-5 border-t border-line/50">
                  {scheme.bring.map((item) => (
                    <li
                      key={item}
                      className="border-b border-line/50 py-3 font-sans text-caption text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-night py-20 lg:py-24">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-6 rounded-md border border-line/60 bg-surface p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Belum yakin?
              </p>
              <h2 className="mt-3 max-w-xl font-display text-h2 font-bold text-content">
                Hitung dulu, baru putuskan.
              </h2>
              <p className="mt-3 max-w-md font-sans text-caption text-muted">
                Ceritakan lokasi, acara, atau rencana investasi. Kami bantu pilih
                skema dan jelaskan hitungannya.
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
      </section>
    </>
  )
}
