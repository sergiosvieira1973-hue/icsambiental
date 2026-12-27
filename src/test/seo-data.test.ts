import { describe, expect, it } from 'vitest';
import { services } from '@/data/services';
import { articles } from '@/data/articles';

describe('dados de busca do site', () => {
  it('mantém slugs únicos e páginas prioritárias publicáveis', () => {
    const slugs = services.map(service => service.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toEqual(expect.arrayContaining([
      'gestao-contratos-coleta',
      'diagnostico-contrato-limpeza-urbana',
      'fiscalizacao-contrato-coleta',
      'custo-por-tonelada-coleta',
      'pgrs',
      'licenciamento-ambiental',
      'auditorias-ambientais',
      'consultoria-sustentabilidade-esg',
    ]));
  });

  it('exige título, descrição, conteúdo e links relacionados válidos', () => {
    const slugs = new Set(services.map(service => service.slug));
    for (const service of services) {
      expect(service.seoTitle.length).toBeGreaterThan(20);
      expect(service.seoDescription.length).toBeGreaterThan(60);
      expect(service.problemSolved.length).toBeGreaterThan(0);
      expect(service.deliverables.length).toBeGreaterThan(0);
      expect(service.faq.length).toBeGreaterThan(0);
      for (const related of service.relatedSlugs ?? []) expect(slugs.has(related)).toBe(true);
    }
  });

  it('mantém artigos com conteúdo e links internos para serviços existentes', () => {
    const slugs = new Set(services.map(service => service.slug));
    for (const article of articles) {
      expect(article.content.length).toBeGreaterThan(3);
      const links = article.content.join(' ').matchAll(/\(\/servicos\/([^)]+)\)/g);
      for (const link of links) expect(slugs.has(link[1])).toBe(true);
    }
  });
});
