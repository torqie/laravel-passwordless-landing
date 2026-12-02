import { type Metadata } from 'next'
import Link from 'next/link'

import { Hero } from '@/components/Hero'
import { HeroStats } from '@/components/HeroStats'
import { Logo } from '@/components/Logo'
import { site } from '@/lib/site'
import { getProjectStats } from '@/lib/stats'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { title: site.title, description: site.description, url: '/' },
}

const stacks = [
  {
    name: 'Laravel PHP',
    description:
      'Install with Composer. The package includes Blade views, Inertia scaffolding, and replaceable authentication actions.',
    docs: '/php',
    installation: '/php/installation',
    installLabel: 'PHP installation',
    registry: 'Packagist',
    registryUrl: `https://packagist.org/packages/${site.package}`,
    repository: site.repository,
    mark: 'PHP',
    accent:
      'bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200',
  },
  {
    name: 'Laravel Rust',
    description:
      'Register a service provider in your Laravel Rust app. The crate includes MiniJinja forms, typed events, and a programmatic API.',
    docs: '/rust',
    installation: '/rust/installation',
    installLabel: 'Rust installation',
    registry: 'crates.io',
    registryUrl: site.rustCrate,
    repository: site.rustRepository,
    mark: 'Rust',
    accent:
      'bg-orange-100 text-orange-900 dark:bg-orange-500/20 dark:text-orange-200',
  },
  {
    name: 'Laravel Go',
    description:
      'Add a module to your Laravel Go app. It includes HTML sign-in forms and JSON endpoints for a standalone frontend.',
    docs: '/go',
    installation: '/go/installation',
    installLabel: 'Go installation',
    registry: 'pkg.go.dev',
    registryUrl: site.goPackage,
    repository: site.goRepository,
    mark: 'Go',
    accent:
      'bg-cyan-100 text-cyan-900 dark:bg-cyan-500/20 dark:text-cyan-200',
  },
]

export default async function HomePage() {
  const stats = await getProjectStats()

  return (
    <main id="main-content">
      <Hero />

      <section
        className="mx-auto max-w-[76rem] px-5 py-12 sm:px-8 sm:py-16"
        aria-labelledby="packages"
      >
        <h2
          id="packages"
          className="font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white"
        >
          Choose your Laravel stack
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {stacks.map((stack) => (
            <article
              key={stack.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`rounded-lg px-2.5 py-1 font-mono text-sm font-semibold ${stack.accent}`}
                >
                  {stack.mark}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-tight text-slate-950 dark:text-white">
                  {stack.name}
                </h3>
              </div>
              <p className="mt-4 grow text-base leading-7 text-slate-600 dark:text-slate-300">
                {stack.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link
                  href={stack.docs}
                  className="text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-current dark:text-white dark:decoration-slate-600"
                >
                  {stack.name} docs
                </Link>
                <Link
                  href={stack.installation}
                  className="text-slate-600 underline decoration-slate-300 underline-offset-4 hover:decoration-current dark:text-slate-300 dark:decoration-slate-600"
                >
                  {stack.installLabel}
                </Link>
                <a
                  href={stack.registryUrl}
                  className="text-slate-600 underline decoration-slate-300 underline-offset-4 hover:decoration-current dark:text-slate-300 dark:decoration-slate-600"
                >
                  {stack.registry}
                </a>
                <a
                  href={stack.repository}
                  aria-label={`${stack.name} on GitHub`}
                  className="text-slate-600 underline decoration-slate-300 underline-offset-4 hover:decoration-current dark:text-slate-300 dark:decoration-slate-600"
                >
                  GitHub
                </a>
              </div>
              {stack.mark === 'PHP' && <HeroStats stats={stats} />}
            </article>
          ))}
        </div>
      </section>

      <section
        className="border-y border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950"
        aria-labelledby="sign-in-flows"
      >
        <div className="mx-auto max-w-[76rem] px-5 py-12 sm:px-8 sm:py-16">
          <h2
            id="sign-in-flows"
            className="font-display text-3xl font-semibold tracking-tight text-slate-950 dark:text-white"
          >
            Two ways to sign in
          </h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-10">
            {[
              {
                title: 'Magic links',
                slug: 'magic-links',
                description:
                  'Users open an emailed link to sign in. Rust asks for confirmation in a different browser, and Go asks for confirmation every time.',
              },
              {
                title: 'Login codes',
                slug: 'login-codes',
                description:
                  'Users enter a short code from their inbox. It works when they read email on one device and sign in on another.',
              },
            ].map((flow) => (
              <article
                key={flow.slug}
                className="border-t border-slate-300 pt-4 dark:border-slate-700"
              >
                <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                  {flow.title}
                </h3>
                <p className="mt-2 text-base leading-7 text-slate-600 dark:text-slate-300">
                  {flow.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
                  <Link
                    href={`/php/${flow.slug}`}
                    className="text-violet-800 underline decoration-violet-300 underline-offset-4 hover:decoration-current dark:text-violet-300"
                  >
                    PHP guide
                    <span className="sr-only">
                      {' '}
                      for {flow.title.toLowerCase()}
                    </span>
                  </Link>
                  <Link
                    href={`/rust/${flow.slug}`}
                    className="text-orange-900 underline decoration-orange-300 underline-offset-4 hover:decoration-current dark:text-orange-300"
                  >
                    Rust guide
                    <span className="sr-only">
                      {' '}
                      for {flow.title.toLowerCase()}
                    </span>
                  </Link>
                  <Link
                    href={`/go/${flow.slug}`}
                    className="text-cyan-900 underline decoration-cyan-300 underline-offset-4 hover:decoration-current dark:text-cyan-300"
                  >
                    Go guide
                    <span className="sr-only">
                      {' '}
                      for {flow.title.toLowerCase()}
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[76rem] flex-wrap items-center justify-between gap-4 px-5 py-7 sm:px-8">
        <Link href="/" aria-label="Laravel Passwordless home">
          <Logo className="text-slate-900 dark:text-white" />
        </Link>
        <a
          href={site.repository}
          className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
        >
          PHP source on GitHub
        </a>
      </footer>
    </main>
  )
}
