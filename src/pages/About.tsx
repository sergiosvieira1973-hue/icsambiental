import { Shield, Target, MapPin, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import PageHero from '@/components/PageHero';
import SEOHead from '@/components/SEOHead';
import { CNPJ, LEGAL_NAME, WHATSAPP_URL } from '@/lib/constants';
import { MessageCircle } from 'lucide-react';
import heroAbout from '@/assets/hero-about.jpg';
import sergioVieira from '@/assets/sergio-vieira.jpg';

const About = () => {
  return (
    <Layout>
      <SEOHead
        title="Quem Somos, Sergio Vieira e a ICS Serviços Especializados"
        description="Conheça Sergio Vieira e a ICS, consultoria em contratos de coleta urbana, gestão de resíduos, licenciamento, auditoria e ESG."
      />
      <PageHero
        title="Quem somos"
        description="Experiência de campo em limpeza urbana, resíduos e contratos, com método e evidência."
        image={heroAbout}
      />

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-3xl mx-auto space-y-8">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A ICS Serviços Especializados, razão social {LEGAL_NAME}, CNPJ {CNPJ}, é uma empresa de consultoria ambiental especializada em atender outras empresas que precisam licenciar atividades, elaborar estudos e planos ambientais, gerenciar resíduos e manter a conformidade com a legislação ambiental brasileira.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Nosso trabalho começa pela compreensão real do cenário de cada cliente. Não oferecemos soluções genéricas, cada projeto é tratado com análise técnica aprofundada, documentação organizada e acompanhamento ativo junto aos órgãos ambientais.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Acreditamos que consultoria ambiental de qualidade se mede pelo resultado, licença emitida, plano aprovado, operação regularizada. É isso que entregamos.
            </p>
          </div>


          <section className="border border-border rounded-lg p-6 md:p-8 bg-card">
            <div className="flex flex-col sm:flex-row gap-6">
              <img src={sergioVieira} alt="Sergio Vieira, gestor ambiental e gerente operacional" className="w-40 h-48 object-cover rounded-lg shrink-0" loading="lazy" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">À frente da ICS</p>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Sergio Vieira</h2>
                <p className="font-medium text-foreground mb-3">Gestor Ambiental e Gerente Operacional</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">Sergio atua com limpeza urbana, coleta de resíduos sólidos e gestão de contratos municipais, com experiência em operações no Rio de Janeiro, em São Paulo e na Paraíba. O trabalho une leitura de rota, equipe, frota, fiscalização, medição e custo por tonelada.</p>
                <p className="text-sm text-muted-foreground leading-relaxed">Formação em Gestão Ambiental, pós graduação em Auditoria e Perícia Ambiental e formação técnica em Segurança do Trabalho, com registro profissional CREA-RJ e CREA-SP. Na ICS, essa experiência de campo sustenta diagnósticos, fiscalização de contratos, gestão de resíduos, licenciamento, auditorias e agenda ESG ligada à operação.</p>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Target size={24} className="text-primary" />
                <h2 className="font-heading text-lg font-semibold text-foreground">Missão</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Oferecer consultoria ambiental técnica e acessível, traduzindo exigências regulatórias em soluções práticas para empresas de todos os portes.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Eye size={24} className="text-primary" />
                <h2 className="font-heading text-lg font-semibold text-foreground">Visão</h2>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ser referência em consultoria ambiental empresarial no Brasil, reconhecida pela clareza, eficiência e pelo comprometimento com o resultado.
              </p>
            </div>
          </div>

          <div className="border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <Shield size={24} className="text-primary" />
              <h2 className="font-heading text-lg font-semibold text-foreground">Valores</h2>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
              {[
                'Rigor técnico em tudo que produzimos',
                'Transparência na comunicação',
                'Compromisso com prazos e resultados',
                'Ética e responsabilidade profissional',
                'Parceria genuína com o cliente',
                'Melhoria contínua dos processos',
              ].map((v, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary">•</span> {v}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-border rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <MapPin size={24} className="text-primary" />
              <h2 className="font-heading text-lg font-semibold text-foreground">Área de atuação</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              Base no Rio de Janeiro, RJ. Projetos em outras regiões do Brasil são avaliados conforme escopo e necessidade de campo.
            </p>
          </div>

          <div className="text-center pt-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2">
                <MessageCircle size={18} />
                Falar com a ICS Serviços Especializados
              </Button>
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
