import type { Media } from '@/payload-types'

export type MaybeMedia = number | Media | null | undefined

/** Narrow a Payload upload field to a usable image, or null. */
export function asImage(m: MaybeMedia): (Media & { url: string }) | null {
  if (!m || typeof m !== 'object' || !m.url) return null
  return m as Media & { url: string }
}

export function asImages(list: MaybeMedia[] | null | undefined) {
  return (list ?? []).map(asImage).filter((m): m is Media & { url: string } => Boolean(m))
}

export function focal(m: Media | null | undefined) {
  if (!m) return undefined
  const x = typeof m.focalX === 'number' ? m.focalX : 50
  const y = typeof m.focalY === 'number' ? m.focalY : 50
  return `${x}% ${y}%`
}

export function fileUrl(m: MaybeMedia) {
  return m && typeof m === 'object' ? (m.url ?? null) : null
}
