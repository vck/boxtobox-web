import type { ReactNode } from 'react'
import { useIntersection } from '../hooks/useIntersection'

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const { ref, visible } = useIntersection(0.12)

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </div>
  )
}

export function SectionLabel({
  children,
  index,
  className = '',
}: {
  children: ReactNode
  index?: string
  className?: string
}) {
  return (
    <div className={`flex items-baseline gap-3 ${className}`}>
      {index && (
        <span className="font-sans text-label font-bold tabular-nums text-accent">
          {index}
        </span>
      )}
      <span className="font-sans text-label font-bold uppercase text-muted">
        {children}
      </span>
    </div>
  )
}
