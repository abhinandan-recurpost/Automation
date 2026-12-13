class ResetPasswordPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Reset password', exact: true });
    this.newPassword = page.locator('#password');
    this.confirmation = page.locator('#password2');
    this.updateButton = page.getByRole('button', { name: 'Update password', exact: true });
    this.confirmationRequired = page.getByText('Please confirm your password', { exact: true });
    this.mismatch = page.getByText('Password does not match', { exact: true });
  }

  rule(label) {
    return this.page.getByText(label, { exact: true });
  }

  async open(url) {
    try {
      await this.page.goto(url.href, { waitUntil: 'domcontentloaded' });
      await this.heading.waitFor({ state: 'visible' });
    } catch {
      throw new Error('Could not open the Appdev1 reset form from the email.');
    }
  }

  async fill(password, confirmation) {
    await this.clear();
    await this.newPassword.pressSequentially(password);
    await this.confirmation.fill(confirmation);
  }

  async clear() {
    if (await this.newPassword.isVisible()) await this.newPassword.clear();
    if (await this.confirmation.isVisible()) await this.confirmation.clear();
  }

  async update(password) {
    try {
      await this.fill(password, password);
      const resetRequest = this.page.waitForResponse(response =>
        response.request().method() === 'POST' && new URL(response.url()).origin === 'https://appdev1.recurpost.com',
      { timeout: 15_000 });
      const [response] = await Promise.all([resetRequest, this.updateButton.click()]);
      if (!response.ok()) throw new Error('Appdev1 reset request failed (HTTP ' + response.status() + ').');
    } catch {
      throw new Error('Appdev1 did not accept the new password submission.');
    } finally {
      await this.clear().catch(() => {});
    }
  }
}

module.exports = { ResetPasswordPage };
