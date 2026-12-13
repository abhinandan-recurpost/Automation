const { appRoute, expect, test, withFreshDashboard } = require('../../../fixtures/final-setup');
const { urls } = require('../../../pages/onboarding.page');
const { personas } = require('../../../test-data/onboarding');

test.use({ trace: 'off', screenshot: 'off', video: 'off' });
test.describe.configure({ mode: 'default' });

const workspaceName = 'My Workspace';
const totalTasks = 5;
const bluesky = {
  handle: process.env.RECURPOST_APPDEV1_BLUESKY_HANDLE,
  appPassword: process.env.RECURPOST_APPDEV1_BLUESKY_APP_PASSWORD,
};

async function openConnectionStep(onboarding, persona) {
  await onboarding.continueToDiscovery(persona);
  await onboarding.chooseSource({ source: 'Searched on Google' });
  await onboarding.continueToConnect();
  await expect(onboarding.page).toHaveURL(appRoute(urls.connect));
}

async function expectWorkspaceConfirmation(setup) {
  await expect(setup.page).toHaveURL(appRoute(urls.success));
  await expect(setup.confirmation).toBeVisible();
  await expect(setup.page.getByText(workspaceName, { exact: true }).first()).toBeVisible();
}

async function finishOnboarding(setup, { onboarding, record }, persona, connectProfile) {
  await test.step(`Finish onboarding as ${persona.name}`, async () => {
    await openConnectionStep(onboarding, persona.name);
    if (persona.canSkip) {
      await expect(onboarding.connectionOptional).toBeVisible();
      await expect(onboarding.skip).toBeEnabled();
    } else {
      await expect(onboarding.connectionRequired).toBeVisible();
      await expect(onboarding.skip).toBeHidden();
      await expect(onboarding.finish).not.toBeEnabled();
    }
    if (connectProfile) {
      await onboarding.connectBluesky(bluesky);
      await expect(onboarding.finish).toBeEnabled();
      await onboarding.finish.click();
    } else {
      await onboarding.skip.click();
    }
    await expectWorkspaceConfirmation(setup);
    const profileState = connectProfile ? 'with a Bluesky profile' : 'without a social profile';
    await record.save(`email verified; workspace created for ${persona.name} ${profileState}`);
    if (connectProfile) await expect(setup.page.getByText('Bluesky', { exact: true }).first()).toBeVisible();
  });
}

async function continueToSetup(setup) {
  await setup.continueFromConfirmation.click();
  await setup.openChecklist();
}

async function expectDashboard(setup, workspace) {
  await expect(setup.page).toHaveURL(appRoute('/dashboard'));
  await expect(setup.workspace(workspace)).toBeVisible();
}

async function expectProgress(setup, expected) {
  await expect.poll(() => setup.progressCount(), { message: 'Setup checklist progress' }).toEqual(expected);
}

const tasks = [
  { id: 'SETUP-05', name: 'social', label: 'Add Social Account', route: '/manage-social-accounts' },
  { id: 'SETUP-06', name: 'library', label: 'Create a Library', route: '/contentlist' },
  { id: 'SETUP-07', name: 'post', label: 'Create your first post' },
];

async function openTask(setup, task, workspace) {
  await test.step(`Open ${task.label} from the checklist`, async () => {
    await setup.task(task.name).click();
    if (task.route) await expect(setup.page).toHaveURL(appRoute(task.route));
    if (task.name === 'social') {
      await expect(setup.socialHeading).toBeVisible();
      await expect(setup.addSocial).toBeVisible();
    } else if (task.name === 'library') {
      await expect(setup.libraryHeading).toBeVisible();
      await expect(setup.addLibrary).toBeVisible();
    } else {
      await expect(setup.composer).toBeVisible();
    }
    await expect(setup.workspace(workspace)).toBeVisible();
  });
}

const personaScenarios = personas.flatMap(persona => persona.canSkip
  ? [{ persona, connectProfile: false }, { persona, connectProfile: true }]
  : [{ persona, connectProfile: true }]);
const blueskyEnabled = process.env.RECURPOST_APPDEV1_SETUP_RUN_BLUESKY === '1' && bluesky.handle && bluesky.appPassword;

for (const { persona, connectProfile } of personaScenarios) {
  const profileState = connectProfile ? 'with a connected profile' : 'without a connected profile';
  const tags = ['@setup-personas', connectProfile ? '@setup-bluesky' : '@setup-fresh'];
  const pendingTasks = tasks.filter(task => task.name !== (connectProfile ? 'social' : 'post'));

  test.describe(`Final Setup for ${persona.name} ${profileState}`, { tag: tags }, () => {
    test.skip(connectProfile && !blueskyEnabled,
      'Connected onboarding uses the approved Bluesky profile. Enable it with RECURPOST_APPDEV1_SETUP_RUN_BLUESKY=1.');

    const entryCases = [`SETUP-0${connectProfile ? 2 : 1}`, ...(persona.canSkip ? [] : ['SETUP-03']), 'SETUP-04'].join(' ');
    test(`${entryCases} completes onboarding, checks setup destinations, and resumes`, async ({ browser, setup, freshSetup }) => {
      test.setTimeout(210_000);
      await finishOnboarding(setup, freshSetup, persona, connectProfile);
      await test.step('Open the new workspace and verify its checklist', async () => {
        await continueToSetup(setup);
        await expectDashboard(setup, workspaceName);
        for (const task of pendingTasks) await expect(setup.task(task.name)).toBeVisible();
        if (connectProfile) await expectProgress(setup, { complete: 2, total: totalTasks });
      });
      const progress = await setup.progressCount();

      await test.step('SETUP-09 skip the checklist and reopen it from Dashboard', async () => {
        await setup.skip.click();
        await expectDashboard(setup, workspaceName);
        await expect(setup.skip).toBeHidden();
        await setup.openChecklist();
        await expectProgress(setup, progress);
      });

      for (const task of pendingTasks) {
        await test.step(`${task.id} SETUP-08 verify destination and return without completing the task`, async () => {
          await openTask(setup, task, workspaceName);
          await setup.returnFromTask(task.name);
          await expectDashboard(setup, workspaceName);
          await expectProgress(setup, progress);
          await expect(setup.task(task.name)).toBeVisible();
        });
      }

      await test.step('SETUP-11 SETUP-12 verify progress after refresh and fresh login', async () => {
        await setup.page.reload({ waitUntil: 'domcontentloaded' });
        await expectDashboard(setup, workspaceName);
        await setup.openChecklist();
        await expectProgress(setup, progress);
        await setup.page.context().close();
        const account = {
          email: freshSetup.record.email,
          password: process.env.RECURPOST_APPDEV1_SIGNUP_PASSWORD,
        };
        await withFreshDashboard(browser, account, async reopened => {
          await expectDashboard(reopened, workspaceName);
          await reopened.openChecklist();
          await expectProgress(reopened, progress);
          for (const task of pendingTasks) await expect(reopened.task(task.name)).toBeVisible();
        });
      });
    });
  });
}

for (const task of tasks) {
  test.describe(`${task.label} from Final Setup`, { tag: '@setup-prepared' }, () => {
    test.use({ setupAccountState: task.name === 'post' ? 'PARTIAL' : 'PENDING' });

    test(`${task.id} opens the destination in the current workspace`, async ({ seededSetup: setup, setupAccount }) => {
      await setup.openChecklist();
      await openTask(setup, task, setupAccount.workspace);
    });

    test(`SETUP-08 returns from ${task.label} without completing it`, async ({ seededSetup: setup, setupAccount }) => {
      await setup.openChecklist();
      const progress = await setup.progressCount();
      await openTask(setup, task, setupAccount.workspace);
      await setup.returnFromTask(task.name);
      await expectDashboard(setup, setupAccount.workspace);
      await expectProgress(setup, progress);
      await expect(setup.task(task.name)).toBeVisible();
    });
  });
}

test.describe('Skipping a partially completed first-time setup', { tag: '@setup-prepared' }, () => {
  test.use({ setupAccountState: 'SKIP_PARTIAL' });

  test('SETUP-10 preserves progress when setup is skipped and reopened', async ({ seededSetup: setup, setupAccount }) => {
    await setup.openChecklist();
    await expectProgress(setup, { complete: 2, total: totalTasks });
    await expect(setup.task('post')).toBeVisible();
    await setup.skip.click();
    await expectDashboard(setup, setupAccount.workspace);
    await expect(setup.skip).toBeHidden();
    await setup.openChecklist();
    await expectProgress(setup, { complete: 2, total: totalTasks });
    await expect(setup.task('post')).toBeVisible();
  });
});

test.describe('Partially completed Final Setup', { tag: '@setup-prepared' }, () => {
  test.use({ setupAccountState: 'PARTIAL' });

  test('SETUP-11 preserves progress after leaving a task and refreshing', async ({ seededSetup: setup, setupAccount }) => {
    await setup.openChecklist();
    const progress = await setup.progressCount();
    const task = tasks.find(task => task.name === 'post');
    await openTask(setup, task, setupAccount.workspace);
    await setup.returnFromTask(task.name);
    await setup.page.reload({ waitUntil: 'domcontentloaded' });
    await expectDashboard(setup, setupAccount.workspace);
    await setup.openChecklist();
    await expectProgress(setup, progress);
    await expect(setup.task(task.name)).toBeVisible();
  });

  test('SETUP-12 resumes the same workspace and progress after a fresh login', async ({ browser, seededSetup: setup, setupAccount }) => {
    await setup.openChecklist();
    const progress = await setup.progressCount();
    await setup.page.context().close();
    await withFreshDashboard(browser, setupAccount, async reopened => {
      await expectDashboard(reopened, setupAccount.workspace);
      await reopened.openChecklist();
      await expectProgress(reopened, progress);
      await expect(reopened.task('post')).toBeVisible();
    });
  });

  test('SETUP-13 shows two completed tasks and the next available post task', async ({ seededSetup: setup }) => {
    await setup.openChecklist();
    await expectProgress(setup, { complete: 2, total: totalTasks });
    await expect(setup.task('post')).toBeVisible();
  });
});

test.describe('Completed Final Setup', { tag: '@setup-prepared' }, () => {
  test.use({ setupAccountState: 'COMPLETE' });

  test('SETUP-14 keeps all tasks complete after reload and fresh login', async ({ browser, seededSetup: setup, setupAccount }) => {
    const expectComplete = async current => {
      await expectDashboard(current, setupAccount.workspace);
      const finishedProgress = current.progress.filter({ hasText: /^5\s+of\s+5\s+tasks?\s+complete(?:d)?$/i });
      await expect(current.completed.or(finishedProgress).first()).toBeVisible();
      for (const task of tasks) await expect(current.task(task.name)).toBeHidden();
    };

    await expectComplete(setup);
    await setup.page.reload({ waitUntil: 'domcontentloaded' });
    await expectComplete(setup);
    await setup.page.context().close();
    await withFreshDashboard(browser, setupAccount, expectComplete);
  });
});
