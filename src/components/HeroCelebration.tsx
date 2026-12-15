import { PartyPopper } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

interface ConfettiParticle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  height: number
  color: string
  rotation: number
  rotationSpeed: number
  tiltPhase: number
  tiltSpeed: number
  alpha: number
  decay: number
  shape: 'ribbon' | 'spark' | 'circle'
}

interface AmbientSparkle {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  phase: number
  speed: number
}

const CELEBRATION_COLORS = [
  '#D4B475', // Champagne gold
  '#E8CFA0', // Soft gold foil
  '#9A7B3E', // Antique brass
  '#C98A7A', // Rose champagne
  '#F3EFE6', // Warm pearl
  '#A39F97', // Platinum silver
]

function PartyPopperSvg({
  mirrored = false,
  popping = false,
}: {
  mirrored?: boolean
  popping?: boolean
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`h-9 w-9 transition-transform duration-300 sm:h-11 sm:w-11 ${
        mirrored ? '-scale-x-100' : ''
      } ${popping ? 'scale-110 -rotate-12' : 'scale-100 rotate-0'}`}
    >
      {/* Cone body */}
      <path
        d="M12 52L26 22L42 38L12 52Z"
        fill="var(--accent-gold-soft)"
        stroke="var(--accent-gold)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Diagonal luxury stripes */}
      <path
        d="M19 37L27 45M23 29L34 40"
        stroke="var(--accent-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Burst rays */}
      <path
        d="M36 20L46 10M43 27L55 24M31 15L34 6"
        stroke="var(--accent-gold)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      {/* Sparkle accents */}
      <circle cx="51" cy="15" r="2" fill="var(--accent-gold)" />
      <circle cx="40" cy="8" r="1.5" fill="var(--accent-gold)" opacity="0.75" />
      <circle cx="54" cy="32" r="1.5" fill="var(--accent-gold)" opacity="0.75" />
    </svg>
  )
}

export function HeroCelebration({ revealed = true }: { revealed?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<ConfettiParticle[]>([])
  const ambientRef = useRef<AmbientSparkle[]>([])
  const rafRef = useRef<number | null>(null)
  const hasInitialBurstRef = useRef(false)
  const [popping, setPopping] = useState(false)
  const [reducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  const spawnBurst = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return

    const leftOrigin = { x: width < 640 ? 28 : width * 0.14, y: height * 0.56 }
    const rightOrigin = { x: width < 640 ? width - 28 : width * 0.86, y: height * 0.56 }
    const countPerSide = width < 640 ? 26 : 42

    const next: ConfettiParticle[] = []
    for (const [sideIndex, origin] of [leftOrigin, rightOrigin].entries()) {
      const baseAngle = sideIndex === 0 ? -Math.PI * 0.34 : -Math.PI * 0.66
      for (let i = 0; i < countPerSide; i++) {
        const angle = baseAngle + (Math.random() - 0.5) * 0.68
        const speed = 4.5 + Math.random() * 6.5
        const roll = Math.random()
        const shape: ConfettiParticle['shape'] =
          roll < 0.6 ? 'ribbon' : roll < 0.85 ? 'spark' : 'circle'

        next.push({
          x: origin.x,
          y: origin.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          size: shape === 'ribbon' ? 6 + Math.random() * 5 : 2.5 + Math.random() * 2.5,
          height: shape === 'ribbon' ? 3 + Math.random() * 3 : 3,
          color: CELEBRATION_COLORS[Math.floor(Math.random() * CELEBRATION_COLORS.length)],
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.18,
          tiltPhase: Math.random() * Math.PI * 2,
          tiltSpeed: 0.08 + Math.random() * 0.08,
          alpha: 0.95,
          decay: 0.0055 + Math.random() * 0.0045,
          shape,
        })
      }
    }

    particlesRef.current = [...particlesRef.current, ...next]
    setPopping(true)
    window.setTimeout(() => setPopping(false), 360)
  }, [])

  useEffect(() => {
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    function syncSize() {
      if (!canvas || !ctx) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (ambientRef.current.length === 0 && w > 0 && h > 0) {
        ambientRef.current = Array.from({ length: 16 }, () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 1.6,
          vy: -0.15 - Math.random() * 0.25,
          vx: (Math.random() - 0.5) * 0.18,
          phase: Math.random() * Math.PI * 2,
          speed: 0.02 + Math.random() * 0.025,
        }))
      }
    }

    syncSize()
    window.addEventListener('resize', syncSize)

    function tick() {
      if (!canvas || !ctx) return
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      // Gentle ambient champagne shimmer
      for (const s of ambientRef.current) {
        s.x += s.vx
        s.y += s.vy
        s.phase += s.speed
        if (s.y < -8) {
          s.y = h + 8
          s.x = Math.random() * w
        }
        const opacity = 0.16 + 0.22 * (0.5 + 0.5 * Math.sin(s.phase))
        ctx.save()
        ctx.globalAlpha = opacity
        ctx.fillStyle = '#D4B475'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      // Active party popper burst particles
      const remaining: ConfettiParticle[] = []
      for (const p of particlesRef.current) {
        p.vx *= 0.985
        p.vy = p.vy * 0.985 + 0.14
        p.x += p.vx
        p.y += p.vy
        p.rotation += p.rotationSpeed
        p.tiltPhase += p.tiltSpeed
        p.alpha -= p.decay

        if (p.alpha <= 0.02 || p.y > h + 24) continue
        remaining.push(p)

        ctx.save()
        ctx.globalAlpha = Math.max(0, p.alpha)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.fillStyle = p.color

        if (p.shape === 'ribbon') {
          const flutterScale = 0.35 + 0.65 * Math.abs(Math.cos(p.tiltPhase))
          ctx.fillRect(-p.size / 2, (-p.height * flutterScale) / 2, p.size, p.height * flutterScale)
        } else if (p.shape === 'spark') {
          ctx.beginPath()
          ctx.moveTo(0, -p.size)
          ctx.lineTo(p.size * 0.35, -p.size * 0.35)
          ctx.lineTo(p.size, 0)
          ctx.lineTo(p.size * 0.35, p.size * 0.35)
          ctx.lineTo(0, p.size)
          ctx.lineTo(-p.size * 0.35, p.size * 0.35)
          ctx.lineTo(-p.size, 0)
          ctx.lineTo(-p.size * 0.35, -p.size * 0.35)
          ctx.closePath()
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      }
      particlesRef.current = remaining
      rafRef.current = window.requestAnimationFrame(tick)
    }

    rafRef.current = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('resize', syncSize)
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current)
      }
    }
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion || !revealed || hasInitialBurstRef.current) return
    hasInitialBurstRef.current = true
    const timer = window.setTimeout(() => {
      spawnBurst()
    }, 220)
    return () => window.clearTimeout(timer)
  }, [revealed, reducedMotion, spawnBurst])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[430px] w-full sm:h-[490px]"
      />

      {/* Interactive Left & Right Luxury Party Popper Accents */}
      <button
        type="button"
        onClick={spawnBurst}
        title="Celebrate — pop confetti"
        aria-label="Replay celebration confetti burst"
        className="group absolute top-44 left-2 z-10 hidden rounded-full p-2 transition-transform hover:scale-110 active:scale-95 sm:left-6 sm:block lg:left-12"
      >
        <PartyPopperSvg popping={popping} />
      </button>

      <button
        type="button"
        onClick={spawnBurst}
        title="Celebrate — pop confetti"
        aria-label="Replay celebration confetti burst"
        className="group absolute top-44 right-2 z-10 hidden rounded-full p-2 transition-transform hover:scale-110 active:scale-95 sm:right-6 sm:block lg:right-12"
      >
        <PartyPopperSvg mirrored popping={popping} />
      </button>

      {/* Mobile compact celebration trigger */}
      {!reducedMotion && (
        <div className="relative z-10 mb-3 flex justify-center sm:hidden">
          <button
            type="button"
            onClick={spawnBurst}
            className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-transform active:scale-95"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--accent-gold)',
            }}
          >
            <PartyPopper className="h-3.5 w-3.5" aria-hidden="true" />
            Pop to Celebrate
          </button>
        </div>
      )}
    </>
  )
}
