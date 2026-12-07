import { Link } from 'react-router-dom'
import { companyData } from '../data/company'
import { Reveal, SectionLabel } from './Reveal'

export default function Events() {
  const { events } = companyData

  return (
    <section id="acara" className="border-t border-line/60 bg-night py-24 lg:py-32">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="lg:max-w-2xl">
            <SectionLabel index="03">Acara</SectionLabel>
            <h2 className="mt-5 text-balance font-display text-h2 font-bold text-content">
              Bisa juga untuk acara.
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm">
            <p className="font-sans text-body text-muted">
              Booth bisa disewa untuk wisuda, konser, bazaar, dan acara kantor.
              Hitungan sewa dan bagi hasil dibahas dengan tim boxtobox.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <Reveal>
            <p className="font-sans text-label font-bold uppercase text-muted">
              Contoh acara
            </p>
            <div className="mt-4 border-t border-line/60">
              {events.types.map((type) => (
                <div
                  key={type.label}
                  className="flex flex-col gap-1 border-b border-line/50 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <h3 className="font-display text-h3 font-bold text-content">
                    {type.label}
                  </h3>
                  <p className="max-w-xs font-sans text-caption text-muted sm:text-right">
                    {type.note}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-md border border-line/60 bg-surface p-6 lg:p-8">
              <p className="font-sans text-label font-bold uppercase text-muted">
                Hitungan acara
              </p>
              <h3 className="mt-2 font-display text-h3 font-bold text-content">
                Dibuat per acara.
              </h3>

              <ul className="mt-5 divide-y divide-line/40 border-y border-line/40">
                {events.considerations.map((item) => (
                  <li key={item} className="py-3 font-sans text-caption text-muted">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-sans text-small text-muted/70">
                {events.note}
              </p>

              <Link
                to="/#kontak"
                className="mt-6 inline-flex items-center gap-2 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
              >
                Hitung acara kamu <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
