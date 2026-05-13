"use client"

import { motion } from "framer-motion"
import {
  Code2,
  Globe,
  Layers,
  Zap,
} from "lucide-react"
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
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mb-2 font-mono text-sm text-primary"
          >
            {t("about.subtitle")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-6 text-3xl font-bold sm:text-4xl"
          >
            {t("about.heading")}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-6 leading-relaxed text-muted"
          >
            {t("about.p1")}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="leading-relaxed text-muted"
          >
            {t("about.p2")}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all hover:border-primary hover:shadow-[0_0_15px_rgba(0,255,65,0.1)]"
            >
              <item.icon className="mb-3 text-primary" size={28} />
              <span className="text-3xl font-bold text-foreground">
                {item.value}
              </span>
              <span className="mt-1 text-sm text-muted">
                {t(`about.highlights.${item.key}`)}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
