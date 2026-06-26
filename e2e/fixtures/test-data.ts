export const VALID_USER = {
  email: process.env.TEST_USER_EMAIL || '',
  password: process.env.TEST_USER_PASSWORD || '',
};

export const INVALID_USER = {
  email: 'usuario.invalido@teste.com',
  password: 'senhaErrada123!',
};

const uid = Date.now();

export const TEST_MACHINE = {
  name: `Torno CNC QA-${uid}`,
  model: 'VMC-850',
  manufacturer: 'Romi',
  year: '2024',
  serialNumber: `SN-QA-${uid}`,
};

export const TEST_QUOTE = {
  description: `Orçamento Teste QA-${uid}`,
};

export const TEST_WORK_ORDER = {
  description: `OS Teste QA-${uid}`,
};
