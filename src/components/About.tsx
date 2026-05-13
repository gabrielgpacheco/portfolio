"use client"

import { Code2, Globe, Layers, Zap } from "lucide-react"
import SectionWrapper from "./SectionWrapper"
import { useTranslations } from "@/context/LocaleContext"

export default function About() {
  const t = useTranslations()

  const highlights = [
    { icon: Code2, value: "13+", key: "experience" },
    { icon: Globe, value: "30+", key: "projects" },
    { icon: Layers, value: "25+", key: "sites" },
    { icon: Zap, value: "98%", key: "satisfaction" },
  ]

  return (
    <SectionWrapper id="about">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <p className="mb-2 font-mono text-sm text-primary">
            {t("about.subtitle")}
          </p>
          <h2 className="mb-6 text-3xl font-bold sm:text-4xl">
            {t("about.heading")}
          </h2>
          <p className="mb-6 leading-relaxed text-muted">
            {t("about.p1")}
          </p>
          <p className="leading-relaxed text-muted">
            {t("about.p2")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <div
              key={item.key}
              className="animate-fade-in-up flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all hover:border-primary hover:shadow-[0_0_15px_rgba(0,255,65,0.1)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <item.icon className="mb-3 text-primary" size={28} />
              <span className="text-3xl font-bold text-foreground">
                {item.value}
              </span>
              <span className="mt-1 text-sm text-muted">
                {t(`about.highlights.${item.key}`)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
