"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import SectionWrapper from "./SectionWrapper"
import { skills } from "@/data/skills"
import { cn } from "@/lib/utils"
import { useTranslations } from "@/context/LocaleContext"

const categoryKeys = [
  "all", "frontend", "backend", "wordpress", "design",
]

export default function Skills() {
  const t = useTranslations()
  const [activeCategory, setActiveCategory] = useState("all")

  const categories = categoryKeys.map((key) => ({
    key,
    label: t(`skills.filter_${key}`),
  }))

  const filtered =
    activeCategory === "all"
      ? skills
      : skills.filter((s) => s.category === activeCategory)

  return (
    <SectionWrapper id="skills">
      <div className="mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-2 font-mono text-sm text-primary"
        >
          {t("skills.subtitle")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold sm:text-4xl"
          >
            {t("skills.heading")}
          </motion.h2>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-all border",
              activeCategory === cat.key
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-muted hover:border-primary hover:text-primary"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        {filtered.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium">{skill.name}</span>
              <span className="font-mono text-xs text-muted">{skill.level}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: "easeOut", delay: index * 0.05 }}
                className="h-full rounded-full bg-primary shadow-[0_0_8px_rgba(0,255,65,0.4)]"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
