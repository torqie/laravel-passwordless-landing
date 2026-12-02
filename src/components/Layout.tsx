'use client'

import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { EditionSwitcher } from '@/components/EditionSwitcher'
import { Logo, Logomark } from '@/components/Logo'
import { MobileNavigation } from '@/components/MobileNavigation'
import { Navigation } from '@/components/Navigation'
import { Search } from '@/components/Search'
import { getEdition } from '@/lib/navigation'
import { site } from '@/lib/site'
import { ThemeSelector } from '@/components/ThemeSelector'

function GitHubIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8C0 11.54 2.29 14.53 5.47 15.59C5.87 15.66 6.02 15.42 6.02 15.21C6.02 15.02 6.01 14.39 6.01 13.72C4 14.09 3.48 13.23 3.32 12.78C3.23 12.55 2.84 11.84 2.5 11.65C2.22 11.5 1.82 11.13 2.49 11.12C3.12 11.11 3.57 11.7 3.72 11.94C4.44 13.15 5.59 12.81 6.05 12.6C6.12 12.08 6.33 11.73 6.56 11.53C4.78 11.33 2.92 10.64 2.92 7.58C2.92 6.71 3.23 5.99 3.74 5.43C3.66 5.23 3.38 4.41 3.82 3.31C3.82 3.31 4.49 3.1 6.02 4.13C6.66 3.95 7.34 3.86 8.02 3.86C8.7 3.86 9.38 3.95 10.02 4.13C11.55 3.09 12.22 3.31 12.22 3.31C12.66 4.41 12.38 5.23 12.3 5.43C12.81 5.99 13.12 6.7 13.12 7.58C13.12 10.65 11.25 11.33 9.47 11.53C9.76 11.78 10.01 12.26 10.01 13.01C10.01 14.08 10 14.94 10 15.21C10 15.42 10.15 15.67 10.55 15.59C13.71 14.53 16 11.53 16 8C16 3.58 12.42 0 8 0Z" />
    </svg>
  )
}

function Header() {
  let [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <header
      className={clsx(
        'sticky top-0 z-40 flex h-17 flex-none items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 sm:gap-5 sm:px-6 lg:px-8 dark:border-slate-800 dark:bg-slate-950',
        isScrolled && 'shadow-sm shadow-slate-900/5 dark:shadow-none',
      )}
    >
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex lg:hidden">
          <MobileNavigation />
        </div>
        <Link href="/" aria-label="Laravel Passwordless home">
          <Logomark className="h-8 w-8 lg:hidden" />
          <Logo className="hidden text-slate-900 lg:flex dark:text-sky-100" />
        </Link>
      </div>
      <div className="hidden min-[380px]:block">
        <EditionSwitcher />
      </div>
      <div className="flex items-center gap-3 sm:gap-5">
        <Search />
        <ThemeSelector className="relative z-10" />
        <Menu as="div" className="relative">
          <MenuButton
            aria-label="Package source links"
            className="flex h-8 items-center gap-1 rounded-md text-slate-500 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <GitHubIcon className="h-5 w-5 fill-current" />
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-3.5 w-3.5 fill-none stroke-current"
            >
              <path
                d="m4 6 4 4 4-4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </MenuButton>
          <MenuItems className="absolute top-full right-0 z-20 mt-2 w-44 rounded-xl bg-white p-1.5 text-sm font-medium shadow-md ring-1 ring-black/5 focus:outline-none dark:bg-slate-800 dark:ring-white/10">
            <MenuItem>
              <a
                href={site.repository}
                className="block rounded-lg px-3 py-2 text-slate-700 data-focus:bg-slate-100 data-focus:text-slate-950 dark:text-slate-200 dark:data-focus:bg-slate-700 dark:data-focus:text-white"
              >
                PHP on GitHub
              </a>
            </MenuItem>
            <MenuItem>
              <a
                href={site.rustRepository}
                className="block rounded-lg px-3 py-2 text-slate-700 data-focus:bg-slate-100 data-focus:text-slate-950 dark:text-slate-200 dark:data-focus:bg-slate-700 dark:data-focus:text-white"
              >
                Rust on GitHub
              </a>
            </MenuItem>
            <MenuItem>
              <a
                href={site.goRepository}
                className="block rounded-lg px-3 py-2 text-slate-700 data-focus:bg-slate-100 data-focus:text-slate-950 dark:text-slate-200 dark:data-focus:bg-slate-700 dark:data-focus:text-white"
              >
                Go on GitHub
              </a>
            </MenuItem>
          </MenuItems>
        </Menu>
      </div>
    </header>
  )
}

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const edition = getEdition(pathname)

  return (
    <div className="flex w-full flex-col" data-edition={edition}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-slate-950"
      >
        Skip to content
      </a>
      <Header />

      {pathname === '/' ? (
        children
      ) : (
        <div className="relative mx-auto flex w-full max-w-8xl flex-auto sm:px-2 lg:px-8 xl:px-12">
          {edition && (
            <aside className="hidden flex-none border-r border-slate-200 lg:block dark:border-slate-800">
              <div className="sticky top-17 h-[calc(100dvh-4.25rem)] w-56 overflow-y-auto py-10 pr-6 pl-1 xl:w-64 xl:pr-9">
                <Navigation />
              </div>
            </aside>
          )}
          <main
            id="main-content"
            className="flex min-w-0 flex-1 justify-center"
          >
            {children}
          </main>
        </div>
      )}
    </div>
  )
}
