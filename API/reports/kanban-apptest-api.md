# Kanban agency API QA on Apptest

Run date: 2026-12-09  
Target: `https://apptest.recurpost.com`  
QA workspace: `Agency Kanban API QA 2026-12-09`

## Agency setup

- Created the QA workspace and attached all 13 default-workspace social accounts. Verified all 13 in the new workspace and still present in the default workspace.
- Invited three approved Apptest test accounts. All three memberships were active, with Writer, Publisher and QA Kanban Editor roles respectively. The Writer and Publisher roles were already attached to the owner's workflow stages.
- Created the separate QA Kanban Editor role and verified that the API reported exactly `create-posts` and `edit-others` permissions.
- Verified the Writer and QA Editor could read the selected QA board. The assigned Publisher's key returned JSON status 401 `invalid_credentials`. Completed the Publisher flow using the QA Editor test account with a temporary Publisher assignment, then restored and verified the original role.

## Workflow results

| Check | Result |
| --- | --- |
| Read board, card and workflow settings | PASS |
| Create and edit an idea as Writer, then convert it to a post in Writing | PASS |
| Edit the post, attach a social account and verify the internal comment in card activity | PASS |
| Send the post from Writing to Manager Review as Writer | PASS |
| Enforce request-changes permissions for the QA Editor | FAIL. The Editor lacked approval permission and was outside the Manager Review stage's assigned roles. The API returned success and the test card was found back in Writing. Review authorization enforcement in this action. |
| Request changes as Publisher and resubmit as Writer | PASS. Resubmission returned to Manager Review with zero scheduled items. |
| Create an unscheduled post directly, reassign to Writer, and manually move to Manager Review | PASS |
| Delete the separately generated disposable card | PASS. The card was absent from the board after deletion. |

The main fixture `API QA only 2026-12-09T07:21:31.682Z` remains in Manager Review, unscheduled. The disposable secondary fixture was deleted. The initial verification run with the permission mismatch exited nonzero. The follow-up authorized Publisher flow and disposable-card checks completed successfully.

## Endpoint coverage

Exercised 14 of 23 documented workflow endpoints: `workflow_board`, `workflow_card`, `workflow_idea_create`, `workflow_idea_edit`, `workflow_post_create`, `workflow_post_edit`, `workflow_card_move`, `workflow_card_advance`, `workflow_card_convert`, `workflow_card_reassign`, `workflow_card_request_changes`, `workflow_card_comment`, `workflow_card_delete`, and `workflow_settings_get`.

Nine endpoints remain pending. Client-review work requires an isolated client calendar and test recipient: `workflow_urgent`, `workflow_client_approve`, `workflow_client_reject`, and `workflow_client_comment`. Workflow and stage configuration requires a disposable owner because the settings apply across their workspaces: `workflow_settings_create`, `workflow_settings_update`, `workflow_settings_ideas`, `workflow_stage_save`, and `workflow_stage_delete`.

Contract: [RecurPost API endpoint catalog](https://developers.recurpost.com/data/endpoints.js?v=3.3.15).
