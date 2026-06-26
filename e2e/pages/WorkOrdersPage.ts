import { type Page, type Locator, expect } from '@playwright/test';

export class WorkOrdersPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly addButton: Locator;
  readonly dialog: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /ordem|ordens de serviço/i });
    this.addButton = page.getByRole('button', { name: /novo|adicionar|criar/i });
    this.dialog = page.getByRole('dialog');
  }

  async goto() {
    await this.page
      .getByRole('navigation')
      .getByText('Ordens de Serviço')
      .click();
    await expect(this.heading).toBeVisible({ timeout: 10_000 });
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible({ timeout: 10_000 });
  }

  async openCreateDialog() {
    await this.addButton.click();
    await expect(this.dialog).toBeVisible();
  }

  async selectQuote(quoteName: string) {
    await this.dialog.getByLabel(/orçamento/i).click();
    await this.page
      .getByRole('option', { name: new RegExp(quoteName, 'i') })
      .click();
  }

  async submitDialog() {
    await this.dialog
      .getByRole('button', { name: /salvar|confirmar|criar/i })
      .click();
  }

  getCard(identifier: string): Locator {
    return this.page.getByText(identifier).first();
  }

  async expectStatusBadge(status: string) {
    await expect(
      this.page.getByText(new RegExp(status, 'i')).first(),
    ).toBeVisible();
  }
}
