'use client'

import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Services } from '@/components/services'
import { Pricing } from '@/components/pricing'
import { WhyChooseUs } from '@/components/why-choose-us'
import { ContactFooter } from '@/components/contact-footer'
import { LanguageProvider } from '@/lib/language-context'

export default function Home() {
  return (
    <LanguageProvider>
      <main className="min-h-screen bg-background">
        <Header />
        <Hero />
        <Services />
        <Pricing />
        <WhyChooseUs />
        <ContactFooter />
      </main>
    </LanguageProvider>
  )
}
