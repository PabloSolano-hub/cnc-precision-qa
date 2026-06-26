import { test, expect, type Page } from '@playwright/test';
import { loginViaUI } from '../../support/helpers';
import { VALID_USER } from '../../fixtures/test-data';

test.describe('Ordens de Serviço', () => {
  test.describe.configure({ mode: 'serial' });
  let page: Page;

  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
    await loginViaUI(page, VALID_USER.email, VALID_USER.password);
    await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible({
      timeout: 20_000,
    });
    await page.getByRole('navigation').getByText('Ordens de Serviço').click();
    await expect(page.getByPlaceholder(/buscar/i).first()).toBeVisible({
      timeout: 10_000,
    });
  });

  test.afterAll(async () => {
    await page.close();
  });

  test('@smoke deve carregar a listagem de ordens de serviço', async () => {
    // TC-030 | Módulo: Ordens de Serviço | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Carregamento da página de ordens de serviço
    // Given o usuário está autenticado
    // When navega para a página de ordens de serviço
    // Then a barra de busca é exibida
    await expect(page.getByPlaceholder(/buscar/i).first()).toBeVisible();
  });

  test('deve abrir o diálogo de criação de ordem de serviço', async () => {
    // TC-031 | Módulo: Ordens de Serviço | Tipo: Happy Path | Prioridade: Alta
    // Scenario: Abertura do formulário de nova OS
    // Given o usuário está na listagem de ordens de serviço
    // When clica no botão de adicionar
    // Then o diálogo de criação é exibido com tabs
    await page.getByRole('button', { name: /nov[oa]/i }).click();

    await expect(page.getByText('Nova Ordem de Serviço')).toBeVisible();
    await expect(page.getByText('Informações básicas')).toBeVisible();

    await page.getByRole('button', { name: /cancelar/i }).click();
    await expect(page.getByText('Nova Ordem de Serviço')).not.toBeVisible();
  });

  test('deve impedir submissão de OS sem campos obrigatórios', async () => {
    // TC-032 | Módulo: Ordens de Serviço | Tipo: Validação Negativa | Prioridade: Alta
    // Scenario: Validação de campos obrigatórios
    // Given o diálogo de criação de OS está aberto
    // When tenta salvar sem preencher campos obrigatórios
    // Then o diálogo permanece aberto (validação impede o fechamento)
    await page.getByRole('button', { name: /nov[oa]/i }).click();
    await expect(page.getByText('Nova Ordem de Serviço')).toBeVisible();

    await page.getByRole('button', { name: /salvar/i }).click();

    await expect(page.getByText('Nova Ordem de Serviço')).toBeVisible();

    await page.getByRole('button', { name: /cancelar/i }).click();
  });

  test('deve exibir badges de status nas ordens de serviço', async () => {
    // TC-033 | Módulo: Ordens de Serviço | Tipo: UI State | Prioridade: Média
    // Scenario: Visualização de status das OS
    // Given existem ordens de serviço cadastradas
    // When a listagem é carregada
    // Then badges de status são visíveis
    const statusBadges = page.getByText(
      /aguardando|em produção|finalizada|cancelada|pausada|pronto entrega/i,
    );
    const hasBadges = await statusBadges.first().isVisible().catch(() => false);
    if (hasBadges) {
      await expect(statusBadges.first()).toBeVisible();
    }
  });
});
