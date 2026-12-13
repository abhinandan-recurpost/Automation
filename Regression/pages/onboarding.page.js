const urls = {
  aboutYou: '/onboarding-config-account',
  discovery: '/onboarding-hear-from',
  connect: '/onboarding-connect-accounts',
  success: '/onboarding-successfully',
};

class OnboardingPage {
  constructor(page) {
    this.page = page;
    this.aboutHeading = page.getByRole('heading', { name: 'What best describes you?', exact: true });
    this.discoveryHeading = page.getByRole('heading', { name: 'Where did you hear about RecurPost?', exact: true });
    this.connectHeading = page.getByRole('heading', { name: 'Connect a social account', exact: true });
    this.cards = page.locator('button.obf-card');
    this.selectedCard = page.locator('button.obf-card.is-selected');
    this.personaDetails = page.getByRole('textbox', { name: 'Tell us a bit about what you do (optional)', exact: true });
    this.discoveryContinue = page.getByRole('button', { name: /Continue.*How you found us/ });
    this.connectContinue = page.getByRole('button', { name: /Continue.*Connect accounts/ });
    this.aiPrompt = page.getByText(/^Which AI tool\?$/i);
    this.socialPrompt = page.getByText(/^Which platform\?$/i);
    this.skip = page.getByRole('link', { name: 'Skip for now', exact: true });
    this.connectionRequired = page.getByText(/Connect at least one account to finish setup/i);
    this.connectionOptional = page.getByText(/it's optional for now/i);
    this.finish = page.getByRole('button', { name: 'Finish setup', exact: true })
      .or(page.getByRole('link', { name: 'Finish setup', exact: true }));
    this.connectedCount = page.getByText(/^1 connected$/i);
  }

  stepIndicator(step) {
    return this.page.getByText(new RegExp('^Step\\s+' + step + '\\s+of\\s+3$'));
  }

  card(label) {
    return this.cards.filter({ has: this.page.getByText(label, { exact: true }) });
  }

  chip(label) {
    return this.page.locator('button.btn.rounded-pill').filter({ hasText: label }).filter({ visible: true });
  }

  sourceDetails(source) {
    if (source === 'AI chatbots') return this.page.getByPlaceholder('Which AI tool did you use?', { exact: true });
    if (source === 'Social') return this.page.getByPlaceholder('Which platform did you see us on?', { exact: true });
    return this.page.getByRole('textbox', { name: 'Where did you hear about us?', exact: true });
  }

  async openAboutYou() {
    await this.page.goto(urls.aboutYou, { waitUntil: 'domcontentloaded' });
    await this.aboutHeading.waitFor({ state: 'visible' });
  }

  async chooseCard(label) {
    const card = this.card(label);
    const selected = await card.evaluate(element => element.classList.contains('is-selected'));
    if (!selected) await card.click();
  }

  async chooseDetail(label) {
    const chip = this.chip(label);
    const selected = await chip.evaluate(element => element.classList.contains('is-selected'));
    if (!selected) await chip.click();
  }

  async continueToDiscovery(persona) {
    await this.chooseCard(persona);
    await this.discoveryContinue.click();
    await this.discoveryHeading.waitFor({ state: 'visible' });
  }

  async chooseSource({ source, detail, text }) {
    await this.chooseCard(source);
    if (detail) await this.chooseDetail(detail);
    if (text !== undefined) await this.sourceDetails(source).fill(text);
  }

  async continueToConnect() {
    await this.connectContinue.click();
    await this.connectHeading.waitFor({ state: 'visible' });
  }

  async connectBluesky({ handle, appPassword }) {
    await this.page.getByText('Bluesky', { exact: true }).filter({ visible: true }).first().click();
    const handleInput = this.page.getByRole('textbox', { name: /handle|username/i })
      .or(this.page.getByPlaceholder(/handle|username|bsky\.social/i)).filter({ visible: true }).first();
    const passwordInput = this.page.getByLabel(/app password/i)
      .or(this.page.getByPlaceholder(/app password/i)).filter({ visible: true }).first();
    try {
      await handleInput.fill(handle);
      await passwordInput.fill(appPassword);
      await this.page.getByRole('button', { name: /^Connect(?: Bluesky| account)?$/i }).filter({ visible: true }).click();
      await this.connectedCount.waitFor({ state: 'visible' });
    } finally {
      if (await passwordInput.isVisible().catch(() => false)) await passwordInput.clear().catch(() => {});
    }
  }
}

module.exports = { OnboardingPage, urls };
