import { describe, expect, it } from 'vitest';
import { classifyContactLink, isValidMeasurementId, normalizePagePath } from '@/lib/analytics';

describe('medição do site ICS', () => {
  it('normaliza páginas com barra final como o Google indexou', () => {
    expect(normalizePagePath('/')).toBe('/');
    expect(normalizePagePath('/servicos')).toBe('/servicos/');
    expect(normalizePagePath('/servicos/custo-por-tonelada-coleta/')).toBe('/servicos/custo-por-tonelada-coleta/');
  });

  it('classifica apenas cliques de contato', () => {
    expect(classifyContactLink('https://wa.me/5521993627669?text=Oi')).toBe('whatsapp_click');
    expect(classifyContactLink('mailto:contato@icsambiental.com.br')).toBe('email_click');
    expect(classifyContactLink('https://icsambiental.com.br/servicos/')).toBeNull();
  });

  it('aceita somente identificador válido do Google Analytics', () => {
    expect(isValidMeasurementId('G-ABC123XYZ')).toBe(true);
    expect(isValidMeasurementId('UA-123')).toBe(false);
    expect(isValidMeasurementId(undefined)).toBe(false);
  });
});
