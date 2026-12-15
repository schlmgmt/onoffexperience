interface BrandLogoProps {
  variant?: 'horizontal' | 'stacked'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  toggleState?: 'auto' | 'on' | 'off'
  circleClassName?: string
  showPulse?: boolean
}

const MARK_SIZES = {
  sm: 'h-9',
  md: 'h-9 sm:h-10',
  lg: 'h-28 sm:h-32',
} as const

export function BrandLogo({
  variant = 'horizontal',
  size = 'md',
  className = '',
  toggleState = 'auto',
  circleClassName = 'duration-300 ease-out',
  showPulse = false,
}: BrandLogoProps) {
  const positionClass =
    toggleState === 'on'
      ? 'translate-y-0'
      : toggleState === 'off'
        ? 'translate-y-[113.187%]'
        : 'translate-y-0 dark:translate-y-[113.187%]'

  const mark = (
    <span
      className={`relative inline-block aspect-[260/224] shrink-0 select-none text-[#111113] dark:text-[#f6f4ef] ${MARK_SIZES[size]}`}
    >
      {/* Champagne ripple radiating from the O-toggle center when clicked ON */}
      {showPulse && (
        <span
          aria-hidden="true"
          className="animate-switch-pulse pointer-events-none absolute h-20 w-20 rounded-full border sm:h-24 sm:w-24"
          style={{
            left: '23.27%',
            top: '27.01%',
            borderColor: 'var(--accent-gold)',
          }}
        />
      )}

      {/* N and FF geometric letterforms */}
      <svg
        viewBox="0 0 260 224"
        fill="currentColor"
        aria-hidden="true"
        className="block h-full w-full"
      >
        <path d="M128 16H150L184 62V16H207V105H187L151 58V105H128Z" />
        <path d="M128 118H185V140H153V154H180V176H153V207H128Z" />
        <path d="M198 118H255V140H223V154H250V176H223V207H198Z" />
      </svg>

      {/* Interactive vertical O-pill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute isolate overflow-hidden rounded-full"
        style={{
          left: '1.923%',
          top: '2.232%',
          width: '42.692%',
          height: '95.536%',
        }}
      >
        <span
          className={`absolute aspect-square w-[81.982%] rounded-full transition-transform ${circleClassName} ${positionClass}`}
          style={{
            left: '9.009%',
            top: '4.673%',
            boxShadow: '0 0 0 200px currentColor',
          }}
        />
      </span>
    </span>
  )

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        {mark}
        <span
          className="mt-2.5 text-xl leading-none font-bold tracking-[0.02em] sm:text-2xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Experiences
        </span>
        <span
          className="mt-1.5 text-xs leading-none font-medium tracking-[0.06em] sm:text-sm"
          style={{ color: 'var(--text-primary)', opacity: 0.85 }}
        >
          Turn Moments On
        </span>
      </span>
    )
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none sm:gap-3 ${className}`}>
      {mark}
      <span className="flex flex-col leading-none">
        <span
          className="text-[15px] font-bold tracking-[0.02em] sm:text-[17px]"
          style={{ color: 'var(--text-primary)' }}
        >
          Experiences
        </span>
        <span
          className="mt-1 text-[10px] font-medium tracking-[0.04em] whitespace-nowrap sm:text-[11px]"
          style={{ color: 'var(--text-primary)', opacity: 0.82 }}
        >
          Turn Moments On
        </span>
      </span>
    </span>
  )
}
