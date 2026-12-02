import { docsMetadata } from '@/lib/docs-metadata'

export const metadata = docsMetadata()

export default function DocumentationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
