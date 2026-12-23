import { getAnnouncements, getHeader, getSiteSettings } from '@/lib/payload'

import { AnnouncementBar } from './AnnouncementBar'
import { HeaderClient } from './HeaderClient'

export async function SiteHeader() {
  const [header, settings, announcements] = await Promise.all([getHeader(), getSiteSettings(), getAnnouncements()])
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-md bg-orange px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AnnouncementBar label={header.announcementLabel} items={announcements} peetam={header.peetamLink} social={settings.social} />
      <HeaderClient header={header} settings={settings} />
    </>
  )
}
