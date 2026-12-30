import condicionantesImg from '@/assets/articles/condicionantes.jpg';
import rotaMalDesenhadaImg from '@/assets/articles/rota-mal-desenhada.jpg';

export interface Article {
  title: string;
  slug: string;
  coverImage?: string;
  excerpt: string;
  content: string[];
  category: string;
  tags: string[];
  date: string;
  readingTime: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  externalLink?: string;
}

export const articles: Article[] = [
  {
    title: 'Rota mal desenhada custa mais caro que caminhão parado. E ninguém coloca isso na planilha.',
    slug: 'rota-mal-desenhada-custa-mais-caro',
    coverImage: rotaMalDesenhadaImg,
    excerpt: 'Caminhão parado todo mundo vê. Rota mal desenhada come o contrato em silêncio, escondida no custo por tonelada.',
    content: [
      'Caminhão parado todo mundo vê. Rota mal desenhada quase ninguém enxerga. E é ela que come o contrato em silêncio, todo dia, sem fazer barulho.',
      'O caminhão sai no horário. A equipe está completa. A coleta acontece. No papel, a operação cumpriu o dia. Só que cumpriu rodando mais do que precisava, voltando pelo caminho errado, esperando onde não devia esperar e gastando hora de gente e de máquina onde não havia resíduo para coletar.',
      'Isso não aparece como prejuízo. Aparece diluído no custo por tonelada. E custo por tonelada mal lido vira discussão errada. A empresa pede reequilíbrio. A prefeitura aperta a fiscalização. Os dois brigam pelo preço. Ninguém abre o desenho da rota.',
      '## Onde a rota perde dinheiro',
      'Perde quando o setor foi desenhado no mapa e nunca foi conferido na rua. A cidade cresceu, o comércio mudou, o ponto de geração pesada mudou de lugar e a rota continuou a mesma.',
      'Perde quando o caminhão cruza a própria área para descarregar e volta vazio pelo mesmo caminho que acabou de coletar. Quilômetro rodado sem coleta é custo puro. Combustível, pneu, manutenção e hora de equipe pagos para transportar ar.',
      'Perde quando a sequência ignora o horário real da cidade. Coletar rua de comércio no pico, escola na saída dos alunos e avenida travada no mesmo desenho que funcionava anos atrás é pagar hora extra para disputar espaço com o trânsito.',
      'Perde quando a reserva técnica não acompanha a jornada da equipe. Escala nova com rota velha é a receita do rombo. Muda o regime de trabalho, mantém o mesmo dimensionamento e o resultado aparece no primeiro mês em falta coberta às pressas, equipe incompleta e coleta atrasada.',
      '## O que eu olho antes de falar em custo',
      'Eu não começo pelo preço da tonelada. Começo por cinco perguntas simples.',
      '1. Quantos quilômetros o caminhão roda por tonelada coletada em cada setor',
      '2. Quanto tempo da jornada é coleta de verdade e quanto é deslocamento, espera e retorno',
      '3. Onde estão hoje os pontos de maior geração e se a rota passa por eles na hora certa',
      '4. Quantas vezes a mesma rua é atravessada sem coleta no mesmo turno',
      '5. Qual é o tamanho real da reserva para a coleta não cair em dia de folga concentrada, falta e manutenção',
      'Quem responde isso com número de campo descobre rápido se o problema é preço, equipe, frota ou desenho. Na minha experiência em contratos municipais no Rio de Janeiro, em São Paulo e na Paraíba, o desenho costuma ser o culpado que ninguém chamou para a reunião.',
      'Rota boa não é rota curta no mapa. É rota que coleta mais tonelada com menos quilômetro, menos hora improdutiva e menos desgaste de gente e de caminhão. Isso é margem para a empresa, previsibilidade para a prefeitura e rua limpa para quem mora nela.',
      'Antes de discutir reajuste, reequilíbrio ou troca de frota, vale uma pergunta honesta. A sua rota foi desenhada para a cidade que existe hoje ou para a cidade que existia quando o contrato foi assinado?',
      'Se na sua cidade ou no seu contrato a coleta custa caro e a rua continua suja, conheça o [diagnóstico de contrato de limpeza urbana](/servicos/diagnostico-contrato-limpeza-urbana). É esse olhar de rota, custo por tonelada e fiscalização que a ICS leva para dentro da operação.',
      'Sergio Vieira, Gestor Ambiental e Gerente Operacional.',
    ],
    category: 'Limpeza urbana',
    tags: ['rota de coleta','custo por tonelada','contrato de limpeza urbana','fiscalização'],
    date: '2026-12-30',
    readingTime: '4 min',
    author: 'Sergio Vieira',
    seoTitle: 'Rota mal desenhada custa mais caro que caminhão parado | ICS',
    seoDescription: 'Rota mal desenhada encarece a coleta em quilômetro, hora de equipe e custo por tonelada. Veja onde o contrato perde dinheiro.',
  },
  {
    title: 'Como organizar condicionantes e prazos sem perder controle operacional',
    slug: 'organizar-condicionantes-prazos',
    coverImage: condicionantesImg,
    excerpt: 'Um método prático para não deixar condicionantes de licença ambiental virarem passivos por falta de acompanhamento.',
    content: [
      'Condicionante não é papel guardado na pasta da licença. É compromisso com prazo, responsável e evidência. Quando ninguém organiza isso, a empresa descobre o vencimento na fiscalização ou na renovação.',
      '## Comece pelo inventário',
      'Liste cada condicionante com texto original, prazo, frequência, responsável interno, documento que comprova o cumprimento e situação atual. Sem esse inventário, qualquer planilha vira chute.',
      '## Separe prazo de evidência',
      'Cumprir e não comprovar gera quase o mesmo problema que não cumprir. Guarde protocolo, relatório, certificado, foto datada e registro de treinamento ligados à condicionante correspondente.',
      '## Crie rotina de revisão',
      'Revise vencimentos próximos em reunião curta e regular. O que está atrasado precisa de plano, responsável e data. O que depende de fornecedor precisa de cobrança registrada.',
      'Se a sua licença tem condicionantes espalhadas em e mail, pasta e memória de funcionário, conheça nosso serviço de [auditorias ambientais](/servicos/auditorias-ambientais) e de [licenciamento ambiental](/servicos/licenciamento-ambiental).',
    ],
    category: 'Gestão',
    tags: ['condicionantes', 'licença ambiental', 'gestão operacional'],
    date: '2025-02-10',
    readingTime: '5 min',
    author: 'Equipe ICS Serviços Especializados',
    seoTitle: 'Como organizar condicionantes de licença ambiental | ICS Serviços Especializados',
    seoDescription: 'Método prático para acompanhar condicionantes e prazos de licenças ambientais sem perder controle.',
      },

  {
    title: 'Como ler o custo por tonelada sem cair na média do contrato',
    slug: 'como-ler-custo-por-tonelada-coleta',
    excerpt: 'A média do contrato esconde rota cara e setor mal desenhado. Abra o custo por tonelada por quilômetro, equipe, frota e setor.',
    content: [
      'Dividir o custo do mês pela tonelagem coletada é só o começo. Esse número médio pode parecer aceitável enquanto uma rota consome frota, hora extra e manutenção muito acima do que entrega.',
      '## Abra o número',
      'Separe custo por setor ou rota quando houver dado. Relacione tonelagem com quilômetro rodado, hora de equipe, combustível, manutenção, disponibilidade de frota e destinação. É nessa abertura que aparece o setor mal desenhado.',
      '## Compare coisas comparáveis',
      'Rota densa de centro não se compara com rota extensa de bairro afastado sem considerar distância até a descarga, trânsito, tipo de geração e horário. Comparação sem contexto pune equipe e premia desenho ruim.',
      '## Custo baixo nem sempre é eficiência',
      'Tonelada barata com rua suja, equipe incompleta, reserva inexistente e manutenção adiada pode ser passivo contratual disfarçado de economia.',
      'Para transformar o indicador em decisão, veja o serviço de [custo por tonelada na coleta](/servicos/custo-por-tonelada-coleta) e o [diagnóstico de contrato de limpeza urbana](/servicos/diagnostico-contrato-limpeza-urbana).',
    ],
    category: 'Limpeza urbana',
    tags: ['custo por tonelada','coleta de resíduos','gestão de contratos'],
    date: '2026-12-26',
    readingTime: '3 min',
    author: 'Sergio Vieira',
    seoTitle: 'Como ler o custo por tonelada na coleta de resíduos | ICS',
    seoDescription: 'Aprenda a abrir o custo por tonelada por rota, quilômetro, equipe e frota para encontrar onde o contrato de coleta perde margem.',
  },
];
