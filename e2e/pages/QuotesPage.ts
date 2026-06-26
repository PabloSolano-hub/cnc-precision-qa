import { type Page, type Locator, expect } from '@playwright/test';

export class QuotesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly addButton: Locator;
  readonly dialog: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /orçamento/i });
    this.addButton = page.getByRole('button', { name: /novo|adicionar|criar/i });
    this.dialog = page.getByRole('dialog');
  }

  async goto() {
    await this.page
      .getByRole('navigation')
      .getByText('Orçamentos')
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

  async fillCustomerField(customerName: string) {
    await this.dialog.getByLabel(/cliente/i).click();
    await this.page.getByRole('option', { name: new RegExp(customerName, 'i') }).click();
  }

  async submitDialog() {
    await this.dialog
      .getByRole('button', { name: /salvar|confirmar|criar/i })
      .click();
  }

  getCard(identifier: string): Locator {
    return this.page.getByText(identifier).first();
  }

  async expectEmptyState() {
    await expect(
      this.page.getByText(/nenhum|vazio|sem orçamento/i),
    ).toBeVisible();
  }
}
