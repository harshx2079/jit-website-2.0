import { redirect } from 'next/navigation'

/**
 * While content moves from the previous website into the CMS, any path that
 * the new site does not have yet is forwarded to the previous site, so menu
 * links, bookmarks and search results keep working. Set LEGACY_SITE_URL to the
 * address where the previous site stays reachable (e.g. https://old.jyothyit.ac.in);
 * leave it empty once everything has been migrated.
 */
export function forwardToLegacy(segments: string[]) {
  const base = process.env.LEGACY_SITE_URL?.replace(/\/+$/, '')
  if (!base) return
  const path = segments.map((s) => encodeURIComponent(decodeURIComponent(s))).join('/')
  const isFile = /\.[a-z0-9]{2,5}$/i.test(path)
  redirect(`${base}/${path}${isFile ? '' : '/'}`)
}
