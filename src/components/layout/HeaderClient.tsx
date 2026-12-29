'use client'

import { ArrowRight, ChevronDown, LayoutDashboard, Menu, Phone, Search, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from 'react'

import type { Header, SiteSetting } from '@/payload-types'
import { asImage } from '@/lib/media'
import { cn, telHref } from '@/lib/utils'

import { buttonClass } from '../ui/Button'
import { Magnetic } from '../effects/Magnetic'
import { SmartLink } from '../ui/SmartLink'
import { Logo } from './Logo'

type NavItem = NonNullable<Header['navItems']>[number]
type NavChild = NonNullable<NavItem['children']>[number]

const ease = [0.22, 1, 0.36, 1] as const

export function HeaderClient({ header, settings }: { header: Header; settings: SiteSetting }) {
  const nav = header.navItems ?? []
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const pathname = usePathname()

  // Show the compact sticky bar once the full header has scrolled away.
  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Close overlays on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setDrawerOpen(false)
    setSearchOpen(false)
  }

  const compactItems = nav.filter((n) => n.showInCompact)
  const apply = header.applyLink

  return (
    <>
      <header ref={headerRef} className="relative z-40 bg-white">
        {/* Identity row */}
        <div className="container-site flex h-[76px] items-center gap-4 lg:h-[86px] xl:gap-5 min-[1400px]:max-w-[1440px]">
          <Logo logo={settings.logo} siteName={settings.siteName} height={50} />

          {header.patron?.title && (
            <Patron patron={header.patron} className="hidden border-l border-line pl-5 min-[1360px]:flex" />
          )}

          {(header.badges?.length ?? 0) > 0 && (
            <ul className="ml-auto hidden items-center divide-x divide-line rounded-xl border border-line/70 bg-warm/70 px-1 py-1.5 lg:flex">
              {header.badges!.map((b) => (
                <li key={b.id ?? b.mark}>
                  <Badge badge={b} />
                </li>
              ))}
            </ul>
          )}

          <div className={cn('flex items-center gap-2.5', !(header.badges?.length ?? 0) && 'ml-auto', 'max-lg:ml-auto')}>
            {(header.quickPortals?.length ?? 0) > 0 && (
              <QuickPortals portals={header.quickPortals!} className="hidden xl:block" />
            )}
            {header.helpline?.phone && (
              <a
                href={telHref(header.helpline.phone)}
                className="hidden items-center gap-2.5 rounded-xl border border-line px-3 py-1.5 whitespace-nowrap transition hover:border-orange/50 min-[1600px]:flex"
              >
                <Phone className="size-4 text-orange" aria-hidden />
                <span className="leading-tight">
                  <span className="block font-display text-[0.95rem] font-bold text-navy">{header.helpline.phone}</span>
                  {header.helpline.note && <span className="block text-[0.68rem] text-muted">{header.helpline.note}</span>}
                </span>
              </a>
            )}
            {apply?.url && (
              <Magnetic className="hidden sm:inline-flex">
                <SmartLink href={apply.url} newTab={apply.newTab} className={cn(buttonClass('primary', 'sm'), 'whitespace-nowrap lg:h-11 lg:px-5')}>
                  {apply.label || 'Apply Online'}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </SmartLink>
              </Magnetic>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="grid size-10 place-items-center rounded-full text-navy hover:bg-warm lg:hidden"
              aria-label="Search the website"
            >
              <Search className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid size-10 place-items-center rounded-full bg-navy text-white lg:hidden"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>

        {/* Main navigation */}
        <nav aria-label="Main" className="relative hidden bg-navy lg:block">
          <NavDecoration />
          <div className="container-site relative flex h-[54px] items-center min-[1400px]:max-w-[1440px]">
            <DesktopMenu items={nav} pathname={pathname} />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="ml-auto grid size-9 place-items-center rounded-full bg-white/8 text-white transition hover:bg-white/15"
              aria-label="Search the website"
            >
              <Search className="size-4" aria-hidden />
            </button>
          </div>
        </nav>
      </header>

      {/* Compact sticky bar */}
      <AnimatePresence>
        {compact && (
          <motion.div
            key="compact"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-white/92 shadow-[0_8px_30px_-18px_rgba(16,43,73,0.35)] backdrop-blur-md"
          >
            <div className="container-site flex h-16 items-center gap-6">
              <Logo logo={settings.logo} siteName={settings.siteName} height={38} />
              <nav aria-label="Quick" className="hidden flex-1 lg:block">
                <DesktopMenu items={compactItems.length ? compactItems : nav.slice(0, 6)} pathname={pathname} tone="light" />
              </nav>
              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="grid size-10 place-items-center rounded-full text-navy hover:bg-warm"
                  aria-label="Search the website"
                >
                  <Search className="size-[18px]" aria-hidden />
                </button>
                {apply?.url && (
                  <SmartLink href={apply.url} newTab={apply.newTab} className={cn(buttonClass('primary', 'sm'), 'hidden sm:inline-flex')}>
                    {apply.label || 'Apply Online'}
                    <ArrowRight className="size-4" aria-hidden />
                  </SmartLink>
                )}
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="grid size-10 place-items-center rounded-full bg-navy text-white lg:hidden"
                  aria-label="Open menu"
                  aria-expanded={drawerOpen}
                  aria-controls="mobile-drawer"
                >
                  <Menu className="size-5" aria-hidden />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} header={header} pathname={pathname} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Identity row pieces                                                 */
/* ------------------------------------------------------------------ */

function Patron({ patron, className }: { patron: NonNullable<Header['patron']>; className?: string }) {
  const emblem = asImage(patron.emblem)
  const body = (
    <span className="flex items-center gap-3">
      {emblem && <Image src={emblem.url} alt={emblem.alt || ''} width={36} height={36} className="size-9 rounded-full object-contain" />}
      <span className="leading-tight">
        <span className="block font-display text-[0.85rem] font-semibold whitespace-nowrap text-navy">{patron.title}</span>
        {patron.subtitle && <span className="block font-serif text-[0.78rem] whitespace-nowrap text-muted italic">{patron.subtitle}</span>}
      </span>
    </span>
  )
  return patron.url ? (
    <SmartLink href={patron.url} className={cn('shrink-0 items-center hover:opacity-85', className)}>
      {body}
    </SmartLink>
  ) : (
    <div className={cn('items-center', className)}>{body}</div>
  )
}

const toneClass = { blue: 'text-sky', navy: 'text-navy', green: 'text-emerald-600' } as const

function Badge({ badge }: { badge: NonNullable<Header['badges']>[number] }) {
  const logo = asImage(badge.logo)
  const inner = (
    <span className="flex items-center gap-2.5 px-3 py-0.5">
      {logo ? (
        <Image src={logo.url} alt={logo.alt || badge.mark} width={64} height={28} className="h-7 w-auto max-w-16 object-contain" />
      ) : (
        <span className={cn('font-display text-[1.05rem] font-extrabold tracking-tight', toneClass[badge.tone ?? 'blue'])}>{badge.mark}</span>
      )}
      <span className="leading-tight">
        <span className="block font-display text-[0.8rem] font-semibold whitespace-nowrap text-navy">{badge.title}</span>
        {badge.subtitle && <span className="block text-[0.68rem] whitespace-nowrap text-muted">{badge.subtitle}</span>}
      </span>
    </span>
  )
  return badge.url ? (
    <SmartLink href={badge.url} className="block rounded-lg transition hover:bg-white">
      {inner}
    </SmartLink>
  ) : (
    inner
  )
}

function QuickPortals({ portals, className }: { portals: NonNullable<Header['quickPortals']>; className?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const id = useId()
  useOutside(ref, () => setOpen(false), open)
  return (
    <div ref={ref} className={cn('relative', className)} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={id}
        className="flex h-11 items-center gap-2 rounded-xl border border-line px-3.5 whitespace-nowrap font-display text-[0.85rem] font-semibold text-navy transition hover:border-navy/30"
      >
        <LayoutDashboard className="size-4 text-navy/70" aria-hidden />
        Quick Portals
        <ChevronDown className={cn('size-3.5 transition-transform', open && 'rotate-180')} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id={id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2, ease }}
            className="absolute top-full right-0 z-50 mt-2 w-60 rounded-xl border border-line bg-white p-1.5 shadow-lift"
          >
            {portals.map((p) => (
              <li key={p.id ?? p.url}>
                <SmartLink
                  href={p.url}
                  newTab={p.newTab}
                  className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-warm hover:text-navy"
                >
                  {p.label}
                  <ArrowRight className="size-3.5 text-orange" aria-hidden />
                </SmartLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

function NavDecoration() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-y-0 right-0 h-full w-[40%] opacity-[0.07]" viewBox="0 0 400 54" preserveAspectRatio="none">
      <path d="M0 54 C120 10 220 60 400 0" stroke="#fff" strokeWidth="1.2" fill="none" />
      <path d="M60 54 C170 18 260 64 400 14" stroke="#fff" strokeWidth="1" fill="none" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Desktop menu with dropdowns and mega-menus                          */
/* ------------------------------------------------------------------ */

const isActive = (pathname: string, url?: string | null) => {
  if (!url) return false
  if (url === '/') return pathname === '/'
  return pathname === url || pathname.startsWith(`${url}/`)
}

function DesktopMenu({ items, pathname, tone = 'dark' }: { items: NavItem[]; pathname: string; tone?: 'dark' | 'light' }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const ref = useRef<HTMLUListElement>(null)
  useOutside(ref, () => setOpenIndex(null), openIndex !== null)

  const open = (i: number) => {
    clearTimeout(closeTimer.current)
    setOpenIndex(i)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenIndex(null), 140)
  }

  return (
    <ul ref={ref} className="flex h-full items-center" onKeyDown={(e) => e.key === 'Escape' && setOpenIndex(null)}>
      {items.map((item, i) => {
        const hasChildren = (item.children?.length ?? 0) > 0
        const active = isActive(pathname, item.url) || (item.children ?? []).some((c) => isActive(pathname, c.url))
        const mega = hasChildren && ((item.children?.length ?? 0) > 6 || (item.children ?? []).some((c) => c.group) || !!item.feature?.title)
        const isOpen = openIndex === i
        const base =
          tone === 'dark'
            ? cn('text-white/90 hover:text-white', active && 'text-white')
            : cn('text-navy/80 hover:text-navy', active && 'text-navy')
        return (
          <li
            key={item.id ?? item.label}
            className={cn('h-full', !mega && 'relative')}
            onMouseEnter={() => hasChildren && open(i)}
            onMouseLeave={scheduleClose}
          >
            {hasChildren ? (
              <button
                type="button"
                className={cn('relative flex h-full items-center gap-1 px-2.5 font-display text-[0.9rem] font-semibold whitespace-nowrap transition-colors xl:px-4 xl:text-[0.92rem]', base)}
                aria-expanded={isOpen}
                onClick={() => (isOpen ? setOpenIndex(null) : open(i))}
              >
                {item.label}
                <ChevronDown className={cn('size-3.5 opacity-70 transition-transform duration-300', isOpen && 'rotate-180')} aria-hidden />
                <ActiveMark active={active} tone={tone} />
              </button>
            ) : (
              <SmartLink
                href={item.url}
                newTab={item.newTab}
                aria-current={active ? 'page' : undefined}
                className={cn('relative flex h-full items-center px-2.5 font-display text-[0.9rem] font-semibold whitespace-nowrap transition-colors xl:px-4 xl:text-[0.92rem]', base)}
              >
                {item.label}
                <ActiveMark active={active} tone={tone} />
              </SmartLink>
            )}

            <AnimatePresence>
              {hasChildren && isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.25, ease }}
                  className={cn(
                    'absolute top-full z-50 pt-2',
                    mega ? 'inset-x-0' : 'left-0',
                  )}
                  onMouseEnter={() => open(i)}
                  onMouseLeave={scheduleClose}
                >
                  {mega ? <MegaPanel item={item} /> : <DropdownPanel item={item} />}
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function ActiveMark({ active, tone }: { active: boolean; tone: 'dark' | 'light' }) {
  if (!active) return null
  return (
    <motion.span
      layoutId={`nav-active-${tone}`}
      aria-hidden
      className="absolute inset-x-3 bottom-0 h-[3px] rounded-t-full bg-orange"
      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
    />
  )
}

function DropdownPanel({ item }: { item: NavItem }) {
  return (
    <div className="w-72 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-lift">
      {item.url && item.url !== '#' && (
        <SmartLink href={item.url} newTab={item.newTab} className="mb-1 flex items-center justify-between rounded-xl bg-warm px-3.5 py-2.5 font-display text-sm font-bold text-navy hover:bg-orange-50">
          {item.label} overview
          <ArrowRight className="size-4 text-orange" aria-hidden />
        </SmartLink>
      )}
      <ul>
        {item.children!.map((c, i) => (
          <li key={c.id ?? c.url} className="menu-stagger" style={{ '--i': i } as CSSProperties}>
            <ChildLink child={c} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function ChildLink({ child }: { child: NavChild }) {
  return (
    <SmartLink href={child.url} newTab={child.newTab} className="group/child block rounded-xl px-3.5 py-2 transition hover:bg-warm">
      <span className="flex items-center gap-2 text-[0.9rem] font-medium text-ink group-hover/child:text-navy">
        <span className="h-px w-0 bg-orange transition-all duration-300 group-hover/child:w-3" aria-hidden />
        {child.label}
      </span>
      {child.description && <span className="mt-0.5 block text-xs text-muted">{child.description}</span>}
    </SmartLink>
  )
}

function MegaPanel({ item }: { item: NavItem }) {
  const children = item.children ?? []
  const grouped = new Map<string, NavChild[]>()
  if (children.some((c) => c.group)) {
    for (const c of children) {
      const key = c.group || 'More'
      grouped.set(key, [...(grouped.get(key) ?? []), c])
    }
  } else {
    const perCol = Math.ceil(children.length / 3)
    for (let i = 0; i < children.length; i += perCol) grouped.set(`col-${i}`, children.slice(i, i + perCol))
  }
  const feature = item.feature
  const featureImg = asImage(feature?.image)
  return (
    <div className="container-site">
      <div className="grid grid-cols-12 gap-6 rounded-2xl border border-line bg-white p-6 shadow-lift">
        <div className={cn('grid gap-6', feature?.title ? 'col-span-9' : 'col-span-12', 'grid-cols-3')}>
          {[...grouped.entries()].map(([key, list]) => (
            <div key={key}>
              {!key.startsWith('col-') && <p className="eyebrow mb-2 px-3.5 text-[0.7rem]">{key}</p>}
              <ul>
                {list.map((c) => (
                  <li key={c.id ?? c.url} className="menu-stagger" style={{ '--i': children.indexOf(c) } as CSSProperties}>
                    <ChildLink child={c} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {feature?.title && (
          <SmartLink
            href={feature.url}
            newTab={feature.newTab}
            className="group/feat relative col-span-3 flex min-h-56 flex-col justify-end overflow-hidden rounded-xl bg-navy p-5 text-white"
          >
            {featureImg && (
              <Image
                src={featureImg.url}
                alt=""
                fill
                sizes="320px"
                className="object-cover opacity-60 transition-transform duration-700 group-hover/feat:scale-105"
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" aria-hidden />
            <span className="relative font-display text-lg font-bold">{feature.title}</span>
            {feature.text && <span className="relative mt-1 text-sm text-white/80">{feature.text}</span>}
            {feature.label && (
              <span className="relative mt-3 inline-flex items-center gap-1 text-sm font-semibold text-orange">
                {feature.label}
                <ArrowRight className="size-4 transition-transform group-hover/feat:translate-x-1" aria-hidden />
              </span>
            )}
          </SmartLink>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Mobile drawer                                                       */
/* ------------------------------------------------------------------ */

function MobileDrawer({ open, onClose, header, pathname }: { open: boolean; onClose: () => void; header: Header; pathname: string }) {
  const reduce = useReducedMotion()
  const [expanded, setExpanded] = useState<number | null>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  useDialog(open, onClose, panelRef)

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-navy-900/55 backdrop-blur-[2px]" onClick={onClose} />
          <motion.div
            ref={panelRef}
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.4, ease }}
            className="absolute inset-y-0 right-0 flex w-[min(92vw,400px)] flex-col bg-white shadow-2xl"
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-5">
              <span className="font-display text-lg font-bold text-navy">Menu</span>
              <button type="button" onClick={onClose} className="grid size-10 place-items-center rounded-full hover:bg-warm" aria-label="Close menu">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-3">
              <ul>
                {(header.navItems ?? []).map((item, i) => {
                  const hasChildren = (item.children?.length ?? 0) > 0
                  const isOpen = expanded === i
                  const active = isActive(pathname, item.url)
                  return (
                    <li key={item.id ?? item.label} className="border-b border-line/70 last:border-0">
                      {hasChildren ? (
                        <>
                          <button
                            type="button"
                            className="flex w-full items-center justify-between px-3 py-3.5 text-left font-display text-[1.02rem] font-semibold text-navy"
                            aria-expanded={isOpen}
                            onClick={() => setExpanded(isOpen ? null : i)}
                          >
                            {item.label}
                            <ChevronDown className={cn('size-4 text-orange transition-transform duration-300', isOpen && 'rotate-180')} aria-hidden />
                          </button>
                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.ul
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3, ease }}
                                className="overflow-hidden pb-2"
                              >
                                {item.url && item.url !== '#' && (
                                  <li>
                                    <SmartLink href={item.url} className="block rounded-lg px-4 py-2 text-[0.95rem] font-semibold text-orange-600">
                                      {item.label} overview
                                    </SmartLink>
                                  </li>
                                )}
                                {item.children!.map((c) => (
                                  <li key={c.id ?? c.url}>
                                    <SmartLink href={c.url} newTab={c.newTab} className="block rounded-lg px-4 py-2 text-[0.95rem] text-ink hover:bg-warm">
                                      {c.label}
                                    </SmartLink>
                                  </li>
                                ))}
                              </motion.ul>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <SmartLink
                          href={item.url}
                          newTab={item.newTab}
                          aria-current={active ? 'page' : undefined}
                          className={cn('block px-3 py-3.5 font-display text-[1.02rem] font-semibold', active ? 'text-orange-600' : 'text-navy')}
                        >
                          {item.label}
                        </SmartLink>
                      )}
                    </li>
                  )
                })}
              </ul>

              {(header.quickPortals?.length ?? 0) > 0 && (
                <div className="mt-5 px-3">
                  <p className="eyebrow mb-2 text-[0.7rem]">Quick portals</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {header.quickPortals!.map((p) => (
                      <li key={p.id ?? p.url}>
                        <SmartLink href={p.url} newTab={p.newTab} className="block rounded-lg border border-line px-3 py-2 text-sm font-medium text-navy hover:border-orange/50">
                          {p.label}
                        </SmartLink>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </nav>
            <div className="space-y-2 border-t border-line p-4">
              {header.helpline?.phone && (
                <a href={telHref(header.helpline.phone)} className="flex items-center justify-center gap-2 rounded-full border border-line py-2.5 font-display font-semibold text-navy">
                  <Phone className="size-4 text-orange" aria-hidden />
                  {header.helpline.phone}
                </a>
              )}
              {header.applyLink?.url && (
                <SmartLink href={header.applyLink.url} newTab={header.applyLink.newTab} className={cn(buttonClass('primary'), 'w-full')}>
                  {header.applyLink.label || 'Apply Online'}
                  <ArrowRight className="size-4" aria-hidden />
                </SmartLink>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------------------------------------------ */
/* Search                                                              */
/* ------------------------------------------------------------------ */

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter()
  const [q, setQ] = useState('')
  const panelRef = useRef<HTMLDivElement>(null)
  useDialog(open, onClose, panelRef)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!q.trim()) return
    router.push(`/search?q=${encodeURIComponent(q.trim())}`)
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button type="button" aria-label="Close search" className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="relative mx-auto mt-[12vh] w-[min(92vw,640px)] rounded-2xl bg-white p-3 shadow-2xl"
          >
            <form onSubmit={submit} role="search" className="flex items-center gap-2">
              <Search className="ml-3 size-5 text-muted" aria-hidden />
              <label htmlFor="site-search" className="sr-only">
                Search the website
              </label>
              <input
                id="site-search"
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search departments, programs, events…"
                className="h-12 flex-1 bg-transparent text-lg text-ink outline-none placeholder:text-muted/70"
              />
              <button type="submit" className={buttonClass('primary', 'sm')}>
                Search
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function useOutside(ref: React.RefObject<HTMLElement | null>, onOutside: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return
    const handler = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onOutside()
    }
    document.addEventListener('pointerdown', handler)
    return () => document.removeEventListener('pointerdown', handler)
  }, [ref, onOutside, active])
}

/** Escape to close, scroll lock, focus kept inside, and focus restored after. */
function useDialog(open: boolean, onClose: () => void, panelRef: React.RefObject<HTMLElement | null>) {
  const closeRef = useRef(onClose)
  useEffect(() => {
    closeRef.current = onClose
  })
  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const focusFirst = setTimeout(() => {
      const el = panelRef.current?.querySelector<HTMLElement>('input, button, a[href]')
      el?.focus()
    }, 50)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key !== 'Tab' || !panelRef.current) return
      const nodes = panelRef.current.querySelectorAll<HTMLElement>('a[href], button, input, [tabindex]:not([tabindex="-1"])')
      if (!nodes.length) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(focusFirst)
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
  }, [open, panelRef])
}
