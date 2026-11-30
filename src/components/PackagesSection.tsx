import { ArrowRight, Check } from 'lucide-react'
import { PACKAGES } from '../data/onoffData'
import { Reveal } from './Reveal'

interface PackagesSectionProps {
  onSelectPackage: (packageName: string) => void
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="border-y py-20 transition-colors duration-300"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="font-mono-tech text-[11px] tracking-[0.22em] uppercase"
              style={{ color: 'var(--accent-gold)' }}
            >
              Engagement Options
            </span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-5xl">
              Simple, transparent starting tiers.
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Every setup is tailored to your guest count, venue aesthetics, and city logistics.
            </p>
          </div>
        </Reveal>

        {/* Two-Column Option 3 Package Comparison */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {PACKAGES.map((pkg, index) => {
            const highlighted = Boolean(pkg.badge)
            return (
              <Reveal key={pkg.id} delayMs={index * 120} className="h-full">
                <div
                  className="surface-card flex h-full flex-col justify-between rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-8"
                  style={{
                    borderColor: highlighted ? 'var(--accent-gold)' : 'var(--border-hairline)',
                  }}
                >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-medium">{pkg.name}</h3>
                    {pkg.badge && (
                      <span
                        className="font-mono-tech rounded-full px-3 py-1 text-[10px] font-medium tracking-wider uppercase"
                        style={{
                          backgroundColor: 'var(--accent-gold-soft)',
                          color: 'var(--accent-gold)',
                        }}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-semibold">{pkg.price}</span>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      starting guide
                    </span>
                  </div>
                  <div
                    className="font-mono-tech mt-1 text-[11px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {pkg.duration}
                  </div>

                  <p
                    className="mt-4 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {pkg.summary}
                  </p>

                  <ul
                    className="mt-6 space-y-3 border-t pt-6 text-sm"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-gold)' }}
                        />
                        <span style={{ color: 'var(--text-secondary)' }}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name)}
                  className="btn-sheen mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-semibold tracking-wide transition-transform active:scale-[0.98]"
                  style={{
                    backgroundColor: highlighted ? 'var(--text-primary)' : 'var(--bg-subtle)',
                    color: highlighted ? 'var(--bg-canvas)' : 'var(--text-primary)',
                    border: highlighted ? 'none' : '1px solid var(--border-hairline)',
                  }}
                >
                  {pkg.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Custom Roadshow / Bespoke Build Banner */}
        <Reveal delayMs={180}>
          <div
            className="surface-card mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl px-6 py-5 sm:flex-row sm:items-center"
          >
            <div>
              <div className="text-sm font-semibold">
                Planning a multi-city brand roadshow or custom architectural booth?
              </div>
              <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                *Sample tariffs shown above exclude outstation travel and custom set fabrication.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectPackage('Custom Multi-City / Bespoke Fabrication')}
              className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold transition-opacity hover:opacity-75"
              style={{ color: 'var(--accent-gold)' }}
            >
              Get a tailored estimate in 24h
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
