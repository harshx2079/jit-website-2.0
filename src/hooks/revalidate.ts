import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from 'payload'

/**
 * Refresh cached pages after an editor saves content, so changes (a new event,
 * an edited announcement) show on the live site straight away.
 * Outside a running Next.js server (seed scripts, migrations) there is nothing
 * to refresh, so errors from revalidatePath are ignored there.
 */
const refresh = async (paths: string[]) => {
  try {
    const { revalidatePath } = await import('next/cache')
    for (const p of paths) revalidatePath(p, 'layout')
  } catch {
    // not running inside Next.js
  }
}

export const revalidateSiteAfterChange: CollectionAfterChangeHook = async ({ doc, req }) => {
  if (!req.context?.disableRevalidate) await refresh(['/'])
  return doc
}

export const revalidateSiteAfterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
  if (!req.context?.disableRevalidate) await refresh(['/'])
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, req }) => {
  if (!req.context?.disableRevalidate) await refresh(['/'])
  return doc
}
