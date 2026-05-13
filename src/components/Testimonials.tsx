"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import Image from "next/image"
import SectionWrapper from "./SectionWrapper"
import { testimonials } from "@/data/testimonials"
import { useTranslations } from "@/context/LocaleContext"

export default function Testimonials() {
  const t = useTranslations()
  const [current, setCurrent] = useState(0)
  const [imgError, setImgError] = useState(false)
  const isPaused = useRef(false)

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPaused.current) {
        setCurrent((c) => (c + 1) % testimonials.length)
      }
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    setImgError(false)
  }, [current])

  function prev() {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  }

  function next() {
    setCurrent((c) => (c + 1) % testimonials.length)
  }

  return (
    <SectionWrapper id="testimonials">
      <div className="mb-12 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-2 font-mono text-sm text-primary"
        >
          {t("testimonials.subtitle")}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl font-bold sm:text-4xl"
          >
            {t("testimonials.heading")}
          </motion.h2>
      </div>

      <div
        className="relative mx-auto max-w-2xl"
        onMouseEnter={() => { isPaused.current = true }}
        onMouseLeave={() => { isPaused.current = false }}
      >
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-border bg-card p-8 text-center"
            >
              <div className="mb-4 flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-primary text-primary"
                  />
                ))}
              </div>
              <blockquote className="mb-6 text-lg leading-relaxed text-muted">
                &ldquo;{t(`testimonials.items.${testimonials[current].id}.text`)}&rdquo;
              </blockquote>
              <div className="mx-auto mb-3 h-14 w-14 overflow-hidden rounded-full bg-primary/20">
                {imgError ? (
                  <div className="flex h-full w-full items-center justify-center font-mono text-lg font-bold text-primary">
                    {testimonials[current].name.charAt(0)}
                  </div>
                ) : (
                  <Image
                    src={testimonials[current].avatar}
                    alt={testimonials[current].name}
                    width={56}
                    height={56}
                    className="h-full w-full object-cover"
                    onError={() => setImgError(true)}
                  />
                )}
              </div>
              <div className="font-semibold">{testimonials[current].name}</div>
              <div className="text-sm text-muted">
                {t(`testimonials.items.${testimonials[current].id}.role`)} — {t(`testimonials.items.${testimonials[current].id}.company`)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="rounded-full border border-border p-2 text-muted transition-all hover:border-primary hover:text-primary"
            aria-label={t("testimonials.prev")}
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 w-2 rounded-full transition-all ${
                  i === current ? "bg-primary w-6" : "bg-surface"
                }`}
                aria-label={`${t("testimonials.label")} ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="rounded-full border border-border p-2 text-muted transition-all hover:border-primary hover:text-primary"
            aria-label={t("testimonials.next")}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </SectionWrapper>
  )
}
