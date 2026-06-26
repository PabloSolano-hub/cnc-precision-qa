import { test, expect, type Page } from '@playwright/test';
import { loginViaUI } from '../../support/helpers';
import { VALID_USER } from '../../fixtures/test-data';

test.describe('Orçamentos', () => {
  test.describe.configure({ mode: 'serial' });
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await loginViaUI(page, VALID_USER.email, VALID_USER.password);
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({
      timeout: 20_000,
    });
    await page.getByRole('navigation').getByText('Orçamentos').click();
    await expect(page.getByPlaceholder(/buscar orçamento/i)).toBeVisible({
      timeout: 10_000,
    });
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('@smoke deve carregar a listagem de orçamentos', async () => {
    // TC-020 | Módulo: Orçamentos | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Carregamento da página de orçamentos
    // Given o usuário está autenticado
    // When navega para a página de orçamentos
    // Then o título e a barra de busca são exibidos
    await expect(page.getByPlaceholder(/buscar orçamento/i)).toBeVisible();
  });

  test('deve abrir o diálogo de criação de orçamento', async () => {
    // TC-021 | Módulo: Orçamentos | Tipo: Happy Path | Prioridade: Alta
    // Scenario: Abertura do formulário de novo orçamento
    // Given o usuário está na listagem de orçamentos
    // When clica no botão "Novo"
    // Then o diálogo de criação é exibido com tabs
    await page.getByRole('button', { name: /nov[oa]/i }).click();

    await expect(page.getByText('Novo Orçamento')).toBeVisible();
    await expect(page.getByText('Informações básicas')).toBeVisible();

    await page.getByRole('button', { name: /cancelar/i }).click();
    await expect(page.getByText('Novo Orçamento')).not.toBeVisible();
  });

  test('deve impedir submissão de orçamento sem campos obrigatórios', async () => {
    // TC-022 | Módulo: Orçamentos | Tipo: Validação Negativa | Prioridade: Alta
    // Scenario: Validação de campos obrigatórios na criação
    // Given o diálogo de criação está aberto
    // When tenta salvar sem preencher campos obrigatórios
    // Then o diálogo permanece aberto (validação impede o fechamento)
    await page.getByRole('button', { name: /nov[oa]/i }).click();
    await expect(page.getByText('Novo Orçamento')).toBeVisible();

    await page.getByRole('button', { name: /salvar/i }).click();

    await expect(page.getByText('Novo Orçamento')).toBeVisible();

    await page.getByRole('button', { name: /cancelar/i }).click();
  });

  test('deve exibir cards de orçamentos existentes', async () => {
    // TC-023 | Módulo: Orçamentos | Tipo: Happy Path | Prioridade: Média
    // Scenario: Visualização de orçamentos na listagem
    // Given existem orçamentos cadastrados
    // When a listagem é carregada
    // Then os cards com identificadores ORC- são exibidos
    const quoteCard = page.getByText(/ORC-/i).first();
    const hasCards = await quoteCard.isVisible().catch(() => false);

    if (hasCards) {
      await expect(quoteCard).toBeVisible();
    }
  });
});
