export interface Service {
  id: string
  title: string
  description: string
  icon: string
  slug: string
}

export interface Testimonial {
  id: string
  name: string
  company: string
  role: string
  content: string
  rating: number
  image?: string
  videoUrl?: string
}

export interface Plan {
  id: string
  name: string
  price: string
  description: string
  features: string[]
  highlighted?: boolean
}

export interface ContactForm {
  name: string
  phone: string
  email: string
  business?: string
  budget?: string
  goal?: string
  preferredContact?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  linkedin?: string
  twitter?: string
}

export interface CaseStudy {
  id: string
  title: string
  client: string
  industry: string
  beforeMetrics: {
    leads?: number
    roas?: number
    reach?: number
    conversion?: number
  }
  afterMetrics: {
    leads?: number
    roas?: number
    reach?: number
    conversion?: number
  }
  description: string
  image: string
  tags: string[]
}

export interface FAQ {
  id: string
  question: string
  answer: string
  category?: string
}

export interface CompanyLogo {
  id: string
  name: string
  logo: string
  url?: string
}
