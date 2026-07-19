'use client'

import Image from 'next/image'
import { useLanguage } from '@/lib/language-context'

export function Services() {
  const { t } = useLanguage()

  const services = [
    {
      titleKey: 'services.diagnostic.name',
      descriptionKey: 'services.diagnostic.description',
      image: '/service-diagnostic.png',
    },
    {
      titleKey: 'services.repair.name',
      descriptionKey: 'services.repair.description',
      image: '/service-repair.png',
    },
    {
      titleKey: 'services.maintenance.name',
      descriptionKey: 'services.maintenance.description',
      image: '/service-maintenance.png',
    },
  ]

  return (
    <section id="services" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {t('services.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-card rounded-lg border border-border overflow-hidden hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10"
            >
              {/* Service Image */}
              <div className="relative w-full h-48 md:h-56 overflow-hidden bg-secondary">
                <Image
                  src={service.image}
                  alt={t(service.titleKey)}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Service Info */}
              <div className="p-6 md:p-8">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {t(service.titleKey)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(service.descriptionKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
