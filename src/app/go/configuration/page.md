---
title: Configuration
nextjs:
  metadata:
    description: Configure the route prefix, credential lifetime, rate limits, and redirects for Laravel Go Passwordless.
---

Set these environment variables in the host Laravel Go app.

| Variable | Default | Effect |
| --- | --- | --- |
| `PASSWORDLESS_ROUTE_PREFIX` | `auth` | Base path for sign-in routes |
| `PASSWORDLESS_MAGIC_LINKS` | `true` | Enable magic links |
| `PASSWORDLESS_LOGIN_CODES` | `true` | Enable login codes |
| `PASSWORDLESS_TTL` | `15` | Credential lifetime in minutes, from 1 to 60 |
| `PASSWORDLESS_CODE_LENGTH` | `6` | Code length, from 6 to 12 digits |
| `PASSWORDLESS_RATE_LIMIT_SEND` | `5` | Send requests per email and method per minute |
| `PASSWORDLESS_RATE_LIMIT_VERIFY` | `5` | Verification attempts per email and method per credential lifetime |
| `PASSWORDLESS_REMEMBER` | `false` | Request a remember cookie from the session guard |
| `PASSWORDLESS_REDIRECT_AFTER_LOGIN` | `/dashboard` | Local path after an HTML sign-in |
| `PASSWORDLESS_API_ONLY` | `false` | Disable the built-in HTML pages |
| `PASSWORDLESS_FRONTEND_CALLBACK_URL` | | Required when API-only mode and magic links are enabled |

## Rate limits and credentials

Each method has a separate IP budget four times its per-email limit. Use a shared cache across replicas and configure trusted proxies so Laravel resolves client IPs correctly.

Credentials are stored as keyed digests tied to the account ID. Rotating `APP_KEY` invalidates outstanding credentials. Keep login codes and token-bearing URLs out of application and proxy logs.

## Remove expired credentials

Run the package’s command from the host app or call `passwordless.PurgeExpired(ctx)` in application code.

```bash
laravel passwordless:purge
```
