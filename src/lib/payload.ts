import 'server-only'

import config from '@payload-config'
import { getPayload, type PaginatedDocs } from 'payload'
import { cache } from 'react'

import type {
  Announcement,
  Department,
  Event,
  Footer,
  Header,
  Homepage,
  Program,
  SiteSetting,
} from '@/payload-types'

export const payloadClient = cache(async () => getPayload({ config }))

/**
 * Every fetch is wrapped so the site still renders (with sections hidden) if the
 * database is briefly unreachable, instead of failing the whole page.
 */
async function safe<T>(label: string, fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch (err) {
    console.error(`[cms] ${label} failed:`, err)
    return fallback
  }
}

export const getSiteSettings = cache(() =>
  safe('site-settings', async () => (await payloadClient()).findGlobal({ slug: 'site-settings', depth: 1 }), {} as SiteSetting),
)
export const getHeader = cache(() =>
  safe('header', async () => (await payloadClient()).findGlobal({ slug: 'header', depth: 1 }), {} as Header),
)
export const getFooter = cache(() =>
  safe('footer', async () => (await payloadClient()).findGlobal({ slug: 'footer', depth: 1 }), {} as Footer),
)
export const getHomepage = cache(() =>
  safe('homepage', async () => (await payloadClient()).findGlobal({ slug: 'homepage', depth: 1 }), {} as Homepage),
)

export const getAnnouncements = cache(() =>
  safe(
    'announcements',
    async () => {
      const now = new Date().toISOString()
      const res = await (await payloadClient()).find({
        collection: 'announcements',
        where: {
          and: [
            { active: { equals: true } },
            { or: [{ expiresAt: { exists: false } }, { expiresAt: { greater_than: now } }] },
          ],
        },
        sort: 'order',
        limit: 20,
        depth: 0,
      })
      return res.docs
    },
    [] as Announcement[],
  ),
)

export const getDepartments = cache((homepageOnly = false) =>
  safe(
    'departments',
    async () => {
      const res = await (await payloadClient()).find({
        collection: 'departments',
        where: homepageOnly ? { showOnHomepage: { equals: true } } : undefined,
        sort: 'order',
        limit: 50,
        depth: 1,
      })
      return res.docs
    },
    [] as Department[],
  ),
)

export const getPrograms = cache(() =>
  safe(
    'programs',
    async () => (await (await payloadClient()).find({ collection: 'programs', sort: 'order', limit: 12, depth: 0 })).docs,
    [] as Program[],
  ),
)

export const getEvents = cache((limit = 4, page = 1) =>
  safe(
    'events',
    async () =>
      (await payloadClient()).find({
        collection: 'events',
        where: { _status: { equals: 'published' } },
        sort: '-date',
        limit,
        page,
        depth: 1,
      }),
    { docs: [] as Event[], totalPages: 0, page: 1, totalDocs: 0, limit, pagingCounter: 0, hasNextPage: false, hasPrevPage: false, nextPage: null, prevPage: null } as PaginatedDocs<Event>,
  ),
)
