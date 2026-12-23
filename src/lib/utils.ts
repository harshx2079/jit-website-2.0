import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-family': [{ font: ['display', 'sans'] }],
      shadow: [{ shadow: ['soft', 'lift'] }],
    },
  },
})

/** Join class names; when two utilities conflict (e.g. hidden / inline-flex), the later one wins. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
export const isExternal = (url?: string | null) => !!url && /^(https?:)?\/\//.test(url)

export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`

export function formatDate(value?: string | null, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-IN', { ...opts, timeZone: 'Asia/Kolkata' }).format(new Date(value))
}

/** Turn a YouTube/Vimeo page URL into an embeddable URL, or null if unsupported. */
export function toEmbedUrl(url?: string | null) {
  if (!url) return null
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1&rel=0`
    if (u.hostname.includes('youtube.com')) {
      const id = u.searchParams.get('v') ?? u.pathname.split('/').filter(Boolean).pop()
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null
    }
    if (u.hostname.includes('vimeo.com')) {
      const id = u.pathname.split('/').filter(Boolean).pop()
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1` : null
    }
    if (/\.(mp4|webm)$/i.test(u.pathname)) return url
  } catch {
    if (/\.(mp4|webm)$/i.test(url)) return url
  }
  return null
}
