import { docsMetadata } from '@/lib/docs-metadata'

export const metadata = docsMetadata('configuration', 'go')

export default function DocsPageLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
