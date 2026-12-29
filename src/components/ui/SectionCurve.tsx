import { cn } from '@/lib/utils'

/**
 * A soft curved edge between two sections of different colours, drawn in the
 * colour of the neighbouring section so the hand-over is a curve, not a cut.
 * Place it inside a `relative` section; it is purely decorative.
 */
export function SectionCurve({ edge, fill, className }: { edge: 'top' | 'bottom'; fill: string; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn('pointer-events-none absolute inset-x-0 z-[1] h-8 w-full md:h-14 lg:h-20', edge === 'top' ? 'top-0' : 'bottom-0 rotate-180', className)}
      style={{ fill }}
    >
      <path d="M0 0H1440V22C1180 70 920 80 720 80S260 70 0 22Z" />
    </svg>
  )
}
