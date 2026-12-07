import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SchemeList from '../components/SchemeList'
import { SchemeSymbol } from '../components/SchemeSymbol'
import { companyData, type Scheme } from '../data/company'
import { usePageMeta } from '../hooks/usePageMeta'

function fact(scheme: Scheme, label: string) {
  return scheme.facts.find((item) => item.label === label)?.value ?? '—'
}

export default function SchemesPage() {
  const { schemes, meta } = companyData

  usePageMeta({
    title: 'Skema kerja sama · boxtobox',
    description:
      'Tiga cara masuk: cafe tanpa modal, mitra bawa kamera, atau mitra bawa Raspberry Pi dan monitor. Untuk acara, sewa booth dihitung terpisah dengan tim.',
  })

  return (
    <>
      <PageHeader
        eyebrow="Skema"
        title="Tiga cara masuk."
        description="Cafe bisa ikut tanpa modal. Mitra modal bisa membawa barang dan menerima bagi hasil bulanan. Pilih sesuai modal atau barang yang kamu bawa."
        meta={
          <p className="font-sans text-label font-bold uppercase text-muted">
            {meta.location}, bagi hasil bulanan
          </p>
        }
      />

      <section className="bg-night pb-20 pt-12 lg:pb-28 lg:pt-16">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <SchemeList />

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-sans text-caption text-muted">
              Mau menyewa booth untuk acara? Hitungan sewa dan bagi hasil dibuat
              terpisah dengan tim.
            </p>
            <Link
              to="/#acara"
              className="inline-flex shrink-0 items-center gap-2 font-sans text-caption font-bold text-content no-underline transition-colors hover:text-accent"
            >
              Lihat acara <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-surface py-20 lg:py-28">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Perbandingan
              </p>
              <h2 className="mt-3 max-w-xl text-balance font-display text-h2 font-bold text-content">
                Bandingkan angkanya.
              </h2>
            </div>
            <p className="max-w-sm font-sans text-caption text-muted">
              Angka bagian mitra memakai skenario moderat (15 sesi per hari).
              Laba bersih dipotong biaya pengelola 15% sebelum dibagi.
            </p>
          </div>

          <div className="mt-8 hidden overflow-x-auto rounded-md border border-line/60 md:block">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-night">
                  {['Skema', 'Nilai masuk', 'Porsi modal', 'Bagian per bulan', 'Balik modal'].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-5 py-4 font-sans text-label font-bold uppercase text-muted"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {schemes.map((scheme) => (
                  <tr key={scheme.id} className="border-t border-line/50">
                    <th scope="row" className="px-5 py-4 text-left">
                      <Link
                        to={`/skema/${scheme.id}`}
                        className="inline-flex items-center gap-3 no-underline"
                      >
                        <span className="flex h-9 w-9 items-center justify-center text-accent">
                          <SchemeSymbol id={scheme.id} className="h-5 w-5" />
                        </span>
                        <span className="font-display text-feature font-bold text-content">
                          {scheme.name}
                        </span>
                      </Link>
                    </th>
                    <td className="px-5 py-4 font-sans text-caption font-bold tabular-nums text-near">
                      {scheme.investment}
                    </td>
                    <td className="px-5 py-4 font-sans text-caption tabular-nums text-muted">
                      {fact(scheme, 'Porsi modal')}
                    </td>
                    <td className="px-5 py-4 font-sans text-caption font-bold tabular-nums text-accent">
                      {scheme.monthly}
                    </td>
                    <td className="px-5 py-4 font-sans text-caption tabular-nums text-muted">
                      {scheme.payback}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 grid gap-3 md:hidden">
            {schemes.map((scheme) => (
              <Link
                key={scheme.id}
                to={`/skema/${scheme.id}`}
                className="block rounded-md border border-line/60 bg-night p-5 no-underline"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center text-accent">
                    <SchemeSymbol id={scheme.id} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-feature font-bold text-content">
                      {scheme.name}
                    </p>
                    <p className="font-sans text-small text-muted">{scheme.category}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="ml-auto font-sans text-body text-muted"
                  >
                    →
                  </span>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line/50 bg-line/50">
                  {[
                    { label: 'Nilai masuk', value: scheme.investment },
                    { label: 'Porsi modal', value: fact(scheme, 'Porsi modal') },
                    { label: 'Bagian per bulan', value: scheme.monthly },
                    { label: 'Balik modal', value: scheme.payback },
                  ].map((row) => (
                    <div key={row.label} className="bg-surface p-3">
                      <dt className="font-sans text-small text-muted">{row.label}</dt>
                      <dd className="mt-1 font-sans text-caption font-bold tabular-nums text-content">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Link>
            ))}
          </div>

          <p className="mt-5 font-sans text-small text-muted/70">
            Skema mitra memakai nilai barang yang disepakati dengan harga pasar.
            Semua angka adalah proyeksi, bukan jaminan.
          </p>
        </div>
      </section>

      <section className="border-t border-line/60 bg-night py-20 lg:py-24">
        <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
          <div className="flex flex-col gap-6 rounded-md border border-line/60 bg-surface p-8 sm:flex-row sm:items-center sm:justify-between lg:p-10">
            <div>
              <p className="font-sans text-label font-bold uppercase text-muted">
                Belum yakin?
              </p>
              <h2 className="mt-3 max-w-xl font-display text-h2 font-bold text-content">
                Hitung dulu, baru putuskan.
              </h2>
              <p className="mt-3 max-w-md font-sans text-caption text-muted">
                Ceritakan lokasi atau barang yang mau kamu bawa. Kami bantu pilih
                skema dan susun angkanya.
              </p>
            </div>
            <Link
              to="/#kontak"
              className="inline-flex shrink-0 items-center gap-3 rounded-pill bg-accent px-7 py-3.5 font-sans text-button font-bold uppercase text-night no-underline transition-transform duration-200 hover:scale-[1.03]"
            >
              Hubungi kami <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
