"use client"

import { createContext, useContext, useState, useEffect, useCallback } from "react"
import ptBr from "@/locales/pt-BR.json"
import en from "@/locales/en.json"

type Locale = "pt-BR" | "en"

interface LocaleContextType {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const dictionaries: Record<Locale, Record<string, any>> = { "pt-BR": ptBr, "en": en }

const LocaleContext = createContext<LocaleContextType | null>(null)

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("pt-BR")

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null
    if (saved && (saved === "pt-BR" || saved === "en")) {
      setLocaleState(saved)
    }
  }, [])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    localStorage.setItem("locale", l)
  }, [])

  const t = useCallback(
    (key: string): string => {
      const keys = key.split(".")
      let value: any = dictionaries[locale]
      for (const k of keys) {
        value = value?.[k]
      }
      return value ?? key
    },
    [locale]
  )

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider")
  return ctx
}

export function useTranslations() {
  return useLocale().t
}
