import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHeader } from '@/components/ui/PageHeader'
import { payloadClient } from '@/lib/payload'

export const metadata: Metadata = { title: 'Search', robots: { index: false } }
export const dynamic = 'force-dynamic'

type Hit = { href: string; title: string; kind: string; text?: string | null }

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? '').trim().slice(0, 100)
  let hits: Hit[] = []
  if (q) {
    const payload = await payloadClient()
    const [pages, depts, events, programs] = await Promise.all([
      payload.find({ collection: 'pages', where: { and: [{ _status: { equals: 'published' } }, { or: [{ title: { like: q } }, { intro: { like: q } }] }] }, limit: 10, depth: 0 }),
      payload.find({ collection: 'departments', where: { or: [{ name: { like: q } }, { shortName: { like: q } }, { summary: { like: q } }] }, limit: 10, depth: 0 }),
      payload.find({ collection: 'events', where: { and: [{ _status: { equals: 'published' } }, { or: [{ title: { like: q } }, { excerpt: { like: q } }] }] }, limit: 10, depth: 0 }),
      payload.find({ collection: 'programs', where: { or: [{ title: { like: q } }, { subtitle: { like: q } }] }, limit: 10, depth: 0 }),
    ])
    hits = [
      ...depts.docs.map((d) => ({ href: d.externalUrl || `/departments/${d.slug}`, title: d.name, kind: 'Department', text: d.summary })),
      ...programs.docs.map((p) => ({ href: p.url, title: `${p.title}${p.subtitle ? ` · ${p.subtitle}` : ''}`, kind: 'Program', text: p.description })),
      ...pages.docs.map((p) => ({ href: `/${p.slug}`, title: p.title, kind: 'Page', text: p.intro })),
      ...events.docs.map((e) => ({ href: `/events/${e.slug}`, title: e.title, kind: 'News & events', text: e.excerpt })),
    ]
  }
  return (
    <>
      <PageHeader eyebrow="Search" title={q ? `Results for “${q}”` : 'Search the website'}>
        <form action="/search" role="search" className="mt-8 flex max-w-xl gap-2">
          <label htmlFor="q" className="sr-only">Search</label>
          <input id="q" name="q" defaultValue={q} placeholder="Departments, programs, events…" className="h-12 flex-1 rounded-full bg-white px-5 text-ink outline-none" />
          <button className="h-12 rounded-full bg-orange px-6 font-display font-semibold text-white hover:bg-orange-600">Search</button>
        </form>
      </PageHeader>
      <section className="container-site max-w-4xl py-12">
        {q && !hits.length && <p className="text-muted">Nothing matched “{q}”. Try a department name such as CSE, or a word like “admissions”.</p>}
        <ul className="divide-y divide-line">
          {hits.map((h) => (
            <li key={`${h.kind}-${h.href}`} className="py-5">
              <Link href={h.href} className="group block">
                <span className="text-xs font-semibold tracking-[0.12em] text-orange-600 uppercase">{h.kind}</span>
                <span className="mt-1 block font-display text-lg font-bold text-navy group-hover:text-orange-600">{h.title}</span>
                {h.text && <span className="mt-1 line-clamp-2 block text-[0.95rem] text-ink/70">{h.text}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
