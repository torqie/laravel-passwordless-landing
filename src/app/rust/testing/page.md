---
title: Testing
nextjs:
  metadata:
    description: Run Laravel Rust Passwordless integration tests with SQLite and fake email.
---

## Run the crate’s tests

From the crate checkout, run the integration suite.

```bash
cargo test --locked
```

The tests boot a Laravel app with a SQLite database, session guard, provider migrations, and fake mail. They cover successful sign-in, invalid and expired credentials, replay, concurrent code redemption, throttling, and route configuration.

## Test your app’s integration

Use your app’s user model and account resolver in a Laravel integration test. Use the fake mail transport to retrieve the issued link or code, redeem it through the registered web endpoint, and assert that the Laravel session belongs to the expected user.
