import { Link, useParams } from 'react-router-dom'
import { SchemeSymbol } from '../components/SchemeSymbol'
import { companyData, type Scheme } from '../data/company'
import { usePageMeta } from '../hooks/usePageMeta'
import NotFound from './NotFound'

function fact(scheme: Scheme, label: string) {
  return scheme.facts.find((item) => item.label === label)?.value ?? '—'
}

export default function SchemePage() {
  const { id } = useParams<{ id: string }>()
  const scheme = companyData.schemes.find((item) => item.id === id)

  usePageMeta({
    title: scheme ? `${scheme.name} · boxtobox` : 'Skema tidak ditemukan · boxtobox',
    description: scheme?.tagline,
  })

  if (!scheme) return <NotFound />

  const others = companyData.schemes.filter((item) => item.id !== scheme.id)

  return (
    <>
      <section className="border-b border-line/60 bg-night pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <Link
            to="/skema"
            className="inline-flex items-center gap-2 font-sans text-label font-bold uppercase text-muted no-underline transition-colors hover:text-content"
          >
            <span aria-hidden="true">←</span> Semua skema
          </Link>

          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="flex h-11 w-11 items-center justify-center text-accent">
                <SchemeSymbol id={scheme.id} className="h-6 w-6" />
              </span>
              <span className="font-sans text-label font-bold uppercase text-muted">
                {scheme.category}
              </span>
              <span className="font-sans text-label font-bold uppercase text-muted">
                Skema {scheme.label}
              </span>
            </div>

            <h1 className="mt-5 text-balance font-display text-h1 font-bold text-content lg:text-display">
              {scheme.name}
            </h1>
            <p className="mt-4 max-w-xl font-sans text-body-lg text-muted">
              {scheme.tagline}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line/50 pt-6">
              <Link
                to="/#kontak"
                className="inline-flex items-center gap-3 rounded-pill bg-accent px-6 py-3 font-sans text-button font-bold uppercase text-night no-underline transition-transform duration-200 hover:scale-[1.03]"
              >
                Bahas skema ini <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/skema"
                className="inline-flex items-center gap-3 rounded-pill border border-line-light px-6 py-3 font-sans text-button font-bold uppercase text-content no-underline transition-colors hover:border-content hover:bg-content hover:text-night"
              >
                Bandingkan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night py-16 lg:py-24">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Skema
              </p>
              <p className="mt-4 max-w-2xl font-display text-h3 font-bold text-content">
                {scheme.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {scheme.fields.map((field) => (
                  <span
                    key={field}
                    className="rounded-pill border border-line px-3.5 py-1.5 font-sans text-label font-bold uppercase text-muted"
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px self-start overflow-hidden rounded-md border border-line/60 bg-line/60">
              {scheme.facts.map((item) => (
                <div key={item.label} className="bg-surface p-5">
                  <dt className="font-sans text-label font-bold uppercase text-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-2 font-sans text-caption font-bold tabular-nums text-content">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-surface py-16 lg:py-24">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Yang didapat
              </p>
              <h2 className="mt-3 max-w-md text-balance font-display text-h2 font-bold text-content">
                Bagian per bulan.
              </h2>

              {scheme.scenarioMonthly.length > 0 && (
                <div className="mt-6 space-y-2">
                  {scheme.scenarioMonthly.map((row) => (
                    <div
                      key={row.scenario}
                      className="flex items-center justify-between gap-4 rounded-md border border-line/50 bg-night px-4 py-3"
                    >
                      <span className="font-sans text-caption text-muted">
                        {row.scenario}
                      </span>
                      <span className="font-sans text-caption font-bold tabular-nums text-accent">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {scheme.scenarioMonthly.length === 0 && (
                <div className="mt-6 rounded-md border border-line/50 bg-night p-5">
                  <p className="font-sans text-caption text-muted">
                    Cafe menerima 5% dari setiap transaksi, sudah termasuk biaya
                    listrik dan WiFi. Tanpa modal dan tanpa tugas operasional.
                  </p>
                  <p className="mt-3 font-sans text-caption font-bold tabular-nums text-accent">
                    {scheme.monthly}
                  </p>
                </div>
              )}
            </div>

            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Ringkas
              </p>
              <dl className="mt-4 divide-y divide-line/40 border-y border-line/40">
                {[
                  { label: 'Nilai masuk', value: scheme.investment },
                  { label: 'Bagian per bulan', value: scheme.monthly },
                  { label: 'Balik modal', value: scheme.payback },
                  { label: 'Porsi modal', value: fact(scheme, 'Porsi modal') },
                  { label: 'Biaya pengelola', value: scheme.id === 'cafe' ? 'Tidak ada' : '15% dari laba bersih' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <dt className="font-sans text-caption text-muted">{row.label}</dt>
                    <dd className="font-sans text-caption font-bold tabular-nums text-content">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 space-y-3">
                {scheme.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span className="font-sans text-caption text-muted">{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-night pb-20 lg:pb-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="border-t border-line/60 pt-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-sans text-label font-bold uppercase text-muted">
                  Skema lain
                </p>
                <h2 className="mt-3 font-display text-h2 font-bold text-content">
                  Pilihan lainnya.
                </h2>
              </div>
              <Link
                to="/skema"
                className="font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
              >
                Semua skema <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="mt-8 border-t border-line/60">
              {others.map((item) => (
                <Link
                  key={item.id}
                  to={`/skema/${item.id}`}
                  className="group grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 border-b border-line/50 py-4 no-underline"
                >
                  <span className="flex h-10 w-10 items-center justify-center text-accent">
                    <SchemeSymbol id={item.id} className="h-5 w-5" />
                  </span>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-h3 font-bold text-content transition-colors duration-300 group-hover:text-accent">
                      {item.name}
                    </span>
                    <span className="font-sans text-label font-bold uppercase text-muted">
                      {item.category}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-sans text-body text-muted transition-colors duration-300 group-hover:text-accent"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
