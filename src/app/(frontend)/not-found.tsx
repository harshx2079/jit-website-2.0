import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[55vh] flex-col items-start justify-center py-20">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-3 text-[2.4rem] font-extrabold">We couldn’t find that page</h1>
      <p className="mt-4 max-w-lg text-ink/70">It may have moved during the website update. Try the menu above, or search for what you need.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Back to home</Button>
        <Button href="/search" variant="outline">Search the website</Button>
      </div>
    </section>
  )
}
