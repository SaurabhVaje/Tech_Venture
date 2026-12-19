import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Geist } from 'next/font/google'
import { MotionProvider } from '@/components/site/motion-provider'
import { Navbar } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
  axes: ['wdth'],
})

export const metadata: Metadata = {
  title: {
    default: 'PCU Innovation Summit — Where Ideas Meet Opportunity',
    template: '%s · PCU Innovation Summit',
  },
  description:
    'A three-day flagship summit at Pimpri Chinchwad University, Pune — Startup Pitch Fest, a 36-Hour Hackathon and a Job Fair. Registration is free.',
  keywords: [
    'PCU Innovation Summit',
    'Pimpri Chinchwad University',
    'Pune hackathon',
    'startup pitch competition',
    'job fair Pune',
  ],
  generator: 'v0.app',
  openGraph: {
    title: 'PCU Innovation Summit',
    description: 'Where Ideas Meet Opportunity. Three days of innovation, entrepreneurship and careers in Pune.',
    images: ['/images/hero-forms.png'],
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#060912',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${archivo.variable} bg-background`}>
      <body className="min-h-dvh font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
