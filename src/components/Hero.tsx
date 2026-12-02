'use client'

import { useState } from 'react'
import Link from 'next/link'
import clsx from 'clsx'

import { Fence } from '@/components/Fence'
import { editions, type Edition } from '@/lib/navigation'
import { site } from '@/lib/site'

const examples = {
  php: {
    code: 'composer require torqie/laravel-passwordless\nphp artisan passwordless:install',
    note: 'The install wizard configures routes, migrations, and email.',
    activeStyle: 'bg-violet-400/20 text-violet-200',
  },
  rust: {
    code: 'cargo add laravel-rust-passwordless',
    note: 'Install the crate, then register its service provider.',
    activeStyle: 'bg-orange-400/20 text-orange-200',
  },
  go: {
    code: site.goInstall,
    note: 'Add the module, then register it in your Laravel app.',
    activeStyle: 'bg-cyan-400/20 text-cyan-200',
  },
} satisfies Record<Edition, { code: string; note: string; activeStyle: string }>

export function Hero() {
  const [edition, setEdition] = useState<Edition>('php')
  const [copyStatus, setCopyStatus] = useState('Copy')
  const example = examples[edition]

  async function copy() {
    try {
      await navigator.clipboard.writeText(example.code)
      setCopyStatus('Copied')
    } catch {
      setCopyStatus('Copy unavailable')
    }
  }

  return (
    <section className="relative isolate overflow-hidden border-b border-slate-200 bg-[#f9f8fd] dark:border-slate-800 dark:bg-slate-950">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 -z-10 w-full bg-[radial-gradient(#5b3dbd22_1px,transparent_1px)] mask-l-from-35% bg-size-[20px_20px] opacity-70 sm:w-3/4 dark:opacity-50"
      />
      <div className="mx-auto grid max-w-[76rem] items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.96fr] lg:gap-14 lg:py-22">
        <div>
          <p className="text-sm font-semibold text-violet-800 dark:text-violet-300">
            Open-source authentication for PHP, Rust, and Go
          </p>
          <h1 className="mt-5 max-w-[13ch] font-display text-[clamp(2.65rem,7vw,5.25rem)] leading-[1.04] font-semibold tracking-[-0.065em] text-slate-950 dark:text-white">
            Passwordless <span className="whitespace-nowrap">sign-in</span> for{' '}
            <span className="text-violet-700 dark:text-violet-300">
              Laravel.
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-slate-600 dark:text-slate-300">
            Let users sign in with an emailed magic link or a one-time code.
            Use your Laravel app’s existing session.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/php"
              className="rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:bg-violet-500 dark:hover:bg-violet-400 dark:hover:text-slate-950"
            >
              Read the PHP docs
            </Link>
            <Link
              href="/rust"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-orange-400 hover:text-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-orange-400 dark:hover:text-orange-200"
            >
              Read the Rust docs
            </Link>
            <Link
              href="/go"
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-cyan-500 hover:text-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-200"
            >
              Read the Go docs
            </Link>
          </div>
        </div>

        <div className="min-w-0 overflow-hidden rounded-2xl border border-[#303043] bg-[#151421] text-white shadow-[0_20px_65px_-28px_#34276e80]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3.5 sm:px-5">
            <p className="font-mono text-sm text-slate-300">Quick install</p>
            <div
              role="group"
              aria-label="Installation example"
              className="inline-flex gap-0.5 rounded-md bg-black/25 p-0.5"
            >
              {(Object.keys(editions) as Edition[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={edition === option}
                  onClick={() => {
                    setEdition(option)
                    setCopyStatus('Copy')
                  }}
                  className={clsx(
                    'rounded-sm px-3 py-1 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-violet-300',
                    edition !== option
                      ? 'text-slate-400 hover:text-white'
                      : examples[option].activeStyle,
                  )}
                >
                  {editions[option].label}
                </button>
              ))}
            </div>
          </div>
          <div className="p-4 sm:p-5">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-black/18">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2">
                <span className="font-mono text-sm text-slate-300">
                  Terminal
                </span>
                <button
                  type="button"
                  onClick={copy}
                  className="rounded-md px-2 py-1 text-sm text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-300"
                >
                  {copyStatus}
                </button>
                <span role="status" className="sr-only">
                  {copyStatus === 'Copy' ? '' : copyStatus}
                </span>
              </div>
              <div
                data-install-example={edition}
                className="min-h-37 px-3.5 py-4 font-mono text-sm leading-7 text-slate-200 [&_pre]:wrap-anywhere [&_pre]:whitespace-pre-wrap"
              >
                <Fence language="bash">{example.code}</Fence>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-300">
              {example.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
