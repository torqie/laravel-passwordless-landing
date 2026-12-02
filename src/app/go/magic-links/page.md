---
title: Magic links
nextjs:
  metadata:
    description: Send signed, single-use magic links with Laravel Go Passwordless.
---

## Request and confirm a link

Open `/auth/magic-link` and submit an email address. Eligible users receive a signed URL. The form shows the same delivery message for unknown addresses.

Open the link and enter the recipient’s email address to confirm. The confirmation form submits a POST with the session’s CSRF token. Opening or previewing the link leaves the credential available for confirmation, including when an email scanner checks it before the recipient opens it.

After successful confirmation, Laravel rotates the session and sends the user to the [configured redirect](/go/configuration).

## Expiration and resends

Links expire after 15 minutes by default. Requesting a fresh link replaces the previous one for that email address. A successful confirmation consumes the link.

```dotenv
PASSWORDLESS_MAGIC_LINKS=true
PASSWORDLESS_TTL=15
```

For a standalone frontend, enable the [JSON API](/go/json-api) and configure a frontend confirmation URL. The signed URL is passed in that URL’s fragment.
