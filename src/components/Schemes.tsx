import { Link } from 'react-router-dom'
import SchemeList from './SchemeList'
import { Reveal, SectionLabel } from './Reveal'

export default function Schemes() {
  return (
    <section id="skema" className="border-t border-line/60 bg-surface py-24 lg:py-32">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="lg:max-w-2xl">
            <SectionLabel index="04">Skema kerja sama</SectionLabel>
            <h2 className="mt-5 text-balance font-display text-h2 font-bold text-content">
              Pilih cara masuknya.
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm">
            <p className="font-sans text-body text-muted">
              Sewa booth untuk acara, kerja sama cafe, atau dukungan investor.
              Pilih sesuai kebutuhanmu.
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          <SchemeList />
        </div>

        <Reveal delay={80} className="mt-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/skema"
              className="inline-flex items-center gap-2 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
            >
              Bandingkan semua skema <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/skema/event"
              className="inline-flex items-center gap-2 font-sans text-caption font-bold text-muted no-underline transition-colors hover:text-accent"
            >
              Sewa untuk acara <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
