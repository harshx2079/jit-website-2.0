import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

import { isExternal } from '@/lib/utils'

type Props = Omit<ComponentProps<'a'>, 'href'> & {
  href?: string | null
  newTab?: boolean | null
  children: ReactNode
}

/** Internal paths use Next.js navigation; external URLs open safely. */
export function SmartLink({ href, newTab, children, ...rest }: Props) {
  if (!href) return <span {...(rest as ComponentProps<'span'>)}>{children}</span>
  const external = isExternal(href) || href.startsWith('mailto:') || href.startsWith('tel:')
  const blank = newTab ?? false
  if (external || /\.(pdf|docx?|xlsx?)$/i.test(href)) {
    return (
      <a href={href} target={blank ? '_blank' : undefined} rel={blank ? 'noopener noreferrer' : undefined} {...rest}>
        {children}
        {blank && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    )
  }
  return (
    <Link href={href} target={blank ? '_blank' : undefined} {...rest}>
      {children}
    </Link>
  )
}
