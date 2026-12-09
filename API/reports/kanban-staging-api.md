# Kanban API QA on staging

Run date: 2026-12-09  
Target: `https://staging.recurpost.com`  
Contract: [RecurPost developer docs](https://developers.recurpost.com/) and its [endpoint catalog](https://developers.recurpost.com/data/endpoints.js?v=3.3.15)

The catalog lists 23 POST endpoints across Workflow Board and Workflow Settings. The staging run sent 3 requests without credentials. All 6 assertions passed, and Postman exited with code 0. Collection lint found 0 errors and 0 warnings.

| Endpoint under `/api/` | Unauthenticated staging result | Authenticated coverage |
| --- | --- | --- |
| `workflow_board` | PASS — HTTP 401 and JSON `token_required` | BLOCKED |
| `workflow_card` | PASS — HTTP 401 and JSON `token_required` | BLOCKED |
| `workflow_settings_get` | PASS — HTTP 401 and JSON `token_required` | BLOCKED |

The other 20 documented endpoints are pending authenticated testing:

- Ideas: `workflow_idea_create`, `workflow_idea_edit`
- Posts: `workflow_post_create`, `workflow_post_edit`
- Cards: `workflow_card_move`, `workflow_card_advance`, `workflow_card_convert`, `workflow_card_reassign`, `workflow_card_request_changes`, `workflow_card_comment`, `workflow_card_delete`, `workflow_urgent`
- Client review: `workflow_client_approve`, `workflow_client_reject`, `workflow_client_comment`
- Settings and stages: `workflow_settings_create`, `workflow_settings_update`, `workflow_settings_ideas`, `workflow_stage_save`, `workflow_stage_delete`

## Authenticated run attempt

The local staging API keys are now available. Authentication is blocked by a staging response error.

| Check | Observed result |
| --- | --- |
| `POST /api/user_login` with the primary staging account and documented JSON fields | HTTP 200 with an HTML body instead of a JSON token |
| `POST /api/user_login` with a second approved staging account | HTTP 200 with an HTML page containing “An uncaught Exception was encountered” |
| `POST /api/user_login` without credentials | HTTP 200 with JSON status 401 and `credentials_required` |
| `POST /api/workspace_list` with documented legacy Basic authentication | HTTP 200 with an HTML body instead of a JSON workspace list |
| `POST /api/workflow_board` without a token | HTTP 401 with JSON `token_required` |

The login contract calls for a JSON bearer token on successful authentication and a structured JSON error on rejection. The HTML reply prevents the harness from determining the credential result or entering the Kanban workflow. All 23 authenticated workflow cases remain blocked. Resume after staging API login is fixed or a valid staging bearer token is provisioned.

Full write coverage also requires disposable staging fixtures. Workflow settings apply to the owner's account across workspaces, so settings tests require a disposable owner. Client review needs a test client calendar and cards in the appropriate state.

## Agency workspace setup retest

Two approved staging accounts returned HTTP 200 and an HTML page identifying `mysqli_sql_exception` from `POST /api/user_login`. One call used the documented `api_key` field and the other used its legacy `pass_key` alias. Neither returned a token. Workspace creation and all subsequent authenticated setup and Kanban steps remain blocked.

| Setup step | Documented endpoints and verification |
| --- | --- |
| Create a staging QA workspace | `workspace_create`, then verify the new workspace with `workspace_details`. |
| Attach default-workspace social accounts | Resolve the default workspace with `workspace_list`, page through `social_account_list` where applicable, attach through `workspace_social_accounts_add` in batches of at most 50, and compare account IDs between the source and QA workspace. |
| Set up roles and invite test members | Read the permission keys with `role_permissions`. Create separate QA roles for Writer, Reviewer and Publisher, configure them through `role_set_permissions`, invite approved staging accounts with `workspace_invite`, and verify membership status and assignments with `workspace_members`. Use `workspace_member_update` for assignment changes. Roles are account-wide. |
| Run the Kanban flow | Check role-based board and card visibility, then verify a test card through writing and review stages, including a request-changes cycle and the publisher handoff. |

To rerun the unauthenticated checks from `API/`:

```powershell
postman collection run 'postman/collections/Kanban staging auth' --no-report-events --ignore-redirects --timeout-request 10000
```
