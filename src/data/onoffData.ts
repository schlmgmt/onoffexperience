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
    durationAndCrew: string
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

export interface ExperienceHighlight {
  id: string
  eyebrow: string
  badge: string
  title: string
  subtitle: string
  image: string
  imageAlt: string
  description: string
  highlights: string[]
  metaNote: string
}

export interface PhotoBoothPackage {
  id: string
  name: string
  printsLabel: string
  originalPrice: string
  price: string
  badge?: string
  duration: string
  assistants: string
}

export interface AddOnItem {
  title: string
  description: string
}

export interface FaqItem {
  question: string
  answer: string
}

export const BRAND_CONTACT = {
  phoneRaw: '6378002084',
  phoneDisplay: '+91 63780 02084',
  whatsappUrl: 'https://wa.me/916378002084',
  instagramHandle: '@onoff.experiences',
  instagramUrl:
    'https://www.instagram.com/onoff.experiences?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==',
}

export const OPERATING_CITIES = [
  'Jaipur',
  'Delhi',
  'Mumbai',
  'Kolkata',
  'Hyderabad',
  'Bangalore',
]

export const BRAND_PILLARS = [
  'DSLR Quality',
  'Instant Prints',
  'Custom Designs',
  'AirDrop, WhatsApp & QR',
  'Fun for Everyone',
  'Professional Assistance',
]

export const BOOTH_EXPERIENCES: BoothExperience[] = [
  {
    id: 'vintage-pedestal',
    index: '01',
    name: 'Vintage Photo Booth (Pedestal)',
    category: 'DSLR + Ring Light · Instant Prints',
    tagline: 'Timeless Moments. Instantly Yours.',
    description:
      'A vintage-inspired wooden freestanding photo booth with a DSLR camera, halo ring light, and touch interface that brings charm, fun, and instant keepsakes to every celebration.',
    image: '/images/vintage-pedestal-booth.jpg',
    imageAlt:
      'Warm wooden Vintage Photo Booth pedestal with DSLR camera and illuminated ring light at a luxury celebration',
    specs: {
      footprint: '8 ft × 8 ft min.',
      setupTime: '1 hr before start',
      durationAndCrew: '4–5 hrs · 2 Assistants',
      delivery: 'Prints + AirDrop / WA / QR',
    },
    idealFor: ['Weddings', 'Parties', 'Corporate Events', 'Birthdays & More'],
    outputs: {
      printLabel: 'Instant Prints · 100, 200, 300, or Unlimited per package',
      qrLabel: 'Instant Sharing via AirDrop, WhatsApp & QR Code',
      overlayLabel: 'Custom Photo Templates, GIFs, Boomerangs & Theme Props',
    },
  },
  {
    id: 'vintage-tripod',
    index: '02',
    name: 'Vintage Photo Booth (Tripod)',
    category: 'Classic Tripod · Studio Flash',
    tagline: 'Instant Prints. Timeless Memories.',
    description:
      'A handcrafted wooden box DSLR photo booth mounted on a classic tripod with retro studio flash and matching printer stand—designed for heritage venues, rustic themes, and iconic portraits.',
    image: '/images/vintage-tripod-booth.jpg',
    imageAlt:
      'Vintage wooden box DSLR photo booth on a tripod with studio flash and matching wooden printer console',
    specs: {
      footprint: '8 ft × 8 ft min.',
      setupTime: '1 hr before start',
      durationAndCrew: '4–5 hrs · 2 Assistants',
      delivery: 'Prints + AirDrop / WA / QR',
    },
    idealFor: ['Heritage Weddings', 'Engagements', 'Private Parties', 'Anniversaries'],
    outputs: {
      printLabel: 'DSLR Quality Instant Prints · Custom Event Templates',
      qrLabel: 'Instant Sharing via AirDrop, WhatsApp & QR Code',
      overlayLabel: 'GIFs & Boomerangs · Custom Theme Props Included',
    },
  },
  {
    id: 'ipad-booth',
    index: '03',
    name: 'iPad Photo Booth',
    category: 'Sleek Modern · Touch Interface',
    tagline: 'Timeless Moments. Instantly Yours.',
    description:
      'A sleek and modern matte-white iPad photo booth with integrated ring lighting and an easy touch interface that captures HD photos, GIFs, and boomerangs for lasting memories.',
    image: '/images/ipad-photo-booth.jpg',
    imageAlt:
      'Sleek white minimalist iPad Photo Booth with LED ring light at an upscale wedding reception',
    specs: {
      footprint: '8 ft × 8 ft min.',
      setupTime: '1 hr before start',
      durationAndCrew: '4–5 hrs · 2 Assistants',
      delivery: 'Prints + AirDrop / WA / QR',
    },
    idealFor: ['Weddings', 'Corporate Events', 'Brand Activations', 'Birthdays'],
    outputs: {
      printLabel: 'Instant Prints (100–Unlimited) + Optional Keepsake Add-Ons',
      qrLabel: 'Instant Sharing via AirDrop, WhatsApp & QR Code',
      overlayLabel: 'HD Photos, GIFs & Boomerangs · Custom Photo Templates',
    },
  },
  {
    id: 'video-guest-book',
    index: '04',
    name: 'Video Guest Book',
    category: 'Retro Red & Modern Black',
    tagline: 'Record Memories. Relive Emotions.',
    description:
      'Let your guests leave more than just wishes—let them leave a memory. Capture heartfelt HD video messages on our Retro Red rotary phone or Modern Black touchscreen station.',
    image: '/images/video-guest-book.jpg',
    imageAlt:
      'Retro Red vintage rotary phone and Modern Black touchscreen Video Guest Book stations side by side',
    specs: {
      footprint: 'Tabletop / Compact',
      setupTime: '1 hr before start',
      durationAndCrew: 'HD Video · Touch Screen',
      delivery: 'All Messages Saved & Delivered',
    },
    idealFor: ['Weddings', 'Engagements', 'Birthdays', 'Anniversaries & Corporate'],
    outputs: {
      printLabel: 'Two Styles: Retro Red (Rotary) & Modern Black (Touchscreen)',
      qrLabel: 'Receive & Save All Guest Video Messages Forever',
      overlayLabel: 'Easy-to-Use Touch Interface · HD Video Recording',
    },
  },
]

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose Booth & Package',
    description:
      'Pick from our Vintage Photo Booth (Pedestal or Tripod), iPad Photo Booth, or Video Guest Book, and select your print tier—confirmed with a 20% advance token.',
    detail: '20% token payment · Balance before event start',
  },
  {
    number: '02',
    title: 'Custom Templates & Props',
    description:
      'We craft custom photo templates tailored to your event theme, branding, or preferences and curate fun props that match the mood of your celebration.',
    detail: 'Custom print layouts · Theme-matched props',
  },
  {
    number: '03',
    title: '1-Hr Setup & On-Site Crew',
    description:
      'We set up 1 hour before your event in a minimum 8ft × 8ft space with a power socket—complete with 2 booth assistants, backup equipment, and power backup.',
    detail: '4–5 hrs service · Power & gear backup included',
  },
]

export const EXPERIENCE_HIGHLIGHTS: ExperienceHighlight[] = [
  {
    id: 'vintage-collection',
    eyebrow: 'Vintage Photo Booth · Pedestal & Tripod',
    badge: 'DSLR Quality + Ring Light',
    title: 'Instant Prints. Timeless Memories.',
    subtitle: 'Handcrafted wood aesthetics paired with DSLR photography.',
    image: '/images/vintage-tripod-booth.jpg',
    imageAlt: 'Vintage Photo Booth wooden tripod edition with studio lighting and printer console',
    description:
      'Available in both our freestanding Ring-Light Pedestal and Classic Tripod Studio editions, the Vintage Photo Booth delivers crisp DSLR portraits, instant prints, GIFs, and boomerangs while blending effortlessly into weddings, heritage venues, and milestone parties.',
    highlights: [
      'DSLR camera + professional ring light / studio flash',
      'Instant physical prints (100, 200, 300, or Unlimited)',
      'Instant guest sharing via AirDrop, WhatsApp & QR Code',
      '2 dedicated booth assistants + backup equipment & power backup',
    ],
    metaNote: 'Service Duration: 4–5 Hours · Setup 1 Hour Before Event · Min. 8ft × 8ft Space',
  },
  {
    id: 'ipad-and-addons',
    eyebrow: 'iPad Photo Booth · Custom Keepsakes',
    badge: 'Sleek Touch Interface',
    title: 'Modern minimalism with bespoke souvenirs.',
    subtitle: 'HD photos, GIFs, boomerangs, and keepsakes guests actually keep.',
    image: '/images/ipad-photo-booth.jpg',
    imageAlt: 'Modern white iPad Photo Booth with LED ring light at a wedding reception',
    description:
      'Built for contemporary weddings, corporate events, and brand activations, our white iPad Photo Booth pairs an intuitive touch screen with clean aesthetic lighting. Elevate your celebration further with custom keepsake add-ons.',
    highlights: [
      'High-quality HD photos, GIFs & boomerangs with custom templates',
      'Instant digital delivery via AirDrop, WhatsApp & QR Code',
      'Custom photo strip prints & fun event-themed props included',
      'Optional Add-Ons: Custom photo strips, photo keychains & wooden/framed keepsakes',
    ],
    metaNote: 'Packages from ₹24,990 · Transport & operator included in 6 core cities',
  },
  {
    id: 'video-guest-book',
    eyebrow: 'Video Guest Book · Two Styles. One Purpose.',
    badge: 'All-In',
    title: 'Record Memories. Relive Emotions.',
    subtitle: 'Let your guests leave more than just wishes—let them leave a memory.',
    image: '/images/video-guest-book.jpg',
    imageAlt: 'Retro Red and Modern Black Video Guest Book stations on a reception console',
    description:
      'A unique interactive way to capture heartfelt HD video messages from friends, family, and colleagues. Choose the style that fits your venue decor and receive every recorded message to treasure forever.',
    highlights: [
      'Retro Red (Classic & Timeless): Vintage rotary phone design for retro & rustic setups',
      'Modern Black (Sleek & Contemporary): Large touchscreen display for modern events',
      'HD video recording with an effortless touch-screen interface',
      'Receive & save all guest messages—ideal for weddings, engagements, birthdays & corporate',
    ],
    metaNote: 'Flat Price: ₹29,990 · Perfect for Weddings, Engagements, Anniversaries & Corporate Events',
  },
]

export const PHOTO_BOOTH_PACKAGES: PhotoBoothPackage[] = [
  {
    id: 'essential',
    name: 'Essential',
    printsLabel: '100 Instant Prints',
    originalPrice: '₹26,990',
    price: '₹24,990',
    duration: '4–5 Hours Service',
    assistants: '2 Booth Assistants',
  },
  {
    id: 'classic',
    name: 'Classic',
    printsLabel: '200 Instant Prints',
    originalPrice: '₹31,990',
    price: '₹29,990',
    duration: '4–5 Hours Service',
    assistants: '2 Booth Assistants',
  },
  {
    id: 'premium',
    name: 'Premium',
    printsLabel: '300 Instant Prints',
    originalPrice: '₹37,990',
    price: '₹34,990',
    badge: 'Popular',
    duration: '4–5 Hours Service',
    assistants: '2 Booth Assistants',
  },
  {
    id: 'unlimited',
    name: 'Unlimited',
    printsLabel: 'Unlimited Instant Prints',
    originalPrice: '₹44,990',
    price: '₹39,990',
    badge: 'Best Value',
    duration: '4–5 Hours Service',
    assistants: '2 Booth Assistants',
  },
]

export const PACKAGE_INCLUSIONS = [
  'DSLR camera & professional ring light / studio lighting',
  'iPad / touch screen interface for effortless guest flow',
  'High-quality photos, GIFs & boomerangs',
  'Instant prints as per your selected package',
  'Instant sharing via AirDrop, WhatsApp & QR Code',
  'Custom photo templates tailored to your event theme',
  'Fun props as per event theme',
  'Setup 1 hr prior, 2 booth assistants, backup equipment & power backup',
]

export const VIDEO_GUEST_BOOK_PACKAGE = {
  name: 'Video Guest Book',
  price: '₹29,990',
  subtitle: 'Two Styles. One Purpose.',
  styles: [
    {
      name: 'Retro Red',
      label: 'Classic & Timeless',
      points: [
        'Vintage rotary phone design',
        'Perfect for retro & rustic setups',
        'Adds charm & nostalgia to your event',
      ],
    },
    {
      name: 'Modern Black',
      label: 'Sleek & Contemporary',
      points: [
        'Large touchscreen display',
        'Sleek, minimal & modern look',
        'Perfect for contemporary events',
      ],
    },
  ],
  features: [
    'HD Video Recording',
    'Touch Screen & Easy-to-Use Interface',
    'Receive & Save All Messages',
    'Ideal for Weddings, Engagements, Birthdays, Corporate & Anniversaries',
  ],
}

export const ADD_ONS: AddOnItem[] = [
  {
    title: 'Custom Photo Strips',
    description: 'Classic multi-frame photo strips personalized with your monogram, date, or brand mark.',
  },
  {
    title: 'Custom Photo Keychains',
    description: 'Turn favorite guest captures into pocket-sized keepsake keychains on site.',
  },
  {
    title: 'Framed & Wooden Keepsakes',
    description: 'Bespoke wooden frames and souvenir sleeves crafted to make memories stay forever.',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where do you operate?',
    answer:
      'We operate in Jaipur, Delhi, Mumbai, Kolkata, Hyderabad & Bangalore. Transportation and booth operator charges are included in these cities. For events outside these cities, transportation, travel and accommodation charges may apply.',
  },
  {
    question: 'What is the service duration?',
    answer:
      'Our standard service duration is 4–5 hours. Need more time? Extra hours can be arranged on request (additional charges applicable).',
  },
  {
    question: 'How much time before the event do you set up?',
    answer:
      'We will set up 1 hour before the event starts to ensure everything is perfect and ready.',
  },
  {
    question: 'How do I book your photo booth?',
    answer:
      'To confirm your booking, 20% token payment is required in advance. The remaining amount is to be paid before starting the event at the venue.',
  },
  {
    question: 'What is included in the package?',
    answer:
      'Every photo booth package includes a DSLR camera, ring light, iPad / touch screen, instant prints (as per package), custom photo templates, props as per event theme, 2 booth assistants, setup & on-site support.',
  },
  {
    question: 'How do guests receive their photos?',
    answer:
      'Guests can instantly receive their photos via AirDrop, WhatsApp or by scanning a QR Code. Printed photos are provided instantly as per the selected package.',
  },
  {
    question: 'What type of events do you cover?',
    answer:
      'We cover Weddings, Engagements, Birthdays, Corporate Events, Brand Activations, Anniversaries, Festivals, Private Parties & more.',
  },
  {
    question: 'What if there is a technical issue?',
    answer:
      'Our team is always on-site to ensure smooth operations. In the rare case of any technical issue, we have backup equipment to ensure your event runs seamlessly.',
  },
  {
    question: 'How much space do you require?',
    answer: 'We require a minimum space of 8ft × 8ft with access to a power socket.',
  },
  {
    question: 'Can we customize the photo templates?',
    answer:
      'Yes! We provide custom templates as per your event theme, branding or preferences.',
  },
  {
    question: 'Do you provide props?',
    answer:
      'Yes, we provide fun props as per the event theme to make the experience more fun and memorable.',
  },
  {
    question: 'Is power backup available?',
    answer:
      'Yes, our setup includes power backup to ensure uninterrupted service throughout your event.',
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
