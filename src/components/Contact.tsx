"use client"

import { GitBranch, Globe, Mail, MapPin } from "lucide-react"
import SectionWrapper from "./SectionWrapper"
import { useTranslations } from "@/context/LocaleContext"

export default function Contact() {
  const t = useTranslations()

  const contacts = [
    {
      icon: GitBranch,
      label: t("contact.github"),
      value: "@gabrielpacheco",
      href: "https://github.com/gabrielgpacheco",
    },
    {
      icon: Globe,
      label: t("contact.linkedin"),
      value: "in/gabrielpachecomidias",
      href: "https://linkedin.com/in/gabrielpachecomidias",
    },
    {
      icon: Mail,
      label: t("contact.email"),
      value: "gabrielgallindo@gmail.com",
      href: "mailto:gabrielgallindo@gmail.com",
    },
    {
      icon: MapPin,
      label: t("contact.location"),
      value: t("contact.location_value"),
      href: "",
    },
  ]

  return (
    <SectionWrapper id="contact">
      <div className="mb-12 text-center">
        <p className="mb-2 font-mono text-sm text-primary">
          {t("contact.subtitle")}
        </p>
        <h2 className="text-3xl font-bold sm:text-4xl">
          {t("contact.heading")}
        </h2>
        <p className="mt-4 text-muted">
          {t("contact.description")}
        </p>
      </div>

      <div className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-2">
        {contacts.map((item, index) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="animate-fade-in-up flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-[0_0_15px_rgba(0,255,65,0.1)]"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <item.icon className="text-primary" size={22} />
            </div>
            <div>
              <div className="text-sm text-muted">{item.label}</div>
              <div className="font-medium">{item.value}</div>
            </div>
          </a>
        ))}
      </div>
    </SectionWrapper>
  )
}
