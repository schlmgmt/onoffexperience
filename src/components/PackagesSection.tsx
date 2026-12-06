import { ArrowRight, Check, Clock, Sparkles, Users } from 'lucide-react'
import {
  ADD_ONS,
  PACKAGE_INCLUSIONS,
  PHOTO_BOOTH_PACKAGES,
  VIDEO_GUEST_BOOK_PACKAGE,
} from '../data/onoffData'
import { Reveal } from './Reveal'

interface PackagesSectionProps {
  onSelectPackage: (packageName: string, boothName?: string) => void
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
              Photo Booth Packages
            </span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-5xl">
              Transparent pricing for every guest count.
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Same transparent tiers across our Vintage Photo Booth (Pedestal &amp; Tripod) and
              iPad Photo Booth.
            </p>
          </div>
        </Reveal>

        {/* Service Duration & Assistants Banner */}
        <Reveal delayMs={60}>
          <div className="surface-card mt-8 flex flex-wrap items-center justify-center gap-6 rounded-2xl px-5 py-3.5 text-xs font-medium">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
              <span>Service Duration: 4–5 Hours</span>
            </span>
            <span className="hidden h-3.5 w-px sm:inline-block" style={{ backgroundColor: 'var(--border-hairline)' }} />
            <span className="inline-flex items-center gap-2">
              <Users className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
              <span>Booth Assistants: 2 On-Site</span>
            </span>
            <span className="hidden h-3.5 w-px sm:inline-block" style={{ backgroundColor: 'var(--border-hairline)' }} />
            <span style={{ color: 'var(--text-secondary)' }}>
              20% Advance Token Confirms Booking
            </span>
          </div>
        </Reveal>

        {/* 4 Photo Booth Tiers */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PHOTO_BOOTH_PACKAGES.map((pkg, index) => {
            const highlighted = pkg.id === 'unlimited' || pkg.id === 'premium'
            const optionValue = `${pkg.name} — ${pkg.printsLabel} (${pkg.price})`
            return (
              <Reveal key={pkg.id} delayMs={index * 75} className="h-full">
                <div
                  className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  style={{
                    borderColor: pkg.badge ? 'var(--accent-gold)' : 'var(--border-hairline)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium">{pkg.name}</h3>
                      {pkg.badge && (
                        <span
                          className="font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wider uppercase"
                          style={{
                            backgroundColor: 'var(--accent-gold-soft)',
                            color: 'var(--accent-gold)',
                          }}
                        >
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <div
                      className="font-mono-tech mt-3 text-xs font-medium tracking-wide uppercase"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      {pkg.printsLabel}
                    </div>

                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="font-display text-4xl font-semibold">{pkg.price}</span>
                      <span
                        className="text-sm line-through"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {pkg.originalPrice}
                      </span>
                    </div>

                    <div
                      className="mt-4 space-y-1 border-t pt-4 text-xs"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <div>{pkg.duration}</div>
                      <div>{pkg.assistants}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(optionValue)}
                    className="btn-sheen mt-6 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full text-xs font-semibold tracking-wide transition-transform active:scale-[0.98]"
                    style={{
                      backgroundColor: highlighted ? 'var(--text-primary)' : 'var(--bg-subtle)',
                      color: highlighted ? 'var(--bg-canvas)' : 'var(--text-primary)',
                      border: highlighted ? 'none' : '1px solid var(--border-hairline)',
                    }}
                  >
                    Select {pkg.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Shared What's Included */}
        <Reveal delayMs={140}>
          <div className="surface-card mt-8 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h3 className="font-display text-2xl font-medium">
                What&apos;s included in every Photo Booth package
              </h3>
              <span
                className="font-mono-tech text-[11px] uppercase"
                style={{ color: 'var(--accent-gold)' }}
              >
                All-Inclusive Setup
              </span>
            </div>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              {PACKAGE_INCLUSIONS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-gold)' }}
                  />
                  <span style={{ color: 'var(--text-secondary)' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Video Guest Book + Add-Ons */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Video Guest Book Card */}
          <Reveal delayMs={160} className="lg:col-span-7">
            <div
              className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
              style={{ borderColor: 'var(--accent-gold)' }}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      {VIDEO_GUEST_BOOK_PACKAGE.subtitle}
                    </span>
                    <h3 className="font-display mt-1 text-3xl font-medium">
                      {VIDEO_GUEST_BOOK_PACKAGE.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-3xl font-semibold">
                      {VIDEO_GUEST_BOOK_PACKAGE.price}
                    </div>
                    <div className="font-mono-tech text-[10px] uppercase" style={{ color: 'var(--text-muted)' }}>
                      Complete Setup
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {VIDEO_GUEST_BOOK_PACKAGE.styles.map((styleOption) => (
                    <div
                      key={styleOption.name}
                      className="surface-subtle rounded-xl p-4"
                    >
                      <div className="text-sm font-semibold">{styleOption.name}</div>
                      <div
                        className="font-mono-tech text-[10px] tracking-wider uppercase"
                        style={{ color: 'var(--accent-gold)' }}
                      >
                        {styleOption.label}
                      </div>
                      <ul className="mt-2.5 space-y-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {styleOption.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-1.5">
                            <span style={{ color: 'var(--accent-gold)' }}>·</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: 'var(--border-hairline)' }}>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  HD Video Recording · Touch Screen · Save All Messages
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSelectPackage('Video Guest Book — ₹29,990', 'Video Guest Book')
                  }
                  className="btn-sheen inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-canvas)',
                  }}
                >
                  Book Video Guest Book
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Keepsake Add-Ons Card */}
          <Reveal delayMs={200} className="lg:col-span-5">
            <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-[10px] tracking-[0.2em] uppercase"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Optional Add-Ons
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
                </div>
                <h3 className="font-display mt-1 text-2xl font-medium">
                  Custom Keepsakes &amp; Souvenirs
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Make it more memorable with personalized takeaways your guests can hold onto.
                </p>

                <div className="mt-5 space-y-3">
                  {ADD_ONS.map((addon) => (
                    <div
                      key={addon.title}
                      className="surface-subtle rounded-xl p-3.5"
                    >
                      <div className="text-xs font-semibold">{addon.title}</div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {addon.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage('Custom / Combo Package', 'Combo: Photo Booth + Video Guest Book')}
                className="mt-6 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-full border text-xs font-semibold transition-colors hover:opacity-80"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--accent-gold)' }}
              >
                Inquire About Add-Ons &amp; Combos
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
