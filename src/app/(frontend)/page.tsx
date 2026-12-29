import type { Metadata } from 'next'

import { AboutSection } from '@/components/home/AboutSection'
import { AdmissionsCta } from '@/components/home/AdmissionsCta'
import { CampusLife } from '@/components/home/CampusLife'
import { DepartmentsSection } from '@/components/home/DepartmentsSection'
import { Hero } from '@/components/home/Hero'
import { NewsEvents } from '@/components/home/NewsEvents'
import { Placements } from '@/components/home/Placements'
import { ProgramsSection } from '@/components/home/ProgramsSection'
import { QuickLinks } from '@/components/home/QuickLinks'
import { asImages, fileUrl } from '@/lib/media'
import { getDepartments, getEvents, getHomepage, getPrograms } from '@/lib/payload'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomepage()
  const image = fileUrl(home.meta?.image)
  return {
    title: home.meta?.title ? { absolute: home.meta.title } : undefined,
    description: home.meta?.description || home.hero?.intro || undefined,
    openGraph: image ? { images: [image] } : undefined,
  }
}

export default async function HomePage() {
  const home = await getHomepage()
  const [programs, departments, events] = await Promise.all([
    getPrograms(),
    getDepartments(true),
    getEvents(home.news?.limit ?? 4),
  ])

  return (
    <>
      {home.hero && <Hero hero={home.hero} images={asImages(home.hero.images)} particles={home.effects?.particles !== false} />}
      {home.quickLinks && <QuickLinks data={home.quickLinks} />}
      {home.about && <AboutSection data={home.about} />}
      {home.programs && <ProgramsSection data={home.programs} programs={programs} />}
      {home.departments && <DepartmentsSection data={home.departments} departments={departments} />}
      {home.campusLife && <CampusLife data={home.campusLife} />}
      {home.placements && <Placements data={home.placements} />}
      {home.news && <NewsEvents data={home.news} events={events.docs} />}
      {home.admissions && <AdmissionsCta data={home.admissions} />}
    </>
  )
}
