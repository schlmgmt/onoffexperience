import { Phone } from 'lucide-react'
import { BRAND_CONTACT } from '../data/onoffData'
import { BrandLogo } from './BrandLogo'

export function Footer() {
  return (
    <footer
      className="border-t py-10 transition-colors duration-300"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <BrandLogo variant="horizontal" size="sm" />
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span style={{ color: 'var(--text-secondary)' }}>
            Off Work. ON PARTY. On Experiences.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a
            href={`tel:+91${BRAND_CONTACT.phoneRaw}`}
            className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-75"
            style={{ color: 'var(--text-primary)' }}
          >
            <Phone className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} />
            {BRAND_CONTACT.phoneDisplay}
          </a>
          <a
            href={BRAND_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium transition-opacity hover:opacity-75"
            style={{ color: 'var(--text-primary)' }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              style={{ color: 'var(--accent-gold)' }}
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            {BRAND_CONTACT.instagramHandle}
          </a>
          <span style={{ color: 'var(--text-muted)' }}>© 2026 OnOff Experiences</span>
        </div>
      </div>
    </footer>
  )
}
