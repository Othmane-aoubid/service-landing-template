'use client'

import { useLanguage } from '@/lib/language-context'
import { CheckCircle, Clock, Shield } from 'lucide-react'

export function WhyChooseUs() {
  const { t } = useLanguage()

  const reasons = [
    {
      id: 1,
      titleKey: 'whyChooseUs.experts.title',
      descriptionKey: 'whyChooseUs.experts.description',
      icon: Shield,
    },
    {
      id: 2,
      titleKey: 'whyChooseUs.fast.title',
      descriptionKey: 'whyChooseUs.fast.description',
      icon: Clock,
    },
    {
      id: 3,
      titleKey: 'whyChooseUs.transparent.title',
      descriptionKey: 'whyChooseUs.transparent.description',
      icon: CheckCircle,
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            {t('whyChooseUs.title')}
          </h2>
        </div>

        {/* Reasons Grid */}
        <div className="grid gap-8 md:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div
                key={reason.id}
                className="flex flex-col items-start rounded-lg border border-border bg-card p-8 hover:border-accent/50 transition-all"
              >
                <div className="mb-4 rounded-lg bg-accent/10 p-3">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {t(reason.titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t(reason.descriptionKey)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
