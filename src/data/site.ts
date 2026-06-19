/* ============================================================
   Kunjikkas Cafe — site-wide content & configuration
   Most values here are REAL, taken from the café's own assets:
     • Location:  Al Karama, Dubai – UAE
     • Phone:     054 244 5588
     • Instagram: @kunjikkascafe
     • Tagline:   "The Taste of Malabar"

   ▸ EDIT-ME markers below are the only placeholders — swap them
     for the café's real email, exact street and opening hours.
   ============================================================ */

export interface NavItem {
  label: string
  to: string
}

export interface Social {
  label: string
  icon: string
  url: string
}

export interface Hour {
  days: string
  time: string
}

export interface ValueItem {
  title: string
  body: string
  icon: string
}

export interface Stat {
  value: string
  label: string
}

export const brand = {
  name: 'Kunjikkas Cafe',
  shortName: 'Kunjikkas',
  tagline: 'The Taste of Malabar',
  blurb:
    'A little corner of Malabar in the heart of Dubai — biryani built on slow-cooked spice, fresh-pressed juices and the karak chai you grew up with.',
  logo: '/media/brand/logo.jpg',
}

export const nav: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const contact = {
  // Real, from the café's promo material
  area: 'Al Karama, Dubai',
  country: 'United Arab Emirates',
  addressLine: 'Al Karama, Dubai, U.A.E.', // EDIT-ME: add exact street / building
  phoneDisplay: '054 244 5588',
  phoneHref: '+971542445588',
  whatsappHref: '+971542445588',
  email: 'hello@kunjikkascafe.com', // EDIT-ME: real email
  instagram: { handle: '@kunjikkascafe', url: 'https://www.instagram.com/kunjikkascafe/' },
  mapsQuery: 'Kunjikkas Cafe, Al Karama, Dubai',
  mapsEmbed:
    'https://www.google.com/maps?q=Al%20Karama%2C%20Dubai&output=embed', // EDIT-ME: paste exact place embed
}

export const socials: Social[] = [
  { label: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/kunjikkascafe/' },
  { label: 'WhatsApp', icon: 'whatsapp', url: 'https://wa.me/971542445588' },
  { label: 'Call', icon: 'phone', url: 'tel:+971542445588' },
]

// EDIT-ME: confirm the café's real opening hours
export const hours: Hour[] = [
  { days: 'Monday – Thursday', time: '7:00 AM – 12:00 AM' },
  { days: 'Friday', time: '7:00 AM – 1:00 AM' },
  { days: 'Saturday – Sunday', time: '7:00 AM – 1:00 AM' },
]

export const currency = 'Dhs'

export const values: ValueItem[] = [
  {
    title: 'Traditional Malabar Taste',
    body: 'Recipes carried straight from the kitchens of Malabar — the way they were always meant to be.',
    icon: 'flame',
  },
  {
    title: 'Fresh Ingredients',
    body: 'Juices pressed to order, no added preservatives — just fruit, ice and a little sunshine.',
    icon: 'leaf',
  },
  {
    title: 'Authentic Recipes',
    body: 'Slow-cooked biryani, hand-pressed pathiri and curries simmered the old, patient way.',
    icon: 'chefhat',
  },
  {
    title: 'Made With Love',
    body: 'Every plate leaves our kitchen the way we would serve it to our own family.',
    icon: 'heart',
  },
]

export const stats: Stat[] = [
  { value: '40+', label: 'Malabar dishes' },
  { value: '8', label: 'Fresh juices, pressed to order' },
  { value: '100%', label: 'Fresh — no preservatives' },
  { value: 'Karama', label: 'In the heart of Dubai' },
]

export const seoDefaults = {
  siteName: 'Kunjikkas Cafe',
  url: 'https://kunjikkascafe.com',
  ogImage: '/og-image.jpg',
}
