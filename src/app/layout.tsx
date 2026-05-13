import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Gabriel Pacheco - Senior Fullstack Developer | WordPress Specialist",
  description:
    "Portfólio de Gabriel Pacheco, desenvolvedor fullstack sênior especializado em WordPress, PHP, Javascript e tecnologias web modernas.",
  keywords: [
    "desenvolvedor fullstack",
    "wordpress specialist",
    "php developer",
    "javascript developer",
    "react developer",
    "next.js",
    "gabriel pacheco",
    "portfolio",
    "desenvolvimento web",
  ],
  authors: [{ name: "Gabriel Pacheco" }],
  creator: "Gabriel Pacheco",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Gabriel Pacheco - Senior Fullstack Developer | WordPress Specialist",
    description:
      "Portfólio de Gabriel Pacheco, desenvolvedor fullstack sênior especializado em WordPress, PHP, Javascript e tecnologias web modernas.",
    type: "website",
    locale: "pt_BR",
    siteName: "Gabriel Pacheco Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gabriel Pacheco - Senior Fullstack Developer",
    description:
      "Portfólio profissional de desenvolvimento web fullstack e WordPress.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.add('light');
                  }
                  var locale = localStorage.getItem('locale');
                  if (locale === 'en') {
                    document.documentElement.lang = 'en';
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Gabriel Pacheco",
              jobTitle: "Senior Fullstack Developer & WordPress Specialist",
              url: "https://gabrielpacheco.com.br/",
              knowsAbout: [
                "WordPress",
                "PHP",
                "JavaScript",
                "React",
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
              ],
              sameAs: [
                "https://github.com/gabrielgpacheco",
                "https://linkedin.com/in/gabrielpachecomidias",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
