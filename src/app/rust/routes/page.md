---
title: Routes
nextjs:
  metadata:
    description: Request, confirmation, and verification routes for Laravel Rust Passwordless.
---

The provider registers these routes in Laravel’s web group. The prefix defaults to `auth`, and the forms use Laravel’s CSRF middleware.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/auth/magic-link` | Show the link request form |
| POST | `/auth/magic-link` | Send a sign-in link |
| GET | `/auth/magic-link/sent` | Show the generic delivery message |
| GET | `/auth/magic-link/{token}` | Sign in the requesting browser or show confirmation |
| POST | `/auth/magic-link/{token}` | Redeem the signed link |
| GET | `/auth/code` | Show the code request form |
| POST | `/auth/code` | Send a sign-in code |
| GET | `/auth/code/verify` | Show the verification form |
| POST | `/auth/code/verify` | Verify the code |

Set `PASSWORDLESS_ROUTE_PREFIX` to change the prefix. Disable either flow with `PASSWORDLESS_MAGIC_LINKS` or `PASSWORDLESS_LOGIN_CODES` to omit its routes. See [configuration](/rust/configuration) for valid values.
