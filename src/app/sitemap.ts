import { type MetadataRoute } from 'next'

import { navigation } from '@/lib/navigation'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const docs = Object.values(navigation).flatMap((sections) =>
    sections.flatMap((section) => section.links.map(({ href }) => href)),
  )

  return ['/', ...docs].map((href) => ({
    url: new URL(href, site.url).toString(),
    changeFrequency: 'weekly',
    priority: href === '/' ? 1 : 0.8,
  }))
}
