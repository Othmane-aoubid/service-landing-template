'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'en' | 'fr' | 'da'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export const translations = {
  en: {
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.bookNow': 'Book Now',
    'hero.title': 'Professional Auto Repair & Diagnostic in Mohammedia',
    'hero.subtitle': 'Expert diagnostic and reliable repair for all vehicle makes. Trust your car to local experts with transparent pricing and fast turnaround.',
    'hero.cta': 'Book Appointment',
    'hero.ctaSecondary': 'Contact Us',
    'services.title': 'Our Services',
    'services.diagnostic.name': 'Electronic Diagnostics',
    'services.diagnostic.description': 'Advanced electronic diagnostics for modern vehicles using the latest equipment',
    'services.repair.name': 'Mechanical Repair',
    'services.repair.description': 'Professional mechanical repairs by experienced technicians with guaranteed parts',
    'services.maintenance.name': 'Maintenance & Service',
    'services.maintenance.description': 'Regular maintenance, oil changes, brake service, and complete vehicle check-ups',
    'pricing.title': 'Our Pricing',
    'pricing.description': 'Contact us for detailed pricing. We provide transparent quotes with no hidden fees.',
    'pricing.contactCTA': 'Request a Quote',
    'whyChooseUs.title': 'Why Choose Local Business?',
    'whyChooseUs.experts.title': 'Local Experts',
    'whyChooseUs.experts.description': 'Deeply rooted in the Mohammedia community with years of experience serving local customers',
    'whyChooseUs.fast.title': 'Fast Turnaround',
    'whyChooseUs.fast.description': 'Quick diagnosis and efficient repairs to minimize downtime for your vehicle',
    'whyChooseUs.transparent.title': 'Transparent Pricing',
    'whyChooseUs.transparent.description': 'Clear and honest quotes with no hidden fees. You know exactly what you are paying for.',
    'contact.title': 'Get in Touch',
    'contact.location': 'Location',
    'contact.phone': 'Phone',
    'contact.whatsapp': 'WhatsApp',
    'contact.hours': 'Hours',
    'contact.monday_friday': 'Monday - Friday: 08:00 - 18:00',
    'contact.saturday': 'Saturday: 09:00 - 17:00',
    'contact.sunday': 'Sunday: Closed',
  },
  fr: {
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.bookNow': 'Réserver',
    'hero.title': 'Diagnostic & Réparation Auto Professionnels à Mohammedia',
    'hero.subtitle': 'Diagnostic expert et réparation fiable pour tous les véhicules. Confiez votre voiture à des experts locaux avec tarification transparente.',
    'hero.cta': 'Prendre Rendez-vous',
    'hero.ctaSecondary': 'Nous Contacter',
    'services.title': 'Nos Services',
    'services.diagnostic.name': 'Diagnostic Électronique',
    'services.diagnostic.description': 'Diagnostic électronique complet avec équipement moderne pour identifier rapidement les problèmes',
    'services.repair.name': 'Réparation Mécanique',
    'services.repair.description': 'Réparations de qualité par des mécaniciens expérimentés avec pièces de rechange garanties',
    'services.maintenance.name': 'Entretien & Révision',
    'services.maintenance.description': 'Entretien régulier, vidanges et révisions complètes pour prolonger la durée de vie de votre véhicule',
    'pricing.title': 'Nos Tarifs',
    'pricing.description': 'Contactez-nous pour les tarifs détaillés. Nous fournissons des devis transparents sans frais cachés.',
    'pricing.contactCTA': 'Demander un Devis',
    'whyChooseUs.title': 'Pourquoi Choisir Local Business?',
    'whyChooseUs.experts.title': 'Experts Locaux',
    'whyChooseUs.experts.description': 'Ancrés dans la communauté de Mohammedia avec des années d\'expérience au service des clients locaux',
    'whyChooseUs.fast.title': 'Service Rapide',
    'whyChooseUs.fast.description': 'Diagnostic rapide et réparations efficaces pour minimiser le temps d\'immobilisation de votre véhicule',
    'whyChooseUs.transparent.title': 'Tarification Transparente',
    'whyChooseUs.transparent.description': 'Devis clairs et honnêtes sans frais cachés. Vous savez exactement ce que vous payez.',
    'contact.title': 'Nous Contacter',
    'contact.location': 'Localisation',
    'contact.phone': 'Téléphone',
    'contact.whatsapp': 'WhatsApp',
    'contact.hours': 'Horaires',
    'contact.monday_friday': 'Lundi - Vendredi: 08:00 - 18:00',
    'contact.saturday': 'Samedi: 09:00 - 17:00',
    'contact.sunday': 'Dimanche: Fermé',
  },
  da: {
    'nav.services': 'الخدمات',
    'nav.contact': 'اتصل بنا',
    'nav.bookNow': 'احجز الآن',
    'hero.title': 'تشخيص و إصلاح السيارات الاحترافي بالمحمدية',
    'hero.subtitle': 'تشخيص خبير و إصلاح موثوق لجميع أنواع المركبات. ثق بسيارتك للخبراء المحليين برسوم شفافة و سرعة عالية.',
    'hero.cta': 'احجز موعد',
    'hero.ctaSecondary': 'تواصل معنا',
    'services.title': 'خدماتنا',
    'services.diagnostic.name': 'التشخيص الإلكتروني',
    'services.diagnostic.description': 'تشخيص إلكتروني شامل باستخدام أحدث الأجهزة لتحديد المشاكل بسرعة',
    'services.repair.name': 'إصلاح ميكانيكي',
    'services.repair.description': 'إصلاحات عالية الجودة بواسطة فنيين ذوي خبرة مع قطع غيار مضمونة',
    'services.maintenance.name': 'الصيانة و الخدمة',
    'services.maintenance.description': 'صيانة دورية و تغيير الزيت و الفحص الشامل لإطالة عمر سيارتك',
    'pricing.title': 'الأسعار',
    'pricing.description': 'اتصل بنا للحصول على أسعار مفصلة. نقدم عروضاً شفافة بدون رسوم مخفية.',
    'pricing.contactCTA': 'اطلب عرض سعر',
    'whyChooseUs.title': 'لماذا تختار جراج حسّان؟',
    'whyChooseUs.experts.title': 'خبراء محليون',
    'whyChooseUs.experts.description': 'خبراء متجذرون في مجتمع المحمدية بسنوات من الخبرة في خدمة العملاء المحليين',
    'whyChooseUs.fast.title': 'خدمة سريعة',
    'whyChooseUs.fast.description': 'تشخيص سريع و إصلاحات فعالة لتقليل وقت توقف سيارتك',
    'whyChooseUs.transparent.title': 'تسعير شفاف',
    'whyChooseUs.transparent.description': 'عروض واضحة و صادقة بدون رسوم مخفية. تعرف بالضبط ما تدفعه.',
    'contact.title': 'تواصل معنا',
    'contact.location': 'الموقع',
    'contact.phone': 'الهاتف',
    'contact.whatsapp': 'واتس آب',
    'contact.hours': 'الساعات',
    'contact.monday_friday': 'الاثنين - الجمعة: 08:00 - 18:00',
    'contact.saturday': 'السبت: 09:00 - 17:00',
    'contact.sunday': 'الأحد: مغلق',
  },
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('da')

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language | null
    if (saved && ['en', 'fr', 'da'].includes(saved)) {
      setLanguageState(saved)
    } else {
      setLanguageState('da')
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    // Return a default for SSR compatibility
    return {
      language: 'da' as Language,
      setLanguage: () => {},
      t: (key: string) => translations['da'][key as keyof typeof translations['en']] || key,
    }
  }
  return context
}
