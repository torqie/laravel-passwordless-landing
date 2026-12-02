---
title: Programmatic API
nextjs:
  metadata:
    description: Generate credentials directly from Laravel Rust application code.
---

Use the generator functions from trusted application code to issue a credential for an existing user. Run the functions in a Laravel application context. Pass the email address the configured resolver uses for the user.

```rust
use laravel_rust_passwordless::{login_code, magic_link};

let link = magic_link::generate_for(&user, &email).await?;
let code = login_code::generate_for(&user, &email).await?;
```

## Deliver the credential

The generators return the raw credential and leave delivery to your app. Apply authorization and rate limits at the entry point that calls them. Generated credentials go through the same redemption routes as those sent by the built-in forms. Magic-link generation requires the flow to be enabled and checks that the generated URL matches the configured application origin.

## Remove expired records

Call `laravel_rust_passwordless::purge_expired().await?` to remove expired credentials and rate-limit windows. It returns the total number of removed records.
