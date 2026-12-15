import { ArrowRight, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { BOOTH_EXPERIENCES } from '../data/onoffData'
import { HeroCelebration } from './HeroCelebration'

interface HeroShowcaseProps {
  onRequestQuote: (boothName?: string) => void
  onBookCall: () => void
  revealed?: boolean
}

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex) % total
  if (diff < 0) diff += total
  // For 4 items: 0 = center, 1 = right, 2 = back, 3 = left (-1)
  if (diff > total / 2) diff -= total
  return diff
}

export function HeroShowcase({
  onRequestQuote,
  onBookCall,
  revealed = true,
}: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [dragOffsetX, setDragOffsetX] = useState<number>(0)
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const stageRef = useRef<HTMLDivElement>(null)
  const dragStartXRef = useRef<number | null>(null)
  const didDragRef = useRef<boolean>(false)
  const wheelLockRef = useRef<number>(0)
  const wheelAccumRef = useRef<number>(0)

  const total = BOOTH_EXPERIENCES.length
  const activeBooth = BOOTH_EXPERIENCES[activeIndex] ?? BOOTH_EXPERIENCES[0]

  useEffect(() => {
    const node = stageRef.current
    if (!node) return

    function onWheel(e: WheelEvent) {
      const isHorizontalGesture = Math.abs(e.deltaX) > Math.abs(e.deltaY)
      const delta = isHorizontalGesture ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (delta === 0) return

      e.preventDefault()

      const now = Date.now()
      if (now < wheelLockRef.current) return

      wheelAccumRef.current += delta
      if (Math.abs(wheelAccumRef.current) >= 28) {
        const step = wheelAccumRef.current > 0 ? 1 : -1
        setActiveIndex((prev) => (((prev + step) % total) + total) % total)
        wheelAccumRef.current = 0
        wheelLockRef.current = now + 380
      }
    }

    node.addEventListener('wheel', onWheel, { passive: false })
    return () => node.removeEventListener('wheel', onWheel)
  }, [total])

  function goToIndex(nextIndex: number) {
    const wrapped = ((nextIndex % total) + total) % total
    setActiveIndex(wrapped)
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement
    if (target.closest('button, a')) return
    dragStartXRef.current = e.clientX
    didDragRef.current = false
    setIsDragging(true)
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!isDragging || dragStartXRef.current === null) return
    const delta = e.clientX - dragStartXRef.current
    if (Math.abs(delta) > 6) {
      didDragRef.current = true
    }
    setDragOffsetX(Math.max(-160, Math.min(160, delta)))
  }

  function finishDrag(e: PointerEvent<HTMLDivElement>) {
    if (!isDragging) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    if (dragOffsetX <= -36) {
      goToIndex(activeIndex + 1)
    } else if (dragOffsetX >= 36) {
      goToIndex(activeIndex - 1)
    }
    dragStartXRef.current = null
    setIsDragging(false)
    setDragOffsetX(0)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goToIndex(activeIndex - 1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      goToIndex(activeIndex + 1)
    }
  }

  return (
    <section id="showcase" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24">
      <HeroCelebration revealed={revealed} />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Statement Hero */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="hero-stagger mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] uppercase"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-secondary)',
              animationDelay: '40ms',
            }}
          >
            <span
              className="h-1.5 w-1.5 animate-pulse rounded-full"
              style={{ backgroundColor: 'var(--accent-gold)' }}
            />
            Off Work. ON PARTY. On Experiences.
          </div>

          <h1
            className="hero-stagger font-display text-4xl leading-[1.06] font-medium tracking-tight sm:text-6xl lg:text-[68px]"
            style={{ animationDelay: '130ms' }}
          >
            Let&apos;s Make Your Event{' '}
            <span className="italic" style={{ color: 'var(--accent-gold)' }}>
              Unforgettable.
            </span>
          </h1>

          <p
            className="hero-stagger mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)', animationDelay: '220ms' }}
          >
            We don&apos;t just click pictures, we create experiences that stay with you forever.
            Vintage DSLR Photo Booths, sleek iPad Photo Booths, and Video Guest Books for
            weddings, parties, corporate events, birthdays &amp; more.
          </p>

          <div
            className="hero-stagger mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={{ animationDelay: '310ms' }}
          >
            <button
              type="button"
              onClick={onBookCall}
              className="btn-sheen inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold tracking-wide transition-transform active:scale-[0.98] sm:w-auto"
              style={{
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-canvas)',
              }}
            >
              Book a Free 20-Min Call
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote(activeBooth.name)}
              className="inline-flex h-12 w-full items-center justify-center rounded-full border px-7 text-sm font-medium transition-colors hover:opacity-80 sm:w-auto"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-primary)',
              }}
            >
              Request Event Quote
            </button>
          </div>
        </div>

        {/* Stacked Coverflow Horizontal Booth Slider */}
        <div className="hero-stagger mt-14" style={{ animationDelay: '400ms' }}>
          <div
            ref={stageRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Booth experiences"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className="relative mx-auto flex h-[590px] w-full max-w-5xl touch-pan-y select-none items-center justify-center overflow-hidden py-6 focus:outline-none sm:h-[640px] md:h-[660px]"
            style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          >
            {BOOTH_EXPERIENCES.map((booth, index) => {
              const offset = getCircularOffset(index, activeIndex, total)
              const isCenter = offset === 0
              const isRight = offset === 1
              const isLeft = offset === -1
              const isBack = !isCenter && !isRight && !isLeft

              let translatePercent = 0
              let scale = 1
              let opacity = 1
              let zIndex = 30

              if (isLeft) {
                translatePercent = -56
                scale = 0.84
                opacity = 0.68
                zIndex = 20
              } else if (isRight) {
                translatePercent = 56
                scale = 0.84
                opacity = 0.68
                zIndex = 20
              } else if (isBack) {
                translatePercent = 0
                scale = 0.68
                opacity = 0
                zIndex = 10
              }

              const dragShift = isBack ? 0 : dragOffsetX * (isCenter ? 0.65 : 0.45)

              return (
                <article
                  key={booth.id}
                  onClick={() => {
                    if (didDragRef.current) return
                    if (!isCenter && !isBack) {
                      goToIndex(index)
                    }
                  }}
                  aria-hidden={isBack}
                  className={`surface-card absolute w-[82vw] max-w-[350px] overflow-hidden rounded-2xl sm:w-[430px] sm:max-w-none md:w-[470px] ${
                    !isCenter && !isBack ? 'cursor-pointer' : ''
                  }`}
                  style={{
                    zIndex,
                    opacity,
                    pointerEvents: isBack ? 'none' : 'auto',
                    transform: `translate3d(calc(${translatePercent}% + ${dragShift}px), 0, 0) scale(${scale})`,
                    transition: isDragging
                      ? 'opacity 250ms ease, box-shadow 300ms ease'
                      : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease, box-shadow 420ms ease, border-color 420ms ease',
                    borderColor: isCenter ? 'var(--accent-gold)' : 'var(--border-hairline)',
                    boxShadow: isCenter
                      ? '0 22px 55px -15px rgba(0, 0, 0, 0.45), 0 0 36px -6px rgba(212, 180, 117, 0.35)'
                      : '0 14px 30px -15px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  {/* Card Photo */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={booth.image}
                      alt={booth.imageAlt}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(9,9,11,0.72) 0%, rgba(9,9,11,0.1) 50%, transparent 100%)',
                      }}
                    />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span
                        className="font-mono-tech rounded-full border px-2.5 py-1 text-[10px] tracking-wider uppercase backdrop-blur-md"
                        style={{
                          backgroundColor: 'rgba(12, 12, 14, 0.72)',
                          borderColor: 'rgba(255, 255, 255, 0.16)',
                          color: '#D4B475',
                        }}
                      >
                        Booth {booth.index}
                      </span>
                      <span
                        className="font-mono-tech rounded-full border px-2.5 py-1 text-[10px] tracking-wider uppercase backdrop-blur-md"
                        style={{
                          backgroundColor: 'rgba(12, 12, 14, 0.72)',
                          borderColor: 'rgba(255, 255, 255, 0.16)',
                          color: '#E7E4DC',
                        }}
                      >
                        {booth.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-6">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="font-display text-2xl leading-tight font-medium tracking-tight sm:text-[26px]">
                          {booth.name}
                        </h2>
                        <p
                          className="mt-1 text-xs font-medium sm:text-sm"
                          style={{ color: 'var(--accent-gold)' }}
                        >
                          {booth.tagline}
                        </p>
                      </div>
                      <Sparkles
                        className="mt-1 h-4 w-4 shrink-0"
                        style={{ color: 'var(--accent-gold)' }}
                      />
                    </div>

                    <p
                      className="mt-3 line-clamp-3 text-xs leading-relaxed sm:text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {booth.description}
                    </p>

                    {/* Key Specs */}
                    <div
                      className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t pt-4 text-xs"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div>
                        <span
                          className="font-mono-tech block text-[10px] uppercase"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Service &amp; Crew
                        </span>
                        <span className="font-semibold">{booth.specs.durationAndCrew}</span>
                      </div>
                      <div>
                        <span
                          className="font-mono-tech block text-[10px] uppercase"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Delivery
                        </span>
                        <span className="font-semibold">{booth.specs.delivery}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      tabIndex={isCenter ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation()
                        if (!isCenter) {
                          goToIndex(index)
                          return
                        }
                        onRequestQuote(booth.name)
                      }}
                      className="btn-sheen mt-5 inline-flex h-10 w-full items-center justify-between rounded-xl border px-4 text-xs font-semibold transition-colors hover:opacity-85"
                      style={{
                        borderColor: isCenter ? 'var(--text-primary)' : 'var(--border-hairline)',
                        backgroundColor: isCenter ? 'var(--text-primary)' : 'var(--bg-subtle)',
                        color: isCenter ? 'var(--bg-canvas)' : 'var(--text-primary)',
                      }}
                    >
                      <span>Inquire about {booth.name}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Minimal Status Bar */}
          <div className="mt-2 flex flex-col items-center gap-2">
            <div className="flex items-center justify-center gap-2">
              {BOOTH_EXPERIENCES.map((booth, index) => {
                const isActive = index === activeIndex
                return (
                  <span
                    key={booth.id}
                    aria-hidden="true"
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: isActive ? '28px' : '8px',
                      backgroundColor: isActive ? 'var(--accent-gold)' : 'var(--border-hairline)',
                    }}
                  />
                )
              })}
            </div>
            <span
              className="font-mono-tech text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              Drag or scroll horizontally · 0{activeIndex + 1} / 0{BOOTH_EXPERIENCES.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
