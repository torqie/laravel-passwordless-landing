---
title: Views
nextjs:
  metadata:
    description: Customize the Laravel Rust Passwordless MiniJinja views.
---

The crate embeds MiniJinja pages and HTML emails for both flows. Copy the defaults into `resources/views/vendor/passwordless/` for editing.

```bash
cargo run -- passwordless:install-views
```

The command skips existing files unless you pass `--force`. For React, Vue, or Svelte templates, see [Inertia](/rust/inertia).

| Template | Purpose |
| --- | --- |
| `layout.html` | Shared page layout |
| `magic-link.html` | Magic link request form |
| `magic-link-sent.html` | Generic delivery message |
| `magic-link-confirm.html` | Magic link confirmation |
| `login-code.html` | Code request form |
| `login-code-verify.html` | Code verification |
| `emails/magic-link.html` | HTML email with the link and its lifetime |
| `emails/login-code.html` | HTML email with the code and its lifetime |

## Keep the form contract

Use the supplied `action` value as the POST form’s destination and render `csrf_field()`. On the magic-link confirmation page, the destination includes the signed URL’s query string. The login-code verification form submits fields named `email` and `code` and receives an `email` value for prefill.
