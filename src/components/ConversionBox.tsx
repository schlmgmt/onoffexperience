import { Calendar, CheckCircle2, Copy, FileText, MessageCircle, Phone, Send } from 'lucide-react'
import { useMemo, useRef, useState, type FormEvent } from 'react'
import {
  BOOTH_EXPERIENCES,
  BRAND_CONTACT,
  CALL_TIMES,
  OPERATING_CITIES,
  PHOTO_BOOTH_PACKAGES,
  formatCallDateLabel,
  formatTime24ToIst,
  getIstNow,
  getUpcomingCallDates,
  isTimeSlotAvailable,
  parseIstToTime24,
} from '../data/onoffData'
import { Reveal } from './Reveal'

export type ConversionTab = 'quote' | 'call'

interface ConversionBoxProps {
  activeTab: ConversionTab
  onTabChange: (tab: ConversionTab) => void
  boothChoice: string
  onBoothChange: (booth: string) => void
  packageChoice: string
  onPackageChange: (pkg: string) => void
  quoteSubmitted: boolean
  onQuoteSubmittedChange: (submitted: boolean) => void
}

const EVENT_TYPES = ['Wedding', 'Engagement / Birthday', 'Corporate Event', 'Private Party']

export function ConversionBox({
  activeTab,
  onTabChange,
  boothChoice,
  onBoothChange,
  packageChoice,
  onPackageChange,
  quoteSubmitted,
  onQuoteSubmittedChange,
}: ConversionBoxProps) {
  const todayIso = useMemo(() => getIstNow().dateIso, [])
  const upcomingDates = useMemo(() => getUpcomingCallDates(5), [])

  // Quote fields
  const [eventType, setEventType] = useState('Wedding')
  const [city, setCity] = useState(OPERATING_CITIES[0])
  const [eventDate, setEventDate] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState('')

  // Call picker fields
  const [callDate, setCallDate] = useState<string>(() => upcomingDates[0]?.id ?? todayIso)
  const [callTime, setCallTime] = useState<string>(() => {
    const initialDate = upcomingDates[0]?.id ?? todayIso
    const firstAvailable = CALL_TIMES.find((slot) => isTimeSlotAvailable(initialDate, slot))
    return (firstAvailable ?? CALL_TIMES[0]).label
  })
  const [isCustomTime, setIsCustomTime] = useState(false)
  const customTimeInputRef = useRef<HTMLInputElement>(null)
  const [callName, setCallName] = useState('')
  const [callPhone, setCallPhone] = useState('')
  const [callBooked, setCallBooked] = useState(false)

  const [copied, setCopied] = useState(false)

  function handleSelectCallDate(nextDateIso: string) {
    if (!nextDateIso) return
    setCallDate(nextDateIso)
    if (isCustomTime) return
    const currentSlot = CALL_TIMES.find((s) => s.label === callTime)
    if (!currentSlot || !isTimeSlotAvailable(nextDateIso, currentSlot)) {
      const nextAvailable = CALL_TIMES.find((s) => isTimeSlotAvailable(nextDateIso, s))
      if (nextAvailable) {
        setCallTime(nextAvailable.label)
      }
    }
  }

  function handleSelectPresetTime(label: string) {
    setIsCustomTime(false)
    setCallTime(label)
  }

  function handleCustomTimeChange(hhmm: string) {
    if (!hhmm) return
    setIsCustomTime(true)
    setCallTime(formatTime24ToIst(hhmm))
  }

  const formattedCallDate = formatCallDateLabel(callDate)

  const quoteSummaryText = [
    '*OnOff Experiences — Quote Request*',
    `• Name: ${name}`,
    `• Phone: ${phone}`,
    ...(email ? [`• Email: ${email}`] : []),
    `• Event Type: ${eventType}`,
    `• City: ${city}`,
    `• Event Date: ${eventDate || 'TBD'}`,
    `• Booth: ${boothChoice}`,
    `• Package: ${packageChoice}`,
    ...(notes ? [`• Notes: ${notes}`] : []),
  ].join('\n')

  const callSummaryText = [
    '*OnOff Experiences — Discovery Call Request*',
    `• Name: ${callName}`,
    `• Phone: ${callPhone}`,
    `• Preferred Slot: ${formattedCallDate} at ${callTime}`,
  ].join('\n')

  function openWhatsAppWithText(text: string) {
    const url = `${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  function handleQuoteSubmit(e: FormEvent) {
    e.preventDefault()
    onQuoteSubmittedChange(true)
    openWhatsAppWithText(quoteSummaryText)
  }

  function handleCallSubmit(e: FormEvent) {
    e.preventDefault()
    setCallBooked(true)
    openWhatsAppWithText(callSummaryText)
  }

  async function copySummary(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard may be blocked in restricted contexts
    }
  }

  return (
    <section id="contact" className="pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 text-center">
              <span
              className="font-mono-tech text-[11px] tracking-[0.22em] uppercase"
              style={{ color: 'var(--accent-gold)' }}
            >
              Book Now · {BRAND_CONTACT.phoneDisplay}
            </span>
            <h2 className="font-display mt-2 text-3xl font-medium tracking-tight sm:text-5xl">
              Let&apos;s make your event unforgettable.
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              Send your event details for a tailored quote, or lock in a 20-minute call. A 20%
              token payment confirms your booking.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <a
                href={`tel:+91${BRAND_CONTACT.phoneRaw}`}
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-medium transition-opacity hover:opacity-80"
                style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
              >
                <Phone className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                Call {BRAND_CONTACT.phoneDisplay}
              </a>
              <a
                href={BRAND_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-medium transition-opacity hover:opacity-80"
                style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
              >
                <MessageCircle className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>

        {/* Dedicated Option 3 Tabbed Conversion Card */}
        <Reveal delayMs={110}>
          <div className="surface-card overflow-hidden rounded-2xl shadow-sm">
          {/* Tabs Header */}
          <div
            className="grid grid-cols-2 border-b"
            style={{ borderColor: 'var(--border-hairline)' }}
            role="tablist"
            aria-label="Booking options"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quote'}
              onClick={() => onTabChange('quote')}
              className="flex items-center justify-center gap-2 py-4 text-xs font-semibold tracking-wide transition-colors sm:text-sm"
              style={{
                backgroundColor:
                  activeTab === 'quote' ? 'var(--bg-surface)' : 'var(--bg-subtle)',
                color:
                  activeTab === 'quote' ? 'var(--text-primary)' : 'var(--text-secondary)',
                borderBottom:
                  activeTab === 'quote' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              }}
            >
              <FileText className="h-4 w-4" />
              Send Quote Details
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'call'}
              onClick={() => onTabChange('call')}
              className="flex items-center justify-center gap-2 border-l py-4 text-xs font-semibold tracking-wide transition-colors sm:text-sm"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor:
                  activeTab === 'call' ? 'var(--bg-surface)' : 'var(--bg-subtle)',
                color:
                  activeTab === 'call' ? 'var(--text-primary)' : 'var(--text-secondary)',
                borderBottom:
                  activeTab === 'call' ? '2px solid var(--accent-gold)' : '2px solid transparent',
              }}
            >
              <Calendar className="h-4 w-4" />
              Pick a Call Time
            </button>
          </div>

          {/* Tab Panels */}
          <div key={activeTab} className="animate-panel-fade p-6 sm:p-10">
            {activeTab === 'quote' ? (
              quoteSubmitted ? (
                <div className="py-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-10 w-10"
                    style={{ color: 'var(--accent-gold)' }}
                  />
                  <h3 className="font-display mt-4 text-3xl font-medium">
                    Your event brief is ready.
                  </h3>
                  <p
                    className="mx-auto mt-2 max-w-md text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Thank you, {name}. Below is your structured quote request for{' '}
                    <strong>{city}</strong> ({boothChoice}).
                  </p>

                  <div
                    className="surface-subtle mx-auto mt-6 max-w-xl rounded-xl p-4 text-left text-xs leading-relaxed whitespace-pre-line"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {quoteSummaryText}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(quoteSummaryText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--text-primary)',
                        color: 'var(--bg-canvas)',
                      }}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => copySummary(quoteSummaryText)}
                      className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-xs font-medium"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <Copy className="h-3.5 w-3.5" />
                      {copied ? 'Copied Brief' : 'Copy Quote Brief'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuoteSubmittedChange(false)}
                      className="inline-flex h-10 items-center rounded-full border px-5 text-xs font-medium"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="space-y-6">
                  {/* Event Type Pills */}
                  <div>
                    <label className="font-mono-tech block text-[11px] tracking-wider uppercase">
                      Event Type
                    </label>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {EVENT_TYPES.map((type) => {
                        const selected = eventType === type
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEventType(type)}
                            className="rounded-full border px-4 py-2 text-xs font-medium transition-colors"
                            style={{
                              borderColor: selected
                                ? 'var(--accent-gold)'
                                : 'var(--border-hairline)',
                              backgroundColor: selected
                                ? 'var(--accent-gold-soft)'
                                : 'var(--bg-subtle)',
                              color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
                            }}
                          >
                            {type}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Booth + Package */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booth-select"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        Preferred Booth Experience
                      </label>
                      <select
                        id="booth-select"
                        value={boothChoice}
                        onChange={(e) => onBoothChange(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {BOOTH_EXPERIENCES.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name}
                          </option>
                        ))}
                        <option value="Video Guest Book — Retro Red">
                          Video Guest Book — Retro Red
                        </option>
                        <option value="Video Guest Book — Modern Black">
                          Video Guest Book — Modern Black
                        </option>
                        <option value="Combo: Photo Booth + Video Guest Book">
                          Combo: Photo Booth + Video Guest Book
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="package-select"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        Package Tier
                      </label>
                      <select
                        id="package-select"
                        value={packageChoice}
                        onChange={(e) => onPackageChange(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {PHOTO_BOOTH_PACKAGES.map((pkg) => {
                          const label = `${pkg.name} — ${pkg.printsLabel} (${pkg.price})`
                          return (
                            <option key={pkg.id} value={label}>
                              {label}
                            </option>
                          )
                        })}
                        <option value="Video Guest Book — ₹29,990">
                          Video Guest Book — ₹29,990
                        </option>
                        <option value="Custom / Combo Package">
                          Custom / Combo Package (with Add-Ons)
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* City & Event Date */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="city-select"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        Event City
                      </label>
                      <select
                        id="city-select"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {OPERATING_CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c} (Transport &amp; Operator Included)
                          </option>
                        ))}
                        <option value="Other Indian City">
                          Other City (Travel &amp; Stay Applicable)
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="event-date"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        Tentative Event Date
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        min={todayIso}
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        Your Name *
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        placeholder="Ananya Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="font-mono-tech block text-[11px] tracking-wider uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        placeholder="ananya@company.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-notes"
                      className="font-mono-tech block text-[11px] tracking-wider uppercase"
                    >
                      Venue &amp; Creative Notes
                    </label>
                    <textarea
                      id="quote-notes"
                      rows={3}
                      placeholder="Venue name, approximate guest count, custom branding ideas..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-2 w-full rounded-xl border p-3.5 text-sm focus:outline-none"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sheen inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition-transform active:scale-[0.99]"
                    style={{
                      backgroundColor: 'var(--text-primary)',
                      color: 'var(--bg-canvas)',
                    }}
                  >
                    <Send className="h-4 w-4" />
                    Send Quote via WhatsApp
                  </button>
                </form>
              )
            ) : callBooked ? (
              <div className="py-6 text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10"
                  style={{ color: 'var(--accent-gold)' }}
                />
                <h3 className="font-display mt-4 text-3xl font-medium">
                  Discovery call slot selected.
                </h3>
                <p
                  className="mx-auto mt-2 max-w-md text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {callName}, your preferred slot is{' '}
                  <strong>
                    {formattedCallDate} at {callTime}
                  </strong>
                  .
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={`${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(callSummaryText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--text-primary)',
                      color: 'var(--bg-canvas)',
                    }}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => copySummary(callSummaryText)}
                    className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-xs font-medium"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? 'Copied Details' : 'Copy Call Request'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCallBooked(false)}
                    className="inline-flex h-10 items-center rounded-full border px-5 text-xs font-medium"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    Change Slot
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCallSubmit} className="space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="font-mono-tech block text-[11px] tracking-wider uppercase">
                      Select Preferred Day
                    </label>
                    <label
                      htmlFor="custom-call-date"
                      className="font-mono-tech flex items-center gap-2 text-[11px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span>Or choose date:</span>
                      <input
                        id="custom-call-date"
                        type="date"
                        min={todayIso}
                        value={callDate}
                        onChange={(e) => handleSelectCallDate(e.target.value)}
                        className="rounded-lg border px-2 py-1 text-xs focus:outline-none"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </label>
                  </div>
                  <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
                    {upcomingDates.map((d) => {
                      const selected = callDate === d.id
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => handleSelectCallDate(d.id)}
                          className="rounded-xl border py-3 text-center transition-colors"
                          style={{
                            borderColor: selected
                              ? 'var(--accent-gold)'
                              : 'var(--border-hairline)',
                            backgroundColor: selected
                              ? 'var(--accent-gold-soft)'
                              : 'var(--bg-subtle)',
                          }}
                        >
                          <div
                            className="font-mono-tech text-[10px] uppercase"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {d.day}
                          </div>
                          <div className="mt-0.5 text-xs font-semibold">{d.date}</div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="font-mono-tech block text-[11px] tracking-wider uppercase">
                      Select Time (IST)
                    </label>
                    <label
                      htmlFor="custom-call-time"
                      className="font-mono-tech flex items-center gap-2 text-[11px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span>Or choose time:</span>
                      <input
                        ref={customTimeInputRef}
                        id="custom-call-time"
                        type="time"
                        value={parseIstToTime24(callTime)}
                        onChange={(e) => handleCustomTimeChange(e.target.value)}
                        className="rounded-lg border px-2 py-1 text-xs focus:outline-none"
                        style={{
                          borderColor: isCustomTime
                            ? 'var(--accent-gold)'
                            : 'var(--border-hairline)',
                          backgroundColor: isCustomTime
                            ? 'var(--accent-gold-soft)'
                            : 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </label>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {CALL_TIMES.map((slot) => {
                      const available = isTimeSlotAvailable(callDate, slot)
                      const selected = !isCustomTime && callTime === slot.label && available
                      return (
                        <button
                          key={slot.label}
                          type="button"
                          disabled={!available}
                          onClick={() => handleSelectPresetTime(slot.label)}
                          className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                            !available ? 'cursor-not-allowed opacity-40 line-through' : ''
                          }`}
                          style={{
                            borderColor: selected
                              ? 'var(--accent-gold)'
                              : 'var(--border-hairline)',
                            backgroundColor: selected
                              ? 'var(--accent-gold-soft)'
                              : 'var(--bg-subtle)',
                          }}
                        >
                          {slot.label}
                        </button>
                      )
                    })}
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomTime(true)
                        customTimeInputRef.current?.showPicker?.()
                        customTimeInputRef.current?.focus()
                      }}
                      className="rounded-full border px-4 py-2 text-xs font-medium transition-colors"
                      style={{
                        borderColor: isCustomTime
                          ? 'var(--accent-gold)'
                          : 'var(--border-hairline)',
                        backgroundColor: isCustomTime
                          ? 'var(--accent-gold-soft)'
                          : 'var(--bg-subtle)',
                      }}
                    >
                      {isCustomTime ? `Custom · ${callTime}` : 'Custom Time'}
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="call-name"
                      className="font-mono-tech block text-[11px] tracking-wider uppercase"
                    >
                      Your Name *
                    </label>
                    <input
                      id="call-name"
                      type="text"
                      required
                      placeholder="Rohan Malhotra"
                      value={callName}
                      onChange={(e) => setCallName(e.target.value)}
                      className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="call-phone"
                      className="font-mono-tech block text-[11px] tracking-wider uppercase"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="call-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXX XXXXX"
                      value={callPhone}
                      onChange={(e) => setCallPhone(e.target.value)}
                      className="mt-2 h-11 w-full rounded-xl border px-3.5 text-sm focus:outline-none"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-sheen inline-flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold tracking-wide transition-transform active:scale-[0.99]"
                  style={{
                    backgroundColor: 'var(--text-primary)',
                    color: 'var(--bg-canvas)',
                  }}
                >
                  <Calendar className="h-4 w-4" />
                  Confirm &amp; Send Call Request on WhatsApp
                </button>
              </form>
            )}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
