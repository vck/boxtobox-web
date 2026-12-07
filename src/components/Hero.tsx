import { Link } from 'react-router-dom'
import { companyData } from '../data/company'
import { BoothGraphic } from './Graphics'

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}

const proof = ['Bayar QRIS', 'Cetak instan', 'File foto lewat QR']

export default function Hero() {
  const { meta, stats } = companyData

  return (
    <section id="top" className="bg-night pt-28 lg:pt-32">
      <div className="mx-auto w-full max-w-shell px-6 pb-14 lg:px-10 lg:pb-20">
        <div className="mt-6 grid grid-cols-1 items-center gap-12 lg:mt-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-line-light" />
              <span className="font-sans text-label font-bold uppercase text-muted">
                Photobox self-service
              </span>
            </div>

            <h1 className="mt-7 text-balance font-display text-display font-bold text-content">
              Foto bagus.
              <br />
              Cetak instan.
              <br />
              Tanpa operator.
            </h1>

            <p className="mt-7 max-w-lg font-sans text-body-lg text-muted">
              Sesi foto tanpa operator di cafe, atau disewa untuk acara seperti
              wisuda dan konser. Tamu memilih paket, bayar pakai QRIS, lalu
              membawa pulang dua lembar cetakan dan file foto lewat QR.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                to="/#cara-kerja"
                className="inline-flex w-full items-center justify-center gap-3 rounded-pill bg-accent px-7 py-3.5 font-sans text-button font-bold uppercase text-night no-underline transition-transform duration-200 hover:scale-[1.03] sm:w-auto"
              >
                Lihat cara kerja <span aria-hidden="true">→</span>
              </Link>
              <Link
                to="/#kontak"
                className="inline-flex w-full items-center justify-center gap-3 rounded-pill border border-line-light px-7 py-3.5 font-sans text-button font-bold uppercase text-content no-underline transition-colors hover:border-content hover:bg-content hover:text-night sm:w-auto"
              >
                Jadi mitra
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line/40 pt-6">
              <div>
                <p className="font-sans text-label font-bold uppercase text-muted">
                  Harga per sesi
                </p>
                <p className="mt-1 font-display text-h3 font-bold tabular-nums text-content">
                  {meta.price}
                </p>
              </div>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {proof.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 font-sans text-caption text-muted"
                  >
                    <span className="text-accent">
                      <Check />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[460px]">
            <div className="overflow-hidden rounded-md border border-line/60 bg-surface shadow-heavy">
              <div className="flex items-center justify-between gap-3 border-b border-line/40 px-5 py-4">
                <span className="font-sans text-label font-bold uppercase text-muted">
                  Booth
                </span>
                <span className="font-sans text-label font-bold normal-case tabular-nums text-muted">
                  1,5 × 1 × 2 m
                </span>
              </div>

              <div className="px-6 py-7 sm:px-10 sm:py-9">
                <BoothGraphic className="mx-auto h-auto w-full max-w-[280px] text-near" />
              </div>

              <div className="grid grid-cols-3 gap-px border-t border-line/40 bg-line/40">
                {['Kamera Nikon', 'Epson L8050', 'Raspberry Pi'].map((item) => (
                  <div
                    key={item}
                    className="bg-night px-3 py-3 text-center font-sans text-small text-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px border-y border-line/40 bg-line/40 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-night py-5 pr-4 sm:px-6 sm:py-6">
              <p className="font-display text-h2 font-bold tabular-nums text-content">
                {stat.value}
              </p>
              <p className="mt-1 font-sans text-label font-bold uppercase text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
