import Image from 'next/image'

import type { Media } from '@/payload-types'
import { asImage, focal, type MaybeMedia } from '@/lib/media'
import { cn } from '@/lib/utils'

type Props = {
  media: MaybeMedia
  sizes: string
  className?: string
  imgClassName?: string
  priority?: boolean
  /** Shown as the visual when no photograph has been uploaded yet. */
  tone?: 'navy' | 'warm' | 'orange'
  alt?: string
}

/**
 * Renders a CMS photograph with its focal point. When no photo is uploaded it
 * renders a quiet branded panel, never a stock or generated image.
 */
export function Photo({ media, sizes, className, imgClassName, priority, tone = 'navy', alt }: Props) {
  const img = asImage(media)
  if (!img) return <PhotoFallback className={className} tone={tone} />
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <Image
        src={img.url}
        alt={alt ?? img.alt ?? ''}
        fill
        sizes={sizes}
        priority={priority}
        className={cn('object-cover', imgClassName)}
        style={{ objectPosition: focal(img as Media) }}
      />
    </div>
  )
}

export function PhotoFallback({ className, tone = 'navy' }: { className?: string; tone?: 'navy' | 'warm' | 'orange' }) {
  const bg =
    tone === 'navy'
      ? 'bg-[radial-gradient(120%_90%_at_80%_10%,#1d4b7a_0%,#102b49_55%,#0a1d33_100%)]'
      : tone === 'orange'
        ? 'bg-[radial-gradient(120%_90%_at_80%_10%,#ffc48f_0%,#f58220_60%,#d9690a_100%)]'
        : 'bg-[radial-gradient(120%_90%_at_80%_10%,#ffffff_0%,#f3f1ec_60%,#e9e5dc_100%)]'
  return (
    <div aria-hidden className={cn('relative overflow-hidden', bg, className)}>
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none">
        <defs>
          <pattern id="jit-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke={tone === 'warm' ? '#102b49' : '#fff'} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#jit-grid)" />
      </svg>
    </div>
  )
}
