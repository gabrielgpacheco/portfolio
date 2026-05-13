# Development Guide — Portfolio Site

This document is a complete step-by-step playbook for recreating this project using AI assistance. It documents every decision, tool, configuration, and optimization made.

## 1. Project Overview

**Goal:** A personal portfolio website for a Senior Fullstack Developer & WordPress Specialist, fully responsive, bilingual (pt-BR / EN), with dark/light mode, automated testing, and CI/CD to HostGator FTP.

**Tech Stack:**
- Next.js 16 (App Router, Static Export)
- TypeScript
- Tailwind CSS v4
- Framer Motion (minimal — only for carousel and modal)
- Lucide React (icons)
- Jest + React Testing Library (unit tests)
- Playwright (E2E tests)
- GitHub Actions (CI/CD)
- HostGator cPanel (production hosting)

---

## 2. Initial Project Setup

### 2.1. Create Next.js project

```bash
npx create-next-app@latest portfolio --typescript --tailwind --eslint --app --src-dir
```

Enable static export in `next.config.ts`:

```typescript
const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
}
```

Add dependencies:

```bash
npm install framer-motion lucide-react
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom ts-jest @playwright/test
```

### 2.2. TypeScript types

Create `src/types/index.ts` with interfaces for Project, Testimonial, Skill, NavLink. These are the data contracts for all content.

### 2.3. Utility library

Create `src/lib/utils.ts` with `cn()` helper for conditional Tailwind class merging:

```typescript
export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ")
}
```

---

## 3. Theme System (Dark/Light Mode)

### 3.1. ThemeContext

Create `src/context/ThemeContext.tsx`:

- State: `theme` ("dark" | "light"), default "dark"
- `toggleTheme()` flips theme, saves to `localStorage`, toggles `.light` class on `<html>`
- Wrap in `ThemeProvider` at the app root

### 3.2. Flash prevention

In `src/app/layout.tsx`, add an inline `<script>` before the body that reads `localStorage.theme` and applies `.light` class synchronously before React hydrates.

### 3.3. Theme CSS variables

In `src/app/globals.css`, define Tailwind theme colors with CSS custom properties:

```css
:root {
  --background: #0a0a0a;
  --foreground: #e0e0e0;
}
.light {
  --background: #ffffff;
  --foreground: #171717;
}
```

Register in `@theme inline` block for Tailwind v4 compatibility.

---

## 4. Internationalization (i18n)

### 4.1. Architecture

Client-side i18n via React Context (no external library). Two JSON dictionaries imported statically.

### 4.2. Locale files

Create `src/locales/pt-BR.json` and `src/locales/en.json` with ~95 keys each, organized by section:

```json
{
  "nav": { "home": "Home", "about": "Sobre", ... },
  "hero": { "title": "...", "cta_projects": "Ver Projetos", ... },
  "about": { "subtitle": "./sobre-mim", "heading": "...", "p1": "...", ... },
  "skills": { "subtitle": "./skills", "heading": "...", ... },
  "projects": { "subtitle": "./projetos", "heading": "...", "items": { ... } },
  "testimonials": { "subtitle": "./depoimentos", "heading": "...", "items": { ... } },
  "contact": { "subtitle": "./contato", "heading": "...", ... },
  "footer": { "copyright": "...", "built_with": "..." }
}
```

### 4.3. LocaleContext

Create `src/context/LocaleContext.tsx`:

- Imports both JSON files statically
- Stores locale in `localStorage`
- Provides `t(key)` function that does dot-notation lookup in the active dictionary
- Falls back to the key string if not found
- `useTranslations()` hook returns the `t` function

### 4.4. Navigation language switcher

In `src/components/Navbar.tsx`:
- Import `useLocale` and `useTranslations`
- Nav links are dynamic via `t("nav.${section}")`
- Add `pt-br | en` buttons adjacent to the theme toggle, both in desktop and mobile areas
- Active locale highlighted with `text-primary`

### 4.5. Dynamic `<html lang>`

In `layout.tsx` script: read `localStorage.getItem("locale")` and set `document.documentElement.lang`.

---

## 5. Components Architecture

### 5.1. Component list

| Component | File | Purpose |
|---|---|---|
| Navbar | `Navbar.tsx` | Fixed top nav with scroll detection, active section highlight, mobile hamburger menu, theme toggle, language switcher |
| Hero | `Hero.tsx` | Full-screen intro with typewriter effect, CTA buttons |
| About | `About.tsx` | Bio paragraphs, highlight stats cards |
| Skills | `Skills.tsx` | Category-filtered animated progress bars |
| Projects | `Projects.tsx` | Grid of project cards with filter tabs, modal detail view |
| Testimonials | `Testimonials.tsx` | Auto-rotating carousel with avatar, pause-on-hover |
| Contact | `Contact.tsx` | Social/contact link cards |
| Footer | `Footer.tsx` | Copyright line, technology credit |
| SectionWrapper | `SectionWrapper.tsx` | Reusable fade-in-up on scroll with IntersectionObserver |

### 5.2. SectionWrapper (scroll animation)

Use `IntersectionObserver` + CSS transitions instead of Framer Motion:

```tsx
const [inView, setInView] = useState(false)

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        observer.disconnect()
      }
    },
    { threshold: 0.1 }
  )
  observer.observe(ref.current)
  return () => observer.disconnect()
}, [])

// CSS: transition-all duration-700 ease-out
// Visible: translate-y-0 opacity-100
// Hidden: translate-y-8 opacity-0
```

### 5.3. Data-driven content

Create data files in `src/data/`:
- `skills.ts` — name, level (0-100), category
- `projects.ts` — id, title, description, tech[], image, url, category
- `testimonials.ts` — id, name, role, company, avatar, text

Components import these and render with translations (for text fields) via `t("section.items.${id}.field")`.

---

## 6. Performance Optimizations

### 6.1. Images → WebP

All images in `public/images/` were converted from JPEG/PNG to WebP using `sharp`:

```javascript
import sharp from "sharp"
await sharp(inputPath).webp({ quality: 80 }).toFile(outputPath)
```

Update data files to reference `.webp` extensions.

### 6.2. Cache headers

Create `public/.htaccess` for HostGator (Apache):

```apache
<IfModule mod_headers.c>
  <FilesMatch "\.(js|css|woff2)$">
    Header set Cache-Control "max-age=31536000, public, immutable"
  </FilesMatch>
  <FilesMatch "\.(webp|png|jpeg|jpg|gif|svg|ico)$">
    Header set Cache-Control "max-age=2592000, public"
  </FilesMatch>
  <FilesMatch "\.html$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>
</IfModule>
```

### 6.3. Remove unnecessary Framer Motion

- **SectionWrapper** — replace with IntersectionObserver + CSS transitions
- **About, Skills, Contact** — replace `motion.div` with `animate-fade-in-up` CSS animation + `animation-delay` for stagger
- **Keep** Framer Motion only in Projects (modal AnimatePresence) and Testimonials (carousel transitions)

### 6.4. Defer typewriter effect

Add a `ready` state with 300ms `setTimeout` delay before starting the typewriter `useEffect` in Hero. This prevents layout blocking on initial render.

### 6.5. CSS animations instead of JS

Define `@keyframes fade-in-up` in `globals.css` and register as Tailwind animation via `@theme`:

```css
@theme inline {
  --animate-fade-in-up: fade-in-up 0.6s ease-out forwards;
}
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## 7. Testing

### 7.1. Jest configuration

Create `jest.config.ts`:

```typescript
import type { Config } from "jest"
const config: Config = {
  testEnvironment: "jsdom",
  transform: { "^.+\\.tsx?$": "ts-jest" },
  setupFilesAfterSetup: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" },
}
export default config
```

### 7.2. Playwright configuration

Create `playwright.config.ts` with desktop and mobile viewport presets.

### 7.3. Test examples

- Unit test ThemeContext behavior (toggle, localStorage persistence)
- E2E test navigation, theme toggle, language switcher
- Accessibility checks

---

## 8. CI/CD Pipeline

### 8.1. GitHub Actions workflow

`.github/workflows/deploy.yml`:

```yaml
name: Build & Deploy to HostGator
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
      - name: Deploy via FTP
        uses: SamKirkland/FTP-Deploy-Action@v4.3.5
        with:
          server: ${{ secrets.FTP_HOST }}
          username: ${{ secrets.FTP_USERNAME }}
          password: ${{ secrets.FTP_PASSWORD }}
          local-dir: out/
          server-dir: /public_html/
```

### 8.2. GitHub Secrets

Required secrets for the workflow:

| Secret | Description |
|---|---|
| `FTP_HOST` | FTP server address (e.g., `ftp.example.com`) |
| `FTP_USERNAME` | FTP username |
| `FTP_PASSWORD` | FTP password |

### 8.3. Static export output

Next.js outputs to `out/`. The FTP action uploads the contents of `out/` to the server's `public_html/`.

---

## 9. Git Setup

```bash
git init
git branch -M main
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/username/repo.git
git push -u origin main
```

`.gitignore` should exclude:
- `node_modules/`
- `.next/`
- `out/`
- `playwright-report/`
- `test-results/`
- `.env*`
- `next-env.d.ts`

---

## 10. Deployment (Production)

### 10.1. First manual deploy (before CI/CD is set up)

```bash
npm run build
# Upload contents of out/ to server's public_html/
```

### 10.2. Automatic deploy (after secrets configured)

Push to `main` → GitHub Action builds, tests, and deploys via FTP automatically.

### 10.3. HostGator specifics

- FTP connects to home directory; content goes to `/public_html/`
- `.htaccess` goes in `public/` to be copied to `out/` automatically
- cPanel File Manager or FTP client (FileZilla) for manual uploads

---

## 11. AI Assistance Workflow

This project was built with AI pair programming using the following pattern:

1. **Explore phase** — AI reads the codebase to understand conventions, architecture, and existing patterns
2. **Plan phase** — AI presents a written plan for user approval before making changes
3. **Build phase** — AI executes the approved plan, making targeted edits
4. **Verify phase** — AI runs `npm run build` to catch TypeScript/compliation errors
5. **Deploy phase** — AI pushes to GitHub, which triggers automatic deployment

**Prompting tips for AI replication:**
- Always ask the AI to read existing files before modifying
- Request plans before execution to catch edge cases
- Ask for targeted edits (not full file rewrites) to preserve context
- Use `"use client"` directive for any component using React hooks
- Static export means no server-side features (no API routes, no SSR i18n)

---

## 12. Summary of Commands

```bash
# Development
npm run dev            # Start dev server (http://localhost:3000)

# Testing
npm test               # Jest unit tests
npm run test:e2e       # Playwright E2E tests
npm run test:all       # Run all tests

# Build & Deploy
npm run build          # Generate static export (out/)
git add -A && git commit -m "message" && git push  # Trigger auto-deploy

# Image optimization
npm install sharp
node scripts/convert-webp.mjs
```

---

## 13. File Tree (Final)

```
portfolio/
├── .github/workflows/deploy.yml      # CI/CD pipeline
├── public/
│   ├── .htaccess                      # Cache headers (Apache)
│   ├── images/avatars/*.webp          # Testimonial photos
│   ├── images/projects/*.webp         # Project screenshots
│   ├── favicon.svg / manifest.json / robots.txt / sitemap.xml / _headers
├── scripts/
│   └── convert-webp.mjs               # Image conversion utility
├── src/
│   ├── app/
│   │   ├── layout.tsx                 # Root layout + metadata + flash-prevention script
│   │   ├── page.tsx                   # Homepage (composes all sections)
│   │   └── globals.css                # Tailwind + custom keyframes + theme vars
│   ├── components/
│   │   ├── Navbar.tsx                 # Navigation + theme toggle + language switcher
│   │   ├── Hero.tsx                   # Typewriter + CTA
│   │   ├── About.tsx                  # Bio + highlights
│   │   ├── Skills.tsx                 # Filtered progress bars
│   │   ├── Projects.tsx               # Filtered cards + modal
│   │   ├── Testimonials.tsx           # Auto carousel
│   │   ├── Contact.tsx                # Contact cards
│   │   ├── Footer.tsx                 # Copyright
│   │   └── SectionWrapper.tsx         # Fade-in scroll wrapper
│   ├── context/
│   │   ├── ThemeContext.tsx            # Dark/Light mode provider
│   │   └── LocaleContext.tsx          # i18n provider + hooks
│   ├── data/
│   │   ├── skills.ts                  # Skill definitions
│   │   ├── projects.ts                # Project definitions
│   │   └── testimonials.ts            # Testimonial definitions
│   ├── lib/utils.ts                   # cn() helper
│   ├── locales/
│   │   ├── pt-BR.json                 # Portuguese dictionary
│   │   └── en.json                    # English dictionary
│   └── types/index.ts                 # TypeScript interfaces
├── DEVELOPMENT_GUIDE.md               # This file
├── next.config.ts / .gitignore / package.json / tsconfig.json
└── jest.config.ts / playwright.config.ts / eslint.config.mjs
```
