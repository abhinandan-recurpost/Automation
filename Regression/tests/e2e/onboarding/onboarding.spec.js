const { expect, test } = require('../../../fixtures/onboarding');
const { OnboardingPage, urls } = require('../../../pages/onboarding.page');
const { aiTools, connectionProviders, directSources, discoveryChoices, personas, socialPlatforms } = require('../../../test-data/onboarding');

test.use({ headless: false, trace: 'off', screenshot: 'off', video: 'off' });
test.describe.configure({ mode: 'default' });

const selectedClass = /\bis-selected\b/;
const google = { source: 'Searched on Google' };
const discoverySources = [...new Set(discoveryChoices.map(choice => choice.source))];

async function expectCardFade(onboarding, label, cardCount) {
  await expect(onboarding.selectedCard).toHaveCount(1);
  await expect(onboarding.card(label)).toHaveClass(selectedClass);
  await expect(onboarding.card(label)).toHaveCSS('opacity', '1');
  await expect.poll(() => onboarding.cards.evaluateAll(cards => cards
    .filter(card => !card.classList.contains('is-selected')).map(card => getComputedStyle(card).opacity)))
    .toEqual(Array(cardCount - 1).fill('0.45'));
}

async function expectConnectionRule(page, onboarding, canSkip) {
  await expect(page).toHaveURL(urls.connect);
  await expect(onboarding.connectHeading).toBeVisible();
  await expect(onboarding.stepIndicator(3)).toBeVisible();
  if (canSkip) {
    await expect(onboarding.connectionOptional).toBeVisible();
    await expect(onboarding.skip).toBeVisible();
    await expect(onboarding.skip).toBeEnabled();
    await expect(onboarding.skip).toHaveAttribute('href', /^(https:\/\/appdev1\.recurpost\.com)?\/onboarding-successfully$/);
  } else {
    await expect(onboarding.connectionRequired).toBeVisible();
    await expect(onboarding.skip).toHaveCount(0);
  }
}

async function checkCombination(page, onboarding, persona, choice) {
  await onboarding.openAboutYou();
  await onboarding.continueToDiscovery(persona.name);
  await expect(page).toHaveURL(urls.discovery);
  await expect(onboarding.stepIndicator(2)).toBeVisible();
  await onboarding.chooseSource(choice);
  await expect(onboarding.card(choice.source)).toHaveClass(selectedClass);
  if (choice.detail) await expect(onboarding.chip(choice.detail)).toHaveClass(selectedClass);
  await expect(onboarding.connectContinue).toBeEnabled();
  await onboarding.continueToConnect();
  await expectConnectionRule(page, onboarding, persona.canSkip);
}

test('ONB-01 ONB-14 starts onboarding after OTP and completes it via Skip', { tag: '@onboarding-disposable' }, async ({ page, newSignup, verifyEmail }) => {
  test.setTimeout(170_000);
  const { record, since, zoho } = newSignup;
  const onboarding = new OnboardingPage(page);

  await test.step('ONB-01 verify email and render the first onboarding screen', async () => {
    const { code } = await zoho.waitForVerificationCode(record.email, { since });
    await verifyEmail.submitReceivedCode(code);
    await expect(page).toHaveURL(urls.aboutYou);
    await expect(onboarding.aboutHeading).toBeVisible();
    await expect(onboarding.stepIndicator(1)).toBeVisible();
    await expect(onboarding.cards).toHaveCount(10);
    await record.save('email verified; onboarding reached');
  });

  await test.step('ONB-14 complete onboarding without connecting a social profile', async () => {
    await onboarding.continueToDiscovery('Marketing Agency');
    await onboarding.chooseSource(google);
    await onboarding.continueToConnect();
    await expectConnectionRule(page, onboarding, true);
    await onboarding.skip.click();
    await expect(page).toHaveURL(url => url.origin === 'https://appdev1.recurpost.com' &&
      [urls.success, '/dashboard'].includes(url.pathname), { timeout: 20_000 });
    await record.save('email verified; onboarding completed via Skip');
  });
});

test('ONB-02 ONB-03 selects each persona and fades the other cards', { tag: '@onboarding-ui' }, async ({ page, onboarding }) => {
  await expect(onboarding.cards).toHaveCount(personas.length);
  for (const { name } of personas) {
    await test.step(`Select ${name} and verify exclusive highlight`, async () => {
      await onboarding.chooseCard(name);
      await expectCardFade(onboarding, name, personas.length);
      await expect(onboarding.discoveryContinue).toBeEnabled();
      await expect(page).toHaveURL(urls.aboutYou);
    });
  }
});

test('ONB-04 shows the optional details field only for Just exploring', { tag: '@onboarding-ui' }, async ({ onboarding }) => {
  await onboarding.chooseCard('Just exploring');
  await expect(onboarding.personaDetails).toBeVisible();
  await onboarding.personaDetails.clear();
  await expect(onboarding.discoveryContinue).toBeEnabled();
  await onboarding.chooseCard('Blogger');
  await expect(onboarding.personaDetails).toBeHidden();
});

test.describe('Discovery UI', () => {
  test.beforeEach(async ({ page, onboarding }) => {
    await onboarding.continueToDiscovery('Just exploring');
    await expect(page).toHaveURL(urls.discovery);
  });

  test('ONB-06 ONB-07 fades other source cards and resets opacity when deselected', { tag: '@onboarding-ui' }, async ({ page, onboarding }) => {
    await expect(onboarding.cards).toHaveCount(discoverySources.length);
    for (const label of discoverySources) {
      await test.step(`Verify highlight for ${label}`, async () => {
        await onboarding.chooseCard(label);
        await expectCardFade(onboarding, label, discoverySources.length);
        await expect(page).toHaveURL(urls.discovery);
      });
    }
    await onboarding.chooseCard(google.source);
    await onboarding.card(google.source).click();
    await expect(onboarding.selectedCard).toHaveCount(0);
    await expect.poll(() => onboarding.cards.evaluateAll(cards => cards.map(card => getComputedStyle(card).opacity)))
      .toEqual(Array(discoverySources.length).fill('1'));
    await expect(onboarding.connectContinue).toBeDisabled();
  });

  test('ONB-08 enables Continue immediately for direct sources', { tag: '@onboarding-ui' }, async ({ onboarding }) => {
    for (const source of directSources) {
      await test.step(`Check ${source}`, async () => {
        await onboarding.chooseCard(source);
        await expect(onboarding.connectContinue).toBeEnabled();
        await expect(onboarding.aiPrompt).toBeHidden();
        await expect(onboarding.socialPrompt).toBeHidden();
        await expect(onboarding.sourceDetails('Other')).toBeHidden();
      });
    }
  });

  const followUps = [
    ['ONB-09', 'AI chatbots', 'aiPrompt', aiTools],
    ['ONB-10', 'Social', 'socialPrompt', socialPlatforms],
  ];
  for (const [id, source, prompt, options] of followUps) {
    test(`${id} requires a detail for ${source} and toggles the selected chip`, { tag: '@onboarding-ui' }, async ({ onboarding }) => {
      // Clear the previously saved source by selecting an unrelated card before this branch.
      await onboarding.chooseCard(google.source);
      await onboarding.chooseCard(source);
      await expect(onboarding[prompt]).toBeVisible();
      for (const option of options) await expect(onboarding.chip(option)).toBeVisible();
      await expect(onboarding.connectContinue).toBeDisabled();

      for (const detail of options.filter(option => option !== 'Other')) {
        await test.step(`Select and deselect ${detail}`, async () => {
          const chip = onboarding.chip(detail);
          await chip.click();
          await expect(chip).toHaveClass(selectedClass);
          await expect(onboarding.connectContinue).toBeEnabled();
          await chip.click();
          await expect(chip).not.toHaveClass(selectedClass);
          await expect(onboarding.connectContinue).toBeDisabled();
        });
      }
    });
  }

  test('ONB-11 toggles Continue as each Other field is filled or cleared', { tag: '@onboarding-ui' }, async ({ onboarding }) => {
    for (const source of ['Other', 'AI chatbots', 'Social']) {
      await test.step(`Check the Other field under ${source}`, async () => {
        await onboarding.chooseCard(source);
        if (source !== 'Other') await onboarding.chooseDetail('Other');
        const field = onboarding.sourceDetails(source);
        await expect(field).toBeVisible();
        await field.clear();
        await expect(onboarding.connectContinue).toBeDisabled();
        if (source === 'Other') await expect(field).toHaveAttribute('maxlength', '255');
        await field.fill('QA discovery source');
        await expect(onboarding.connectContinue).toBeEnabled();
        await field.clear();
        await expect(onboarding.connectContinue).toBeDisabled();
      });
    }
  });

  test('ONB-11 records the current whitespace-only Continue behavior', { tag: '@onboarding-ui' }, async ({ onboarding }) => {
    await onboarding.chooseCard('Other');
    const field = onboarding.sourceDetails('Other');
    await field.fill('   ');
    await expect(field).toHaveValue('   ');
    await expect(onboarding.connectContinue).toBeEnabled();
  });
});

test('ONB-12 shows the provider chooser and Skip rule for both branches', { tag: '@onboarding-ui' }, async ({ page, onboarding }) => {
  test.setTimeout(80_000);
  await checkCombination(page, onboarding, personas.find(persona => persona.canSkip), google);
  for (const provider of connectionProviders) await expect(page.getByText(provider, { exact: true }).filter({ visible: true }).first()).toBeVisible();
  const mandatory = personas.find(persona => persona.name === 'Just exploring');
  await checkCombination(page, onboarding, mandatory, google);
});

for (const persona of personas) {
  test(`ONB-05 ONB-13 checks every Step 2 choice for ${persona.name}`, { tag: '@onboarding-matrix' }, async ({ page, onboarding }) => {
    test.setTimeout(300_000);
    const failures = [];
    for (const choice of discoveryChoices) {
      const label = [choice.source, choice.detail].filter(Boolean).join(' / ');
      try {
        await test.step(`${persona.name} → ${label}`, () => checkCombination(page, onboarding, persona, choice));
      } catch (error) {
        failures.push(new Error(`${persona.name} → ${label}`, { cause: error }));
      }
    }
    if (failures.length) throw new AggregateError(failures, `${failures.length} of ${discoveryChoices.length} combinations failed for ${persona.name}.`);
  });
}
