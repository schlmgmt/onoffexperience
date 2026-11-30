import { ArrowRight, Layers, Printer, QrCode, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { BOOTH_EXPERIENCES, type BoothExperience } from '../data/onoffData'
import { HeroCelebration } from './HeroCelebration'

interface HeroShowcaseProps {
  onRequestQuote: (boothName?: string) => void
  onBookCall: () => void
}

type PreviewMode = 'print' | 'qr' | 'overlay'

export function HeroShowcase({ onRequestQuote, onBookCall }: HeroShowcaseProps) {
  const [selectedId, setSelectedId] = useState<string>(BOOTH_EXPERIENCES[0].id)
  const [previewMode, setPreviewMode] = useState<PreviewMode>('print')

  const activeBooth: BoothExperience =
    BOOTH_EXPERIENCES.find((b) => b.id === selectedId) ?? BOOTH_EXPERIENCES[0]

  const modeDetails: Record<
    PreviewMode,
    { label: string; caption: string; icon: typeof Printer }
  > = {
    print: {
      label: 'Print Output',
      caption: activeBooth.outputs.printLabel,
      icon: Printer,
    },
    qr: {
      label: 'Instant QR',
      caption: activeBooth.outputs.qrLabel,
      icon: QrCode,
    },
    overlay: {
      label: 'Custom Frame',
      caption: activeBooth.outputs.overlayLabel,
      icon: Layers,
    },
  }

  const ActiveIcon = modeDetails[previewMode].icon

  return (
    <section id="showcase" className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-24">
      <HeroCelebration />
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Statement Hero (Option 3 Narrative Entry) */}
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
            Pan-India Luxury Photo Booths · Weddings · Parties · Corporate
          </div>

          <h1
            className="hero-stagger font-display text-4xl leading-[1.06] font-medium tracking-tight sm:text-6xl lg:text-[68px]"
            style={{ animationDelay: '130ms' }}
          >
            Turn Every Celebration Into An{' '}
            <span className="italic" style={{ color: 'var(--accent-gold)' }}>
              Iconic
            </span>{' '}
            Frame.
          </h1>

          <p
            className="hero-stagger mx-auto mt-6 max-w-2xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)', animationDelay: '220ms' }}
          >
            Architectural photo booths, 360° slow-motion cinema rigs, and studio-lit portraits
            curated for India&apos;s finest destination weddings, private soirées, and brand
            launches.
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

        {/* Wide Interactive Booth Showcase Frame */}
        <div
          className="hero-stagger surface-card mt-14 overflow-hidden rounded-2xl shadow-sm transition-colors duration-300"
          style={{ animationDelay: '400ms' }}
        >
          {/* Tab Strip */}
          <div
            className="flex flex-col gap-3 border-b px-3 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2 sm:px-5"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div
              className="thin-scrollbar flex w-full flex-nowrap gap-1.5 overflow-x-auto overscroll-x-contain pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="tablist"
              aria-label="Booth experiences"
            >
              {BOOTH_EXPERIENCES.map((booth) => {
                const isActive = booth.id === activeBooth.id
                return (
                  <button
                    key={booth.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(booth.id)}
                    className="shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-all"
                    style={{
                      backgroundColor: isActive ? 'var(--text-primary)' : 'transparent',
                      color: isActive ? 'var(--bg-canvas)' : 'var(--text-secondary)',
                    }}
                  >
                    <span className="font-mono-tech mr-1.5 opacity-60">{booth.index}</span>
                    {booth.name}
                  </button>
                )
              })}
            </div>

            {/* Interactive Output Preview Toggle */}
            <div
              className="grid w-full grid-cols-3 items-center gap-1 rounded-full border p-1 sm:flex sm:w-auto"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: 'var(--bg-subtle)',
              }}
              aria-label="Guest delivery preview mode"
            >
              {(['print', 'qr', 'overlay'] as PreviewMode[]).map((mode) => {
                const selected = previewMode === mode
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPreviewMode(mode)}
                    className="rounded-full px-2.5 py-1 text-center text-[11px] font-medium transition-colors"
                    style={{
                      backgroundColor: selected ? 'var(--bg-surface)' : 'transparent',
                      color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {mode === 'print' ? 'Print' : mode === 'qr' ? 'QR Share' : 'Overlay'}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Interactive Media + Editorial Details */}
          <div className="grid lg:grid-cols-12">
            {/* Image Canvas */}
            <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <img
                key={activeBooth.id}
                src={activeBooth.image}
                alt={activeBooth.imageAlt}
                className="animate-booth-frame h-full w-full object-cover"
              />
              {/* Subtle Camera Shutter Flash */}
              <div
                key={`${activeBooth.id}-flash`}
                aria-hidden="true"
                className="animate-shutter-flash pointer-events-none absolute inset-0 bg-[#FAF8F5]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9,9,11,0.72) 0%, rgba(9,9,11,0.12) 48%, transparent 100%)',
                }}
              />

              {/* Live Guest Output Simulation Pill */}
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3">
                <div
                  key={`${activeBooth.id}-${previewMode}`}
                  className="animate-panel-fade max-w-md rounded-xl border px-4 py-3 backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(12, 12, 14, 0.78)',
                    borderColor: 'rgba(255, 255, 255, 0.16)',
                    color: '#F6F4EF',
                  }}
                >
                  <div className="flex items-center gap-2 text-[11px] font-medium tracking-wider uppercase text-[#D4B475]">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    {modeDetails[previewMode].label} Preview
                  </div>
                  <p className="mt-1 text-xs leading-snug text-neutral-200">
                    {modeDetails[previewMode].caption}
                  </p>
                </div>

                <span
                  className="font-mono-tech rounded-full border px-3 py-1 text-[10px] tracking-wider uppercase backdrop-blur-md"
                  style={{
                    backgroundColor: 'rgba(12, 12, 14, 0.72)',
                    borderColor: 'rgba(255, 255, 255, 0.16)',
                    color: '#E7E4DC',
                  }}
                >
                  {activeBooth.category}
                </span>
              </div>
            </div>

            {/* Right Spec & Narrative Panel */}
            <div
              key={`${activeBooth.id}-spec`}
              className="animate-panel-fade flex flex-col justify-between border-t p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-[11px] tracking-[0.2em] uppercase"
                    style={{ color: 'var(--accent-gold)' }}
                  >
                    Booth {activeBooth.index}
                  </span>
                  <Sparkles className="h-4 w-4" style={{ color: 'var(--accent-gold)' }} />
                </div>

                <h2 className="font-display mt-2 text-3xl font-medium tracking-tight">
                  {activeBooth.name}
                </h2>
                <p
                  className="mt-2 text-sm font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {activeBooth.tagline}
                </p>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {activeBooth.description}
                </p>

                {/* Ideal For Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {activeBooth.idealFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-2.5 py-1 text-[11px]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Specs Grid */}
              <div className="mt-8">
                <div
                  className="grid grid-cols-2 gap-3 border-t pt-5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Footprint
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">
                      {activeBooth.specs.footprint}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Load-In Setup
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">
                      {activeBooth.specs.setupTime}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Throughput
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">
                      {activeBooth.specs.throughput}
                    </div>
                  </div>
                  <div>
                    <div
                      className="font-mono-tech text-[10px] uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Output
                    </div>
                    <div className="mt-0.5 text-xs font-semibold">
                      {activeBooth.specs.delivery}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRequestQuote(activeBooth.name)}
                  className="mt-6 inline-flex w-full items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold transition-colors hover:opacity-85"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  <span>Inquire about {activeBooth.name}</span>
                  <ArrowRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
