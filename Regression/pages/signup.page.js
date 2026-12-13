class SignupPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Welcome aboard', level: 1 });
    this.name = page.getByPlaceholder('John Doe', { exact: true });
    this.email = page.getByPlaceholder('john.doe@yourbusiness.com', { exact: true });
    this.phone = page.getByRole('textbox', { name: 'Phone number', exact: true });
    this.country = page.getByRole('combobox');
    this.password = page.getByPlaceholder('**********', { exact: true });
    this.passwordToggle = page.locator('#show_password');
    this.submitButton = page.getByRole('button', { name: 'Sign up', exact: true });
    this.loginLink = page.getByRole('link', { name: 'Log in', exact: true });
    this.termsLink = page.getByRole('link', { name: 'Terms of use', exact: true });
    this.privacyLink = page.getByRole('link', { name: 'Privacy Policy', exact: true });
    this.logoLink = page.getByRole('link', { name: 'RecurPost Logo', exact: true });
    this.nameValidation = page.getByText('Please enter your name', { exact: true });
    this.emailValidation = page.getByText('Please enter a valid email address', { exact: true });
    this.phoneRequired = page.getByText('Please enter your phone number', { exact: true });
    this.phoneValidation = page.getByText(/(?:invalid|valid|correct).*(?:phone|mobile)|(?:phone|mobile).*(?:invalid|incorrect)/i);
    this.passwordRequired = page.getByText('Please enter your password', { exact: true });
    this.existingEmailError = page.getByText(/already (?:account|exists|registered|in use|signed up|associated)|already have an account with|email.*(?:already|taken)/i);
    this.captchaError = page.getByText(/refresh this page and try to resolve the captcha/i);
  }

  async open() {
    await this.page.goto('/signup/');
  }

  rule(text) {
    return this.page.getByText(text, { exact: true });
  }

  async selectUnitedStates() {
    await this.country.click();
    await this.page.getByRole('option', { name: 'United States+1', exact: true }).first().click();
  }

  async enterPassword(password) {
    await this.password.clear();
    // The page updates its password checklist on key events.
    await this.password.pressSequentially(password);
  }

  async fill({ name, email, phone, password }) {
    await this.name.fill(name);
    await this.email.fill(email);
    await this.selectUnitedStates();
    await this.phone.fill(phone);
    await this.enterPassword(password);
  }

  async submit() {
    await this.submitButton.click();
  }

  async submitLive(details) {
    const origin = new URL(this.page.url()).origin;
    let posted = false;
    const observeSubmit = request => {
      if (request.method() === 'POST' && new URL(request.url()).origin === origin) posted = true;
    };
    this.page.on('request', observeSubmit);
    try {
      for (let attempt = 0; attempt < 2; attempt++) {
        if (attempt > 0) await this.open();
        await this.fill(details);
        await this.submit();
        const outcome = await Promise.race([
          this.page.waitForURL('/verify-email', { timeout: 20_000 }).then(() => 'verification'),
          this.existingEmailError.waitFor({ state: 'visible', timeout: 20_000 }).then(() => 'existing email'),
          this.captchaError.waitFor({ state: 'visible', timeout: 20_000 }).then(() => 'captcha error'),
        ]);
        if (outcome !== 'captcha error') return;
        if (posted) break;
      }
      throw new Error('Appdev1 CAPTCHA blocked the signup form.');
    } finally {
      this.page.off('request', observeSubmit);
      await this.clearPassword().catch(() => {});
    }
  }

  async clearPassword() {
    if (await this.password.isVisible()) await this.password.clear();
  }
}

module.exports = { SignupPage };
