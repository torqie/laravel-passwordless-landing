import fs from 'node:fs'
import path from 'node:path'

import { type Metadata } from 'next'
import yaml from 'js-yaml'

import { type Edition } from '@/lib/navigation'
import { site } from '@/lib/site'

type Frontmatter = {
  title?: string
  nextjs?: { metadata?: Metadata }
}

/**
 * `@markdoc/next.js` cannot export `metadata` from a .md page under the App
 * Router — Next rejects it as a client-component export — so each docs segment
 * gets a passthrough layout that reads its own page's frontmatter instead.
 * Without this every page inherits the site title and description verbatim.
 */
export function docsMetadata(slug = '', edition: Edition = 'php'): Metadata {
  let source = fs.readFileSync(
    path.join(process.cwd(), 'src/app', edition, slug, 'page.md'),
    'utf8',
  )

  let match = /^---\n([\s\S]*?)\n---/.exec(source)
  let frontmatter = (match ? yaml.load(match[1]) : {}) as Frontmatter
  let metadata = frontmatter.nextjs?.metadata ?? {}
  let title =
    typeof metadata.title === 'string' ? metadata.title : frontmatter.title
  const label = edition === 'php' ? 'PHP' : 'Rust'
  const editionTitle = title ? `${title} · ${label}` : `${label} docs`
  const url = slug ? `/${edition}/${slug}` : `/${edition}`
  let description = metadata.description ?? site.description

  // Social cards inherit wholesale from the root layout, so a page that only
  // sets `title` would still share the home page's card. Derive them here.
  let shared = {
    title: `${editionTitle} - ${site.name}`,
    description,
  }

  return {
    ...metadata,
    title: { absolute: shared.title },
    description,
    alternates: { canonical: url, ...metadata.alternates },
    openGraph: { ...shared, url, ...metadata.openGraph },
    twitter: { ...shared, ...metadata.twitter },
  }
}
