---
title: Login codes
nextjs:
  metadata:
    description: Send, verify, and configure one-time Laravel Rust login codes.
---

## Request a code

Send users to `/auth/code`. The request form redirects to `/auth/code/verify` and pre-fills the submitted email. Eligible users receive a six-digit numeric code by default.

## Verify the code

The verify form accepts the email address and code. This works across devices because users can enter their email and code directly on the verification page. The application consumes a successful code and signs the user in through its session guard.

A new code replaces the previous code for the same account and address. Verification attempts count against a shared limit, and requesting another code does not reset the limit. Expired, used, and incorrect codes return the same validation message.

## Change the format

Configure the length and character set using `PASSWORDLESS_CODE_LENGTH` and `PASSWORDLESS_CODE_CHARSET`. The crate accepts unique ASCII letters and digits with at least one million possible codes at the configured length. See the [configuration reference](/rust/configuration).
