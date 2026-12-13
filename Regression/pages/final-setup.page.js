const progressPattern = /^(\d+)\s+of\s+(\d+)\s+tasks?\s+complete(?:d)?$/i;

const taskNames = {
  social: /^(?:Add|Connect)(?: a| your first)? social (?:account|profile)$/i,
  library: /^Create(?: a| your first)? librar(?:y|ies)$/i,
  post: /^Create your first post$/i,
};

class FinalSetupPage {
  constructor(page) {
    this.page = page;
    this.confirmation = page.getByText(/workspace (?:has been |was )?created|workspace is ready/i).first();
    this.continueFromConfirmation = this.action(/^(?:Continue(?: to (?:setup|dashboard))?|Go to Dashboard|Get started|Set up (?:my|your) workspace)$/i);
    this.resume = this.action(/^(?:Continue setup|Resume setup|Finish setup|Set up your workspace|Setup checklist|Getting started)$/i);
    this.skip = this.action(/^Skip(?: for now| setup)?$/i);
    this.progress = page.getByText(progressPattern).first();
    this.completed = page.getByText(/^(?:Setup complete|All tasks complete(?:d)?|You(?:'|’)re all set!?)$/i).first();
    this.workspaceSwitcher = page.getByRole('link', { name: 'Switch workspace', exact: true });
    this.socialHeading = page.getByRole('heading', { name: /^Social (?:profiles|accounts)$/i }).first();
    this.addSocial = this.action(/^(?:Add|Connect)(?: a| your first)? social (?:account|profile)s?$/i);
    this.libraryHeading = page.getByRole('heading', { name: /^(?:Content )?Librar(?:y|ies)$/i }).first();
    this.addLibrary = this.action(/^(?:Create|Add|New)(?: a)? librar(?:y|ies)$/i);
    this.composer = page.getByRole('dialog').filter({
      has: page.getByText(/^(?:Create(?: a| your first)? post|Share a post|New post)$/i),
    });
    this.closeComposer = this.composer.getByRole('button', { name: /^(?:Close|Cancel)$/i }).first();
  }

  action(name) {
    return this.page.getByRole('button', { name })
      .or(this.page.getByRole('link', { name })).filter({ visible: true }).first();
  }

  task(name) {
    return this.action(taskNames[name]);
  }

  workspace(name) {
    return this.workspaceSwitcher.getByText(name, { exact: true });
  }

  async openChecklist() {
    await this.progress.or(this.resume).first().waitFor({ state: 'visible' });
    const task = this.task('social').or(this.task('library')).or(this.task('post')).first();
    if (!await task.isVisible() && await this.resume.isVisible()) await this.resume.click();
    await this.progress.waitFor({ state: 'visible' });
  }

  async progressCount() {
    const [, complete, total] = (await this.progress.innerText()).trim().match(progressPattern);
    return { complete: Number(complete), total: Number(total) };
  }

  async returnFromTask(name) {
    if (name === 'post') {
      await this.closeComposer.click();
      await this.composer.waitFor({ state: 'hidden' });
    } else {
      await this.page.goBack({ waitUntil: 'domcontentloaded' });
    }
    await this.openChecklist();
  }
}

module.exports = { FinalSetupPage };
