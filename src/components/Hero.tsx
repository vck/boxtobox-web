import { Link } from 'react-router-dom'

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

const placements = [
  {
    label: 'Di cafe',
    body: 'Booth tetap di ruang cafe. Tamu foto sendiri, cafe dapat bagi hasil dari transaksi.',
  },
  {
    label: 'Di acara',
    body: 'Booth disewa untuk wisuda, konser, bazaar, atau acara kantor. Hitungan dibahas dengan tim.',
  },
]

export default function Hero() {
  return (
    <section id="top" className="bg-night pt-28 lg:pt-32">
      <div className="mx-auto w-full max-w-shell px-6 pb-20 lg:px-10 lg:pb-28">
        <div className="mt-6 grid grid-cols-1 items-start gap-12 lg:mt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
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
              Photobox self-service untuk cafe dan acara. Tamu memilih paket,
              bayar QRIS, lalu membawa pulang dua lembar cetakan dan file foto
              lewat QR. Tanpa operator, tanpa antre.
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

            <div className="mt-10 border-t border-line/40 pt-6">
              <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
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

          <aside className="lg:border-l lg:border-line/60 lg:pl-10">
            <p className="font-sans text-label font-bold uppercase text-muted">
              Dipakai di
            </p>
            <div className="mt-5 divide-y divide-line/40 border-y border-line/40">
              {placements.map((placement) => (
                <div key={placement.label} className="py-5">
                  <h2 className="font-display text-h3 font-bold text-content">
                    {placement.label}
                  </h2>
                  <p className="mt-2 max-w-xs font-sans text-caption text-muted">
                    {placement.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-5 max-w-xs font-sans text-small text-muted/70">
              Hitungan dan bagi hasil dibahas dengan tim.
            </p>
          </aside>
        </div>
      </div>
    </section>
  )
}
