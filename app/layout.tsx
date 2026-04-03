import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'The Royal PG | Premium AC Rooms in Sector 62, Noida',
  description: 'Fully furnished AC rooms with WiFi, meals, and 24/7 security in Sector 62, Noida. Premium PG accommodation for young professionals. Book now!',
  generator: 'v0.app',
  keywords: 'PG Noida, Sector 62 rooms, AC rooms, furnished rooms, student accommodation',
  openGraph: {
    title: 'The Royal PG | Premium PG Accommodation',
    description: 'Premium PG accommodation with fully furnished AC rooms, WiFi, meals, and security',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-04-03%20at%2019.00.07%20%281%29-WwnZPgXKRXToCaMDkFNqdHOJHpCc4f.jpeg',
        width: 1200,
        height: 630,
        alt: 'The Royal PG Premium Room',
      },
    ],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
