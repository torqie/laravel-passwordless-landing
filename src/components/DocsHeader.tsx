'use client'

import { usePathname } from 'next/navigation'

import { editions, getEdition, navigation } from '@/lib/navigation'

export function DocsHeader({ title }: { title?: string }) {
  let pathname = usePathname()
  let edition = getEdition(pathname) ?? 'php'
  let section = navigation[edition].find((section) =>
    section.links.find((link) => link.href === pathname),
  )

  if (!title && !section) {
    return null
  }

  return (
    <header className="mb-8 space-y-2 border-b border-slate-200 pb-7 dark:border-slate-800">
      {section && (
        <p className="text-sm font-semibold text-(--docs-accent)">
          {editions[edition].label} docs / {section.title}
        </p>
      )}
      {title && (
        <h1 className="font-display text-3xl tracking-tight text-slate-900 dark:text-white">
          {title}
        </h1>
      )}
    </header>
  )
}
