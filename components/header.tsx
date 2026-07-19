'use client'

import { useLanguage } from '@/lib/language-context'
import { Button } from '@/components/ui/button'
import { Wrench, Menu, X } from 'lucide-react'
import { LanguageSwitcher } from './language-switcher'
import { useState } from 'react'

export function Header() {
  const { t } = useLanguage()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const whatsappLink = 'https://wa.me/212691628189?text=Bonjour,%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20r%C3%A9paration%20automobile.'

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur border-b border-border z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-accent p-2">
              <Wrench className="h-6 w-6 text-accent-foreground" />
            </div>
            <span className="text-lg md:text-2xl font-bold text-foreground">Local Business</span>
          </div>

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              {t('nav.services')}
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
              {t('nav.contact')}
            </a>
          </nav>

          {/* Right Section: Language Switcher, Mobile Menu Toggle, CTA */}
          <div className="flex items-center gap-2 md:gap-4">
            <LanguageSwitcher />
            
            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-foreground hover:text-accent transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90 text-xs md:text-sm px-3 md:px-4 py-1 md:py-2">
                {t('nav.bookNow')}
              </Button>
            </a>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-border">
            <div className="flex flex-col gap-3 pt-4">
              <a
                href="#services"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm px-2 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.services')}
              </a>
              <a
                href="#contact"
                className="text-muted-foreground hover:text-foreground transition-colors text-sm px-2 py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.contact')}
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
