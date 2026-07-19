'use client'

import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'
import { Button } from '@/components/ui/button'
import { MessageCircle } from 'lucide-react'

export function Hero() {
  const { t } = useLanguage()
  const whatsappLink = 'https://wa.me/212691628189?text=Bonjour,%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20r%C3%A9paration%20automobile.'

  return (
    <section className="relative min-h-screen bg-background pt-20 pb-12 md:pt-32 md:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 text-balance">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance">
              {t('hero.subtitle')}
            </p>
            <div className="flex gap-4 flex-wrap">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold text-base"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  {t('hero.cta')}
                </Button>
              </a>
              <a href="#contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-accent text-accent hover:bg-accent/10"
                >
                  {t('hero.ctaSecondary')}
                </Button>
              </a>
            </div>
          </div>

          {/* Right image */}
          <div className="relative h-96 md:h-full min-h-96">
            <Image
              src="/hero-mechanic.png"
              alt={t('hero.title')}
              fill
              className="object-cover rounded-lg"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
