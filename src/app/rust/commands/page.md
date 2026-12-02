---
title: Commands
nextjs:
  metadata:
    description: Purge expired sign-in credentials and rate-limit windows in Laravel Rust.
---

## Purge expired records

Run the command from the consuming Laravel Rust application.

```bash
cargo run -- passwordless:purge
```

It removes expired challenges and rate-limit windows and prints the total number of deleted rows. Redemption checks expiry every time, so running the purge is a storage maintenance step.

## Copy templates

Run `cargo run -- passwordless:install-views` to copy the MiniJinja pages and HTML emails, or `cargo run -- passwordless:install-inertia --framework react` to copy the [Inertia pages](/rust/inertia). Both commands skip existing files unless you pass `--force`.
