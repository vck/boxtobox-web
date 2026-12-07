import type { ReactNode } from 'react'

export default function PageHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  meta?: ReactNode
}) {
  return (
    <header className="border-b border-line/60 bg-night pb-12 pt-32 lg:pb-16 lg:pt-40">
      <div className="mx-auto w-full max-w-shell px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div>
            <p className="flex items-center gap-3 font-sans text-label font-bold uppercase text-muted">
              <span aria-hidden="true" className="h-px w-8 bg-line-light" />
              {eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl text-balance font-display text-h1 font-bold text-content lg:text-display">
              {title}
            </h1>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-body text-muted">{description}</p>
            {meta && <div className="mt-5 border-t border-line/50 pt-4">{meta}</div>}
          </div>
        </div>
      </div>
    </header>
  )
}
