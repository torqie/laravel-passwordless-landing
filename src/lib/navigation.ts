export const editions = {
  php: { label: 'PHP', docs: '/php' },
  rust: { label: 'Rust', docs: '/rust' },
} as const

export type Edition = keyof typeof editions

const phpNavigation = [
  {
    title: 'Introduction',
    links: [
      { title: 'Getting started', href: '/php' },
      { title: 'Installation', href: '/php/installation' },
      { title: 'How it works', href: '/php/how-it-works' },
    ],
  },
  {
    title: 'The two flows',
    links: [
      { title: 'Magic links', href: '/php/magic-links' },
      { title: 'Login codes', href: '/php/login-codes' },
      { title: 'Routes', href: '/php/routes' },
    ],
  },
  {
    title: 'Frontend',
    links: [
      { title: 'Blade views', href: '/php/views' },
      { title: 'Inertia', href: '/php/inertia' },
    ],
  },
  {
    title: 'Configuration',
    links: [{ title: 'Config reference', href: '/php/configuration' }],
  },
  {
    title: 'Extending',
    links: [
      { title: 'Fluent API', href: '/php/fluent-api' },
      { title: 'Events', href: '/php/events' },
      { title: 'Swapping actions', href: '/php/custom-actions' },
      { title: 'Passwordless sign-up', href: '/php/passwordless-sign-up' },
    ],
  },
  {
    title: 'Operations',
    links: [
      { title: 'Security', href: '/php/security' },
      { title: 'Artisan commands', href: '/php/commands' },
      { title: 'Testing', href: '/php/testing' },
      { title: 'Upgrading', href: '/php/upgrading' },
    ],
  },
]

const rustNavigation = [
  {
    title: 'Introduction',
    links: [
      { title: 'Getting started', href: '/rust' },
      { title: 'Installation', href: '/rust/installation' },
    ],
  },
  {
    title: 'Sign-in flows',
    links: [
      { title: 'Magic links', href: '/rust/magic-links' },
      { title: 'Login codes', href: '/rust/login-codes' },
      { title: 'Routes', href: '/rust/routes' },
    ],
  },
  {
    title: 'Customization',
    links: [
      { title: 'Configuration', href: '/rust/configuration' },
      { title: 'Views', href: '/rust/views' },
      { title: 'Inertia', href: '/rust/inertia' },
      { title: 'Programmatic API', href: '/rust/api' },
      { title: 'Events', href: '/rust/events' },
    ],
  },
  {
    title: 'Operations',
    links: [
      { title: 'Security', href: '/rust/security' },
      { title: 'Commands', href: '/rust/commands' },
      { title: 'Testing', href: '/rust/testing' },
    ],
  },
]

export const navigation = { php: phpNavigation, rust: rustNavigation }

export function getEdition(pathname: string): Edition | undefined {
  if (pathname === editions.rust.docs || pathname.startsWith('/rust/')) {
    return 'rust'
  }
  if (pathname === editions.php.docs || pathname.startsWith('/php/')) {
    return 'php'
  }
}

export function getEditionHref(pathname: string, target: Edition) {
  const current = getEdition(pathname)
  if (!current) return editions[target].docs
  if (current === target) return pathname

  let slug = pathname.slice(editions[current].docs.length)
  if (current === 'php' && slug === '/fluent-api') slug = '/api'
  if (current === 'rust' && slug === '/api') slug = '/fluent-api'

  const equivalent = editions[target].docs + slug
  return navigation[target].some(({ links }) =>
    links.some(({ href }) => href === equivalent),
  )
    ? equivalent
    : editions[target].docs
}
