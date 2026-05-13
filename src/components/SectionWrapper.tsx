"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

export default function SectionWrapper({
  id,
  children,
  className,
}: {
  id: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <div
        ref={ref}
        className={cn(
          "mx-auto max-w-6xl px-6 transition-all duration-700 ease-out",
          inView
            ? "translate-y-0 opacity-100"
            : "translate-y-8 opacity-0"
        )}
      >
        {children}
      </div>
    </section>
  )
}
