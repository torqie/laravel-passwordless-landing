import { Prism } from 'prism-react-renderer'

// The prismjs grammars register on the global Prism instance.
;(globalThis as unknown as { Prism: typeof Prism }).Prism = Prism

require('prismjs/components/prism-markup-templating')
require('prismjs/components/prism-php')
require('prismjs/components/prism-rust')
require('prismjs/components/prism-go')
require('prismjs/components/prism-toml')
require('prismjs/components/prism-bash')
require('prismjs/components/prism-ini')
require('prismjs/components/prism-json')
require('prismjs/components/prism-diff')

// Aliases for the fence languages used across the docs.
Prism.languages.dotenv = Prism.languages.ini
Prism.languages.env = Prism.languages.ini
Prism.languages.blade = Prism.languages.markup
Prism.languages.vue = Prism.languages.markup
Prism.languages.svelte = Prism.languages.markup

export { Prism }
