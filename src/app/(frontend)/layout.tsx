import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteEffects } from '@/components/effects/SiteEffects'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { getHomepage, getSiteSettings } from '@/lib/payload'
import { fileUrl } from '@/lib/media'

import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap', weight: ['500', '600', '700', '800'] })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings()
  const name = s.siteName || 'Jyothy Institute of Technology'
  const image = fileUrl(s.seo?.image)
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'),
    title: { default: s.seo?.title || name, template: `%s · ${s.shortName || 'JIT'}` },
    description: s.seo?.description || undefined,
    openGraph: { siteName: name, type: 'website', images: image ? [image] : undefined },
  }
}

export const viewport: Viewport = { themeColor: '#102B49' }

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const fx = (await getHomepage()).effects
  const cards = fx?.cardEffects !== false
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${inter.variable}`} data-fx-cards={cards ? 'on' : 'off'}>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <SiteEffects cursor={fx?.customCursor !== false} cards={cards} />
      </body>
    </html>
  )
}
