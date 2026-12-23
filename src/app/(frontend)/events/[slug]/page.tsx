import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { Meta } from '@/components/home/NewsEvents'
import { Photo } from '@/components/ui/Photo'
import { RichText } from '@/components/ui/RichText'
import { fileUrl } from '@/lib/media'
import { payloadClient } from '@/lib/payload'

export const revalidate = 300

const getEvent = cache(async (slug: string) => {
  const payload = await payloadClient()
  const res = await payload.find({ collection: 'events', where: { slug: { equals: slug }, _status: { equals: 'published' } }, limit: 1, depth: 1 })
  return res.docs[0] ?? null
})

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const e = await getEvent((await params).slug)
  if (!e) return {}
  const image = fileUrl(e.meta?.image) || fileUrl(e.image)
  return { title: e.meta?.title || e.title, description: e.meta?.description || e.excerpt, openGraph: image ? { images: [image] } : undefined }
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const e = await getEvent((await params).slug)
  if (!e) notFound()
  return (
    <article className="container-site max-w-4xl py-14">
      <Link href="/events" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-orange-600">
        <ArrowLeft className="size-4" aria-hidden /> All news & events
      </Link>
      <Meta e={e} className="mt-8" />
      <h1 className="mt-4 text-[2.1rem] leading-[1.1] font-extrabold md:text-[2.8rem]">{e.title}</h1>
      <p className="mt-5 text-lg leading-relaxed text-ink/75">{e.excerpt}</p>
      {e.image && <Photo media={e.image} sizes="(min-width:1024px) 900px, 100vw" priority className="mt-10 aspect-[16/9] rounded-3xl" />}
      <div className="mt-10">
        <RichText data={e.content} />
      </div>
    </article>
  )
}
