import { useState } from 'react'
import { companyData } from '../data/company'
import { Reveal, SectionLabel } from './Reveal'

const fields =
  'w-full rounded-sm border border-line bg-night px-4 py-3 font-sans text-caption text-content placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40'

export default function Contact() {
  const { meta } = companyData
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setState('loading')

    const form = e.currentTarget
    const data = new FormData(form)
    data.append(
      '_subject',
      `Kontak dari ${data.get('name') || 'tanpa nama'} lewat ${meta.name}`,
    )

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${meta.email}`, {
        method: 'POST',
        body: data,
      })
      if (!res.ok) throw new Error('Gagal mengirim')
      setState('success')
      form.reset()
    } catch {
      setState('error')
    }
  }

  return (
    <section id="kontak" className="border-t border-line/60 bg-night py-24 lg:py-32">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <Reveal>
          <div className="grid grid-cols-1 overflow-hidden rounded-md border border-line/60 shadow-heavy lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="flex flex-col justify-between border-b border-line/60 bg-raised p-7 sm:p-9 lg:border-b-0 lg:border-r">
              <div>
                <SectionLabel index="06">Kontak</SectionLabel>
                <h2 className="mt-5 text-balance font-display text-h2 font-bold text-content">
                  Bawa boxtobox ke cafe atau acaramu.
                </h2>
                <p className="mt-5 max-w-sm font-sans text-body text-muted">
                  Ceritakan lokasi cafe atau rencana acara. Kami bantu hitung
                  potensi sesi, pilih skema bagi hasil, atau hitung sewa booth.
                </p>
                <p className="mt-4 max-w-sm font-sans text-caption text-muted">
                  Kalau kamu mitra modal, sebutkan barang yang ingin dibawa.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={`mailto:${meta.email}`}
                  className="inline-flex w-fit items-center gap-3 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
                >
                  {meta.email}
                </a>
                <span className="font-sans text-small text-muted/70">
                  Balasan dalam 1–2 hari kerja.
                </span>
              </div>
            </div>

            <div className="bg-surface p-7 sm:p-9">
              {state === 'success' ? (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-night">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </span>
                  <p className="font-display text-h3 font-bold text-content">
                    Pesan terkirim
                  </p>
                  <p className="mt-2 max-w-xs font-sans text-caption text-muted">
                    Kami akan menghubungi kamu dalam 1–2 hari kerja.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <p className="font-sans text-label font-bold uppercase text-muted">
                    Pesan
                  </p>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="sr-only" htmlFor="contact-name">
                      Nama
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Nama kamu"
                      autoComplete="name"
                      required
                      className={fields}
                    />
                    <label className="sr-only" htmlFor="contact-email">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Email"
                      autoComplete="email"
                      required
                      className={fields}
                    />
                  </div>
                  <label className="sr-only" htmlFor="contact-company">
                    Cafe atau perusahaan
                  </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      placeholder="Nama cafe atau perusahaan (opsional)"
                      autoComplete="organization"
                      className={fields}
                    />
                  <label className="sr-only" htmlFor="contact-message">
                    Pesan
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Lokasi, tanggal acara, perkiraan pengunjung, atau barang yang ingin dibawa."
                    rows={5}
                    required
                    className={`${fields} resize-y`}
                  />
                  {state === 'error' && (
                    <p className="font-sans text-caption text-negative">
                      Gagal mengirim. Coba lagi atau email {meta.email}.
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === 'loading'}
                    className="mt-1 inline-flex items-center justify-between gap-3 rounded-pill bg-accent px-6 py-3.5 font-sans text-button font-bold uppercase text-night transition-transform duration-200 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {state === 'loading' ? 'Mengirim…' : 'Kirim pesan'}
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
