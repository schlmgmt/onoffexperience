import { Quote } from 'lucide-react'
import { CASE_STUDIES } from '../data/onoffData'
import { Reveal } from './Reveal'

export function CaseStudiesSection() {
  return (
    <section id="results" className="py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span
              className="font-mono-tech text-[11px] tracking-[0.22em] uppercase"
              style={{ color: 'var(--accent-gold)' }}
            >
              Proven Results
            </span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-5xl">
              Curated across India&apos;s landmark venues.
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Sample deployments illustrating how each booth adapts to destination weddings,
              corporate galas, and private celebrations.
            </p>
          </div>
        </Reveal>

        {/* Alternating Zig-Zag Showcase Bands (Option 3) */}
        <div className="mt-16 space-y-16 sm:space-y-20">
          {CASE_STUDIES.map((study, index) => {
            const reverse = index % 2 === 1
            return (
              <Reveal key={study.id} delayMs={90}>
                <article
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                {/* Visual */}
                <div
                  className={`overflow-hidden rounded-2xl border lg:col-span-6 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={study.image}
                      alt={study.imageAlt}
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
                        {study.city}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Narrative & Testimonial */}
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                  <span
                    className="font-mono-tech text-[11px] tracking-[0.18em] uppercase"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {study.eventType}
                  </span>
                  <h3 className="font-display mt-2 text-3xl font-medium tracking-tight">
                    {study.title}
                  </h3>

                  <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
                    <p style={{ color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>Brief: </strong>
                      {study.challenge}
                    </p>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>Execution: </strong>
                      {study.solution}
                    </p>
                  </div>

                  {/* Metrics Row */}
                  <div
                    className="mt-6 grid grid-cols-3 gap-4 border-y py-4"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    {study.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-display text-2xl font-semibold">
                          {metric.value}
                        </div>
                        <div
                          className="font-mono-tech text-[10px] tracking-wider uppercase"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Paired Client Quote */}
                  <blockquote className="mt-5 flex gap-3">
                    <Quote
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: 'var(--accent-gold)' }}
                    />
                    <div>
                      <p
                        className="text-sm italic leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        &ldquo;{study.testimonial.quote}&rdquo;
                      </p>
                      <footer className="mt-2 text-xs font-semibold">
                        {study.testimonial.author}{' '}
                        <span
                          className="font-normal"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          · {study.testimonial.role}
                        </span>
                      </footer>
                    </div>
                  </blockquote>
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
