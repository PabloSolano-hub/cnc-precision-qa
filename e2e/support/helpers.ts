import { type Page, expect } from '@playwright/test';

export async function loginViaUI(page: Page, email: string, password: string) {
  await page.goto('/');
  const loginButton = page.getByRole('button', { name: /entrar/i });
  await loginButton.waitFor({ timeout: 20_000 });
  await page.locator('input[type="email"]').fill(email);
  await page.locator('input[type="password"]').fill(password);
  await loginButton.click();
}

export async function expectToastMessage(page: Page, message: string | RegExp) {
  const toast = page.getByRole('alert').filter({ hasText: message });
  await expect(toast).toBeVisible({ timeout: 5_000 });
}

export async function navigateViaSidebar(page: Page, moduleName: string) {
  const link = page
    .getByRole('navigation')
    .getByText(new RegExp(moduleName, 'i'));
  await link.click();
}

export async function openCreateDialog(page: Page) {
  const addButton = page.getByRole('button', { name: /novo|adicionar|criar|new/i });
  await addButton.click();
  await expect(page.getByRole('dialog')).toBeVisible();
}

export async function submitDialog(page: Page) {
  const dialog = page.getByRole('dialog');
  await dialog
    .getByRole('button', { name: /salvar|confirmar|criar|save/i })
    .click();
}

export async function confirmDelete(page: Page) {
  const dialog = page.getByRole('dialog');
  await dialog
    .getByRole('button', { name: /excluir|deletar|confirmar|delete/i })
    .click();
}
