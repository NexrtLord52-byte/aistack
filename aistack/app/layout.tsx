import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'
import { DisclosureBanner } from '@/components/DisclosureBanner'

export const metadata: Metadata = {
  metadataBase: new URL('https://aistack.io'),
  title: {
    default: 'AIStack — Best AI Tools Reviews 2026',
    template: '%s | AIStack',
  },
  description:
    'Independent reviews of the best AI tools for writing, productivity, image generation, and small business automation. Updated monthly.',
  keywords: ['AI tools', 'AI software reviews', 'best AI tools 2026', 'Jasper AI review', 'productivity tools'],
  authors: [{ name: 'Alex Chen', url: 'https://aistack.io/about' }],
  creator: 'AIStack',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aistack.io',
    siteName: 'AIStack',
    title: 'AIStack — Best AI Tools Reviews 2026',
    description: 'Honest AI tool reviews. Updated monthly. We test so you don\'t have to.',
    images: [{ url: '/og-default.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIStack — Best AI Tools Reviews 2026',
    description: 'Honest AI tool reviews. Updated monthly.',
    images: ['/og-default.png'],
    creator: '@aistackio',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <DisclosureBanner />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
