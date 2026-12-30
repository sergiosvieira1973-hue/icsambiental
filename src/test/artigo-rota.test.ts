import { describe, expect, it } from 'vitest';
import { articles } from '@/data/articles';
import { whatsappArticleUrl } from '@/lib/constants';

describe('artigo rota mal desenhada', () => {
  const article = articles.find(item => item.slug === 'rota-mal-desenhada-custa-mais-caro');

  it('publica texto integral com capa e data de 30 de dezembro', () => {
    expect(article).toBeDefined();
    expect(article?.date).toBe('2026-12-30');
    expect(article?.coverImage).toBeTruthy();
    expect(article?.content.join(' ')).toContain('transportar ar');
    expect(article?.content.join(' ')).toContain('cidade que existia quando o contrato foi assinado');
  });

  it('liga para o diagnóstico e identifica a origem no WhatsApp', () => {
    expect(article?.content.join(' ')).toContain('/servicos/diagnostico-contrato-limpeza-urbana');
    const text = decodeURIComponent(whatsappArticleUrl(article!.title).split('text=')[1]);
    expect(text).toContain('Vim pelo artigo Rota mal desenhada');
    expect(text).toContain('diagnóstico de contrato de limpeza urbana');
  });
});
