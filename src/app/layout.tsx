// Self-hosted variable fonts (no external requests)
import '@fontsource-variable/fraunces'
import '@fontsource-variable/nunito'
import './globals.css'

import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Grain from '../components/ui/Grain'

export const metadata: Metadata = {
  metadataBase: new URL('https://kunjikkascafe.com'),
  title: {
    default: 'Kunjikkas Cafe — The Taste of Malabar',
    template: '%s · Kunjikkas Cafe — The Taste of Malabar',
  },
  description:
    'Kunjikkas Cafe in Al Karama, Dubai — authentic Malabar flavours. Biryani, fresh juices, traditional breakfast and karak chai. The Taste of Malabar.',
  applicationName: 'Kunjikkas Cafe',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Kunjikkas Cafe',
    title: 'Kunjikkas Cafe — The Taste of Malabar',
    description:
      'Authentic Malabar flavours in Al Karama, Dubai. Biryani, fresh juices, traditional breakfast & karak chai.',
    url: '/',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Kunjikkas Cafe — Malabar biryani' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kunjikkas Cafe — The Taste of Malabar',
    description: 'Authentic Malabar flavours in Al Karama, Dubai.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-64.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0C3B32',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen flex-col bg-cream-100">
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <Grain />
        </div>
      </body>
    </html>
  )
}
