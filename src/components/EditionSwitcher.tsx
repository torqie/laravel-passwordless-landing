'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import {
  editions,
  getEdition,
  getEditionHref,
  type Edition,
} from '@/lib/navigation'

const activeStyles = {
  php: 'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200',
  rust: 'bg-orange-100 text-orange-900 dark:bg-orange-500/20 dark:text-orange-200',
  go: 'bg-cyan-100 text-cyan-900 dark:bg-cyan-500/20 dark:text-cyan-200',
} satisfies Record<Edition, string>

export function EditionSwitcher({
  onLinkClick,
}: {
  onLinkClick?: React.MouseEventHandler<HTMLAnchorElement>
}) {
  const pathname = usePathname()
  const active = getEdition(pathname)

  return (
    <nav
      aria-label="Documentation language"
      className="inline-flex gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900"
    >
      {(Object.keys(editions) as Edition[]).map((edition) => (
        <Link
          key={edition}
          href={getEditionHref(pathname, edition)}
          onClick={onLinkClick}
          aria-current={edition === active ? 'page' : undefined}
          className={clsx(
            'rounded-md px-2.5 py-1 text-sm leading-5 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 sm:px-3',
            edition !== active
              ? 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              : activeStyles[edition],
          )}
        >
          {editions[edition].label}
          <span className="sr-only"> docs</span>
        </Link>
      ))}
    </nav>
  )
}
