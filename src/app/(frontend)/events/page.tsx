import type { Metadata } from 'next'
import Link from 'next/link'

import { Meta } from '@/components/home/NewsEvents'
import { PageHeader } from '@/components/ui/PageHeader'
import { Photo } from '@/components/ui/Photo'
import { getEvents } from '@/lib/payload'
import { cn } from '@/lib/utils'

export const revalidate = 300
export const metadata: Metadata = { title: 'News & Events' }

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: pageParam } = await searchParams
  const page = Math.max(1, Number(pageParam) || 1)
  const events = await getEvents(12, page)

  return (
    <>
      <PageHeader eyebrow="News & Events" title="Life at JIT, as it happens" intro="Announcements, achievements, workshops, conferences and campus events." />
      <section className="container-site py-16">
        {events.docs.length === 0 ? (
          <p className="text-muted">No news or events have been published yet.</p>
        ) : (
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {events.docs.map((e) => (
              <li key={e.id}>
                <Link href={`/events/${e.slug}`} className="group block">
                  <div className="overflow-hidden rounded-2xl">
                    <Photo media={e.image} sizes="(min-width:1024px) 30vw, 50vw" className="aspect-[16/10]" tone="warm" imgClassName="transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <Meta e={e} className="mt-5" />
                  <h2 className="mt-2 text-xl leading-snug font-bold transition-colors group-hover:text-orange-600">{e.title}</h2>
                  <p className="mt-2 line-clamp-3 text-[0.95rem] text-ink/70">{e.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {events.totalPages > 1 && (
          <nav aria-label="Pages" className="mt-14 flex justify-center gap-2">
            {Array.from({ length: events.totalPages }).map((_, i) => (
              <Link
                key={i}
                href={`/events?page=${i + 1}`}
                aria-current={i + 1 === page ? 'page' : undefined}
                className={cn('grid size-10 place-items-center rounded-full border font-display font-semibold', i + 1 === page ? 'border-navy bg-navy text-white' : 'border-line text-navy hover:border-navy/40')}
              >
                {i + 1}
              </Link>
            ))}
          </nav>
        )}
      </section>
    </>
  )
}
