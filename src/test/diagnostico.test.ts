import { describe, expect, it } from 'vitest';
import { services } from '@/data/services';

describe('diagnóstico de contrato em até 30 dias', () => {
  const diagnostico = services.find(s => s.slug === 'diagnostico-contrato-limpeza-urbana');

  it('existe e diz para quem é e para quem não é', () => {
    expect(diagnostico).toBeDefined();
    expect(diagnostico?.targetAudience).toContain('contrato em execução');
    expect(diagnostico?.notFor).toContain('Sem acesso');
  });

  it('deixa o prazo e os limites claros sem prometer economia', () => {
    expect(diagnostico?.typicalTimeline).toContain('Até 30 dias');
    expect(diagnostico?.exclusions).toContain('Garantia de economia, de reequilíbrio ou de resultado em licitação');
    expect(diagnostico?.requiredDocuments.join(' ')).toContain('acompanhar rotas selecionadas');
  });
});
