const { randomUUID } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { expect, test: base } = require('@playwright/test');
const { ForgotPasswordPage } = require('../../../pages/forgot-password.page');
const { LoginPage } = require('../../../pages/login.page');
const { ResetPasswordPage } = require('../../../pages/reset-password.page');
const { ZohoMail } = require('../../../utils/zoho-mail');

const test = base.extend({
  forgot: async ({ page }, use) => {
    const forgot = new ForgotPasswordPage(page);
    await forgot.open();
    await expect(page).toHaveURL('/forgot-password/');
    await use(forgot);
  },
});

test.use({ headless: false, trace: 'off', screenshot: 'off', video: 'off' });

test('FORGOT-01 opens the reset request form from sign-in', async ({ page }) => {
  const login = new LoginPage(page);
  const forgot = new ForgotPasswordPage(page);
  await login.open();
  await login.forgotPasswordLink.click();
  await expect(page).toHaveURL('/forgot-password/');
  await expect(forgot.heading).toBeVisible();
  await expect(forgot.instructions).toBeVisible();
  await expect(forgot.emailInput).toBeEditable();
  await expect(forgot.submitButton).toBeEnabled();
});

const invalidEmails = [
  ['FORGOT-02 blocks an empty email', '', 'valueMissing'],
  ['FORGOT-03 blocks an invalid email format', 'bad-email', 'typeMismatch'],
];

for (const [title, email, validation] of invalidEmails) {
  test(title, async ({ page, forgot }) => {
    const requests = [];
    page.on('request', request => {
      if (request.method() === 'POST' && new URL(request.url()).origin === 'https://appdev1.recurpost.com') {
        requests.push(request.method());
      }
    });
    await forgot.requestReset(email);
    expect(await forgot.emailInput.evaluate((input, key) => input.validity[key], validation)).toBe(true);
    await expect(forgot.confirmation).toBeHidden();
    await expect(page).toHaveURL('/forgot-password/');
    expect(requests).toHaveLength(0);
  });
}

test('FORGOT-04 shows feedback for an unregistered QA alias', async ({ page, forgot }) => {
  const alias = `abhinandan+unknownreset${randomUUID().replaceAll('-', '')}@recurrpost.com`;
  await forgot.requestReset(alias);
  await expect(forgot.unknownAccount).toBeVisible({ timeout: 15_000 });
  await expect(page).toHaveURL('/forgot-password/');
});

test('FORGOT-05 offers signup and the RecurPost homepage', async ({ page, forgot }) => {
  await expect(forgot.logoLink).toHaveAttribute('href', 'https://recurpost.com/');
  await forgot.signupLink.click();
  await expect(page).toHaveURL('/signup/');
});

test('FORGOT-06 FORGOT-07 FORGOT-08 FORGOT-09 FORGOT-10 FORGOT-11 FORGOT-12 resets a dedicated QA account', async ({ browser, page, forgot, baseURL }) => {
  test.setTimeout(240_000);
  const zohoKeys = ['ZOHO_ACCOUNTS_URL', 'ZOHO_MAIL_URL', 'ZOHO_MAIL_ACCOUNT_ID', 'ZOHO_CLIENT_ID', 'ZOHO_CLIENT_SECRET', 'ZOHO_REFRESH_TOKEN'];
  test.skip(zohoKeys.some(key => !process.env[key]), 'Configure Zoho credentials in Regression/.env.');

  const recordsPath = join(__dirname, '..', '..', '..', 'creds', 'signup-users.json');
  const accounts = JSON.parse(readFileSync(recordsPath, 'utf8'));
  const account = accounts.find(user => user.environment === 'appdev1' && user.emailVerified &&
    /^abhinandan\+signup[a-z0-9]+@recurrpost\.com$/i.test(user.email));
  test.skip(!account, 'Record a verified dedicated Appdev1 signup account in creds/signup-users.json.');

  const zoho = new ZohoMail();
  const reset = new ResetPasswordPage(page);
  const password = 'Qa7!' + randomUUID().replaceAll('-', '').slice(0, 14);
  const requestedAt = Date.now();
  try {
    await test.step('FORGOT-06 request a reset email for the dedicated account', async () => {
      await forgot.requestReset(account.email);
      await expect(forgot.confirmation).toBeVisible({ timeout: 15_000 });
      await expect(forgot.cooldown).toBeVisible();
      await expect(forgot.submitButton).toBeDisabled();
    });

    const initial = await test.step('FORGOT-07 match the first Zoho reset email to the account', () =>
      zoho.waitForPasswordReset(account.email, { since: requestedAt }));

    const resent = await test.step('FORGOT-08 wait for cooldown and match a new reset email', async () => {
      await expect(forgot.submitButton).toBeEnabled({ timeout: 45_000 });
      const resentAt = Date.now();
      await forgot.requestReset(account.email);
      await expect(forgot.confirmation).toBeVisible({ timeout: 15_000 });
      return zoho.waitForPasswordReset(account.email, { since: resentAt, afterMessageId: initial.messageId });
    });

    await test.step('FORGOT-09 open the new email link and check the reset form', async () => {
      await reset.open(resent.url);
      await expect(reset.heading).toBeVisible();
      await expect(reset.newPassword).toHaveAttribute('type', 'password');
      await expect(reset.confirmation).toHaveAttribute('type', 'password');
      await expect(reset.updateButton).toBeVisible();
    });

    await test.step('FORGOT-10 validate blank fields and a weak password', async () => {
      await reset.updateButton.click();
      await expect(reset.confirmationRequired).toBeVisible();
      await reset.fill('lowercase1!', 'lowercase1!');
      await expect(reset.rule('1 uppercase')).toHaveClass(/\buncheck\b/);
    });

    await test.step('FORGOT-11 reject mismatched passwords', async () => {
      await reset.fill('DummyQA9!', 'DifferentQA9!');
      await reset.updateButton.click();
      await expect(reset.mismatch).toBeVisible();
    });

    await test.step('FORGOT-12 update the password and sign in from a fresh context', async () => {
      await reset.update(password);
      const context = await browser.newContext({ baseURL });
      const loginPage = await context.newPage();
      const login = new LoginPage(loginPage);
      try {
        await login.open();
        await login.logIn(account.email, password);
        await loginPage.waitForURL(url => url.origin === 'https://appdev1.recurpost.com' &&
          /^\/(dashboard|select-workspace|onboarding-config-account)\/?$/.test(url.pathname), { timeout: 25_000 });
      } catch {
        throw new Error('The account did not reach an authenticated Appdev1 page with the new password.');
      } finally {
        if (await login.passwordInput.isVisible().catch(() => false)) await login.passwordInput.clear().catch(() => {});
        await context.close();
      }
    });
  } finally {
    await reset.clear().catch(() => {});
    await page.goto('about:blank').catch(() => {});
  }
});
