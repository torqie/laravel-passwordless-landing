# Laravel Passwordless — documentation site

Shared landing page and documentation for the Laravel PHP, Rust, and Go passwordless packages.

Built on the [Tailwind Plus **Syntax**](https://tailwindcss.com/plus/templates/syntax) template — Next.js, Tailwind CSS, and Markdoc, with FlexSearch for the search index.

## Running it

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js.

```bash
npm run build   # production build
npm run lint    # eslint
```

## Where things live

| Path | What |
| ---- | ---- |
| `src/app/page.tsx` | Shared landing page and links to each package |
| `src/app/php/` | PHP docs |
| `src/app/rust/` | Rust docs |
| `src/app/go/` | Go docs |
| `src/lib/navigation.ts` | Sidebar links and matching topics for the language switcher |
| `src/components/Hero.tsx` | Landing page hero and interactive installation examples |

To add a page, create `src/app/<edition>/<slug>/page.md` with `title` frontmatter, add a metadata layout matching the neighboring pages, and add the route to `navigation.ts`. Next.js permanently redirects the original `/docs/*` URLs to `/php/*`. Markdoc pages support `{% callout %}`, `{% quick-links %}` / `{% quick-link %}`, and `{% figure %}`.

## Licence

The Syntax template is commercial software from Tailwind Labs, used here under the
Tailwind Plus licence — see [LICENSE.md](./LICENSE.md).
