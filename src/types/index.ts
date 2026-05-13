export interface Project {
  id: string
  title: string
  description: string
  tech: string[]
  image: string
  url: string
  category: "wordpress" | "javascript" | "fullstack"
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  text: string
}

export interface Skill {
  name: string
  level: number
  category: "frontend" | "backend" | "wordpress" | "design"
}

export interface NavLink {
  label: string
  href: string
}
