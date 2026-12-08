import { companyData } from '../data/company'
import { BoothGraphic } from './Graphics'
import { Reveal, SectionLabel } from './Reveal'

export default function Booth() {
  const { booth } = companyData

  return (
    <section id="booth" className="border-t border-line/60 bg-surface py-24 lg:py-32">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel index="02">Booth</SectionLabel>
              <h2 className="mt-5 max-w-xl text-balance font-display text-h2 font-bold text-content">
                Booth yang siap dipakai.
              </h2>
              <p className="mt-5 max-w-md font-sans text-body text-muted">
                {booth.intro}
              </p>
            </Reveal>

            <Reveal delay={80} className="mt-10">
              <div className="border-t border-line/50">
                {booth.points.map((point) => (
                  <div key={point.title} className="border-b border-line/50 py-5">
                    <h3 className="font-display text-feature font-bold text-content">
                      {point.title}
                    </h3>
                    <p className="mt-2 max-w-md font-sans text-caption text-muted">
                      {point.body}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:pt-16">
            <div className="overflow-hidden rounded-md border border-line/60 bg-night p-8 shadow-heavy sm:p-10">
              <BoothGraphic className="mx-auto h-auto w-full max-w-[300px] text-near" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
