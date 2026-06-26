import { test, expect } from '@playwright/test';

const VALID_EMAIL = process.env.TEST_USER_EMAIL || '';
const VALID_PASSWORD = process.env.TEST_USER_PASSWORD || '';

test.describe('Auth API', () => {
  test('deve autenticar com credenciais válidas e retornar token', async ({ request }) => {
    // TC-API-010 | Módulo: Auth | Tipo: Happy Path | Prioridade: Crítica
    // Scenario: Login via API com credenciais válidas
    // Given a API está em execução
    // When uma requisição POST é enviada para /auth/login com credenciais válidas
    // Then a resposta retorna status 200 com token JWT
    const response = await request.post('/auth/login', {
      data: { email: VALID_EMAIL, password: VALID_PASSWORD },
    });

    expect(response.ok()).toBeTruthy();
    const body = await response.json();
    expect(body).toHaveProperty('token');
  });

  test('deve rejeitar credenciais inválidas', async ({ request }) => {
    // TC-API-011 | Módulo: Auth | Tipo: Negativo | Prioridade: Alta
    // Scenario: Login via API com credenciais inválidas
    // Given a API está em execução
    // When uma requisição POST é enviada com credenciais inválidas
    // Then a resposta retorna status 401
    const response = await request.post('/auth/login', {
      data: { email: 'fake@test.com', password: 'wrongpassword' },
    });

    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBeGreaterThanOrEqual(400);
  });

  test('deve rejeitar requisição sem body', async ({ request }) => {
    // TC-API-012 | Módulo: Auth | Tipo: Validação | Prioridade: Média
    // Scenario: Login via API sem corpo na requisição
    // Given a API está em execução
    // When uma requisição POST vazia é enviada para /auth/login
    // Then a resposta retorna erro 400 ou 401
    const response = await request.post('/auth/login', {
      data: {},
    });

    expect(response.ok()).toBeFalsy();
  });
});
