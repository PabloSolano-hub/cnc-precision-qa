import { test, expect, type Page } from '@playwright/test';
import { loginViaUI } from '../../support/helpers';
import { VALID_USER } from '../../fixtures/test-data';

test.describe('Smoke Tests', () => {
  test.describe.configure({ mode: 'serial' });
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await loginViaUI(page, VALID_USER.email, VALID_USER.password);
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({
      timeout: 20_000,
    });
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('@smoke deve carregar o dashboard após autenticação', async () => {
    // TC-SMOKE-001 | Módulo: Dashboard | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Acesso ao dashboard autenticado
    // Given o usuário possui sessão válida
    // When acessa a aplicação
    // Then o dashboard é carregado com o título visível
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  });

  test('@smoke deve exibir menu lateral com módulos principais', async () => {
    // TC-SMOKE-002 | Módulo: Navegação | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Menu lateral com módulos
    // Given o usuário está no dashboard
    // When visualiza o menu lateral
    // Then os módulos principais estão presentes
    const nav = page.getByRole('navigation');
    await expect(nav.getByText('Orçamentos')).toBeVisible();
    await expect(nav.getByText('Máquinas')).toBeVisible();
    await expect(nav.getByText('Ordens de Serviço')).toBeVisible();
  });

  test('@smoke deve navegar para Orçamentos e carregar a página', async () => {
    // TC-SMOKE-003 | Módulo: Orçamentos | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Navegação e carregamento de Orçamentos
    // Given o usuário está autenticado
    // When navega para a página de Orçamentos
    // Then a página carrega com o título correto
    await page.getByRole('navigation').getByText('Orçamentos').click();

    await expect(page.getByPlaceholder(/buscar orçamento/i)).toBeVisible({
      timeout: 10_000,
    });
  });

  test('@smoke deve navegar para Ordens de Serviço e carregar a página', async () => {
    // TC-SMOKE-004 | Módulo: Ordens de Serviço | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Navegação e carregamento de Ordens de Serviço
    // Given o usuário está autenticado
    // When navega para a página de Ordens de Serviço
    // Then a página carrega com o título correto
    await page.getByRole('navigation').getByText('Ordens de Serviço').click();

    await expect(page.getByPlaceholder(/buscar/i).first()).toBeVisible({
      timeout: 10_000,
    });
  });

  test('@smoke deve navegar para Máquinas e carregar a página', async () => {
    // TC-SMOKE-005 | Módulo: Máquinas | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Navegação e carregamento de Máquinas
    // Given o usuário está autenticado
    // When navega para a página de Máquinas
    // Then a página carrega com o título correto
    await page.getByRole('navigation').getByText('Máquinas').click();

    await expect(page.getByText('Configurações de Máquinas')).toBeVisible({
      timeout: 10_000,
    });
  });

  test('@smoke deve navegar para Relatórios e carregar a página', async () => {
    // TC-SMOKE-006 | Módulo: Relatórios | Tipo: Smoke | Prioridade: Alta
    // Scenario: Navegação e carregamento de Relatórios
    // Given o usuário está autenticado
    // When navega para a página de Relatórios
    // Then a página carrega com o título correto
    await page.getByRole('navigation').getByText('Relatórios').click();

    await expect(page.getByText(/relatório/i).first()).toBeVisible({
      timeout: 10_000,
    });
  });

  test('@smoke deve realizar logout com sucesso', async () => {
    // TC-SMOKE-007 | Módulo: Auth | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Logout a partir da aplicação
    // Given o usuário está autenticado
    // When clica na área do usuário e seleciona "Sair"
    // Then é redirecionado para a tela de login
    await page.getByRole('navigation').getByText('Dashboard').click();
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({
      timeout: 10_000,
    });

    const userArea = page.locator('header').getByText(/admin/i).first();
    await userArea.click();
    await page.getByText(/sair|logout/i).click();

    await expect(page.locator('input[type="email"]')).toBeVisible({
      timeout: 10_000,
    });
  });
});
