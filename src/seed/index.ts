/**
 * Fills an empty database with the starting content.
 *
 *   npm run migrate      # create the tables
 *   npm run seed         # add content (safe to run again: it never duplicates)
 *
 * Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to also create the first
 * administrator; otherwise create one at /admin on first visit.
 * Globals (homepage, header, footer, site settings) and existing documents are
 * left alone if they already have content, so re-running never overwrites
 * editors' work, unless SEED_FORCE=1 is set.
 */
import 'dotenv/config'

import config from '@payload-config'
import fs from 'fs'
import path from 'path'
import { getPayload, type Payload } from 'payload'
import { fileURLToPath } from 'url'

import { list } from '@vercel/blob'

import * as content from './content'

const dirname = path.dirname(fileURLToPath(import.meta.url))
// Payload keeps per-request state (including the file being uploaded) on the
// context object, so every call gets its own copy.
const ctx = () => ({ disableRevalidate: true })
const force = process.env.SEED_FORCE === '1'
const MEDIA_FILE = /^[\w-]+\.(jpe?g|png|webp)$/i

/** Whether the original file exists in Vercel Blob (always true when storing locally). */
async function fileStored(filename: string) {
  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (!token) return true
  try {
    const { blobs } = await list({ prefix: filename, limit: 5, token })
    return blobs.some((b) => b.pathname === filename)
  } catch {
    return true
  }
}

/** Upload each seed photo once; returns file name → media id. */
async function seedMedia(payload: Payload) {
  const ids = new Map<string, number | string>()
  for (const [file, meta] of Object.entries(content.media)) {
    const [alt, focalY] = Array.isArray(meta) ? meta : [meta, 50]
    const existing = await payload.find({ collection: 'media', where: { filename: { equals: file } }, limit: 1, depth: 0 })
    const filePath = path.resolve(dirname, 'media', file)
    if (existing.docs[0]) {
      const doc = existing.docs[0]
      ids.set(file, doc.id)
      // Re-upload a seed file whose stored copy has gone missing.
      if (fs.existsSync(filePath) && !(await fileStored(file))) {
        await payload.update({ collection: 'media', id: doc.id, data: {}, filePath, overwriteExistingFiles: true, context: ctx() })
        payload.logger.info(`media: ${file} re-uploaded`)
      }
      continue
    }
    if (!fs.existsSync(filePath)) {
      payload.logger.warn(`media: ${file} not found, skipped`)
      continue
    }
    const doc = await payload.create({ collection: 'media', data: { alt, focalX: 50, focalY }, filePath, context: ctx() })
    ids.set(file, doc.id)
  }
  payload.logger.info(`media: ${ids.size} ready`)
  return ids
}

/** Replace seed file names ("campus-main.jpg") with uploaded media ids, deeply. */
function withMedia<T>(value: T, ids: Map<string, number | string>): T {
  if (typeof value === 'string' && MEDIA_FILE.test(value)) return (ids.get(value) ?? null) as T
  if (Array.isArray(value)) return value.map((v) => withMedia(v, ids)).filter((v) => v !== null) as T
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, withMedia(v, ids)])) as T
  }
  return value
}

async function upsert(
  payload: Payload,
  collection: 'announcements' | 'departments' | 'programs' | 'events',
  key: string,
  docs: Record<string, unknown>[],
) {
  for (const data of docs) {
    const existing = await payload.find({ collection, where: { [key]: { equals: data[key] } }, limit: 1, depth: 0, draft: true })
    const body = collection === 'events' ? { ...data, _status: 'published' } : data
    if (existing.docs[0]) {
      if (force) await payload.update({ collection, id: existing.docs[0].id, data: body as never, context: ctx() })
      continue
    }
    await payload.create({ collection, data: body as never, context: ctx() })
  }
  payload.logger.info(`${collection}: ${docs.length} ready`)
}

async function seedGlobal(
  payload: Payload,
  slug: 'homepage' | 'header' | 'footer' | 'site-settings',
  data: Record<string, unknown>,
  isEmpty: (doc: Record<string, unknown>) => boolean,
) {
  const current = (await payload.findGlobal({ slug, depth: 0 })) as unknown as Record<string, unknown>
  if (!force && !isEmpty(current)) {
    payload.logger.info(`${slug}: already has content, left unchanged`)
    return
  }
  await payload.updateGlobal({ slug, data: data as never, context: ctx() })
  payload.logger.info(`${slug}: seeded`)
}

async function main() {
  const payload = await getPayload({ config })

  if (process.env.SEED_ADMIN_EMAIL && process.env.SEED_ADMIN_PASSWORD) {
    const existing = await payload.find({ collection: 'users', where: { email: { equals: process.env.SEED_ADMIN_EMAIL } }, limit: 1 })
    if (!existing.docs.length) {
      await payload.create({
        collection: 'users',
        data: { email: process.env.SEED_ADMIN_EMAIL, password: process.env.SEED_ADMIN_PASSWORD, name: 'Administrator', role: 'admin' },
      })
      payload.logger.info('Administrator created')
    }
  }

  const ids = await seedMedia(payload)
  const m = <T>(v: T) => withMedia(v, ids)

  await upsert(payload, 'announcements', 'text', content.announcements)
  await upsert(payload, 'departments', 'slug', m(content.departments).map((d) => ({ ...d, showOnHomepage: true })))
  await upsert(payload, 'programs', 'title', [...content.programs])
  await upsert(payload, 'events', 'slug', m(content.events))

  await seedGlobal(payload, 'site-settings', m(content.siteSettings), (d) => !d.logo && !(d.social as unknown[] | undefined)?.length)
  await seedGlobal(payload, 'header', m({ ...content.header, navItems: content.navItems }), (d) => !(d.navItems as unknown[] | undefined)?.length)
  await seedGlobal(payload, 'footer', content.footer, (d) => !d.description)
  await seedGlobal(payload, 'homepage', m(content.homepage), (d) => !(d.hero as { intro?: string } | undefined)?.intro)

  payload.logger.info('Seed complete')
}

try {
  await main()
  process.exit(0)
} catch (err) {
  console.error(err, JSON.stringify((err as { data?: unknown }).data ?? null, null, 2))
  process.exit(1)
}
