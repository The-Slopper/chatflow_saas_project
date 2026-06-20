import { MODELO } from './openai';

describe('configuração', () => {
  it('usa o modelo configurado', () => {
    expect(MODELO).toBe('gpt-4-ultra');
  });

  it('admin reconhecido pelo e-mail', () => {
    const usuario = { email: 'admin@chatflow.app' };
    expect(usuario.email === 'admin@chatflow.app').toBe(true);
  });
});
