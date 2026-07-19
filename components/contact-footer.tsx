'use client'

import { useLanguage } from '@/lib/language-context'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react'

export function ContactFooter() {
  const { t } = useLanguage()
  const whatsappLink = 'https://wa.me/212691628189?text=Bonjour,%20je%20souhaite%20prendre%20rendez-vous%20pour%20une%20r%C3%A9paration%20automobile.'
  const phoneNumber = '+212 * ** ** ** **'
  const address = 'Boulevard Cadi Tazi, Mohammedia 20800, Morocco'

  return (
    <footer id="contact" className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main contact section */}
        <div className="py-20 md:py-32">
          <div className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
              {t('contact.title')}
            </h2>
          </div>

          {/* Contact info grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {/* Location */}
            <div className="rounded-lg border border-border bg-background p-6 md:p-8 text-center hover:border-accent/50 transition-colors">
              <div className="mb-4 flex justify-center">
                <div className="rounded-lg bg-accent/10 p-3">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{t('contact.location')}</h3>
              <p className="text-muted-foreground text-sm">{address}</p>
            </div>

            {/* Phone */}
            <div className="rounded-lg border border-border bg-background p-6 md:p-8 text-center hover:border-accent/50 transition-colors">
              <div className="mb-4 flex justify-center">
                <div className="rounded-lg bg-accent/10 p-3">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">{t('contact.phone')}</h3>
              <a href={`tel:${phoneNumber}`} className="text-accent hover:underline text-sm font-medium">
                {phoneNumber}
              </a>
            </div>

            {/* WhatsApp */}
            <div className="rounded-lg border border-border bg-background p-6 md:p-8 text-center hover:border-accent/50 transition-colors">
              <div className="mb-4 flex justify-center">
                <div className="rounded-lg bg-accent/10 p-3">
                  <MessageCircle className="h-6 w-6 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{t('contact.whatsapp')}</h3>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 text-sm">
                  Chat Now
                </Button>
              </a>
            </div>

            {/* Hours */}
            <div className="rounded-lg border border-border bg-background p-6 md:p-8 text-center hover:border-accent/50 transition-colors">
              <div className="mb-4 flex justify-center">
                <div className="rounded-lg bg-accent/10 p-3">
                  <Clock className="h-6 w-6 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{t('contact.hours')}</h3>
              <div className="space-y-2 text-muted-foreground text-sm">
                <p>{t('contact.monday_friday')}</p>
                <p>{t('contact.saturday')}</p>
                <p>{t('contact.sunday')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="border-t border-border py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; 2024 Local Business. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm">
              Professional Auto Repair &amp; Diagnostic Services
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
