'use client'

import { useLanguage } from '@/lib/language-context'
import { Globe } from 'lucide-react'

type Language = 'en' | 'fr' | 'da'

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const languages: Array<{ code: Language; label: string }> = [
    { code: 'en', label: 'EN' },
    { code: 'fr', label: 'FR' },
    { code: 'da', label: 'DA' },
  ]

  return (
    <div className="flex items-center gap-1">
      {/* Desktop button group */}
      <div className="hidden md:flex items-center gap-1 bg-secondary/50 rounded-lg p-1">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
              language === lang.code
                ? 'bg-accent text-accent-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            title={lang.label}
          >
            {lang.label}
          </button>
        ))}
      </div>

      {/* Mobile dropdown */}
      <div className="md:hidden">
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
          className="px-2 py-1 rounded bg-secondary text-foreground text-sm border border-border"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
