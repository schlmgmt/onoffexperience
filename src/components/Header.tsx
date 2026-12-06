import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

interface HeaderProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onBookCall: () => void
}

const NAV_LINKS = [
  { label: 'Booths', href: '#showcase' },
  { label: 'How It Works', href: '#process' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Packages', href: '#packages' },
  { label: 'FAQ', href: '#faq' },
]

export function Header({ theme, onToggleTheme, onBookCall }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function updateProgress() {
      const bar = progressRef.current
      if (!bar) return
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      bar.style.transform = `scaleX(${ratio})`
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor:
          theme === 'dark' ? 'rgba(9, 9, 11, 0.82)' : 'rgba(250, 248, 245, 0.85)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
        {/* Brand Wordmark */}
        <a href="#" className="group flex flex-col focus:outline-none">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-12 items-center rounded-full border p-1 transition-all duration-300"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-subtle)',
              }}
              aria-hidden="true"
            >
              <span
                className={`h-4 w-4 rounded-full transition-transform duration-300 ${
                  theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                }`}
                style={{ backgroundColor: 'var(--accent-gold)' }}
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold tracking-[0.22em] uppercase">
                ONOFF
              </span>
              <span
                className="font-mono-tech text-[9px] tracking-[0.26em] uppercase"
                style={{ color: 'var(--text-secondary)' }}
              >
                Experiences
              </span>
            </div>
          </div>
          <span
            className="mt-1 text-[10px] leading-none tracking-[0.04em] whitespace-nowrap sm:text-[11px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="font-display italic">Off Work.</span>{' '}
            <span className="font-semibold tracking-[0.06em]" style={{ color: 'var(--accent-gold)' }}>
              ON PARTY.
            </span>{' '}
            <span className="font-display italic">On Experiences.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wide transition-opacity hover:opacity-70"
              style={{ color: 'var(--text-secondary)' }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors hover:opacity-85"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onBookCall}
            className="btn-sheen hidden h-9 items-center rounded-full px-4 text-xs font-semibold tracking-wide transition-transform active:scale-[0.98] sm:inline-flex"
            style={{
              backgroundColor: 'var(--text-primary)',
              color: 'var(--bg-canvas)',
            }}
          >
            Book a Call
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border md:hidden"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-4 md:hidden"
          style={{
            borderColor: 'var(--border-hairline)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onBookCall()
              }}
              className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-full text-xs font-semibold tracking-wide"
              style={{
                backgroundColor: 'var(--text-primary)',
                color: 'var(--bg-canvas)',
              }}
            >
              Book a 20-Min Discovery Call
            </button>
          </div>
        </div>
      )}

      {/* Champagne Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left"
          style={{
            backgroundColor: 'var(--accent-gold)',
            transform: 'scaleX(0)',
          }}
        />
      </div>
    </header>
  )
}
