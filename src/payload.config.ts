import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Announcements } from './collections/Announcements'
import { Departments } from './collections/Departments'
import { Events } from './collections/Events'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Programs } from './collections/Programs'
import { Users } from './collections/Users'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { Homepage } from './globals/Homepage'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · JIT Admin' },
  },
  collections: [Pages, Events, Announcements, Departments, Programs, Media, Users],
  globals: [Homepage, Header, Footer, SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    // DATABASE_URL, or POSTGRES_URL as set by Vercel's Neon / Postgres integration.
    pool: { connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Schema changes go through migrations (npm run migrate:create / migrate),
    // never through automatic pushing, so existing data is never dropped.
    push: false,
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    // On Vercel the file system is read-only, so uploads go to Vercel Blob.
    // Locally (no token) they stay in the project's media folder.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // Keep the same database columns with or without Blob, so one set of migrations fits both.
      alwaysInsertFields: true,
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
    }),
  ],
})
