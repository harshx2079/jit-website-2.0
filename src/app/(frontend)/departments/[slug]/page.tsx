import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { PageHeader } from '@/components/ui/PageHeader'
import { RichText } from '@/components/ui/RichText'
import { payloadClient } from '@/lib/payload'

export const revalidate = 300

const getDepartment = cache(async (slug: string) => {
  const payload = await payloadClient()
  const res = await payload.find({ collection: 'departments', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
  return res.docs[0] ?? null
})

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = await getDepartment((await params).slug)
  return d ? { title: d.meta?.title || d.name, description: d.meta?.description || d.summary || undefined } : {}
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = await getDepartment((await params).slug)
  if (!d) notFound()
  return (
    <>
      <PageHeader eyebrow={`Department · ${d.shortName}`} title={d.name} intro={d.summary} image={d.image} />
      <section className="container-site max-w-4xl py-14">
        {d.content ? <RichText data={d.content} /> : <p className="text-muted">More about this department is coming soon.</p>}
      </section>
    </>
  )
}
