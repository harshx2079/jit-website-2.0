import Image from 'next/image'
import Link from 'next/link'

import type { Media } from '@/payload-types'
import { cn } from '@/lib/utils'

type Props = {
  logo?: number | Media | null
  siteName?: string | null
  height?: number
  invert?: boolean
  className?: string
}

/** The uploaded JIT logo; until one is uploaded, a typeset wordmark of the name. */
export function Logo({ logo, siteName, height = 52, invert, className }: Props) {
  const img = logo && typeof logo === 'object' && logo.url ? logo : null
  const name = siteName || 'Jyothy Institute of Technology'
  return (
    <Link href="/" className={cn('inline-flex shrink-0 items-center', className)} aria-label={`${name}, home`}>
      {img ? (
        <Image
          src={img.url!}
          alt={img.alt || name}
          width={Math.round(((img.width ?? 300) / (img.height ?? 100)) * height)}
          height={height}
          priority
          style={{ height, width: 'auto' }}
        />
      ) : (
        <Wordmark name={name} height={height} invert={invert} />
      )}
    </Link>
  )
}

function Wordmark({ name, height, invert }: { name: string; height: number; invert?: boolean }) {
  const [first, ...rest] = name.split(' ')
  return (
    <span className="flex flex-col justify-center leading-none" style={{ height }}>
      <span
        className={cn('font-display font-extrabold tracking-[-0.03em]', invert ? 'text-white' : 'text-navy')}
        style={{ fontSize: height * 0.56 }}
      >
        {first.toUpperCase()}
      </span>
      <span
        className={cn('mt-[3px] font-display font-bold tracking-[0.06em] uppercase', invert ? 'text-white/70' : 'text-navy/80')}
        style={{ fontSize: Math.max(8, height * 0.17) }}
      >
        {rest.join(' ')}
      </span>
    </span>
  )
}
