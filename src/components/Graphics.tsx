const ACCENT = '#1ed760'

export function BoxMark({
  className = '',
  accentColor = ACCENT,
}: {
  className?: string
  accentColor?: string
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="13"
        y="13"
        width="74"
        height="74"
        rx="21"
        stroke="currentColor"
        strokeWidth="7"
      />
      <circle cx="50" cy="50" r="19" stroke="currentColor" strokeWidth="6" />
      <circle cx="50" cy="50" r="7.5" fill={accentColor} />
      <circle cx="76.5" cy="23.5" r="5" fill={accentColor} />
    </svg>
  )
}

export function BoothGraphic({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 440"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="34"
        y="24"
        width="292"
        height="392"
        rx="20"
        stroke="currentColor"
        strokeWidth="3"
      />

      <path d="M58 44v352" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      <path d="M302 44v352" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />

      <rect
        x="72"
        y="56"
        width="216"
        height="104"
        rx="14"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <circle cx="180" cy="108" r="43" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <circle cx="180" cy="108" r="31" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="180" cy="108" r="12" fill={ACCENT} />
      <path d="M143 108h-9M217 108h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <rect x="259" y="73" width="17" height="17" rx="4" fill={ACCENT} />

      <rect
        x="94"
        y="188"
        width="172"
        height="110"
        rx="10"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <rect x="116" y="234" width="86" height="18" rx="9" fill={ACCENT} />
      <path d="M214 243h30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M214 257h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

      <rect
        x="120"
        y="336"
        width="120"
        height="14"
        rx="7"
        stroke="currentColor"
        strokeWidth="2.5"
      />
      <rect x="140" y="356" width="80" height="30" rx="4" fill="currentColor" opacity="0.9" />
      <path d="M152 368h56M152 376h40" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" />

      <path d="M34 406h292" stroke="currentColor" strokeWidth="1.5" opacity="0.25" />
      <circle cx="76" cy="52" r="4" fill={ACCENT} />
    </svg>
  )
}
