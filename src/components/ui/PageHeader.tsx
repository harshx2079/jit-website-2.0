import type { ReactNode } from 'react'

import type { Media } from '@/payload-types'

import { Photo } from './Photo'

/** Shared banner for inner pages. */
export function PageHeader({ eyebrow, title, intro, image, children }: { eyebrow?: string | null; title: string; intro?: string | null; image?: number | Media | null; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {image ? <Photo media={image} sizes="100vw" priority className="absolute inset-0 -z-20" /> : null}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(10,29,51,0.95),rgba(16,43,73,0.78)_55%,rgba(16,43,73,0.45))]" />
      <div className="container-site py-16 md:py-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[2.2rem] leading-[1.08] font-extrabold text-white md:text-[3rem]">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-[1.06rem] leading-relaxed text-white/80">{intro}</p>}
        {children}
      </div>
    </section>
  )
}
