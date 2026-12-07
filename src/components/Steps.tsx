import { companyData } from '../data/company'
import { Reveal, SectionLabel } from './Reveal'

export default function Steps() {
  const { steps } = companyData

  return (
    <section id="cara-kerja" className="border-t border-line/60 bg-night py-24 lg:py-32">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="lg:max-w-2xl">
            <SectionLabel index="01">Cara kerja</SectionLabel>
            <h2 className="mt-5 text-balance font-display text-h2 font-bold text-content">
              Enam langkah, tanpa operator.
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm">
            <p className="font-sans text-body text-muted">
              Dari pilih paket sampai foto tercetak, semuanya berjalan sendiri di
              layar sentuh.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.index} delay={i * 50} className="h-full">
              <article className="flex h-full flex-col rounded-md border border-line/60 bg-surface p-6 transition-colors duration-300 hover:border-accent/60 lg:p-7">
                <span className="font-sans text-small font-bold tabular-nums text-accent">
                  {step.index}
                </span>
                <h3 className="mt-6 font-display text-h3 font-bold text-content">
                  {step.title}
                </h3>
                <p className="mt-3 font-sans text-caption text-muted">{step.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80} className="mt-8">
          <p className="flex items-start gap-3 font-sans text-caption text-muted">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            Semua pembayaran non-tunai, jadi angka penjualan bisa dicek kapan
            saja lewat dashboard.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
