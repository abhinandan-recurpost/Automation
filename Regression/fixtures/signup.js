const { expect, test: base } = require('@playwright/test');
const { SignupPage } = require('../pages/signup.page');
const { VerifyEmailPage } = require('../pages/verify-email.page');
const { ZohoMail } = require('../utils/zoho-mail');
const { createSignupRecord } = require('../utils/signup-accounts');

const formData = {
  name: 'Signup QA',
  email: 'qa@example.test',
  phone: '2025550147',
  password: 'Qa12345!',
};

const zohoKeys = [
  'ZOHO_ACCOUNTS_URL', 'ZOHO_MAIL_URL', 'ZOHO_MAIL_ACCOUNT_ID',
  'ZOHO_CLIENT_ID', 'ZOHO_CLIENT_SECRET', 'ZOHO_REFRESH_TOKEN',
];

const test = base.extend({
  signup: async ({ page }, use) => {
    const signup = new SignupPage(page);
    await signup.open();
    await expect(page).toHaveURL('/signup/');
    try {
      await use(signup);
    } finally {
      await signup.clearPassword().catch(() => {});
    }
  },
  verifyEmail: async ({ page }, use) => {
    const verification = new VerifyEmailPage(page);
    try {
      await use(verification);
    } finally {
      await verification.clearCode().catch(() => {});
    }
  },
  newSignup: async ({ page, signup, verifyEmail }, use, testInfo) => {
    testInfo.setTimeout(90_000);
    const password = process.env.RECURPOST_APPDEV1_SIGNUP_PASSWORD;
    test.skip(!password || zohoKeys.some(key => !process.env[key]), 'Configure Appdev1 signup and Zoho credentials in Regression/.env.');

    const record = await createSignupRecord();
    const since = Date.now();
    await test.step('Submit a fresh alias and open email verification', async () => {
      await signup.submitLive({ ...formData, email: record.email, password });
      await expect(page).toHaveURL('/verify-email');
      await expect(verifyEmail.heading).toBeVisible();
      await expect(verifyEmail.recipient(record.email)).toBeVisible();
    });
    await record.save('email verification pending');
    await use({ record, since, zoho: new ZohoMail() });
  },
});

module.exports = { expect, formData, test };
