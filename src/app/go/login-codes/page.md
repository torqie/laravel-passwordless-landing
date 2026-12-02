---
title: Login codes
nextjs:
  metadata:
    description: Email and verify one-time numeric login codes with Laravel Go Passwordless.
---

## Request and enter a code

Open `/auth/code` and submit an email address. Eligible users receive a six-digit code by default. The request sends the browser to `/auth/code/verify`, where the user enters their email and code.

The user can read the code on a different device. Once Laravel verifies it, the app starts an authenticated session, consumes the code, and redirects the user.

## Expiration and resends

Codes expire after 15 minutes by default. Requesting another code replaces the old one and keeps the existing verification rate limit in effect. Set the code length from 6 to 12 digits.

```dotenv
PASSWORDLESS_LOGIN_CODES=true
PASSWORDLESS_CODE_LENGTH=6
PASSWORDLESS_TTL=15
```

See [configuration](/go/configuration) for rate limits or [JSON API](/go/json-api) to connect your own frontend.
