import { type SearchOptions } from 'flexsearch'

import { type Edition } from '@/lib/navigation'

declare module '@/markdoc/search.mjs' {
  export type Result = {
    url: string
    title: string
    pageTitle?: string
  }

  export function search(
    query: string,
    options?: SearchOptions,
    edition?: Edition,
  ): Array<Result>
}
