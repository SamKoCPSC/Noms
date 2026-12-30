# NOMS-032: In-app and email notifications

**Status:** ✅ Done (PR #239, PR #247, PR #253, and Email PR 2: in-app bell dropdown, `/notifications` inbox, `/settings/notifications`, welcome/community/achievement/unfamiliar sign-in/moderation/app-update alerts, transactional Resend/log email outbox worker, account deletion confirmation email, signed one-click unsubscribe, and `/admin/newsletters` opt-in broadcasts; follower alerts will wire in automatically if following is added later)

## Scope

Notify a cook when another member forks one of their recipes, comments on one
of their recipes, or starts following them. Provide alerts in Noms and by email
as each underlying community action becomes available.

Send the new account holder a welcome notice when their Noms account is created.
Alert the account holder when a successful sign-in comes from an unfamiliar
approximate location. Offer Noms newsletters as an opt-in email subscription.

Give members notification settings in their account. Let them choose in-app
and email delivery independently for each community event and manage their
newsletter subscription. Explain which account and security notices they will
receive. Decide which of those notices are optional before implementation.

## Acceptance

- When another member forks or comments on a cook’s recipe, the recipe owner
  can see what happened in Noms and receive the corresponding email.
- When a member follows a cook, the cook can identify the new follower from
  the in-app alert and email.
- Opening an alert respects the current visibility of the linked recipe or profile.
- Creating an account triggers one welcome notice. Signing back in to an existing
  account does not trigger another.
- A sign-in from a location classified as unfamiliar triggers an alert with the
  sign-in time, approximate location when available, and guidance if the user
  does not recognize the activity. A routine session refresh does not trigger it.
- A member can opt in to newsletter email and unsubscribe from either an email
  or account settings. Both routes update the same preference for future sends.
- Community preferences persist across sign-ins. Turning off email for recipe
  comments still allows in-app comment alerts if enabled, and leaves newsletter
  and security delivery independent.

Before implementation, define how to recognize an unfamiliar location, including
the first sign-in, VPN use, and cases where a location cannot be determined.

Related work includes [recipe forks](NOMS-010-versioning-drafts-branching.md)
and [community comments](NOMS-031-community-interaction.md).
