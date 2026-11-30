import { MapPin } from 'lucide-react'
import { PAN_INDIA_CITIES, PROCESS_STEPS } from '../data/onoffData'
import { Reveal } from './Reveal'

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-y py-20 transition-colors duration-300"
      style={{
        borderColor: 'var(--border-hairline)',
        backgroundColor: 'var(--bg-subtle)',
      }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span
                className="font-mono-tech text-[11px] tracking-[0.22em] uppercase"
                style={{ color: 'var(--accent-gold)' }}
              >
                How We Work
              </span>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
                White-glove execution from brief to final print.
              </h2>
            </div>
            <p className="max-w-sm text-sm" style={{ color: 'var(--text-secondary)' }}>
              Engineered to blend seamlessly with heritage palaces, luxury ballrooms, and brand
              environments.
            </p>
          </div>
        </Reveal>

        {/* 3-Step Narrative Process */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 110} className="h-full">
              <div
                className="surface-card flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-xs font-medium"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    {step.number}
                  </span>
                  <span
                    className="h-px flex-1 ml-4"
                    style={{ backgroundColor: 'var(--border-hairline)' }}
                  />
                </div>
                <h3 className="font-display mt-5 text-2xl font-medium">{step.title}</h3>
                <p
                  className="mt-2.5 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {step.description}
                </p>
              </div>
              <div
                className="font-mono-tech mt-6 border-t pt-4 text-[11px]"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-muted)',
                }}
              >
                {step.detail}
              </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Pan-India Presence Strip */}
        <Reveal delayMs={180}>
          <div
            className="surface-card mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <MapPin className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
              <span>Pan-India Deployment</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              {PAN_INDIA_CITIES.map((city) => (
                <span
                  key={city}
                  className="text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
