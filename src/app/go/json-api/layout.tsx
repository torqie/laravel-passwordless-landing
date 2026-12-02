import { docsMetadata } from '@/lib/docs-metadata'

export const metadata = docsMetadata('json-api', 'go')

export default function DocsPageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
