class ForgotPasswordPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Forgot password?', exact: true });
    this.instructions = page.getByText('Please enter the email address you signed up with to receive a password reset email.');
    this.emailInput = page.getByPlaceholder('name@email.com', { exact: true });
    this.submitButton = page.getByRole('button', { name: 'Get password', exact: true });
    this.confirmation = page.getByText('Thank you, now check your inbox for an email from us', { exact: true });
    this.cooldown = page.getByText(/you can resend in \d+ seconds/i);
    this.unknownAccount = page.getByText('Sorry, we cannot find an account under that email address in our system.', { exact: true });
    this.signupLink = page.getByRole('link', { name: 'Sign up', exact: true });
    this.logoLink = page.getByRole('link', { name: 'RecurPost Logo', exact: true });
  }

  async open() {
    await this.page.goto('/forgot-password/');
  }

  async requestReset(email) {
    await this.emailInput.fill(email);
    await this.submitButton.click();
  }
}

module.exports = { ForgotPasswordPage };
