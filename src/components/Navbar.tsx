"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Moon, Sun } from "lucide-react"
import { useTheme } from "@/context/ThemeContext"
import { useLocale, useTranslations } from "@/context/LocaleContext"
import { cn } from "@/lib/utils"

const navHrefs = [
  { href: "#home" },
  { href: "#about" },
  { href: "#skills" },
  { href: "#projects" },
  { href: "#testimonials" },
  { href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const { theme, toggleTheme } = useTheme()
  const { locale, setLocale } = useLocale()
  const t = useTranslations()

  const navLinks = navHrefs.map((l) => ({
    label: t(`nav.${l.href.slice(1)}`),
    href: l.href,
  }))

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 50)

      const sections = navHrefs.map((l) => l.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200) {
            setActiveSection(id)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border shadow-lg"
          : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#home"
          className="text-2xl font-bold tracking-tight text-primary font-mono"
        >
          GP<span className="text-foreground">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                activeSection === link.href.slice(1)
                  ? "text-primary"
                  : "text-muted"
              )}
            >
              {link.label}
            </a>
          ))}
          <div className="ml-4 flex items-center gap-1 font-mono text-xs font-medium">
            <button
              onClick={() => setLocale("pt-BR")}
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                locale === "pt-BR"
                  ? "text-primary"
                  : "text-muted hover:text-primary"
              )}
            >
              pt-br
            </button>
            <span className="text-muted/30">|</span>
            <button
              onClick={() => setLocale("en")}
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                locale === "en"
                  ? "text-primary"
                  : "text-muted hover:text-primary"
              )}
            >
              en
            </button>
          </div>
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-muted transition-colors hover:text-primary hover:bg-surface"
            aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center gap-1 font-mono text-xs font-medium">
            <button
              onClick={() => setLocale("pt-BR")}
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                locale === "pt-BR"
                  ? "text-primary"
                  : "text-muted hover:text-primary"
              )}
            >
              pt-br
            </button>
            <span className="text-muted/30">|</span>
            <button
              onClick={() => setLocale("en")}
              className={cn(
                "rounded px-1.5 py-0.5 transition-colors",
                locale === "en"
                  ? "text-primary"
                  : "text-muted hover:text-primary"
              )}
            >
              en
            </button>
          </div>
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-muted transition-colors hover:text-primary hover:bg-surface"
            aria-label={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 text-muted transition-colors hover:text-primary hover:bg-surface"
            aria-label="Abrir menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="border-b border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 pb-6 pt-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    activeSection === link.href.slice(1)
                      ? "text-primary"
                      : "text-muted"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
