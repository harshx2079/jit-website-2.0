import type { Metadata } from 'next'

import { DepartmentsRail } from '@/components/home/DepartmentsRail'
import { PageHeader } from '@/components/ui/PageHeader'
import { getDepartments } from '@/lib/payload'

export const revalidate = 300
export const metadata: Metadata = { title: 'Departments' }

export default async function DepartmentsPage() {
  const departments = await getDepartments()
  return (
    <>
      <PageHeader eyebrow="Academics" title="Engineering Departments" />
      <section className="bg-navy pb-20">
        <div className="container-site">
          {departments.length ? <DepartmentsRail departments={departments} /> : <p className="text-white/70">No departments have been added yet.</p>}
        </div>
      </section>
    </>
  )
}
