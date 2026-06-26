import { type Page, type Locator, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly heading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: /dashboard/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible({ timeout: 10_000 });
  }

  async navigateToModule(moduleName: string) {
    await this.page
      .getByRole('navigation')
      .getByText(new RegExp(moduleName, 'i'))
      .click();
  }

  async expectWidgetsVisible() {
    const widgetHeading = this.page.getByText(/orçamentos pende|os por status|estoque|status máquinas/i).first();
    await expect(widgetHeading).toBeVisible({ timeout: 10_000 });
  }
}
