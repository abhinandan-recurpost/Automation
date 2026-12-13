const { expect, test: base } = require('@playwright/test');
const { LoginPage } = require('../../../pages/login.page');

const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await expect(page).toHaveURL('/signin');
    await use(loginPage);
  },
});

const sampleEmail = 'example@example.com';
const samplePassword = 'PlaywrightExampleOnly!';

test('LOGIN-01 renders the Appdev1 login page', async ({ loginPage }) => {
  await expect(loginPage.logo).toBeVisible();
  await expect(loginPage.featureHeading).toBeVisible();
  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.passwordToggle).toBeVisible();
  await expect(loginPage.forgotPasswordLink).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
  await expect(loginPage.signUpLink).toBeVisible();
});

test('LOGIN-02 logs in to Appdev1 with valid QA credentials', async ({ page, loginPage }) => {
  const email = process.env.RECURPOST_APPDEV1_EMAIL;
  const password = process.env.RECURPOST_APPDEV1_PASSWORD;

  if (!email || !password) {
    test.skip(true, 'Set RECURPOST_APPDEV1_EMAIL and RECURPOST_APPDEV1_PASSWORD in Regression/.env or the environment.');
    return;
  }

  const loginOrigin = new URL(page.url()).origin;
  await loginPage.logIn(email, password);

  await expect(page).toHaveURL(
    (url) => url.origin === loginOrigin && /^\/(dashboard|select-workspace)\/?$/.test(url.pathname),
    { timeout: 20_000 },
  );
});

test('LOGIN-03 rejects a wrong password for the QA account', async ({ page, loginPage }) => {
  const email = process.env.RECURPOST_APPDEV1_EMAIL;
  test.skip(!email, 'Set RECURPOST_APPDEV1_EMAIL in Regression/.env or the environment.');

  await loginPage.logIn(email, samplePassword);

  await expect(loginPage.authenticationError).toBeVisible();
  await expect(page).toHaveURL('/signin');
});

test('LOGIN-04 rejects an invalid email format', async ({ page, loginPage }) => {
  await loginPage.logIn('qa-example', samplePassword);

  await expect(loginPage.emailValidation).toBeVisible();
  await expect(page).toHaveURL('/signin');
});

test('LOGIN-05 requires an email', async ({ page, loginPage }) => {
  await loginPage.logIn('', samplePassword);

  await expect(loginPage.emailValidation).toBeVisible();
  await expect(page).toHaveURL('/signin');
});

test('LOGIN-06 requires a password', async ({ page, loginPage }) => {
  await loginPage.logIn(sampleEmail, '');

  await expect(loginPage.passwordValidation).toBeVisible();
  await expect(page).toHaveURL('/signin');
});

test('LOGIN-07 validates both empty fields', async ({ page, loginPage }) => {
  await loginPage.loginButton.click();

  await expect(loginPage.emailValidation).toBeVisible();
  await expect(loginPage.passwordValidation).toBeVisible();
  await expect(page).toHaveURL('/signin');
});

test('LOGIN-08 shows and hides the password without changing its value', async ({ loginPage }) => {
  await loginPage.passwordInput.fill(samplePassword);
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');

  await loginPage.passwordToggle.click();
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
  await expect(loginPage.passwordInput).toHaveValue(samplePassword);

  await loginPage.passwordToggle.click();
  await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  await expect(loginPage.passwordInput).toHaveValue(samplePassword);
});

test('LOGIN-09 opens the forgot password page', async ({ page, loginPage }) => {
  await loginPage.forgotPasswordLink.click();
  await expect(page).toHaveURL('/forgot-password/');
});

test('LOGIN-10 opens the sign-up page', async ({ page, loginPage }) => {
  await loginPage.signUpLink.click();
  await expect(page).toHaveURL('/signup/');
});

test('LOGIN-11 opens the RecurPost homepage from the logo', async ({ page, loginPage }) => {
  await loginPage.logoLink.click();
  await expect(page).toHaveURL('https://recurpost.com/');
});
