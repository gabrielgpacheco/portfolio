import type { Project } from "@/types"

export const projects: Project[] = [
  {
    id: "origo",
    title: "Origo",
    description:
      "Site institucional Origo Energia com tema WordPress personalizado.",
    tech: ["WordPress", "ACF", "PHP", "JavaScript", "Elementor", "SCSS", "Tailwind CSS", "SEO",],
    image: "/images/projects/origo.webp",
    url: "https://origoenergia.com.br/",
    category: "wordpress",
  },
   {
    id: "gi",
    title: "GI Group",
    description:
      "Site institucional GI Group Holding com tema WordPress e conexão api para sistema de  leads.",
    tech: ["WordPress", "ACF", "PHP", "JavaScript", "Elementor", "SCSS", "Tailwind CSS", "SEO",],
    image: "/images/projects/gi.webp",
    url: "https://gigroupholdingsolucoes.com.br/",
    category: "wordpress",
  },
   {
    id: "ultragaz",
    title: "Ultragaz",
    description:
      "Site institucional Ultragaz com tema WordPress personalizado, conexão com sistema de leads via api.",
    tech: ["WordPress", "PHP", "JavaScript", "Elementor", "SCSS", "Tailwind CSS", "SEO", "optimização de performance", "salesforce",],
    image: "/images/projects/ultragaz.webp",
    url: "https://ultragaz.com.br/",
    category: "wordpress",
  },
   {
    id: "shake",
    title: "Loja de suplementos",
    description:
      "E-commerce de suplementos nutricionais com tema WordPress personalizado e sistema de leads via cadastramento.",
    tech: ["WordPress", "PHP", "JavaScript", "Elementor", "SCSS", "Tailwind CSS", "SEO",],
    image: "/images/projects/shake.webp",
    url: "https://loja.casadoshake.com.br/",
    category: "wordpress",
  },
  {
    id: "c3w",
    title: "C3W Consultoria",
    description:
      "Site corporativo com tema customizado com Elementor.",
    tech: ["WordPress", "Elementor", "PHP", "SCSS", "JavaScript"],
    image: "/images/projects/c3w.webp",
    url: "https://c3wconsult.com.br/",
    category: "wordpress",
  },
  {
    id: "cmm",
    title: "Portal de Notícias",
    description:
      "Portal de notícias com gerenciamento de conteúdo via painel wordpress, React no front-end em conteúdos customizados.",
    tech: ["Next.js", "WordPress REST API", "Tailwind CSS", "TypeScript"],
    image: "/images/projects/cmm.webp",
    url: "https://www.cinemaemuitomais.com/",
    category: "fullstack",
  },
  {
    id: "hubway",
    title: "Hubway",
    description:
      "Hubway agência de publicidade.",
    tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: "/images/projects/hubway.webp",
    url: "https://hubway.com.br/",
    category: "fullstack",
  },
  {
    id: "kaptiva",
    title: "Kaptiva",
    description:
      "Landing page e blog corporativo Kaptiva com Elementor e SEO otimizado.",
    tech: ["WordPress", "Elementor", "PHP", "SCSS"],
    image: "/images/projects/kaptiva.webp",
    url: "https://kaptiva.com.br/",
    category: "wordpress",
  },
  {
    id: "ultra-sales",
    title: "Ultragaz landing pages",
    description:
      "Plataforma de leads construída com integração nativa Marketing Cloud da Salesforce para campanhas de marketing digital da Ultragaz.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "Salesforce Marketing Cloud", "Tailwind CSS"],
    image: "/images/projects/ultra-sales.webp",
    url: "https://example.com/ultra-sales",
    category: "javascript",
  },
]
