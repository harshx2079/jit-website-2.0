import { Download } from 'lucide-react'

import type { Homepage } from '@/payload-types'
import { fileUrl } from '@/lib/media'

import { Magnetic } from '../effects/Magnetic'
import { Button, buttonClass } from '../ui/Button'
import { Photo } from '../ui/Photo'
import { Reveal, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { SmartLink } from '../ui/SmartLink'

export function AdmissionsCta({ data }: { data: NonNullable<Homepage['admissions']> }) {
  if (data.enabled === false || !data.heading) return null
  const prospectusUrl = fileUrl(data.prospectus?.file) || data.prospectus?.url
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5" aria-labelledby="admissions-heading">
      <div className="grain relative isolate overflow-hidden rounded-[28px] bg-navy text-white">
        <Photo media={data.image} sizes="100vw" className="absolute inset-0 -z-20 opacity-90" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(10,29,51,0.97)_0%,rgba(16,43,73,0.9)_42%,rgba(16,43,73,0.45)_75%,rgba(16,43,73,0.25)_100%)]" />
        <div aria-hidden className="absolute -bottom-24 -left-24 -z-10 size-80 rounded-full border-[40px] border-orange/15" />
        <Reveal className="container-site section-y relative">
          <div className="max-w-2xl">
            <SectionHeading id="admissions-heading" eyebrow={data.eyebrow} heading={data.heading} intro={data.body} invert size="display" />
            <RevealItem className="mt-9 flex flex-wrap gap-3">
              {data.applyCta?.url && (
                <Magnetic>
                  <Button href={data.applyCta.url} newTab={data.applyCta.newTab}>
                    {data.applyCta.label || 'Apply Online'}
                  </Button>
                </Magnetic>
              )}
              {prospectusUrl && (
                <SmartLink href={prospectusUrl} newTab className={buttonClass('ghost-light')}>
                  <Download className="size-4" aria-hidden />
                  {data.prospectus?.label || 'Download Prospectus'}
                </SmartLink>
              )}
            </RevealItem>
            {(data.facts?.length ?? 0) > 0 && (
              <RevealItem>
                <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
                  {data.facts!.map((f) => (
                    <div key={f.id ?? f.label}>
                      <dt className="text-xs tracking-[0.12em] text-white/60 uppercase">{f.label}</dt>
                      <dd className="mt-1 font-display text-xl font-bold text-white">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </RevealItem>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
