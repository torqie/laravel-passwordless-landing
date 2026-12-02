---
title: JSON API
nextjs:
  metadata:
    description: Use the Laravel Go Passwordless JSON endpoints and session cookies from a standalone frontend.
---

Enable API-only mode to use your own frontend. Set the confirmation page URL when magic links are enabled.

```dotenv
PASSWORDLESS_API_ONLY=true
PASSWORDLESS_FRONTEND_CALLBACK_URL=https://frontend.example.com/sign-in/confirm
```

## Endpoints

| Request | Result |
| --- | --- |
| `GET /auth/csrf` | `200` and a JSON object with the session’s `token` |
| `POST /auth/code` with `email` | `202` |
| `POST /auth/code/verify` with `email` and `code` | `204` and a signed-in session |
| `POST /auth/magic-link` with `email` | `202` |
| `POST` to the signed URL with `email` | `204` and a signed-in session |

The emailed callback URL carries the signed backend URL in the `passwordless` fragment parameter. Submit the recipient’s email to that signed backend URL.

## Sessions and CSRF

Send `Accept: application/json` and include the session cookie with each request. Use the token from `GET /auth/csrf` in the `X-CSRF-TOKEN` header on POST requests. Retrieve a fresh token after sign-in.

If the frontend and backend use different origins, configure credentialed CORS for the specific frontend origin and set the session cookie attributes to fit your deployment. The [existing React, Vue, and Svelte adapters](https://github.com/torqie/laravel-passwordless/tree/main/frontend#readme) handle the endpoint calls and session cookies.
