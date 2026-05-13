"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ExternalLink, X, ImageIcon } from "lucide-react"
import SectionWrapper from "./SectionWrapper"
import { projects } from "@/data/projects"
import { cn } from "@/lib/utils"
import { useTranslations } from "@/context/LocaleContext"

const categoryKeys = ["all", "wordpress", "javascript", "fullstack"]

function ImageItem({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [error, setError] = useState(false)

  const handleError = useCallback(() => setError(true), [])

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-surface to-card ${className}`}>
        <ImageIcon className="text-muted opacity-30" size={32} />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  )
}

export default function Projects() {
  const t = useTranslations()
  const [activeCategory, setActiveCategory] = useState("all")
  const [selected, setSelected] = useState<string | null>(null)

  const categories = categoryKeys.map((key) => ({
    key,
    label: t(`projects.filter_${key}`),
  }))

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  const selectedProject = projects.find((p) => p.id === selected)

  return (
    <SectionWrapper id="projects">
      <div className="mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-2 font-mono text-sm text-primary"
        >
          {t("projects.subtitle")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold sm:text-4xl"
          >
            {t("projects.heading")}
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

      <motion.div
        layout
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((project, index) => (
          <motion.article
            key={project.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelected(project.id)}
            className="group cursor-pointer rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary hover:shadow-[0_0_20px_rgba(0,255,65,0.1)]"
          >
            <div className="mb-4 aspect-video overflow-hidden rounded-lg bg-surface">
              <ImageItem
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-mono text-primary">
                {project.category}
              </span>
            </div>
            <h3 className="mb-2 text-lg font-semibold">{project.title}</h3>
            <p className="mb-4 line-clamp-2 text-sm text-muted">
              {t(`projects.items.${project.id}.description`)}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-surface px-2.5 py-0.5 text-xs text-muted"
                >
                  {t}
                </span>
              ))}
              {project.tech.length > 3 && (
                <span className="text-xs text-muted">
                  +{project.tech.length - 3}
                </span>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full rounded-2xl border border-border bg-card p-8"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 rounded-full p-1 text-muted transition-colors hover:text-primary hover:bg-surface"
                aria-label={t("projects.close")}
              >
                <X size={20} />
              </button>

              <div className="mb-4 aspect-video overflow-hidden rounded-lg bg-surface">
                <ImageItem
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="mb-2 inline-block rounded bg-primary/10 px-2 py-0.5 text-xs font-mono text-primary">
                {selectedProject.category}
              </span>
              <h3 className="mb-3 text-2xl font-bold">
                {selectedProject.title}
              </h3>
              <p className="mb-6 text-muted">
                {t(`projects.items.${selectedProject.id}.description`)}
              </p>

              <div className="mb-6 flex flex-wrap gap-2">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-surface px-3 py-1 text-xs text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <a
                href={selectedProject.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 font-medium text-black transition-all hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,255,65,0.3)]"
              >
                {t("projects.view_project")}
                <ExternalLink size={16} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  )
}
