import { Link } from 'react-router-dom'
import { companyData } from '../data/company'
import { Reveal } from './Reveal'
import { SchemeSymbol } from './SchemeSymbol'

export default function SchemeList() {
  const { schemes } = companyData

  return (
    <div className="border-t border-line/60">
      {schemes.map((scheme, i) => (
        <Reveal key={scheme.id} delay={i * 60}>
          <Link
            to={`/skema/${scheme.id}`}
            className="group grid grid-cols-[40px_minmax(0,1fr)_auto] items-center gap-4 border-b border-line/50 py-6 no-underline md:grid-cols-[48px_minmax(0,1fr)_auto_auto] md:gap-6 md:py-8"
          >
            <span className="flex h-10 w-10 items-center justify-center text-accent md:h-12 md:w-12">
              <SchemeSymbol id={scheme.id} className="h-5 w-5 md:h-6 md:w-6" />
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-h3 font-bold text-content transition-colors duration-300 group-hover:text-accent">
                  {scheme.name}
                </h3>
                <span className="font-sans text-label font-bold uppercase text-muted">
                  {scheme.category}
                </span>
              </div>
              <p className="mt-2 max-w-xl font-sans text-caption text-muted">
                {scheme.tagline}
              </p>
            </div>

            <div className="hidden text-right md:block">
              <p className="font-sans text-small text-muted">Nilai masuk</p>
              <p className="mt-1 font-display text-feature font-bold tabular-nums text-near">
                {scheme.investment}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="font-sans text-body text-muted transition-colors duration-300 group-hover:text-accent"
            >
              →
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}
