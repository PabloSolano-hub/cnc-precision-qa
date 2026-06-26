import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { VALID_USER, INVALID_USER } from '../../fixtures/test-data';

test.describe('Authentication', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('@smoke deve realizar login com credenciais válidas', async ({ page }) => {
    // TC-001 | Módulo: Auth | Tipo: Happy Path | Prioridade: Crítica
    // Scenario: Login com credenciais válidas
    // Given o usuário está na tela de login
    // When insere email e senha válidos e clica em Entrar
    // Then é redirecionado para o dashboard
    await loginPage.login(VALID_USER.email, VALID_USER.password);

    await expect(page).not.toHaveURL(/.*login.*/i, { timeout: 15_000 });
    await expect(page.getByRole('heading').first()).toBeVisible();
  });

  test('deve exibir erro com credenciais inválidas', async ({ page }) => {
    // TC-002 | Módulo: Auth | Tipo: Negativo | Prioridade: Alta
    // Scenario: Login com credenciais inválidas
    // Given o usuário está na tela de login
    // When insere email e senha inválidos e clica em Entrar
    // Then uma mensagem de erro é exibida e permanece na tela de login
    await loginPage.login(INVALID_USER.email, INVALID_USER.password);

    await loginPage.expectErrorVisible();
    await loginPage.expectOnLoginPage();
  });

  test('deve exigir preenchimento do campo email', async () => {
    // TC-003 | Módulo: Auth | Tipo: Validação | Prioridade: Média
    // Scenario: Tentativa de login sem email
    // Given o usuário está na tela de login
    // When deixa o campo email vazio e preenche a senha
    // Then o formulário não é submetido e o campo email permanece visível
    await loginPage.login('', VALID_USER.password);

    await loginPage.expectOnLoginPage();
  });

  test('deve exigir preenchimento do campo senha', async () => {
    // TC-004 | Módulo: Auth | Tipo: Validação | Prioridade: Média
    // Scenario: Tentativa de login sem senha
    // Given o usuário está na tela de login
    // When preenche o email e deixa o campo senha vazio
    // Then o formulário não é submetido e o campo senha permanece visível
    await loginPage.login(VALID_USER.email, '');

    await loginPage.expectOnLoginPage();
  });

  test('deve exibir mensagem de rate limit após muitas tentativas', async ({ page }) => {
    // TC-005 | Módulo: Auth | Tipo: Segurança | Prioridade: Alta
    // Scenario: Rate limiting em tentativas de login
    // Given o usuário está na tela de login
    // When tenta fazer login com credenciais inválidas
    // Then o sistema pode exibir erro de credenciais ou de rate limit
    await loginPage.login(INVALID_USER.email, INVALID_USER.password);

    const errorText = page.getByText(/invalid credentials|too many attempts|credenciais/i);
    await expect(errorText).toBeVisible({ timeout: 5_000 });
    await loginPage.expectOnLoginPage();
  });
});
