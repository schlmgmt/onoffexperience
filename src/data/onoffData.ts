export interface BoothExperience {
  id: string
  index: string
  name: string
  category: string
  tagline: string
  description: string
  image: string
  imageAlt: string
  specs: {
    footprint: string
    setupTime: string
    throughput: string
    delivery: string
  }
  idealFor: string[]
  outputs: {
    printLabel: string
    qrLabel: string
    overlayLabel: string
  }
}

export interface ProcessStep {
  number: string
  title: string
  description: string
  detail: string
}

export interface CaseStudy {
  id: string
  eventType: string
  city: string
  title: string
  image: string
  imageAlt: string
  challenge: string
  solution: string
  metrics: { label: string; value: string }[]
  testimonial: {
    quote: string
    author: string
    role: string
  }
}

export interface PackageTier {
  id: string
  name: string
  badge?: string
  price: string
  duration: string
  summary: string
  features: string[]
  ctaLabel: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const PAN_INDIA_CITIES = [
  'Mumbai',
  'Delhi NCR',
  'Udaipur',
  'Goa',
  'Jaipur',
  'Bengaluru',
  'Hyderabad',
  'Kolkata',
  'Jodhpur',
  'Chandigarh',
]

export const BOOTH_EXPERIENCES: BoothExperience[] = [
  {
    id: 'editorial-studio',
    index: '01',
    name: 'The Editorial Studio',
    category: 'Weddings & Black-Tie Galas',
    tagline: 'Magazine-grade lighting with timeless monochrome or rich film-tone portraits.',
    description:
      'An open-air architectural camera totem paired with parabolic studio strobes. Guests step into soft, sculptural light and walk away with crisp 4x6 archival prints and instant digital portraits.',
    image: '/images/editorial-booth.jpg',
    imageAlt:
      'Minimalist matte black and brushed brass open-air editorial photo booth at a luxury Indian wedding reception',
    specs: {
      footprint: '8 ft × 8 ft',
      setupTime: '60 mins',
      throughput: '90+ portraits / hr',
      delivery: 'Prints + WhatsApp QR',
    },
    idealFor: ['Sangeet & Reception', 'Black-Tie Parties', 'VIP Lounge'],
    outputs: {
      printLabel: 'Fine-Art 4×6 Matte Print · Custom Foil Monogram',
      qrLabel: 'Instant AirDrop & WhatsApp Gallery · < 8 sec',
      overlayLabel: 'Clean Editorial Border · Date & Couple Crest',
    },
  },
  {
    id: 'glambot-360',
    index: '02',
    name: '360° Cinema Glambot',
    category: 'Cocktail Nights & Brand Launches',
    tagline: 'High-frame-rate orbital slow-motion reels engineered for dramatic motion.',
    description:
      'A flush-profile matte obsidian platform ringed in warm champagne illumination. Captures 120fps slow-motion video with automated speed-ramps, custom audio tracks, and instant social-ready reels.',
    image: '/images/glambot-360.jpg',
    imageAlt:
      'Luxury 360-degree rotating video photo booth platform with champagne gold rim lighting in an Indian banquet hall',
    specs: {
      footprint: '10 ft × 10 ft',
      setupTime: '75 mins',
      throughput: '55+ reels / hr',
      delivery: 'Branded 9:16 Reels',
    },
    idealFor: ['Cocktail & After-Parties', 'Product Launches', 'Award Nights'],
    outputs: {
      printLabel: 'Video-First Output + Optional Motion Still Frame',
      qrLabel: 'Auto-Edited Vertical Reel via QR · < 15 sec',
      overlayLabel: 'Animated Kinetic Logo + Custom Soundtrack',
    },
  },
  {
    id: 'palace-mirror',
    index: '03',
    name: 'The Palace Mirror',
    category: 'Heritage Venues & Mehendi',
    tagline: 'A full-length brushed-brass interactive mirror that blends into palace architecture.',
    description:
      'Designed specifically for heritage courtyards and opulent mandaps. Disguised as a bespoke dressing mirror until guests tap the glass for guided poses, digital signatures, and instant keepsake strips.',
    image: '/images/mirror-booth.jpg',
    imageAlt:
      'Full-length interactive mirror photo booth framed in brushed brass at a twilight Indian heritage palace courtyard',
    specs: {
      footprint: '6 ft × 6 ft',
      setupTime: '45 mins',
      throughput: '80+ sessions / hr',
      delivery: '2×6 Strips & 4×6 Prints',
    },
    idealFor: ['Destination Weddings', 'Mehendi & Haldi', 'Heritage Courtyards'],
    outputs: {
      printLabel: 'Dual 2×6 Photo Strips · Guestbook Copy Included',
      qrLabel: 'Signed Digital Keepsake + Live Microsite',
      overlayLabel: 'Bespoke Wedding Crest & Hand-Drawn Signature',
    },
  },
  {
    id: 'ai-brand-pod',
    index: '04',
    name: 'AI Portrait Pod',
    category: 'Corporate Activations & Expos',
    tagline: 'Custom-trained generative themes, instant lead capture, and live mosaic walls.',
    description:
      'A sleek frosted-glass and obsidian enclosure built for enterprise summits and luxury retail launches. Transforms guest portraits into bespoke brand worlds in seconds while capturing opt-in analytics.',
    image: '/images/ai-portrait-pod.jpg',
    imageAlt:
      'Sleek matte obsidian and frosted glass AI portrait photo pod at a luxury Mumbai corporate gala',
    specs: {
      footprint: '5 ft × 5 ft',
      setupTime: '40 mins',
      throughput: '100+ guests / hr',
      delivery: 'QR + Branded Microsite',
    },
    idealFor: ['Corporate Galas', 'Luxury Retail', 'Conferences'],
    outputs: {
      printLabel: 'On-Site Die-Sub Print · Campaign Branded Sleeve',
      qrLabel: 'CRM-Integrated QR Delivery + UTM Tracking',
      overlayLabel: 'Custom AI Style Prompt + Co-Branded Frame',
    },
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Curate & Match',
    description:
      'We recommend the exact booth architecture, lighting setup, and footprint suited to your venue layout and guest flow.',
    detail: '20-min creative brief · Floorplan check',
  },
  {
    number: '02',
    title: 'Bespoke Styling',
    description:
      'Our studio designs custom print borders, animated reel overlays, and matching matte-brass or obsidian booth wraps.',
    detail: 'Custom monograms · Brand asset alignment',
  },
  {
    number: '03',
    title: 'Pan-India Execution',
    description:
      'A uniformed on-site studio crew handles transport, redundant dual-printer hardware, lighting calibration, and cloud gallery delivery.',
    detail: '18+ cities · Zero-stress white-glove crew',
  },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'udaipur-wedding',
    eventType: 'Destination Wedding',
    city: 'Udaipur, Rajasthan',
    title: 'Three-Day Royal Courtyard Celebration',
    image: '/images/mirror-booth.jpg',
    imageAlt: 'Palace Mirror installation at an Udaipur heritage wedding',
    challenge:
      'Preserve the minimal heritage aesthetic of a lakeside palace courtyard while keeping 350+ international guests entertained across Sangeet and Reception.',
    solution:
      'Deployed The Palace Mirror in brushed brass for twilight cocktails and switched to The Editorial Studio with glam monochrome portraits for the black-tie reception.',
    metrics: [
      { label: 'Archival Prints', value: '1,420+' },
      { label: 'Guest Share Rate', value: '98%' },
      { label: 'Print Speed', value: '7 sec' },
    ],
    testimonial: {
      quote:
        'Our planner insisted nothing could look bulky in the courtyard. OnOff’s brass mirror looked like a permanent palace piece—and every guest went home with framed portraits.',
      author: 'Aarav & Rhea Singhania',
      role: 'Wedding Hosts · Udaipur',
    },
  },
  {
    id: 'mumbai-corporate',
    eventType: 'Corporate Brand Activation',
    city: 'Mumbai, Maharashtra',
    title: 'Luxury Flagship Launch & VIP Gala',
    image: '/images/ai-portrait-pod.jpg',
    imageAlt: 'AI Portrait Pod at a luxury corporate gala in Mumbai',
    challenge:
      'Generate high-volume social amplification and seamless digital asset delivery for 600+ press, creators, and executive guests in a single evening.',
    solution:
      'Paired our AI Portrait Pod with a 360° Glambot rig featuring custom campaign overlays, instant WhatsApp delivery, and zero-queue dual attendant flow.',
    metrics: [
      { label: 'Branded Reels', value: '840' },
      { label: 'Avg. Queue Wait', value: '< 90s' },
      { label: 'Organic Shares', value: '4.1×' },
    ],
    testimonial: {
      quote:
        'From hardware finish to custom UI screens, OnOff understood luxury brand guidelines immediately. It was the single most photographed corner of the launch.',
      author: 'Meera Kapoor',
      role: 'Head of Brand Experiences · Mumbai',
    },
  },
  {
    id: 'delhi-soiree',
    eventType: 'Private Milestone Soirée',
    city: 'New Delhi, NCR',
    title: 'Black-Tie Jubilee & Studio Portrait Lounge',
    image: '/images/editorial-booth.jpg',
    imageAlt: 'Editorial photo booth setup at a black-tie evening party in New Delhi',
    challenge:
      'Replace traditional roaming event photography with an interactive, flattering studio experience guests genuinely wanted to line up for.',
    solution:
      'Built an architectural Venetian-plaster backdrop lit with parabolic softboxes, delivering instant silver-halide look prints and private digital galleries.',
    metrics: [
      { label: 'Studio Portraits', value: '680' },
      { label: 'Uptime', value: '100%' },
      { label: 'Crew Rating', value: '5.0 / 5' },
    ],
    testimonial: {
      quote:
        'Guests treated it like a mini Vogue shoot. The lighting made everyone look effortless, and the OnOff team blended seamlessly with our hospitality staff.',
      author: 'Vikramaditya Mehta',
      role: 'Private Host · New Delhi',
    },
  },
]

export const PACKAGES: PackageTier[] = [
  {
    id: 'signature-evening',
    name: 'Signature Celebration',
    price: '₹45,000*',
    duration: 'Up to 4 Hours · Single Event',
    summary:
      'Ideal for Sangeet nights, cocktail receptions, milestone birthdays, and intimate private parties.',
    features: [
      'Choice of Editorial Studio, Palace Mirror, or 360° Glambot',
      'Unlimited 4×6 archival prints or slow-motion reels',
      'Custom monogrammed print & QR overlay design',
      'Instant WhatsApp, AirDrop & private cloud gallery',
      '2 uniformed studio attendants + backup printer rig',
    ],
    ctaLabel: 'Request Signature Quote',
  },
  {
    id: 'luxury-weekend',
    name: 'Luxury Weekend & Brand Suite',
    badge: 'Most Requested',
    price: '₹1,15,000*',
    duration: 'Multi-Day Wedding or Full-Day Corporate Gala',
    summary:
      'Designed for destination weddings across multiple functions or high-volume corporate activations.',
    features: [
      'Dual booth pairing (e.g., Editorial Studio + 360° Glambot)',
      'Custom architectural backdrop or vinyl brand wrap',
      'AI thematic portrait filters & live social microsite',
      'Physical leather-bound guestbook + duplicate prints',
      'Pan-India logistics coordination & dedicated lead producer',
    ],
    ctaLabel: 'Book Multi-Event Consultation',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which cities across India does OnOff Experiences cover?',
    answer:
      'We operate Pan-India with core hubs in Mumbai, Delhi NCR, and Bengaluru, and regularly deploy full crews to Udaipur, Jaipur, Goa, Jodhpur, Hyderabad, Kolkata, and destination resorts nationwide.',
  },
  {
    question: 'What venue space and power setup do you require?',
    answer:
      'Most installations fit cleanly within a 6×6 ft to 10×10 ft footprint and require a single dedicated 15A power outlet within 20 feet. Our team coordinates directly with your venue or wedding production house prior to load-in.',
  },
  {
    question: 'Can the photo prints, overlays, and booth exterior match our wedding or brand theme?',
    answer:
      'Yes. Every booking includes bespoke graphic design for print borders, digital frames, welcome touchscreens, and QR microsites—plus optional custom-wrapped panels or floral/architectural backdrop integration.',
  },
  {
    question: 'How fast do guests receive their prints and digital photos or reels?',
    answer:
      'Physical dye-sublimation prints dry-cure in under 8 seconds, while digital portraits and 360° slow-motion reels are delivered instantly via QR code, AirDrop, or WhatsApp—even in low-connectivity venues using our local hotspot sync.',
  },
  {
    question: 'How far in advance should we lock in dates?',
    answer:
      'Peak Indian wedding season dates (October–February) typically book 6–12 weeks ahead, while corporate activations can often be turned around in as little as 7–10 days depending on custom fabrication.',
  },
]

export interface CallDateOption {
  id: string
  day: string
  date: string
  fullLabel: string
}

export interface CallTimeSlot {
  label: string
  hour: number
  minute: number
}

export const CALL_TIMES: CallTimeSlot[] = [
  { label: '11:00 AM IST', hour: 11, minute: 0 },
  { label: '12:30 PM IST', hour: 12, minute: 30 },
  { label: '03:00 PM IST', hour: 15, minute: 0 },
  { label: '05:30 PM IST', hour: 17, minute: 30 },
  { label: '07:00 PM IST', hour: 19, minute: 0 },
]

/** Returns the current date string (YYYY-MM-DD) and minutes-since-midnight in IST. */
export function getIstNow(now = new Date()): { dateIso: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now)

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00'
  const hour = Number(get('hour')) % 24
  const minute = Number(get('minute'))
  return {
    dateIso: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: hour * 60 + minute,
  }
}

export function isTimeSlotAvailable(
  dateIso: string,
  slot: CallTimeSlot,
  now = new Date(),
): boolean {
  const ist = getIstNow(now)
  if (dateIso > ist.dateIso) return true
  if (dateIso < ist.dateIso) return false
  // Require at least a 30-minute buffer for same-day discovery calls
  return slot.hour * 60 + slot.minute >= ist.minutes + 30
}

export function formatTime24ToIst(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':')
  const h = Number(hStr)
  const m = Number(mStr)
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm
  const period = h >= 12 ? 'PM' : 'AM'
  const hour12 = h % 12 === 0 ? 12 : h % 12
  return `${String(hour12).padStart(2, '0')}:${String(m).padStart(2, '0')} ${period} IST`
}

export function parseIstToTime24(label: string): string {
  const match = label.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)/i)
  if (!match) return '12:30'
  let hour = Number(match[1])
  const minute = match[2]
  const period = match[3].toUpperCase()
  if (period === 'PM' && hour !== 12) hour += 12
  if (period === 'AM' && hour === 12) hour = 0
  return `${String(hour).padStart(2, '0')}:${minute}`
}

export function formatCallDateLabel(dateIso: string): string {
  const [y, m, d] = dateIso.split('-').map(Number)
  if (!y || !m || !d) return dateIso
  const utcDate = new Date(Date.UTC(y, m - 1, d))
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'UTC',
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(utcDate)
}

/** Generates the next `count` bookable days starting from today (or tomorrow if today's slots closed). */
export function getUpcomingCallDates(count = 5, now = new Date()): CallDateOption[] {
  const ist = getIstNow(now)
  const [y, m, d] = ist.dateIso.split('-').map(Number)
  const hasTodaySlot = CALL_TIMES.some((slot) => isTimeSlotAvailable(ist.dateIso, slot, now))
  const startOffset = hasTodaySlot ? 0 : 1

  const options: CallDateOption[] = []
  for (let i = 0; i < count; i++) {
    const utcDate = new Date(Date.UTC(y, m - 1, d + startOffset + i))
    const iso = utcDate.toISOString().slice(0, 10)
    const isToday = iso === ist.dateIso
    const day = isToday
      ? 'Today'
      : new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', weekday: 'short' }).format(utcDate)
    const date = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'UTC',
      day: '2-digit',
      month: 'short',
    }).format(utcDate)

    options.push({
      id: iso,
      day,
      date,
      fullLabel: formatCallDateLabel(iso),
    })
  }
  return options
}
