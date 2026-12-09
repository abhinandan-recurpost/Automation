const { randomUUID } = require('node:crypto');
const { test, expect } = require('@playwright/test');

const workspace = process.env.RECURPOST_QA_WORKSPACE || 'Kanban QA 2026-12-08';
const reviewFixture = 'QA video upload reproduction';

async function openBoard(page, role) {
  const email = process.env[`RECURPOST_${role}_EMAIL`];
  const password = process.env[`RECURPOST_${role}_PASSWORD`];
  test.skip(!email || !password, `Configure Staging credentials for ${role}.`);

  await page.goto('/signin', { waitUntil: 'domcontentloaded' });
  await page.getByPlaceholder('Email address').fill(email);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Log in', exact: true }).click();
  await page.waitForURL(/\/(dashboard|select-workspace)(?:[/?#]|$)/, {
    waitUntil: 'domcontentloaded',
  });

  const workspaceLabel = page.getByText(workspace, { exact: true }).filter({ visible: true });
  if (new URL(page.url()).pathname === '/select-workspace') {
    await workspaceLabel.click();
  } else if (!(await workspaceLabel.count())) {
    await page.getByRole('link', { name: 'Switch workspace' }).click();
    await workspaceLabel.last().click();
  }
  await expect(workspaceLabel.first()).toBeVisible();

  const addIdea = page.locator('#wfb-btn-new-idea');
  if (!(await addIdea.isVisible())) {
    await page.goto('/dashboard#kanban', { waitUntil: 'domcontentloaded' });
    await page.reload({ waitUntil: 'domcontentloaded' });
  }
  await expect(addIdea).toBeVisible();
  await expect(workspaceLabel.first()).toBeVisible();
}

async function openCard(page, title) {
  await page.locator('.kb-card').filter({ has: page.getByText(title, { exact: true }) }).click();
  await expect(page.locator('#wfbd-title')).toHaveText(title);
}

test('KANBAN-01: unscheduled draft does not claim it is scheduled', async ({ page }) => {
  await openBoard(page, 'OWNER');
  await openCard(page, reviewFixture);
  await expect(page.getByText('No schedules yet.', { exact: true })).toBeVisible();
  await expect(page.getByText(/this post is scheduled without client review/i)
    .filter({ visible: true })).toHaveCount(0);
});

test('KANBAN-04: Request Changes identifies the selected post', async ({ page }) => {
  await openBoard(page, 'OWNER');
  await openCard(page, reviewFixture);
  await page.locator('#wfb-dlg-changes').click();
  await expect(page.getByRole('dialog', { name: 'Request changes' })).toContainText(reviewFixture);
});

for (const key of ['Enter', 'Space']) {
  test(`KANBAN-05: ${key} opens the Idea media picker`, async ({ page }) => {
    await openBoard(page, 'OWNER');
    await page.locator('#wfb-btn-new-idea').click();
    const upload = page.locator('#wfbc-media-zone');
    await upload.focus();
    await expect(upload).toBeFocused();
    await upload.press(key);
    await expect(page.getByText('Add Media', { exact: true }).filter({ visible: true }))
      .toBeVisible();
  });
}

test('KANBAN-07: saving a title preserves another user’s saved description', async ({ browser, page }) => {
  await openBoard(page, 'OWNER');

  const publisherContext = await browser.newContext({ baseURL: 'https://staging.recurpost.com' });
  try {
    const publisher = await publisherContext.newPage();
    await openBoard(publisher, 'PUBLISHER');

    const title = `QA concurrent edit ${randomUUID().slice(0, 8)}`;
    const updatedTitle = `${title} renamed`;
    const baseline = 'QA baseline description';
    const revised = 'QA owner revised this description';
    await page.locator('#wfb-btn-new-idea').click();
    await page.locator('#wfbc-title').fill(title);
    await page.locator('#wfbc-desc').fill(baseline);
    await page.locator('#wfbc-save').click();
    await expect(page.locator('#wfbc-title')).toBeHidden();
    await openCard(page, title);

    await publisher.reload({ waitUntil: 'domcontentloaded' });
    await openCard(publisher, title);
    await expect(publisher.locator('#wfbd-desc')).toHaveValue(baseline);

    await page.locator('#wfbd-desc').fill(revised);
    await page.locator('#wfbd-save').click();
    await expect(page.locator('#wfbd-title')).toBeHidden();
    await openCard(page, title);
    await expect(page.locator('#wfbd-desc')).toHaveValue(revised);

    await publisher.locator('#wfbd-title').fill(updatedTitle);
    await publisher.locator('#wfbd-save').click();
    await expect(publisher.locator('#wfbd-title')).toBeHidden();
    await page.reload({ waitUntil: 'domcontentloaded' });
    await openCard(page, updatedTitle);
    await expect(page.locator('#wfbd-desc')).toHaveValue(revised);
  } finally {
    await publisherContext.close();
  }
});
