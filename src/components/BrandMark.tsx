import { BoxMark } from './Graphics'

const sizes = {
  default: { gap: 'gap-2.5', mark: 'h-7 w-7', word: 'text-h3' },
  display: {
    gap: 'gap-3 sm:gap-6 lg:gap-8',
    mark: 'h-11 w-11 sm:h-24 sm:w-24 lg:h-40 lg:w-40',
    word: 'text-[1.75rem] sm:text-[clamp(2.5rem,8vw,7rem)]',
  },
}

export default function BrandMark({
  tone = 'dark',
  size = 'default',
  className = '',
}: {
  tone?: 'light' | 'dark'
  size?: keyof typeof sizes
  className?: string
}) {
  const text = tone === 'dark' ? 'text-content' : 'text-night'
  const scale = sizes[size]

  return (
    <span className={`inline-flex items-center ${scale.gap} ${className}`}>
      <BoxMark className={`${scale.mark} shrink-0 ${text}`} />
      <span
        className={`font-display ${scale.word} font-bold leading-none tracking-[-0.04em] ${text}`}
      >
        boxtobox
      </span>
    </span>
  )
}
