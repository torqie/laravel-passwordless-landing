---
title: Configuration
nextjs:
  metadata:
    description: Environment settings and defaults for Laravel Rust Passwordless.
---

Set these variables in your app’s environment. You can also override the corresponding fields on `PasswordlessConfig` in `with_config`.

| Environment variable | Default | Effect |
| --- | --- | --- |
| `PASSWORDLESS_INERTIA` | `false` | Render Inertia pages when the crate feature and host middleware are enabled |
| `PASSWORDLESS_MAGIC_LINKS` | `true` | Enable the magic-link routes |
| `PASSWORDLESS_LOGIN_CODES` | `true` | Enable the login-code routes |
| `PASSWORDLESS_TTL` | `15` | Credential lifetime in minutes, from 1 to 60 |
| `PASSWORDLESS_CODE_LENGTH` | `6` | Code length, from 6 to 32 |
| `PASSWORDLESS_CODE_CHARSET` | `0123456789` | Unique ASCII letters and digits with at least one million possible codes at the configured length |
| `PASSWORDLESS_RATE_LIMIT_SEND` | `5` | Requests per email and flow per minute, with a separate IP budget of four times this value |
| `PASSWORDLESS_RATE_LIMIT_VERIFY` | `5` | Code attempts per email per lifetime window, with a separate IP budget of four times this value |
| `PASSWORDLESS_REMEMBER` | `false` | Request Laravel’s remember cookie at sign-in |
| `PASSWORDLESS_REDIRECT_AFTER_LOGIN` | `/dashboard` | Local path after successful login |
| `PASSWORDLESS_REDIRECT_INVALID` | `/login` | Local path for an invalid magic link |
| `PASSWORDLESS_ROUTE_PREFIX` | `auth` | Route prefix with no leading or trailing slash |

## Enable only login codes

```dotenv
PASSWORDLESS_MAGIC_LINKS=false
PASSWORDLESS_LOGIN_CODES=true
PASSWORDLESS_ROUTE_PREFIX=sign-in
```

The code request form in this example is at `/sign-in/code`.
