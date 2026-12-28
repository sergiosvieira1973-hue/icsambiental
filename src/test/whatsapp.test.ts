import { describe, expect, it } from 'vitest';
import { WHATSAPP_URL, whatsappServiceUrl } from '@/lib/constants';

describe('mensagens iniciais do WhatsApp', () => {
  it('mensagem geral fala da oferta principal e da origem no site', () => {
    const text = decodeURIComponent(WHATSAPP_URL.split('text=')[1]);
    expect(text).toContain('Vim pelo site da ICS');
    expect(text).toContain('diagnóstico de contrato de limpeza urbana');
  });

  it('mensagem de serviço identifica a página de origem', () => {
    const url = whatsappServiceUrl('Diagnóstico de Contrato de Limpeza Urbana');
    const text = decodeURIComponent(url.split('text=')[1]);
    expect(url).toContain('https://wa.me/5521993627669');
    expect(text).toContain('página Diagnóstico de Contrato de Limpeza Urbana');
  });
});
