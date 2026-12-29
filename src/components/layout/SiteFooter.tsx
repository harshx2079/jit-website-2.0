import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

import { getDepartments, getFooter, getHeader, getSiteSettings } from '@/lib/payload'
import { telHref } from '@/lib/utils'

import { SmartLink } from '../ui/SmartLink'
import { SocialIcon, socialLabel } from '../ui/SocialIcon'
import { Logo } from './Logo'

export async function SiteFooter() {
  const [footer, settings, header, departments] = await Promise.all([getFooter(), getSiteSettings(), getHeader(), getDepartments()])
  const contact = settings.contact
  const year = new Date().getFullYear()

  return (
    <footer className="bg-mesh grain relative overflow-hidden bg-navy-900 text-white/75">
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-0.18em] text-center font-display text-[clamp(5rem,19vw,17rem)] leading-none font-extrabold tracking-[-0.05em] text-white/[0.035] select-none"
      >
        JYOTHY
      </p>
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(33,168,220,0.14),transparent_65%)]" />
      <div className="container-site relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-3">
          <div className="inline-flex rounded-xl bg-white px-4 py-3">
            <Logo logo={settings.logo} siteName={settings.siteName} height={46} />
          </div>
          {footer.description && <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">{footer.description}</p>}
          {(header.badges?.length ?? 0) > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {header.badges!.map((b) => (
                <li key={b.id ?? b.mark} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/80">
                  <span className="font-bold text-white">{b.mark}</span> · {b.title}
                </li>
              ))}
            </ul>
          )}
          {(settings.social?.length ?? 0) > 0 && (
            <ul className="mt-7 flex gap-2">
              {settings.social!.map((s) => (
                <li key={s.id ?? s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${socialLabel[s.platform]} (opens in a new tab)`}
                    className="grid size-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:-translate-y-0.5 hover:border-orange hover:bg-orange hover:text-white"
                  >
                    <SocialIcon platform={s.platform} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {footer.showDepartments !== false && departments.length > 0 && (
          <FooterColumn title="Departments" className="lg:col-span-2">
            {departments.map((d) => (
              <li key={d.id}>
                <FooterLink href={d.externalUrl || `/departments/${d.slug}`}>{d.name}</FooterLink>
              </li>
            ))}
          </FooterColumn>
        )}

        {(footer.columns ?? []).map((col) => (
          <FooterColumn key={col.id ?? col.title} title={col.title} className="lg:col-span-2">
            {(col.links ?? []).map((l) => (
              <li key={l.id ?? l.url}>
                <FooterLink href={l.url} newTab={l.newTab}>
                  {l.label}
                </FooterLink>
              </li>
            ))}
          </FooterColumn>
        ))}

        {contact && (contact.address || contact.phones?.length || contact.emails?.length) && (
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wide text-white uppercase">Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.92rem]">
              {contact.address && (
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                  {contact.mapUrl ? (
                    <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="whitespace-pre-line hover:text-white">
                      {contact.address}
                    </a>
                  ) : (
                    <span className="whitespace-pre-line">{contact.address}</span>
                  )}
                </li>
              )}
              {(contact.phones ?? []).map((p) => (
                <li key={p.id ?? p.number} className="flex gap-3">
                  <Phone className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                  <span>
                    {p.label && <span className="block text-xs text-white/50">{p.label}</span>}
                    <a href={telHref(p.number)} className="hover:text-white">
                      {p.number}
                    </a>
                  </span>
                </li>
              ))}
              {(contact.emails ?? []).map((e) => (
                <li key={e.id ?? e.email} className="flex gap-3">
                  <Mail className="mt-0.5 size-4 shrink-0 text-orange" aria-hidden />
                  <span className="min-w-0">
                    {e.label && <span className="block text-xs text-white/50">{e.label}</span>}
                    <a href={`mailto:${e.email}`} className="break-words hover:text-white">
                      {e.email}
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-4 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {footer.copyright || settings.siteName || 'Jyothy Institute of Technology'}. All rights reserved.
          </p>
          {(footer.legalLinks?.length ?? 0) > 0 && (
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {footer.legalLinks!.map((l) => (
                <li key={l.id ?? l.url}>
                  <SmartLink href={l.url} newTab={l.newTab} className="link-underline hover:text-white">
                    {l.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-display text-sm font-bold tracking-wide text-white uppercase">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-[0.92rem]">{children}</ul>
    </div>
  )
}

function FooterLink({ href, newTab, children }: { href?: string | null; newTab?: boolean | null; children: React.ReactNode }) {
  return (
    <SmartLink href={href} newTab={newTab} className="group inline-flex items-center gap-1 transition-colors hover:text-white">
      <span className="link-underline">{children}</span>
      <ArrowUpRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
    </SmartLink>
  )
}
