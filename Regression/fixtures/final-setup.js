const { expect, test: signupTest } = require('./signup');
const { FinalSetupPage } = require('../pages/final-setup.page');
const { LoginPage } = require('../pages/login.page');
const { OnboardingPage, urls } = require('../pages/onboarding.page');

const appOrigin = 'https://appdev1.recurpost.com';
const dedicatedAlias = /^abhinandan\+signup[a-z0-9]+@recurrpost\.com$/i;

function appRoute(path) {
  return url => url.origin === appOrigin && url.pathname.replace(/\/$/, '') === path;
}

async function signInToDashboard(page, { email, password }) {
  const login = new LoginPage(page);
  await login.open();
  try {
    await login.logIn(email, password);
    await page.waitForURL(appRoute('/dashboard'), {
      waitUntil: 'domcontentloaded',
      timeout: 20_000,
    });
  } catch {
    throw new Error('The Final Setup QA account did not reach the Appdev1 dashboard. Check its credentials and workspace.');
  } finally {
    if (await login.passwordInput.isVisible().catch(() => false)) await login.passwordInput.clear().catch(() => {});
  }
}

async function withFreshDashboard(browser, account, check) {
  const context = await browser.newContext({ baseURL: appOrigin, storageState: { cookies: [], origins: [] } });
  try {
    const setup = new FinalSetupPage(await context.newPage());
    await signInToDashboard(setup.page, account);
    await check(setup);
  } finally {
    await context.close();
  }
}

const test = signupTest.extend({
  setup: async ({ page }, use) => {
    await use(new FinalSetupPage(page));
  },
  freshSetup: async ({ page, newSignup, verifyEmail }, use, testInfo) => {
    testInfo.setTimeout(150_000);
    const { record, since, zoho } = newSignup;
    const onboarding = new OnboardingPage(page);
    await test.step('Verify the new QA account and reach onboarding', async () => {
      const { code } = await zoho.waitForVerificationCode(record.email, { since });
      await verifyEmail.submitReceivedCode(code);
      await expect(page).toHaveURL(urls.aboutYou);
      await expect(onboarding.aboutHeading).toBeVisible();
      await record.save('email verified; onboarding reached');
    });
    await use({ onboarding, record });
  },
  setupAccountState: ['PENDING', { option: true }],
  setupAccount: async ({ setupAccountState }, use) => {
    const prefix = `RECURPOST_APPDEV1_SETUP_${setupAccountState}`;
    const email = process.env[`${prefix}_EMAIL`];
    const password = process.env[`${prefix}_PASSWORD`] || process.env.RECURPOST_APPDEV1_SIGNUP_PASSWORD;
    test.skip(!email || !password, `Configure ${prefix}_EMAIL and a QA password in Regression/.env.`);
    if (!dedicatedAlias.test(email)) throw new Error('Use a dedicated Appdev1 signup QA alias for the Final Setup fixture.');
    const workspace = process.env[`${prefix}_WORKSPACE`] || 'My Workspace';
    await use({ email, password, workspace });
  },
  seededSetup: async ({ setup, setupAccount }, use) => {
    await test.step('Open the prepared QA workspace', async () => {
      await signInToDashboard(setup.page, setupAccount);
      await expect(setup.workspace(setupAccount.workspace)).toBeVisible();
    });
    await use(setup);
  },
});

module.exports = { appRoute, expect, test, withFreshDashboard };
