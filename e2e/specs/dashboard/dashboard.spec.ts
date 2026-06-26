import { test, expect, type Page } from '@playwright/test';
import { loginViaUI } from '../../support/helpers';
import { VALID_USER } from '../../fixtures/test-data';

test.describe('Dashboard', () => {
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

  test('@smoke deve carregar o dashboard com título visível', async () => {
    // TC-010 | Módulo: Dashboard | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Carregamento do dashboard
    // Given o usuário está autenticado
    // When acessa a página inicial
    // Then o título "Dashboard" é exibido
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
  });

  test('deve exibir widgets do dashboard', async () => {
    // TC-011 | Módulo: Dashboard | Tipo: Happy Path | Prioridade: Alta
    // Scenario: Visualização dos widgets de KPI
    // Given o usuário está no dashboard
    // When a página termina de carregar
    // Then os widgets com indicadores são exibidos
    const widgetHeading = page.getByText(
      /orçamentos pende|os por status|estoque|status máquinas/i,
    ).first();
    await expect(widgetHeading).toBeVisible({ timeout: 10_000 });
  });

  test('deve navegar para o módulo de Orçamentos via sidebar', async () => {
    // TC-012 | Módulo: Dashboard | Tipo: Navegação | Prioridade: Alta
    // Scenario: Navegação para Orçamentos pelo menu lateral
    // Given o usuário está no dashboard
    // When clica em "Orçamentos" no menu lateral
    // Then é redirecionado para a página de orçamentos
    await page.getByRole('navigation').getByText('Orçamentos').click();

    await expect(page.getByRole('heading', { name: /orçamento/i })).toBeVisible();
  });

  test('deve navegar para o módulo de Ordens de Serviço via sidebar', async () => {
    // TC-013 | Módulo: Dashboard | Tipo: Navegação | Prioridade: Alta
    // Scenario: Navegação para Ordens de Serviço pelo menu lateral
    // Given o usuário está no dashboard
    // When clica em "Ordens de Serviço" no menu lateral
    // Then é redirecionado para a página de ordens de serviço
    await page.getByRole('navigation').getByText('Ordens de Serviço').click();

    await expect(
      page.getByRole('heading', { name: /ordem|ordens de serviço/i }),
    ).toBeVisible();
  });

  test('deve navegar para o módulo de Máquinas via sidebar', async () => {
    // TC-014 | Módulo: Dashboard | Tipo: Navegação | Prioridade: Alta
    // Scenario: Navegação para Máquinas pelo menu lateral
    // Given o usuário está no dashboard
    // When clica em "Máquinas" no menu lateral
    // Then é redirecionado para a página de máquinas
    await page.getByRole('navigation').getByText('Máquinas').click();

    await expect(
      page.getByRole('heading', { name: /máquina/i }),
    ).toBeVisible();
  });
});
