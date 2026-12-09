# Team Invite #1390 Test Plan

## Application Overview

The invitation-email **Join Now** link must lead the recipient to the specific workspace invitation acceptance experience. Authentication may be required, but it must not discard the invitation token or end at the dashboard.

## Test Scenarios

### 1. Isolated invitation entry and authentication

**Seed:** Each scenario starts with a new browser context and `RECURPOST_INVITE_URL`; no cookies or storage may carry across cases.

#### 1.1. logged-out-invitation-entry

**File:** `tests/invites/logged-out-invitation-entry.spec.cjs`

**Steps:**

1. Open the supplied invitation URL in a fresh logged-out desktop browser.
   - expect: The final route is not the dashboard.
   - expect: The invitation context is present directly or is retained while auth is requested.
2. Inspect the final visible page.
   - expect: It identifies the invitation or offers an explicit next auth action.

#### 1.2. existing-user-direct-entry

**File:** `tests/invites/existing-user-direct-entry.spec.cjs`

**Steps:**

1. In a fresh context, authenticate with the existing invited QA account.
2. Open the supplied invitation URL.
   - expect: The specific invitation acceptance page opens.
   - expect: The dashboard and generic Members page do not become the final destination.

#### 1.3. provisioned-new-user-login-redirect

**File:** `tests/invites/provisioned-new-user-login-redirect.spec.cjs`

**Steps:**

1. Open the invitation URL while logged out in a fresh context.
2. Authenticate using the email and password supplied with the invitation email.
   - expect: Authentication returns to the same specific invitation.
   - expect: The route or page state retains invitation context.

#### 1.4. invite-token-authentication-journey

**File:** `tests/invites/invite-token-authentication-journey.spec.cjs`

**Steps:**

1. Open the invitation URL in a fresh logged-out context.
2. Complete login using the credentials supplied with the invitation email.
   - expect: The invitation token survives the authentication journey.
   - expect: The redirect opens the correct workspace/team invitation, not the dashboard or a generic workspace page.

#### 1.5. unregistered-invitee-provisioned-login

**File:** `tests/invites/unregistered-invitee-provisioned-login.spec.cjs`

**Steps:**

1. Invite an email address not previously registered with RecurPost; use only a dedicated QA address.
2. Retrieve the credentials supplied with that invitation and use the email's login button in a fresh browser context.
   - expect: The user is shown the specific invitation acceptance page before membership is accepted.
   - expect: The workspace is not switched and the dashboard is not opened until the user explicitly accepts the invitation.

### 2. Device coverage

#### 2.1. desktop-invitation-route

**File:** `tests/invites/desktop-invitation-route.spec.cjs`

**Steps:**

1. Run the safest authenticated invitation check in a fresh desktop context.
   - expect: The invitation acceptance page is visible and usable.

#### 2.2. mobile-invitation-route

**File:** `tests/invites/mobile-invitation-route.spec.cjs`

**Steps:**

1. Run the equivalent check in a fresh mobile context.
   - expect: The invitation acceptance page remains usable and does not redirect to the dashboard.

## Out of Scope

- Clicking a final invitation acceptance control.
- Sending, revoking, or expiring invitations.
- Workspace/member administration.
- Production accounts or environments.

## Execution Record

| Case | Status | Evidence |
| --- | --- | --- |
| INVITE-01 / TC-01 — Logged-out entry | Passed | User-reported result; no additional execution performed in this session. |
| INVITE-02 / TC-02 — Existing invited user | Passed | User-reported result; no additional execution performed in this session. |
| INVITE-03 / TC-03 — New invited-user login redirect | Updated | New users receive email and password with the invitation; validate login redirect, not signup. |
| INVITE-04 / TC-04 — Invite token through authentication | Passed | User-reported result; no additional execution performed in this session. |
| INVITE-05 / TC-05 — Desktop responsiveness | Passed | User-reported result; no additional execution performed in this session. |
| INVITE-06 / TC-06 — Mobile responsiveness | Passed | User-reported result; no additional execution performed in this session. |
| INVITE-07 / TC-07 — Unregistered invitee provisioned login | Failed | User-reported result: the email supplies credentials; logging in automatically accepts the invite, switches workspace, and redirects to the dashboard instead of showing the invitation acceptance page. |
