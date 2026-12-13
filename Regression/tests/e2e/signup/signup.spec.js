const { expect, formData, test } = require('../../../fixtures/signup');

const passwordRules = ['8-20 characters', '1 uppercase', '1 lowercase', '1 number', '1 symbol', 'No spaces'];

// Appdev1's live signup CAPTCHA failed in headless Chromium during exploration.
test.use({ headless: false, trace: 'off', screenshot: 'off', video: 'off' });

test('SIGNUP-01 renders the signup form', async ({ signup }) => {
  for (const control of [signup.heading, signup.name, signup.email, signup.phone, signup.country,
    signup.password, signup.passwordToggle, signup.submitButton]) {
    await expect(control).toBeVisible();
  }
  for (const rule of passwordRules) await expect(signup.rule(rule)).toBeVisible();
});

test('SIGNUP-02 validates missing required fields', async ({ page, signup }) => {
  const validations = [
    ['name', signup.nameValidation], ['email', signup.emailValidation],
    ['phone', signup.phoneRequired], ['password', signup.passwordRequired],
  ];
  await test.step('Check all fields blank', async () => {
    await signup.submit();
    for (const [, feedback] of validations) await expect(feedback).toBeVisible();
  });
  for (const [field, feedback] of validations) {
    await test.step(`Check missing ${field}`, async () => {
      await signup.open();
      await signup.fill({ ...formData, [field]: '' });
      await signup.submit();
      await expect(feedback).toBeVisible();
      await expect(page).toHaveURL('/signup/');
    });
  }
});

test('SIGNUP-03 rejects an invalid email format', async ({ page, signup }) => {
  await signup.fill({ ...formData, email: 'qa-example' });
  await signup.submit();
  await expect(signup.emailValidation).toBeVisible();
  await expect(page).toHaveURL('/signup/');
});

test('SIGNUP-04 rejects an invalid phone number', async ({ page, signup }) => {
  await signup.fill({ ...formData, phone: '123' });
  await signup.submit();
  await expect(signup.phoneValidation.or(signup.phoneRequired).first()).toBeVisible();
  await expect(page).toHaveURL('/signup/');
});

test('SIGNUP-05 changes the phone country code', async ({ signup }) => {
  await signup.selectUnitedStates();
  await expect(signup.country).toHaveAccessibleName('United States: +1');
  await expect(signup.phone).toBeEditable();
});

test('SIGNUP-06 enforces the password length boundaries', async ({ signup }) => {
  const length = signup.rule('8-20 characters');
  await signup.enterPassword('Qa1234!');
  await expect(length).toHaveClass(/\buncheck\b/);
  await signup.enterPassword(formData.password);
  await expect(length).not.toHaveClass(/\buncheck\b/);
  const maxPassword = formData.password + 'A'.repeat(12);
  await signup.enterPassword(maxPassword);
  await expect(length).not.toHaveClass(/\buncheck\b/);
  await signup.password.pressSequentially('B');
  await expect(signup.password).toHaveValue(maxPassword);
});

test('SIGNUP-07 rejects passwords missing a complexity rule', async ({ page, signup }) => {
  await signup.fill(formData);
  const variants = [
    ['1 uppercase', 'qa12345!'], ['1 lowercase', 'QA12345!'], ['1 number', 'Qabcdef!'],
    ['1 symbol', 'Qa123456'], ['No spaces', 'Qa1234 !'],
  ];
  for (const [rule, password] of variants) {
    await test.step(`Validate ${rule}`, async () => {
      await signup.enterPassword(password);
      await expect(signup.rule(rule)).toHaveClass(/\buncheck\b/);
      await signup.submit();
      await expect(signup.rule(rule)).toHaveClass(/\buncheck\b/);
      await expect(page).toHaveURL('/signup/');
    });
  }
});

test('SIGNUP-08 toggles password visibility without changing its value', async ({ signup }) => {
  await signup.enterPassword(formData.password);
  await expect(signup.password).toHaveAttribute('type', 'password');
  await signup.passwordToggle.click();
  await expect(signup.password).toHaveAttribute('type', 'text');
  await expect(signup.password).toHaveValue(formData.password);
  await signup.passwordToggle.click();
  await expect(signup.password).toHaveAttribute('type', 'password');
  await expect(signup.password).toHaveValue(formData.password);
});

test('SIGNUP-09 rejects an existing account email', async ({ page, signup }) => {
  test.setTimeout(60_000);
  const email = process.env.RECURPOST_APPDEV1_EMAIL;
  const password = process.env.RECURPOST_APPDEV1_SIGNUP_PASSWORD;
  test.skip(!email || !password, 'Configure the existing QA email and signup password in Regression/.env.');
  await signup.submitLive({ ...formData, email, password });
  await expect(signup.existingEmailError).toBeVisible({ timeout: 15_000 });
  await expect(page).toHaveURL('/signup/');
});

test('SIGNUP-11 opens login and RecurPost pages from signup links', async ({ page, signup }) => {
  test.setTimeout(60_000);
  await test.step('Open the Appdev1 sign-in page', async () => {
    await signup.loginLink.click();
    await expect(page).toHaveURL(url => url.origin === 'https://appdev1.recurpost.com' && /^\/signin\/?$/.test(url.pathname));
  });
  const destinations = [
    [signup.termsLink, 'https://recurpost.com/terms-and-conditions-of-use/'],
    [signup.privacyLink, 'https://recurpost.com/privacy-policy/'],
    [signup.logoLink, 'https://recurpost.com/'],
  ];
  for (const [link, url] of destinations) {
    await test.step(`Open ${new URL(url).pathname} from signup`, async () => {
      const expected = new URL(url);
      const matchesDestination = actual => actual.origin === expected.origin && actual.pathname === expected.pathname;
      await signup.open();
      if (await link.getAttribute('target') === '_blank') {
        const [popup] = await Promise.all([page.waitForEvent('popup'), link.click()]);
        try {
          await expect(popup).toHaveURL(matchesDestination);
        } finally {
          await popup.close();
        }
      } else {
        await link.click();
        await expect(page).toHaveURL(matchesDestination);
      }
    });
  }
});

test('SIGNUP-10 SIGNUP-12 SIGNUP-13 SIGNUP-14 SIGNUP-16 SIGNUP-17 SIGNUP-18 verifies a new user with a resent Zoho OTP', async ({ page, newSignup, verifyEmail }) => {
  test.setTimeout(210_000);
  const { record, since, zoho } = newSignup;
  await test.step('SIGNUP-16 confirm resend starts in cooldown', async () => {
    expect(await verifyEmail.canResend()).toBe(false);
  });

  const initial = await test.step('SIGNUP-12 read the matching Zoho verification email', () =>
    zoho.waitForVerificationCode(record.email, { since }));

  await test.step('SIGNUP-13 keep Verify disabled for empty and incomplete codes', async () => {
    await expect(verifyEmail.verifyButton).toBeDisabled();
    for (const code of ['1', '12', '123', '1234', '12345']) {
      await verifyEmail.enterCode(code);
      await expect(verifyEmail.verifyButton).toBeDisabled();
    }
  });
  await test.step('SIGNUP-14 reject a different six-digit code', async () => {
    const wrongCode = initial.code === '123456' ? '654321' : '123456';
    await verifyEmail.enterCode(wrongCode);
    await verifyEmail.verify();
    await expect(verifyEmail.codeError.first()).toBeVisible();
    await expect(page).toHaveURL('/verify-email');
  });

  await test.step('SIGNUP-16 wait for resend to become available', async () => {
    await expect.poll(() => verifyEmail.canResend(), { timeout: 70_000 }).toBe(true);
  });
  const replacement = await test.step('SIGNUP-17 request and read a new OTP for the same alias', async () => {
    const resendTime = Date.now();
    await verifyEmail.resend();
    return zoho.waitForVerificationCode(record.email, { since: resendTime, afterMessageId: initial.messageId });
  });
  await test.step('SIGNUP-18 verify the latest OTP and open onboarding', async () => {
    await verifyEmail.submitReceivedCode(replacement.code);
    await expect(page).toHaveURL('/onboarding-config-account', { timeout: 20_000 });
    await expect(verifyEmail.onboardingHeading).toBeVisible();
    await record.save('email verified; onboarding reached');
  });
});

test('SIGNUP-15 rejects an expired verification code', { tag: '@slow' }, async ({ page, newSignup, verifyEmail }) => {
  test.setTimeout(780_000);
  const { record, since, zoho } = newSignup;
  const message = await zoho.waitForVerificationCode(record.email, { since });
  await test.step('Wait for the Appdev1 verification timer to expire', async () => {
    await expect(verifyEmail.expiry).toBeVisible();
    await expect(verifyEmail.expired.or(verifyEmail.expiry.filter({ hasText: /0:00/ })).first()).toBeVisible({ timeout: 650_000 });
  });
  await test.step('Check that the expired code cannot verify the account', async () => {
    if (await verifyEmail.digits.first().isEditable()) await verifyEmail.submitReceivedCode(message.code);
    await expect(verifyEmail.codeError.or(verifyEmail.expired).first()).toBeVisible();
    await expect(page).toHaveURL('/verify-email');
    await expect.poll(() => verifyEmail.canResend()).toBe(true);
    await record.save('email verification pending; OTP expired');
  });
});

test('SIGNUP-19 returns to login from email verification', async ({ page, newSignup, verifyEmail }) => {
  await verifyEmail.backToLogin.click();
  await expect(page).toHaveURL(url => /^\/signin\/?$/.test(url.pathname));
  await newSignup.record.save('email verification pending; returned to sign-in');
});
