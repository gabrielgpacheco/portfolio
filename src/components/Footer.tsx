"use client"

import { useTranslations } from "@/context/LocaleContext"

export default function Footer() {
  const t = useTranslations()

  return (
    <footer className="border-t border-border py-6 text-center">
      <div className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-sm text-muted">
          {t("footer.copyright").replace("{year}", String(new Date().getFullYear()))}
        </p>
        <p className="mt-1 text-xs text-muted">
          {t("footer.built_with")}{" "}
          <span className="text-primary">Next.js</span>,{" "}
          <span className="text-primary">Tailwind CSS</span> {t("footer.and")}{" "}
          <span className="text-primary">Framer Motion</span>
        </p>
      </div>
    </footer>
  )
}
