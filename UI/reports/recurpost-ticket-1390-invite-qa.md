# RecurPost staging — Ticket #1390 QA

Run date: 2026-12-09 (Asia/Kolkata)

## Scope

Validate that a workspace-team invitation email's **Join Now** link on
`appdev1.recurpost.com` opens the specific invitation acceptance screen rather
than the dashboard.

## Result

**BLOCKED — no browser cases were executed.**

The required safe-test inputs were not present in the session environment.
No invitation URL was opened, no authentication was attempted, and no
irreversible invitation action was performed.

### Retry (2026-12-09)

A second prerequisite check found no `RECURPOST_INVITE_*` environment values.
The repository test plan describes the required flow but contains neither a
valid invitation link nor dedicated invite-user credentials. The cases remain
blocked; no browser navigation was attempted.

| Case | Status | Evidence |
| --- | --- | --- |
| INVITE-01 — Logged-out entry | BLOCKED | Invitation URL unavailable |
| INVITE-02 — Existing invited user | BLOCKED | Invitation URL and existing-user QA credentials unavailable |
| INVITE-03 — Login redirect | BLOCKED | Invitation URL and existing-user QA credentials unavailable |
| INVITE-04 — New-user signup redirect | BLOCKED | Invitation URL and new-user QA credentials unavailable |
| INVITE-05 — Desktop responsiveness | BLOCKED | No safe redirect flow could be started |
| INVITE-06 — Mobile responsiveness | BLOCKED | No safe redirect flow could be started |

## Inputs required to continue

- `RECURPOST_INVITE_URL`: newly issued, valid staging invitation link.
- `RECURPOST_INVITE_EXISTING_EMAIL`
- `RECURPOST_INVITE_EXISTING_PASSWORD`
- `RECURPOST_INVITE_NEW_EMAIL` and `RECURPOST_INVITE_NEW_PASSWORD` (needed only
  for INVITE-04).

Passwords, cookies, and invitation tokens are intentionally not included in
this report.

## Planned evidence on rerun

For each isolated browser context: redacted initial/auth redirect URLs, final
route path, visible heading/action, and a screenshot. The run will stop before
any Accept, Join, or Confirm action.
