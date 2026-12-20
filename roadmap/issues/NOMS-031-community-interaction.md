# NOMS-031: Recipe discussions and moderation

**Status:** 🟡 In Progress

**Related:** [Recipe visibility](NOMS-008-recipe-crud.md), [public Search](NOMS-012-recipe-search.md), [notifications](NOMS-032-notifications.md)

Cooks can discuss a recipe across versions. Moderators can investigate reports,
act on content and accounts, and review earlier decisions.

## Implemented on main through `512805d`

- Visitors can read discussions on public recipes. Signed-in members can
  comment, nest replies and like recipes and comments. Recipe cards show like
  and comment counts. A comment records the recipe version at posting time.
  Deleting a comment with replies leaves a placeholder for the thread.
- Members can report comments, replies and recipes. Moderators can review
  evidence, open cases, hide content, reverse comment decisions and restore
  recipes.
- The admin dashboard includes user, recipe and comment search. Moderators can
  inspect profiles, collections, recipes and discussions. They can restrict
  commenting, publishing or account access temporarily or permanently and
  lift restrictions with a reason.

## Cooking attempts

**I made this** starts a top-level thread on a public recipe. A cook can share
a note and up to five photos, select the version they cooked and share another
attempt later. The current version is selected by default. Text edits keep
the original photos and version. Replies remain ordinary comments.

The discussion filters count visible top-level threads. Recipe cards count
visible comments (including replies) and cooking attempts separately. The
**Made this** grid and list link back to the same threads. Readers can open
photos and sort threads by newest or most liked without signing in.

Comment restrictions and moderation apply to attempts. Hidden or deleted
attempts disappear from the gallery and counts. A placeholder in the full
discussion preserves access to replies. Each moderation case retains photo
references independently of the original comment for the life of the case.

Apply `migrations/schema.sql` before deploying. Tests use the matching
`recipe-comments.sql` and `comment-reports.sql` fragments.

## Unified moderation history

The read-only history at `/admin/history` combines existing review and
restriction records. The **Moderation history** tab on an admin user profile
shows actions affecting that member. Moderators can follow a case link to
inspect evidence and decisions in the existing review tools.

### Acceptance checks

- Guests and ordinary members see a 404. The server checks moderator access
  on each history request.
- Filter by moderator, affected member, action and inclusive UTC dates.
  Accept exact usernames or account IDs. Preserve filters on reload.
- Show newest actions first. Page through equal timestamps without duplicates
  or omissions. Several reports on one comment must not multiply its actions.
- Show who took each action, when and why, where recorded. Keep the original
  decision visible alongside any reversal, restoration or early lift.
- Attribute a case to the author in its evidence, including when the source
  content is gone. Show unavailable identities without exposing a reporter.

History follows existing retention rules. Deleted records cannot be reconstructed.
Account links use current usernames. Member reports and automatic restriction
expirations are outside the moderator activity log.

## User reporting

A signed-in member can report another member from their public profile. The
form asks for a category and details. Categories cover harassment, impersonation,
spam, inappropriate profile content and other concerns. Only one report per
reporter and member can be pending at a time. A changed profile requires a
refresh before submission.

Moderators can review pending and resolved cases at `/admin/moderation/users`.
They can compare the original profile with the current one and open recipes,
collections, comments, moderation history and the existing restriction controls.
Moderators cannot see reports or decisions about their own accounts, including
in history. They cannot decide reports they filed. Upholding or dismissing a report
requires a reason and adds a history entry. Applying a restriction requires a
separate explicit action.

Account deletion removes the links to deleted accounts. Reports retain the
public username, display name, bio and avatar as evidence, including after a
decision. When only reports reference a managed avatar, cleanup keeps the
public crop and deletes the uncropped original and thumbnail. Third-party avatar
URLs can change or expire. Reports exclude private account fields and login data.

Apply the updated `migrations/schema.sql` before deploying. The isolated test
schema uses the matching `migrations/user-reports.sql` fragment.

## Deferred and separate work

Standalone posts are deferred. Recipe view counts are out of scope. Automated
review and reporting collections remain possible follow-ups.
[NOMS-032](NOMS-032-notifications.md) tracks in-app and optional email notifications.
