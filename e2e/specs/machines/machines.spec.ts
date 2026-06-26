import { test, expect, type Page } from '@playwright/test';
import { loginViaUI } from '../../support/helpers';
import { VALID_USER } from '../../fixtures/test-data';

test.describe('Máquinas', () => {
  test.describe.configure({ mode: 'serial' });
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await loginViaUI(page, VALID_USER.email, VALID_USER.password);
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({
      timeout: 20_000,
    });
    await page.getByRole('navigation').getByText('Máquinas').click();
    await expect(page.getByText('Configurações de Máquinas')).toBeVisible({
      timeout: 10_000,
    });
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('@smoke deve carregar a listagem de máquinas', async () => {
    // TC-040 | Módulo: Máquinas | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Carregamento da página de máquinas
    // Given o usuário está autenticado
    // When navega para a página de máquinas
    // Then o título da página é exibido
    await expect(page.getByText('Configurações de Máquinas')).toBeVisible();
  });

  test('deve abrir o diálogo de criação de máquina', async () => {
    // TC-041 | Módulo: Máquinas | Tipo: Happy Path | Prioridade: Alta
    // Scenario: Abertura do formulário de nova máquina
    // Given o usuário está na listagem de máquinas
    // When clica no botão "Nova Máquina"
    // Then o diálogo de criação com tabs é exibido
    await page.getByRole('button', { name: /nova máquina/i }).click();

    await expect(page.getByText('Nova Máquina').first()).toBeVisible();
    await expect(page.getByRole('tab', { name: /básico/i })).toBeVisible();

    await page.getByRole('button', { name: /cancelar/i }).click();
    await expect(page.getByText('Nova Máquina').first()).not.toBeVisible();
  });

  test('deve impedir criação de máquina sem campos obrigatórios', async () => {
    // TC-042 | Módulo: Máquinas | Tipo: Validação Negativa | Prioridade: Alta
    // Scenario: Validação de campos obrigatórios
    // Given o diálogo de criação está aberto
    // When tenta salvar sem preencher os campos obrigatórios
    // Then o diálogo permanece aberto (validação impede o fechamento)
    await page.getByRole('button', { name: /nova máquina/i }).click();
    await expect(page.getByRole('tab', { name: /básico/i })).toBeVisible();

    await page.getByRole('button', { name: /salvar/i }).click();

    await expect(page.getByRole('tab', { name: /básico/i })).toBeVisible();

    await page.getByRole('button', { name: /cancelar/i }).click();
  });

  test('deve exibir cards de máquinas existentes com status', async () => {
    // TC-043 | Módulo: Máquinas | Tipo: Happy Path | Prioridade: Média
    // Scenario: Visualização de máquinas na listagem com badges de status
    // Given existem máquinas cadastradas
    // When a listagem é carregada
    // Then os cards de máquinas são exibidos com badges de status
    const statusBadge = page.getByText(/disponível|em uso|manutenção|inativa/i).first();
    await expect(statusBadge).toBeVisible();
  });
});
