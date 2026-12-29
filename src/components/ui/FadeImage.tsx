'use client'

import Image, { type ImageProps } from 'next/image'
import { useCallback, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * next/image with a blur-up reveal: the photo starts soft and slightly
 * enlarged, then sharpens once it has loaded. Images already in the browser
 * cache are shown sharp straight away. Reduced motion is handled by the global
 * rule that shortens all transitions.
 */
export function FadeImage({ className, onLoad, alt, ...props }: ImageProps) {
  const [loaded, setLoaded] = useState(false)
  const ref = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) setLoaded(true)
  }, [])
  return (
    <Image
      {...props}
      alt={alt}
      ref={ref}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      data-loaded={loaded || undefined}
      className={cn(
        'transition-[filter,opacity,scale] duration-700 ease-[cubic-bezier(.22,1,.36,1)]',
        loaded ? 'blur-0 opacity-100' : 'scale-[1.04] opacity-60 blur-md',
        className,
      )}
    />
  )
}
