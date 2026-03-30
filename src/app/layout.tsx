import type { Metadata } from 'next'
import { LanguageProvider } from '@/hooks/useNexusLabels'
import './globals.css'

export const metadata: Metadata = {
  title: 'Echo Pro Marketing - AI Content Strategy Platform',
  description: 'Generate high-converting marketing strategies with AI-powered content creation and bilingual support.',
  keywords: ['AI', 'Marketing', 'Content Strategy', 'DALL-E', 'OpenAI', 'Bilingual'],
  authors: [{ name: 'Echo Pro Marketing' }],
  creator: 'Echo Pro Marketing',
  publisher: 'Echo Pro Marketing',
  robots: 'index, follow',
  viewport: 'width=device-width, initial-scale=1.0',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://echopro.marketing',
    title: 'Echo Pro Marketing',
    description: 'AI-powered marketing strategy platform',
    siteName: 'Echo Pro Marketing',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
