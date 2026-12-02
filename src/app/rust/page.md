---
title: Getting started
nextjs:
  metadata:
    title: Passwordless authentication for Laravel Rust
    description: Add emailed magic links and one-time login codes to a Laravel Rust application.
---

Laravel Rust Passwordless adds email sign-in to an existing Laravel Rust app. It uses your app’s session guard and a user lookup you supply. Enable magic links, login codes, or both. {% .lead %}

{% quick-links %}
{% quick-link title="Installation" icon="installation" href="/rust/installation" description="Add the crate, register its service provider, and run the migrations." /%}
{% quick-link title="Magic links" icon="lightbulb" href="/rust/magic-links" description="Email a signed link that users confirm in their browser." /%}
{% quick-link title="Login codes" icon="plugins" href="/rust/login-codes" description="Email a short code users can enter on a different device." /%}
{% quick-link title="Configuration" icon="theming" href="/rust/configuration" description="Set time limits, enable flows, and choose redirect paths." /%}
{% /quick-links %}

## Quick start

Install [Laravel Rust Passwordless from crates.io](https://crates.io/crates/laravel-rust-passwordless) in your Laravel Rust app. The [source and releases are on GitHub](https://github.com/torqie/laravel-rust-passwordless).

```bash
cargo add laravel-rust-passwordless
```

Follow the [installation guide](/rust/installation) to register the service provider with your user lookup, configure mail, and run the migrations.

Start your app and open `/auth/magic-link` or `/auth/code` while signed out. Submit the email address of an existing user. Open the emailed link in the browser that requested it, or enter the emailed code in the verification form. Both flows sign in through your app's session guard.

## What the crate includes

- Web routes and MiniJinja forms for both flows, with optional [Inertia templates](/rust/inertia) for React, Vue, and Svelte.
- Single-use credentials, expiry, and database-backed rate limits.
- Email delivery through Laravel’s configured mailer.
- A programmatic API and typed events for application code.
- A purge command for expired records.

## Requirements

Use Rust 1.99 or newer and Laravel Rust 0.1.4 or a compatible release. Your app needs a session guard, a database connection, and a configured mail transport. The included pages use MiniJinja.

The Rust crate signs in existing users. For the PHP package’s Blade templates and sign-up hooks, see the [PHP docs](/php).
