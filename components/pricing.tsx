'use client'

import { useLanguage } from '@/lib/language-context'
import { Button } from '@/components/ui/button'
import { CheckCircle2 } from 'lucide-react'

export function Pricing() {
  const { t } = useLanguage()
  const whatsappLink = 'https://wa.me/212691628189?text=Bonjour,%20je%20souhaite%20conna%C3%AEtre%20vos%20tarifs%20de%20service'

  const services = [
    {
      titleKey: 'services.diagnostic.name',
      descriptionKey: 'services.diagnostic.description',
      features: ['Full system scan', 'Detailed report', 'Written estimate', 'No obligation'],
    },
    {
      titleKey: 'services.repair.name',
      descriptionKey: 'services.repair.description',
      features: ['Professional mechanics', 'Quality parts', 'Warranty included', 'Transparent billing'],
    },
    {
      titleKey: 'services.maintenance.name',
      descriptionKey: 'services.maintenance.description',
      features: ['Oil & filter change', 'Belt inspection', 'Fluid checks', 'Preventive care'],
    },
  ]

  return (
    <section id="pricing" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {t('pricing.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('pricing.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-lg border border-border overflow-hidden hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              {/* Service Title & Price Area */}
              <div className="p-6 md:p-8 border-b border-border bg-secondary/50">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                  {t(service.titleKey)}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {t(service.descriptionKey)}
                </p>
                <div className="text-lg font-semibold text-accent">
                  {t('pricing.contactCTA')}
                </div>
              </div>

              {/* Features List */}
              <div className="p-6 md:p-8">
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-full mt-6">
                  <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    {t('nav.bookNow')}
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
