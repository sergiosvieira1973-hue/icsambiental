export const WHATSAPP_NUMBER = '5521993627669';
export const WHATSAPP_MESSAGE =
  'Olá! Vim pelo site da ICS e quero conversar sobre diagnóstico de contrato de limpeza urbana e coleta de resíduos. Podemos conversar?';
export const whatsappUrl = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
export const whatsappServiceUrl = (serviceTitle: string) =>
  whatsappUrl(
    `Olá! Vim pela página ${serviceTitle} no site da ICS e quero conversar sobre esse serviço. Podemos conversar?`,
  );
export const whatsappArticleUrl = (articleTitle: string) =>
  whatsappUrl(
    `Olá! Vim pelo artigo ${articleTitle} no site da ICS e quero conversar sobre diagnóstico de contrato de limpeza urbana. Podemos conversar?`,
  );
export const WHATSAPP_URL = whatsappUrl();
export const EMAIL = 'contato@icsambiental.com.br';
export const PHONE_DISPLAY = '+55 21 99362-7669';
export const LEGAL_NAME = 'ICS EMPREENDIMENTOS LTDA';
export const CNPJ = '52.450.033/0001-37';
export const BUSINESS_HOURS = 'Segunda a sexta, em horário comercial, das 8h às 18h.';
export const SITE_URL = 'https://icsambiental.com.br';
