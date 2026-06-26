import { test, expect } from '@playwright/test';

test.describe('Health Check API', () => {
  test('@smoke deve retornar status ok no health check', async ({ request }) => {
    // TC-API-001 | Módulo: Infraestrutura | Tipo: Smoke | Prioridade: Crítica
    // Scenario: Verificação de saúde da API
    // Given a API está em execução
    // When uma requisição GET é enviada para /health
    // Then a resposta retorna status 200 com { status: 'ok' }
    const response = await request.get('/health');

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body.status).toBe('ok');
  });
});
