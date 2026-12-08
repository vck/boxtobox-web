import type { SchemeId } from '../data/company'

const ACCENT = '#1ed760'

export function SchemeSymbol({
  id,
  className = '',
}: {
  id: SchemeId
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {id === 'event' && (
        <>
          <path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7Z" />
          <path d="M9 7v10" strokeDasharray="2 2" />
          <circle cx="18" cy="12" r="1.25" fill={ACCENT} stroke="none" />
        </>
      )}

      {id === 'cafe' && (
        <>
          <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
          <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" />
          <path d="M6 5.5c.6-.8.6-1.7 0-2.5M10 5.5c.6-.8.6-1.7 0-2.5" />
          <circle cx="19" cy="18.5" r="1.25" fill={ACCENT} stroke="none" />
        </>
      )}

      {id === 'investor' && (
        <>
          <path d="M4 19V5M4 19h16" />
          <path d="M7 15l4-4 3 3 5-6" />
          <circle cx="19" cy="8" r="1.25" fill={ACCENT} stroke="none" />
        </>
      )}
    </svg>
  )
}
