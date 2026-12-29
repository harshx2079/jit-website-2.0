import type { Department, Homepage } from '@/payload-types'

import { Button } from '../ui/Button'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SectionCurve } from '../ui/SectionCurve'
import { SectionHeading } from '../ui/SectionHeading'
import { DepartmentsRail } from './DepartmentsRail'

export function DepartmentsSection({ data, departments }: { data: NonNullable<Homepage['departments']>; departments: Department[] }) {
  if (data.enabled === false || !departments.length) return null
  return (
    <section className="section-y bg-mesh grain relative overflow-hidden bg-navy text-white" aria-labelledby="departments-heading">
      <div aria-hidden className="orb pointer-events-none absolute -top-32 -left-32 size-[460px] rounded-full bg-[radial-gradient(circle,rgba(33,168,220,0.18),transparent_65%)]" />
      <svg aria-hidden className="pointer-events-none absolute right-0 bottom-0 h-full w-2/3 opacity-[0.06]" viewBox="0 0 600 400" preserveAspectRatio="none">
        <path d="M0 380 C200 300 380 420 600 250" stroke="#fff" fill="none" />
        <path d="M0 330 C220 250 400 380 600 190" stroke="#fff" fill="none" />
        <path d="M0 280 C240 200 420 330 600 130" stroke="#fff" fill="none" />
      </svg>
      <SectionCurve edge="top" fill="var(--color-warm)" />
      <SectionCurve edge="bottom" fill="#fff" />
      <div className="container-site relative z-[2] grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-4">
          <SectionHeading id="departments-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.intro} invert />
          {data.cta?.url && (
            <RevealItem className="mt-8">
              <Button href={data.cta.url} newTab={data.cta.newTab}>
                {data.cta.label || 'Explore Departments'}
              </Button>
            </RevealItem>
          )}
        </Reveal>
        <div className="min-w-0 lg:col-span-8">
          <DepartmentsRail departments={departments} />
        </div>
      </div>
    </section>
  )
}
