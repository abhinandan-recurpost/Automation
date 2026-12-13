class LoginPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Log in', exact: true });
    this.logo = page.getByRole('img', { name: 'RecurPost Logo', exact: true });
    this.logoLink = page.getByRole('link').filter({ has: this.logo });
    this.featureHeading = page.getByRole('heading', { name: 'Build any workflow, control every step' });
    this.emailInput = page.getByPlaceholder('Email address');
    this.passwordInput = page.getByPlaceholder('Password');
    this.passwordToggle = page.locator('#show_password');
    this.loginButton = page.getByRole('button', { name: 'Log in', exact: true });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?', exact: true });
    this.signUpLink = page.getByRole('link', { name: 'Sign up', exact: true });
    this.emailValidation = page.getByText('Please enter a valid email address', { exact: true });
    this.passwordValidation = page.getByText('Please enter a password', { exact: true });
    this.authenticationError = page.getByText('Sorry, either the username or the password is wrong.');
  }

  async open() {
    await this.page.goto('/signin');
  }

  async logIn(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
