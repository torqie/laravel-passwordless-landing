---
title: Inertia
nextjs:
  metadata:
    description: Install Laravel Rust Passwordless Inertia v3 templates for React, Vue, or Svelte.
---

Use the bundled Inertia v3 pages in an app that already has Laravel's Inertia middleware and a configured frontend adapter.

## Enable Inertia

Enable the `inertia` feature when adding the crate or updating your existing dependency.

```bash
cargo add laravel-rust-passwordless --features inertia
```

## Copy the pages

Run the command for your adapter. It accepts `react`, `vue`, or `svelte`.

```bash
cargo run -- passwordless:install-inertia --framework react
```

The pages go in `resources/js/pages/Auth/`. Your frontend page resolver must load components from this directory. Keep the five file names so they match the component names returned by the package.

| Component | Screen |
| --- | --- |
| `Auth/MagicLinkRequest` | Request a magic link |
| `Auth/MagicLinkSent` | Check your email |
| `Auth/MagicLinkConfirm` | Confirm a signed link |
| `Auth/LoginCodeRequest` | Request an email code |
| `Auth/LoginCodeVerify` | Enter the email and code |

Set `PASSWORDLESS_INERTIA=true` in your app, then rebuild its frontend assets. The package passes the form action and, on the code verification screen, the prefilled email. The Inertia form handles validation feedback and disables submission while the request runs. Each template can be edited in your app. The installer skips existing files unless you pass `--force`.
