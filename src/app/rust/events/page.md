---
title: Events
nextjs:
  metadata:
    description: Listen for Laravel Rust Passwordless mail and sign-in events.
---

Register Laravel events for the user type used by your session guard. Both event structs expose `user` and `method`. The method is either `PasswordlessMethod::MagicLink` or `PasswordlessMethod::LoginCode`.

| Event | When it fires |
| --- | --- |
| `ChallengeSent<User>` | Laravel’s mailer accepts a message sent by a built-in request handler |
| `UserAuthenticatedPasswordlessly<User>` | A handler redeems the credential and signs the user into the session |

The events carry the user and method. For an audit log, record the account identifier and flow. A mail acceptance event records that the transport accepted the message.
