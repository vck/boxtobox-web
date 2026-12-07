import { Link } from 'react-router-dom'
import { companyData } from '../data/company'
import { Reveal, SectionLabel } from './Reveal'

export default function Economics() {
  const { unitEconomics, scenarios, capital, opex } = companyData

  return (
    <section id="investasi" className="border-t border-line/60 bg-night py-24 lg:py-32">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="lg:max-w-2xl">
            <SectionLabel index="04">Investasi</SectionLabel>
            <h2 className="mt-5 text-balance font-display text-h2 font-bold text-content">
              Angka yang bisa dicek.
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm">
            <p className="font-sans text-body text-muted">
              Kami tampilkan harga per sesi, biaya yang keluar, dan laba yang
              tersisa. Semua angka adalah proyeksi. Asumsinya bisa kita ubah
              bersama.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-md border border-line/60 bg-surface p-6 lg:p-8">
              <div>
                <p className="font-sans text-label font-bold uppercase text-muted">
                  Hitungan
                </p>
                <h3 className="mt-2 font-display text-h3 font-bold text-content">
                  Per sesi
                </h3>
              </div>

              <ul className="mt-6 divide-y divide-line/40 border-y border-line/40">
                {unitEconomics
                  .filter((row) => row.tone !== 'total')
                  .map((row) => (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-4 py-3.5"
                    >
                      <span className="font-sans text-caption text-muted">
                        {row.label}
                        {row.note && (
                          <span className="mt-0.5 block font-sans text-small text-muted/60">
                            {row.note}
                          </span>
                        )}
                      </span>
                      <span className="shrink-0 font-sans text-caption font-bold tabular-nums text-content">
                        {row.value}
                      </span>
                    </li>
                  ))}
              </ul>

              {unitEconomics
                .filter((row) => row.tone === 'total')
                .map((row) => (
                  <div
                    key={row.label}
                    className="mt-5 flex items-end justify-between gap-4 rounded-md bg-raised p-4"
                  >
                    <div>
                      <p className="font-sans text-label font-bold uppercase text-muted">
                        {row.label}
                      </p>
                      <p className="mt-1 font-sans text-small text-muted/70">
                        {row.note}
                      </p>
                    </div>
                    <p className="font-display text-h2 font-bold tabular-nums text-accent">
                      {row.value}
                    </p>
                  </div>
                ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="h-full">
            <div className="flex h-full flex-col rounded-md border border-line/60 bg-surface p-6 lg:p-8">
              <p className="font-sans text-label font-bold uppercase text-muted">
                Proyeksi laba bersih
              </p>
              <h3 className="mt-2 font-display text-h3 font-bold text-content">
                Per bulan
              </h3>

              <div className="mt-6 flex flex-1 flex-col gap-3">
                {scenarios.map((scenario) => (
                  <div
                    key={scenario.name}
                    className={`flex items-center justify-between gap-4 rounded-md border p-4 ${
                      scenario.featured
                        ? 'border-accent/60 bg-raised'
                        : 'border-line/50 bg-night'
                    }`}
                  >
                    <div>
                      <p className="flex items-center gap-2 font-display text-feature font-bold text-content">
                        {scenario.name}
                        {scenario.featured && (
                          <span className="rounded-full bg-accent px-2 py-0.5 font-sans text-badge font-bold uppercase text-night">
                            Utama
                          </span>
                        )}
                      </p>
                      <p className="mt-1 font-sans text-small text-muted">
                        {scenario.sessions}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-h3 font-bold tabular-nums text-content">
                        {scenario.profit}
                      </p>
                      <p className="mt-1 font-sans text-small text-muted">
                        balik modal {scenario.payback}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-sans text-small text-muted/70">
                Dihitung 30 hari. Skenario moderat memakai 15 sesi per hari.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-md border border-line/60 bg-surface p-6 lg:p-8">
              <div>
                <p className="font-sans text-label font-bold uppercase text-muted">
                  Modal awal
                </p>
                <h3 className="mt-2 font-display text-h3 font-bold text-content">
                  {capital.total}
                </h3>
              </div>

              <ul className="mt-6 divide-y divide-line/40 border-t border-line/40">
                {capital.rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <span className="font-sans text-caption text-muted">
                      {row.label}
                    </span>
                    <span className="shrink-0 font-sans text-caption font-bold tabular-nums text-near">
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-sans text-small text-muted/70">
                Termasuk cadangan 10%. Rincian 31 item ada di spreadsheet
                anggaran; sebagian harga masih perkiraan.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80} className="h-full">
            <div className="flex h-full flex-col rounded-md border border-line/60 bg-surface p-6 lg:p-8">
              <div>
                <p className="font-sans text-label font-bold uppercase text-muted">
                  Biaya operasional per bulan
                </p>
                <h3 className="mt-2 font-display text-h3 font-bold text-content">
                  {opex.total}
                </h3>
              </div>

              <ul className="mt-6 divide-y divide-line/40 border-t border-line/40">
                {opex.rows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <span className="font-sans text-caption text-muted">
                      {row.label}
                    </span>
                    <span className="shrink-0 font-sans text-caption font-bold tabular-nums text-near">
                      {row.value}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-sans text-small text-muted/70">
                Angka ini memakai skenario moderat. Listrik dan internet
                ditanggung cafe, sedangkan biaya QRIS masih perlu dicek.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-8">
          <div className="flex flex-col gap-4 rounded-md border border-line/60 bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 font-sans text-caption text-muted">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              Semua angka adalah proyeksi, bukan jaminan. Asumsi dan risiko
              lengkap ada di halaman Tentang.
            </p>
            <Link
              to="/tentang"
              className="inline-flex shrink-0 items-center gap-2 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
            >
              Lihat asumsi <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
