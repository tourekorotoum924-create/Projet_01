export interface SiteSettings {
  companyName: string
  tagline: string
  presentation: string
  logo: string | null
  contactEmail: string | null
  contactPhone: string | null
  address: string | null
  facebookUrl: string | null
  whatsappUrl: string | null
}

export type SiteSettingsUpdate = Partial<Omit<SiteSettings, "logo">> & { logo?: string }

export type AdPlacement = "home" | "courses"

export interface Ad {
  id: string
  title: string
  text: string
  imageUrl: string | null
  linkUrl: string
  placement: AdPlacement
  active: boolean
  order: number
}
export type AdInput = Omit<Ad, "id">

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content?: string
  coverUrl: string | null
  author: string
  published: boolean
  publishedAt: string | null
  createdAt: string
}
export interface BlogPostInput {
  title: string
  excerpt: string
  content: string
  coverUrl: string | null
  published: boolean
}

export interface Testimonial {
  id: string
  authorName: string
  role: string
  text: string
  rating: number | null
  approved: boolean
}
export interface TestimonialInput {
  authorName: string
  role: string
  text: string
  rating: number | null
}

export interface ContactInput {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  createdAt: string
}

/** Les trois formules de la page Tarifs (GET /site/offers) */
export interface Offers {
  currency: string
  passBac: { available: boolean; courseId: string | null; price: number; subjects: number }
  subscription: { available: boolean; price: number; periodDays: number }
  licence: { available: boolean; pricePerStudent: number; minSeats: number }
}

export interface LicenceQuote {
  seats: number
  total: number
}

export interface LicenceRequestInput {
  school: string
  city: string
  contactName: string
  phone: string
  email?: string
  students: number
  message: string
  website: string
}

export type LicenceRequestStatus = "new" | "contacted" | "won" | "lost"

export interface LicenceRequest extends LicenceQuote {
  id: string
  school: string
  city: string
  contactName: string
  phone: string
  email: string | null
  students: number
  message: string
  pricePerStudent: number
  status: LicenceRequestStatus
  createdAt: string
}
