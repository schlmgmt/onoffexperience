import { useCallback, useEffect, useState } from 'react'
import { BackToTopButton } from './components/BackToTopButton'
import { CaseStudiesSection } from './components/CaseStudiesSection'
import { ConversionBox, type ConversionTab } from './components/ConversionBox'
import { FaqSection } from './components/FaqSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroShowcase } from './components/HeroShowcase'
import { IntroSplash } from './components/IntroSplash'
import { PackagesSection } from './components/PackagesSection'
import { ProcessSection } from './components/ProcessSection'
import { BOOTH_EXPERIENCES, PHOTO_BOOTH_PACKAGES } from './data/onoffData'

type Theme = 'light' | 'dark'

const DEFAULT_PACKAGE = `${PHOTO_BOOTH_PACKAGES[1].name} — ${PHOTO_BOOTH_PACKAGES[1].printsLabel} (${PHOTO_BOOTH_PACKAGES[1].price})`

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    if (document.documentElement.classList.contains('dark')) {
      return 'dark'
    }
  }
  return 'light'
}

export function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [pageReady, setPageReady] = useState<boolean>(false)
  const [splashDone, setSplashDone] = useState<boolean>(false)
  const [conversionTab, setConversionTab] = useState<ConversionTab>('quote')
  const [boothChoice, setBoothChoice] = useState<string>(BOOTH_EXPERIENCES[0].name)
  const [packageChoice, setPackageChoice] = useState<string>(DEFAULT_PACKAGE)
  const [quoteSubmitted, setQuoteSubmitted] = useState<boolean>(false)

  const handleReveal = useCallback(() => {
    setPageReady(true)
  }, [])

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.dataset.theme = theme
    try {
      localStorage.setItem('onoff-theme', theme)
    } catch {
      // Ignore storage failures in private browsing
    }
  }, [theme])

  function scrollToContact(tab: ConversionTab) {
    setConversionTab(tab)
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleRequestQuote(boothName?: string) {
    if (boothName) {
      setBoothChoice(boothName)
      if (boothName === 'Video Guest Book') {
        setPackageChoice('Video Guest Book — ₹29,990')
      } else if (packageChoice === 'Video Guest Book — ₹29,990') {
        setPackageChoice(DEFAULT_PACKAGE)
      }
      setQuoteSubmitted(false)
    }
    scrollToContact('quote')
  }

  function handleSelectPackage(packageName: string, boothName?: string) {
    setPackageChoice(packageName)
    if (boothName) {
      setBoothChoice(boothName)
    }
    setQuoteSubmitted(false)
    scrollToContact('quote')
  }

  return (
    <>
      {!splashDone && (
        <IntroSplash onReveal={handleReveal} onComplete={handleSplashComplete} />
      )}

      <div className="min-h-screen transition-colors duration-300">
        <Header
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onBookCall={() => scrollToContact('call')}
        />

        <main
          className={
            splashDone
              ? undefined
              : `origin-top transition-transform duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  pageReady ? 'scale-100' : 'scale-[0.988]'
                }`
          }
        >
          <HeroShowcase
            revealed={pageReady}
            onRequestQuote={handleRequestQuote}
            onBookCall={() => scrollToContact('call')}
          />
          <ProcessSection />
          <CaseStudiesSection />
          <PackagesSection onSelectPackage={handleSelectPackage} />
          <FaqSection />
          <ConversionBox
            activeTab={conversionTab}
            onTabChange={setConversionTab}
            boothChoice={boothChoice}
            onBoothChange={setBoothChoice}
            packageChoice={packageChoice}
            onPackageChange={setPackageChoice}
            quoteSubmitted={quoteSubmitted}
            onQuoteSubmittedChange={setQuoteSubmitted}
          />
        </main>

        <Footer />
        <BackToTopButton />
      </div>
    </>
  )
}

export default App
