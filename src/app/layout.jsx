import { Inter, JetBrains_Mono } from 'next/font/google'
import '@/styles/globals.css'
import { Providers } from './providers'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CustomCursor from '@/components/ui/CustomCursor'
import AudioPlayer from '@/components/ui/AudioPlayer'
import QRButton from '@/components/ui/QRButton'
import AIChat from '@/components/ui/AIChat'
import P5Background from '@/components/ui/P5Background'
import { SITE } from '@/lib/constants'

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-geist-mono',
  display: 'swap',
})

export const metadata = {
  title: `${SITE.name} — ${SITE.title}`,
  description: SITE.tagline,
  icons: {
    icon:
      'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="%23c084fc" width="100" height="100" rx="20"/><text x="50" y="62" font-size="48" text-anchor="middle" fill="white">H</text></svg>',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="font-sans">
        <Providers>
          <P5Background />
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer />
          <AudioPlayer />
          <QRButton />
          <AIChat />
        </Providers>
      </body>
    </html>
  )
}
