# RecurPost Kanban QA

The repository includes the [Playwright CLI skill](.agents/skills/playwright-cli/SKILL.md), [Staging test results and manual cases](reports/recurpost-kanban-qa.md), [test code](tests/kanban.spec.cjs), and synthetic PNG and MP4 fixtures in `recurpost-qa-fixtures`.

Run `npm ci` and `npx playwright install chromium`. If Google Chrome is already installed, set `PLAYWRIGHT_CHANNEL=chrome` to use it.

Set `RECURPOST_OWNER_EMAIL`, `RECURPOST_OWNER_PASSWORD`, `RECURPOST_PUBLISHER_EMAIL`, and `RECURPOST_PUBLISHER_PASSWORD` in your shell or CI secret store. Run `npm test`. The tests use RecurPost Staging and default to the existing `Kanban QA 2026-12-08` workspace. Set `RECURPOST_QA_WORKSPACE` to select another dedicated QA workspace. The Owner and Publisher must already belong to it.

The two review-card checks expect the existing `QA video upload reproduction` fixture in Manager Review. The concurrent-edit test creates a uniquely named unpublished Idea and leaves it available for inspection. The regression assertions check expected behavior and can fail while the documented bugs are present.
