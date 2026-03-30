'use client'

import { useState, useEffect } from 'react'
import { labels, type Language } from '@/lib/labels'

/**
 * useNexusLabels Hook
 * Provides bilingual label access with localStorage persistence
 */
export function useNexusLabels() {
  const [language, setLanguage] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  // Initialize language from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('nexus-language') as Language | null
    if (stored && (stored === 'en' || stored === 'es')) {
      setLanguage(stored)
    } else {
      // Auto-detect from browser
      const browserLang = navigator.language.split('-')[0]
      const detectedLang = (browserLang === 'es' ? 'es' : 'en') as Language
      setLanguage(detectedLang)
      localStorage.setItem('nexus-language', detectedLang)
    }
    setMounted(true)
  }, [])

  // Toggle language
  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'es' : 'en'
    setLanguage(newLang)
    localStorage.setItem('nexus-language', newLang)
  }

  // Get translated label
  const t = (path: string): string => {
    const keys = path.split('.')
    let current: any = labels

    for (const key of keys) {
      current = current?.[key]
    }

    if (typeof current === 'object' && current !== null) {
      return current[language] || current.en || path
    }

    return path
  }

  return {
    language,
    setLanguage,
    toggleLanguage,
    t,
    mounted,
  }
}

/**
 * Language Context Provider
 * Use with React Context for app-wide language management
 */
import { createContext, useContext, ReactNode } from 'react'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const nexusLabels = useNexusLabels()

  if (!nexusLabels.mounted) {
    return <>{children}</>
  }

  return (
    <LanguageContext.Provider value={nexusLabels}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
