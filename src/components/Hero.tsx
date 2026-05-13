"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { useTranslations } from "@/context/LocaleContext"

const titles = [
  "Senior Fullstack Developer",
  "WordPress Specialist",
  "React & Next.js Expert",
]

export default function Hero() {
  const t = useTranslations()
  const [titleIndex, setTitleIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = titles[titleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 80)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 40)
    } else if (deleting && charIndex === 0) {
      timeout = setTimeout(() => {
        setDeleting(false)
        setTitleIndex((i) => (i + 1) % titles.length)
      }, 100)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, titleIndex])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00ff41 1px, transparent 1px), linear-gradient(90deg, #00ff41 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          animation: "grid-scroll 20s linear infinite",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-4 font-mono text-sm text-primary tracking-widest uppercase"
        >
          Gabriel Pacheco
        </motion.p>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight sm:text-6xl md:text-7xl">
          {t("hero.title")}
        </h1>

        <div className="mt-6 h-8">
          <span className="font-mono text-lg text-muted sm:text-xl">
            {titles[titleIndex].slice(0, charIndex)}
            <span className="animate-pulse text-primary">|</span>
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 flex gap-4"
        >
          <a
            href="#projects"
            className="rounded-full bg-primary px-8 py-3 font-medium text-black transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_rgba(0,255,65,0.3)]"
          >
            {t("hero.cta_projects")}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-border px-8 py-3 font-medium text-foreground transition-all hover:border-primary hover:text-primary"
          >
            {t("hero.cta_contact")}
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 animate-bounce text-muted"
      >
        <ChevronDown size={28} />
      </motion.a>
    </section>
  )
}
