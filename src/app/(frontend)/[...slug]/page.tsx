import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { PageHeader } from '@/components/ui/PageHeader'
import { RichText } from '@/components/ui/RichText'
import { forwardToLegacy } from '@/lib/legacy'
import { fileUrl } from '@/lib/media'
import { payloadClient } from '@/lib/payload'

export const revalidate = 300

const getPage = cache(async (path: string, draft: boolean) => {
  const payload = await payloadClient()
  const res = await payload.find({
    collection: 'pages',
    where: draft ? { slug: { equals: path } } : { slug: { equals: path }, _status: { equals: 'published' } },
    draft,
    limit: 1,
    depth: 1,
  })
  return res.docs[0] ?? null
})

type Props = { params: Promise<{ slug: string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug.join('/'), false)
  if (!page) return {}
  const image = fileUrl(page.meta?.image) || fileUrl(page.heroImage)
  return { title: page.meta?.title || page.title, description: page.meta?.description || page.intro || undefined, openGraph: image ? { images: [image] } : undefined }
}

export default async function CmsPage({ params }: Props) {
  const { isEnabled } = await draftMode()
  const { slug } = await params
  const page = await getPage(slug.join('/'), isEnabled)
  if (!page) {
    forwardToLegacy(slug)
    notFound()
  }
  return (
    <>
      <PageHeader eyebrow={page.eyebrow} title={page.title} intro={page.intro} image={page.heroImage} />
      <section className="container-site max-w-4xl py-14">
        <RichText data={page.content} />
      </section>
    </>
  )
}
