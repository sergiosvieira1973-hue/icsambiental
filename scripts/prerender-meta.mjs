import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const base = await readFile(path.join(dist, 'index.html'), 'utf8');
const site = 'https://icsambiental.com.br';
const esc = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

async function entries(file) {
  const source = await readFile(path.join(root, file), 'utf8');
  return [...source.matchAll(/title: '([^']+)',\s*\n\s*slug: '([^']+)'[\s\S]*?seoTitle: '([^']+)',\s*\n\s*seoDescription: '([^']+)'/g)]
    .map(([, title, slug, seoTitle, seoDescription]) => ({ title, slug, seoTitle, seoDescription }));
}

const services = await entries('src/data/services.ts');
const articles = await entries('src/data/articles.ts');
const pages = [
  { route: 'servicos', title: 'Serviços', seoTitle: 'Serviços em Resíduos, Coleta Urbana e Licenciamento | ICS', seoDescription: 'Diagnóstico e fiscalização de contratos de coleta, custo por tonelada, PGRS, licenciamento ambiental, auditoria, ESG e gestão de resíduos.' },
  ...services.map(item => ({ ...item, route: `servicos/${item.slug}` })),
  { route: 'quem-somos', title: 'Quem somos', seoTitle: 'Quem Somos, Sergio Vieira e a ICS Serviços Especializados', seoDescription: 'Conheça Sergio Vieira e a ICS, consultoria em contratos de coleta urbana, gestão de resíduos, licenciamento, auditoria e ESG.' },
  { route: 'parcerias', title: 'Parcerias', seoTitle: 'Parcerias | ICS Serviços Especializados', seoDescription: 'Parcerias da ICS Serviços Especializados em gestão ambiental, resíduos, educação e operação.' },
  { route: 'artigos', title: 'Artigos', seoTitle: 'Artigos sobre Coleta Urbana, Resíduos e Licenciamento | ICS', seoDescription: 'Artigos práticos sobre rota de coleta, custo por tonelada, contratos de limpeza urbana, resíduos, licenciamento e conformidade.' },
  ...articles.map(item => ({ ...item, route: `artigos/${item.slug}` })),
  { route: 'noticias', title: 'Notícias', seoTitle: 'Notícias | ICS Serviços Especializados', seoDescription: 'Notícias e atualizações da ICS Serviços Especializados sobre gestão ambiental e resíduos.' },
  { route: 'contato', title: 'Contato', seoTitle: 'Contato e Orçamento | ICS Serviços Especializados', seoDescription: 'Peça orçamento de diagnóstico de coleta urbana, fiscalização de contrato, custo por tonelada, PGRS, licenciamento, auditoria ou ESG.' },
  { route: 'politica-de-privacidade', title: 'Política de Privacidade', seoTitle: 'Política de Privacidade | ICS Serviços Especializados', seoDescription: 'Política de privacidade do site da ICS Serviços Especializados.' },
  { route: 'termos-de-uso', title: 'Termos de Uso', seoTitle: 'Termos de Uso | ICS Serviços Especializados', seoDescription: 'Termos de uso do site da ICS Serviços Especializados.' },
];

function render(page) {
  const url = `${site}/${page.route}/`;
  return base
    .replace(/<title>.*?<\/title>/, `<title>${esc(page.seoTitle)}</title>`)
    .replace(/(<meta name="description" content=").*?(" \/>)/, `$1${esc(page.seoDescription)}$2`)
    .replace(/(<link rel="canonical" href=").*?(" \/>)/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=").*?(" \/>)/, `$1${esc(page.seoTitle)}$2`)
    .replace(/(<meta property="og:description" content=").*?(" \/>)/, `$1${esc(page.seoDescription)}$2`)
    .replace(/(<meta property="og:url" content=").*?(" \/>)/, `$1${url}$2`)
    .replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript><h1>${esc(page.title)}</h1><p>${esc(page.seoDescription)}</p><p>ICS EMPREENDIMENTOS LTDA · CNPJ 52.450.033/0001-37 · Rio de Janeiro, RJ</p><p>WhatsApp +55 21 99362-7669 · contato@icsambiental.com.br</p><p><a href="/">Início</a> · <a href="/servicos">Serviços</a> · <a href="/quem-somos">Quem somos</a> · <a href="/contato">Contato</a></p></noscript>`);
}

for (const page of pages) {
  const dir = path.join(dist, page.route);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), render(page));
}

const notFound = render({
  route: '404',
  title: 'Página não encontrada',
  seoTitle: 'Página não encontrada | ICS Serviços Especializados',
  seoDescription: 'A página que você procurou não existe ou mudou de endereço. Veja os serviços da ICS ou fale no WhatsApp.',
}).replace('<meta name="robots" content="index, follow" />', '<meta name="robots" content="noindex, follow" />');
await writeFile(path.join(dist, '404.html'), notFound);
console.log(`Pré renderizadas ${pages.length} páginas internas e 404.html`);
