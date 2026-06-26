import { type Page, type Locator, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.getByRole('button', { name: /entrar/i });
    this.errorMessage = page.getByText(/invalid credentials|too many attempts|credenciais inválidas/i);
  }

  async goto() {
    await this.page.goto('/');
    await this.loginButton.waitFor({ timeout: 20_000 });
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectErrorVisible() {
    await expect(this.errorMessage).toBeVisible({ timeout: 5_000 });
  }

  async expectOnLoginPage() {
    await expect(this.loginButton).toBeVisible();
  }
}
