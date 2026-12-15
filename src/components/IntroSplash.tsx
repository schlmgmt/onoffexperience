import { useEffect, useState } from 'react'
import { BrandLogo } from './BrandLogo'

interface IntroSplashProps {
  onReveal: () => void
  onComplete: () => void
}

type SplashPhase = 'entering' | 'off' | 'on' | 'exiting'

export function IntroSplash({ onReveal, onComplete }: IntroSplashProps) {
  const [phase, setPhase] = useState<SplashPhase>('entering')

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      onReveal()
      onComplete()
      return
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    let innerRafId = 0
    const rafId = window.requestAnimationFrame(() => {
      innerRafId = window.requestAnimationFrame(() => {
        setPhase('off')
      })
    })

    const toggleOnTimer = window.setTimeout(() => {
      setPhase('on')
    }, 440)

    const revealTimer = window.setTimeout(() => {
      setPhase('exiting')
      onReveal()
    }, 1360)

    const completeTimer = window.setTimeout(() => {
      onComplete()
    }, 2120)

    return () => {
      document.body.style.overflow = previousOverflow
      window.cancelAnimationFrame(rafId)
      window.cancelAnimationFrame(innerRafId)
      window.clearTimeout(toggleOnTimer)
      window.clearTimeout(revealTimer)
      window.clearTimeout(completeTimer)
    }
  }, [onReveal, onComplete])

  const isOn = phase === 'on' || phase === 'exiting'
  const isVisible = phase !== 'entering'
  const isExiting = phase === 'exiting'

  return (
    <div
      aria-hidden={isExiting}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 transition-opacity duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      {/* Subtle dimmer while switch is OFF that lifts smoothly when turned ON */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-700 ease-out ${
          isOn ? 'opacity-0' : 'opacity-[0.06] dark:opacity-35'
        }`}
      />

      {/* Warm champagne radial bloom that illuminates as the switch turns ON */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-72 w-72 rounded-full blur-3xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[26rem] sm:w-[26rem] ${
          isExiting
            ? 'scale-125 opacity-0'
            : isOn
              ? 'scale-110 opacity-100'
              : 'scale-75 opacity-0'
        }`}
        style={{ backgroundColor: 'var(--accent-gold-soft)' }}
      />

      <div
        className={`relative flex flex-col items-center transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExiting
            ? '-translate-y-4 scale-[1.04] opacity-0'
            : !isVisible
              ? 'scale-[0.94] opacity-0'
              : isOn
                ? 'scale-100 opacity-100'
                : 'scale-[0.97] opacity-65'
        }`}
      >
        <BrandLogo
          variant="stacked"
          size="lg"
          toggleState={isOn ? 'on' : 'off'}
          circleClassName="duration-[540ms] ease-[cubic-bezier(0.34,1.38,0.64,1)]"
          showPulse={isOn}
        />

        {/* Expanding champagne hairline accent */}
        <div
          aria-hidden="true"
          className={`mt-6 h-px w-24 origin-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isExiting
              ? 'scale-x-125 opacity-0'
              : isOn
                ? 'scale-x-100 opacity-80'
                : 'scale-x-0 opacity-0'
          }`}
          style={{ backgroundColor: 'var(--accent-gold)' }}
        />
      </div>
    </div>
  )
}
