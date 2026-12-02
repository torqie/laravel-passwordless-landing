---
title: Magic links
nextjs:
  metadata:
    description: Send and redeem signed, time-limited Laravel Rust magic links.
---

## Request a link

Send users to `/auth/magic-link`. The form submits the email address to the same path and redirects to a generic confirmation page. If the resolver returns an eligible user, Laravel emails a signed URL.

## Open the link

In the browser session that requested the link, opening it signs the user in and redirects them to the configured destination. A different browser or a link generated through the programmatic API opens a confirmation form. The link stays available until the user confirms, so an email scanner can preview it. HEAD and browser prefetch requests also leave the link intact.

Magic links expire after 15 minutes by default. A resend replaces the previous link for the same account and address. Invalid and expired links redirect to `PASSWORDLESS_REDIRECT_INVALID`.

## Set the public origin

Set `APP_URL` to the origin recipients actually open, including the scheme. Configure Laravel’s trusted proxies if HTTPS terminates upstream. If your mail transport rewrites recipient links, make sure the original signed URL reaches the application. See [security](/rust/security) for deployment details.
