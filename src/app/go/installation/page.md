---
title: Installation
nextjs:
  metadata:
    description: Install Laravel Go Passwordless, register an account resolver, configure email delivery, and run the migration.
---

## Add the module

From your Laravel Go app’s directory, install [Laravel Go Passwordless](https://pkg.go.dev/github.com/torqie/laravel-go-passwordless).

```bash
go get github.com/torqie/laravel-go-passwordless@v0.1.0
```

## Register the package and account resolver

In `bootstrap/app.go`, import the package and define your resolver. This example uses the starter kit’s `User` model, a numeric user ID, and a unique, lowercase email column.

```go
import (
    "context"
    "strconv"

    "app/models"
    passwordless "github.com/torqie/laravel-go-passwordless"
    laravel "go.laravel.com"
    "go.laravel.com/db"
    "go.laravel.com/model"
)

func resolvePasswordlessAccount(ctx context.Context, email string) (passwordless.Account[models.User], error) {
    user, err := model.Query[models.User]().WhereEq("email", email).First(ctx)
    if db.IsNotFound(err) {
        return passwordless.Account[models.User]{}, nil
    }
    if err != nil {
        return passwordless.Account[models.User]{}, err
    }
    return passwordless.Account[models.User]{
        User: &user,
        ID:   strconv.FormatInt(user.ID, 10),
    }, nil
}
```

Add this field to the `laravel.Options` returned by your app. If you already have a `Packages` list, append the new package to it.

```go
Packages: []laravel.Package{passwordless.New(resolvePasswordlessAccount)},
```

Keep `auth.Session[models.User]{}` in your web middleware and use the same model type in the resolver. Laravel’s session guard uses the model’s `Password` field for its session fingerprint. The resolver receives the lowercase email when issuing and redeeming credentials. Return a zero account and no error for an unknown or ineligible user.

## Configure the app and run migrations

Set `APP_URL` to the public backend origin, such as `https://app.example.com`. Set `APP_KEY` and configure a [Laravel mail transport](https://laravel.com/go/docs/mail) that can deliver to users. Run the app’s migrations to create the passwordless challenges table.

```bash
go mod tidy
laravel migrate
```

## Open a sign-in form

Use `/auth/magic-link` for [magic links](/go/magic-links) or `/auth/code` for [login codes](/go/login-codes). Both flows start a Laravel session and redirect to `/dashboard` by default. See [configuration](/go/configuration) to change the redirect or route prefix.
