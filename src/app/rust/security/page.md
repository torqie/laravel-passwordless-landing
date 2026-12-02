---
title: Security
nextjs:
  metadata:
    description: How Laravel Rust Passwordless handles storage, replay, limits, and session security.
---

## Credential storage and replay

The database stores a digest of each random magic-link token and a keyed digest of each login code. Both flows delete the matching live challenge before completing sign-in, so only one concurrent redemption can succeed. Issuing a new credential replaces the previous credential for the same account, email, and method.

## Request limits and sessions

Send and code-verification limits live in the database. Credential resends leave existing verification limits in effect. Unknown and ineligible email addresses receive the same send response as eligible addresses. Mail delivery runs inline, so eligible requests can take longer.

Laravel’s web group handles CSRF protection, and the authentication API rotates the session ID when the user signs in. A magic link can be redeemed immediately in the browser session that requested it. Other browser sessions use a confirmation POST. HEAD and browser prefetch requests leave the credential intact.

## Deployment settings

Use a shared `APP_KEY` and `APP_URL` across replicas. Rotating the application key invalidates outstanding credentials. Configure Laravel’s trusted proxies so it sees the public scheme and client IP. Keep credential URLs and code form bodies out of request logs.
