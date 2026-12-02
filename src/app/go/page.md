---
title: Getting started
nextjs:
  metadata:
    title: Passwordless authentication for Laravel Go
    description: Add signed magic links and one-time email codes to a Laravel Go application.
---

Laravel Go Passwordless adds email sign-in to your Laravel Go app. It uses your app’s session guard and a user lookup you provide. Enable magic links, login codes, or both. {% .lead %}

{% quick-links %}
{% quick-link title="Installation" icon="installation" href="/go/installation" description="Add the module, register it with Laravel, and run the migration." /%}
{% quick-link title="Magic links" icon="lightbulb" href="/go/magic-links" description="Send a signed link that users confirm in their browser." /%}
{% quick-link title="Login codes" icon="plugins" href="/go/login-codes" description="Send a one-time code users can enter on any device." /%}
{% quick-link title="JSON API" icon="theming" href="/go/json-api" description="Connect a standalone React, Vue, or Svelte frontend." /%}
{% /quick-links %}

## Quick start

Add the module from your Laravel Go app’s directory.

```bash
go get github.com/torqie/laravel-go-passwordless@v0.1.0
```

Follow the [installation guide](/go/installation) to register your account resolver, configure mail, and run the migration. Open `/auth/magic-link` or `/auth/code` and submit the email address of an existing user.

Find the [source and releases on GitHub](https://github.com/torqie/laravel-go-passwordless) or browse the [Go package documentation](https://pkg.go.dev/github.com/torqie/laravel-go-passwordless).

## What the module includes

- HTML forms and email delivery through your app’s Laravel mailer.
- Expiring, single-use credentials with per-email and per-IP rate limits.
- Session and CSRF protection from Laravel’s web middleware.
- A [JSON API](/go/json-api) that works with the existing frontend adapters.
- A [purge command](/go/configuration#remove-expired-credentials) for expired challenges.

## Requirements

Use Go 1.27 or later with Laravel Go v0.1.0. The app needs a configured database, session guard, and mail transport.
