import type { Metadata } from 'next'
import Contact from '../../views/Contact'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Visit Kunjikkas Cafe in Al Karama, Dubai. Call 054 244 5588, message us on WhatsApp, or drop by for the taste of Malabar.',
}

export default function Page() {
  return <Contact />
}
