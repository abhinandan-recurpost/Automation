# RecurPost Staging Kanban exploratory QA

Tested on 9 December 2026 in **Kanban QA 2026-12-08** as the workspace Owner, using Chrome. Test Ideas remained unpublished.

## New findings

### KANBAN-EXP-01 — Keyboard users cannot open an Idea card from the board

1. Search for a single Idea, such as **QA renamed outside current search**.
2. From the search box, press **Tab** past Workflow and the two Add Idea controls.
3. Press **Enter** on the control inside the card.

Expected: The card title or a dedicated Open action receives keyboard focus and can open the Idea details.

Actual: The card's only tab stop is its assignee control, **Unassigned**. Enter leaves the details closed. Clicking the card with the mouse opens it.

[Keyboard focus on the card's assignee control](evidence/kanban-exploratory-card-keyboard-stop.png)

### KANBAN-EXP-02 — Escape leaves the New Idea and Idea details dialogs open

1. Select **Add Idea**.
2. Focus the title field and press **Escape**.

Expected: Escape dismisses the modal or displays a confirmation if there are unsaved changes.

Actual: The untouched modal stays open. This also occurred after entering a title and when pressing Escape in the details dialog for an existing Idea.

[New Idea after pressing Escape](evidence/kanban-exploratory-new-idea-escape.png) · [Idea details after pressing Escape](evidence/kanban-exploratory-idea-detail-escape.png)

### KANBAN-EXP-03 — Saving an empty Idea title reports success and restores the old title

1. Open an existing Idea.
2. Clear the title.
3. Click **Save changes**.

Expected: The app identifies the title as required and lets the user correct it.

Actual: The app displays **Card saved.** and restores the old title without explaining why the edit was rejected. The same result occurred with a whitespace-only title.

[Success message after clearing the title](evidence/kanban-exploratory-blank-title-success.png)

### KANBAN-EXP-04 — Idea details dialog has no accessible name

1. Open any Idea card from the board.
2. Inspect the details dialog in the browser's accessibility tree.

Expected: The modal exposes an accessible name such as **Idea details** or the title of the Idea.

Actual: The dialog has `aria-modal="true"` and a visible, editable title, but the title is never associated with the dialog. The dialog has neither `aria-label` nor `aria-labelledby`.

### KANBAN-EXP-05 — An invisible title creates a blank Idea card

1. Open **Add Idea**.
2. Paste three zero-width spaces (Unicode U+200B) as the title and enter a description to identify the fixture.
3. Save the Idea and reload the board.

Expected: The required title validation rejects a title made up entirely of invisible characters.

Actual: The app displays **Idea created.** and adds a card with no visible title. After reload, the card remains on the board and its title still consists of three zero-width spaces.

[Blank Idea card on the reloaded board](evidence/kanban-exploratory-invisible-title-created.png)

## Other exploratory checks

- Double-clicking the create action saved one Idea. The board still showed one matching card after reload.
- A whitespace-only title kept the New Idea dialog open.
- With an exact search active, creating a matching Idea populated the result. Renaming the Idea so it no longer matched removed it from the results, and searching for the new title returned it.
- Applying a label filter and an incompatible search returned zero cards. Clearing the search restored the label-filtered result, and **Clear all** restored the board.
- On the fully loaded board, Tab stayed inside the New Idea dialog and wrapped from Save to the first control.
- A draft entered before the initial card load completed was still in the New Idea dialog once all cards appeared.
