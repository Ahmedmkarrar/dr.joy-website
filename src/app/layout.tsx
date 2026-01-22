import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/sections/Navigation'
import Footer from '@/components/sections/Footer'

export const metadata: Metadata = {
  title: {
    default: 'Joyful Dental Care | Dr. Joy Poskozim | Chicago Dentist',
    template: '%s | Joyful Dental Care'
  },
  description: 'Experience compassionate dental care with Dr. Joy Poskozim, Chicago\'s premier mobile geriatric dental specialist. Expert care in our office or your home.',
  keywords: [
    'dentist Chicago',
    'mobile dental care',
    'geriatric dentist',
    'home dental visits',
    'adult Invisalign',
    'dentures Chicago',
    'Dr. Joy Poskozim',
    'senior dental care'
  ],
  authors: [{ name: 'Dr. Joy Poskozim' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://joyfuldentalcare.com',
    siteName: 'Joyful Dental Care',
    title: 'Joyful Dental Care | Chicago\'s Mobile Dental Specialist',
    description: 'Compassionate dental care in our office or yours. Dr. Joy Poskozim brings expert dental services to your home or care facility.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Joyful Dental Care - Dr. Joy Poskozim'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Joyful Dental Care | Chicago\'s Mobile Dental Specialist',
    description: 'Compassionate dental care in our office or yours.',
    images: ['/images/og-image.jpg']
  },
  robots: {
    index: true,
    follow: true
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
