import { type Page, type Locator, expect } from '@playwright/test';

export class MachinesPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly addButton: Locator;
  readonly dialog: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /máquina/i });
    this.addButton = page.getByRole('button', { name: /novo|adicionar|criar/i });
    this.dialog = page.getByRole('dialog');
  }

  async goto() {
    await this.page
      .getByRole('navigation')
      .getByText('Máquinas')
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

  async fillBasicTab(data: {
    name: string;
    model: string;
    manufacturer: string;
    year: string;
    serialNumber: string;
  }) {
    await this.dialog.getByLabel(/nome/i).fill(data.name);
    await this.dialog.getByLabel(/modelo/i).fill(data.model);
    await this.dialog.getByLabel(/fabricante/i).fill(data.manufacturer);
    await this.dialog.getByLabel(/ano/i).fill(data.year);
    await this.dialog
      .getByLabel(/número de série|serial/i)
      .fill(data.serialNumber);
  }

  async submitDialog() {
    await this.dialog
      .getByRole('button', { name: /salvar|confirmar|criar/i })
      .click();
  }

  getCard(machineName: string): Locator {
    return this.page.getByText(machineName).first();
  }

  async openCardMenu(machineName: string) {
    const card = this.getCard(machineName).locator('..');
    await card.getByRole('button', { name: /menu|mais|opções/i }).click();
  }

  async clickMenuOption(option: string) {
    await this.page
      .getByRole('menuitem', { name: new RegExp(option, 'i') })
      .click();
  }
}
