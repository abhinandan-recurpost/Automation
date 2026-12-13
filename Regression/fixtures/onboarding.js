const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { LoginPage } = require('../pages/login.page');
const { OnboardingPage } = require('../pages/onboarding.page');
const { expect, test: signupTest } = require('./signup');

const signupAlias = /^abhinandan\+signup[a-z0-9]+@recurrpost\.com$/i;
const recordsPath = join(__dirname, '..', 'creds', 'signup-users.json');

function onboardingEmail() {
  if (process.env.RECURPOST_APPDEV1_ONBOARDING_EMAIL) return process.env.RECURPOST_APPDEV1_ONBOARDING_EMAIL;
  if (!existsSync(recordsPath)) return undefined;
  const records = JSON.parse(readFileSync(recordsPath, 'utf8'));
  return records.find(user => user.environment === 'appdev1' && user.emailVerified && signupAlias.test(user.email))?.email;
}

const test = signupTest.extend({
  onboarding: async ({ page }, use) => {
    const email = onboardingEmail();
    const password = process.env.RECURPOST_APPDEV1_ONBOARDING_PASSWORD || process.env.RECURPOST_APPDEV1_SIGNUP_PASSWORD;
    signupTest.skip(!email || !password, 'Configure a verified Appdev1 onboarding QA account in Regression/.env or creds/signup-users.json.');
    if (!signupAlias.test(email)) throw new Error('Use a dedicated Appdev1 signup QA alias for onboarding tests.');

    const login = new LoginPage(page);
    await signupTest.step('Sign in as the dedicated onboarding QA account', async () => {
      await login.open();
      await expect(page).toHaveURL('/signin');
      try {
        await login.logIn(email, password);
        await page.waitForURL(url => url.origin === 'https://appdev1.recurpost.com' &&
          /^\/(onboarding-[\w-]+|dashboard|select-workspace)\/?$/.test(url.pathname), { timeout: 20_000, waitUntil: 'domcontentloaded' });
      } catch {
        throw new Error('Could not sign in as the dedicated onboarding QA account. Check its current local password.');
      } finally {
        if (await login.passwordInput.isVisible().catch(() => false)) await login.passwordInput.clear().catch(() => {});
      }
    });

    const onboarding = new OnboardingPage(page);
    await onboarding.openAboutYou();
    await use(onboarding);
  },
});

module.exports = { expect, test };
