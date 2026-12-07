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
      {id === 'cafe' && (
        <>
          <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
          <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17" />
          <path d="M6 5.5c.6-.8.6-1.7 0-2.5M10 5.5c.6-.8.6-1.7 0-2.5" />
          <circle cx="19" cy="18.5" r="1.25" fill={ACCENT} stroke="none" />
        </>
      )}

      {id === 'mitra-kamera' && (
        <>
          <path d="M3.5 8.5h3l1.5-2h8l1.5 2h3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z" />
          <circle cx="12" cy="13" r="3.5" />
          <circle cx="17.5" cy="10.5" r="1.25" fill={ACCENT} stroke="none" />
        </>
      )}

      {id === 'mitra-pi-monitor' && (
        <>
          <rect x="3" y="4.5" width="18" height="11" rx="1.5" />
          <path d="M9 20h6M12 15.5V20" />
          <path d="M8 8h5M8 11h3" />
          <circle cx="18" cy="8" r="1.25" fill={ACCENT} stroke="none" />
        </>
      )}
    </svg>
  )
}
