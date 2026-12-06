import { Check } from 'lucide-react'
import { EXPERIENCE_HIGHLIGHTS } from '../data/onoffData'
import { Reveal } from './Reveal'

export function CaseStudiesSection() {
  return (
    <section id="experiences" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="font-mono-tech text-[11px] tracking-[0.22em] uppercase"
              style={{ color: 'var(--accent-gold)' }}
            >
              Our Experiences
            </span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-5xl">
              Crafted for every kind of celebration.
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              From DSLR vintage booths with instant prints to sleek iPad stations and interactive
              video guest books.
            </p>
          </div>
        </Reveal>

        {/* Alternating Zig-Zag Showcase Bands */}
        <div className="mt-16 space-y-16 sm:space-y-20">
          {EXPERIENCE_HIGHLIGHTS.map((item, index) => {
            const reverse = index % 2 === 1
            return (
              <Reveal key={item.id} delayMs={90}>
                <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* Visual */}
                  <div
                    className={`overflow-hidden rounded-2xl border lg:col-span-6 ${
                      reverse ? 'lg:order-2' : ''
                    }`}
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div className="absolute top-3 left-3">
                        <span
                          className="font-mono-tech rounded-full border px-3 py-1 text-[10px] tracking-wider uppercase backdrop-blur-md"
                          style={{
                            backgroundColor: 'rgba(12, 12, 14, 0.72)',
                            borderColor: 'rgba(255, 255, 255, 0.16)',
                            color: '#F6F4EF',
                          }}
                        >
                          {item.badge}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Narrative & Highlights */}
                  <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                    <span
                      className="font-mono-tech text-[11px] tracking-[0.18em] uppercase"
                      style={{ color: 'var(--accent-gold)' }}
                    >
                      {item.eyebrow}
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-medium tracking-tight">
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 text-sm font-medium"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.subtitle}
                    </p>
                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.description}
                    </p>

                    <ul
                      className="mt-5 space-y-2.5 border-y py-4 text-sm"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      {item.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: 'var(--accent-gold)' }}
                          />
                          <span style={{ color: 'var(--text-secondary)' }}>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <p
                      className="font-mono-tech mt-4 text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.metaNote}
                    </p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
