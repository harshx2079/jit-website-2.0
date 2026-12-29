'use client'

import dynamic from 'next/dynamic'
import { useSyncExternalStore } from 'react'

import { BackToTop } from './BackToTop'
import { ScrollProgress } from './ScrollProgress'

// Loaded after the page is interactive, so they never delay the first render.
const CustomCursor = dynamic(() => import('./CustomCursor'), { ssr: false })
const CardEffects = dynamic(() => import('./CardEffects'), { ssr: false })

const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

/** True for a mouse or trackpad (not touch) when the visitor has not asked for reduced motion. */
function useFinePointerMotion() {
  return useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia(QUERY)
      q.addEventListener('change', cb)
      return () => q.removeEventListener('change', cb)
    },
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}

export function SiteEffects({ cursor, cards }: { cursor: boolean; cards: boolean }) {
  const fine = useFinePointerMotion()
  return (
    <>
      <ScrollProgress />
      <BackToTop />
      {fine && cursor && <CustomCursor />}
      {fine && cards && <CardEffects />}
    </>
  )
}
