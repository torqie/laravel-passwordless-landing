---
title: Installation
nextjs:
  metadata:
    description: Configure the Laravel Rust Passwordless crate and register its service provider.
---

## Add the crate

From your Laravel Rust app’s directory, install [Laravel Rust Passwordless from crates.io](https://crates.io/crates/laravel-rust-passwordless).

```bash
cargo add laravel-rust-passwordless
```

Keep your application’s Laravel Rust database driver enabled. The built-in views use MiniJinja, which Laravel Rust enables by default.

## Register the service provider

Add the provider to your existing application builder in `src/app.rs`. This example uses the starter kit’s `User` model and a unique, lowercase email column.

```rust
use crate::models::User;
use laravel::Application;
use laravel::model;
use laravel_rust_passwordless::PasswordlessServiceProvider;

Application::configure()
    .with_auth(|auth, _| {
        auth.session::<model::Users<User>>();
    })
    .with_providers(|providers| {
        providers.add(PasswordlessServiceProvider::new(|email| async move {
            User::query().filter(User::email.eq(email)).first().await
        }));
    })
```

If the app already registers a session guard, add just the provider. The user type returned by the resolver must match the guard’s user type. Laravel calls the resolver at issuance and redemption. Return the existing user eligible to sign in at the normalized email address.

## Configure the app and run migrations

Set `APP_URL` to the public HTTP(S) origin users open, such as `https://app.example.com`. For magic links, use an origin without a path or query. Set a shared `APP_KEY` and configure Laravel mail with a delivery transport.

Generate a key if the app needs one, then run the app’s migrations. The provider includes the passwordless challenge and rate-limit tables.

```bash
cargo run -- key:generate
cargo run -- migrate
```

## Open a sign-in form

Use `/auth/magic-link` for the email link flow or `/auth/code` for codes. The [routes reference](/rust/routes) lists the form actions and redemption endpoints. Set your post-login destination in [configuration](/rust/configuration).
