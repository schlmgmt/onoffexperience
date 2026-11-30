import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

export function BackToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 360)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function scrollToTop() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className={`surface-card fixed right-5 bottom-5 z-40 inline-flex h-11 items-center gap-2 rounded-full px-3.5 text-xs font-medium shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 sm:right-7 sm:bottom-7 ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      }`}
      style={{
        borderColor: 'var(--border-hairline)',
        color: 'var(--text-primary)',
      }}
    >
      <ArrowUp className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
      <span className="hidden sm:inline">Top</span>
    </button>
  )
}
