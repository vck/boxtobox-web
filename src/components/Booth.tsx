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
                Dirakit untuk ruang cafe.
              </h2>
              <p className="mt-5 max-w-md font-sans text-body text-muted">
                Booth 1,5 × 1 × 2 meter dengan tirai blackout, kamera Nikon, dan
                printer yang mencetak di tempat. Bisa dibongkar dan dipindah ke
                cafe lain atau lokasi acara.
              </p>
            </Reveal>

            <Reveal delay={80} className="mt-10">
              <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line/60 bg-line/60 sm:grid-cols-2">
                {booth.map((item) => (
                  <div key={item.label} className="bg-night p-5">
                    <dt className="font-sans text-label font-bold uppercase text-muted">
                      {item.label}
                    </dt>
                    <dd className="mt-2 font-sans text-caption font-bold text-content">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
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
