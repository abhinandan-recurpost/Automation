class VerifyEmailPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Verify your email', exact: true });
    this.digits = page.getByRole('textbox');
    this.verifyButton = page.getByRole('button', { name: 'Verify', exact: true });
    this.expiry = page.getByText(/Code expires in/i);
    this.expired = page.getByText(/code (?:has )?expired|code expires in\s*0:00/i);
    this.resendLink = page.getByRole('link', { name: 'Resend code', exact: true });
    this.backToLogin = page.getByRole('link', { name: /back to login/i });
    this.codeError = page.getByText(/(?:incorrect|invalid|expired|wrong) (?:verification )?code|code (?:is |has )?(?:incorrect|invalid|expired|wrong)|verification failed/i);
    this.onboardingHeading = page.getByRole('heading', { name: 'What best describes you?', exact: true });
  }

  recipient(email) {
    return this.page.getByText(email, { exact: true });
  }

  async _clearDigits() {
    for (const field of await this.digits.all()) await field.clear();
  }

  async enterCode(code) {
    await this._clearDigits();
    await this.digits.first().pressSequentially(code);
  }

  async clearCode() {
    if (await this.heading.isVisible()) await this._clearDigits();
  }

  async resend() {
    await this.resendLink.click();
  }

  async canResend() {
    return this.resendLink.evaluate(link => !link.classList.contains('disabled') &&
      link.getAttribute('aria-disabled') !== 'true' && getComputedStyle(link).pointerEvents !== 'none');
  }

  async verify() {
    await this.verifyButton.click();
  }

  async submitReceivedCode(code) {
    try {
      await this.enterCode(code);
      if (await this.verifyButton.isEnabled()) {
        await this.verify();
        await Promise.race([
          this.page.waitForURL('/onboarding-config-account', { timeout: 15_000 }),
          this.codeError.or(this.expired).first().waitFor({ state: 'visible', timeout: 15_000 }),
        ]);
      }
    } catch {
      throw new Error('Appdev1 did not return a verification result for the received code.');
    } finally {
      await this.clearCode().catch(() => {});
    }
  }
}

module.exports = { VerifyEmailPage };
