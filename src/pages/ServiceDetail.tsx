import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/Layout';
import ContactForm from '@/components/ContactForm';
import SEOHead from '@/components/SEOHead';
import { services } from '@/data/services';
import { SITE_URL, whatsappServiceUrl } from '@/lib/constants';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find(s => s.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!service) return <Navigate to="/servicos" replace />;

  const url = `${SITE_URL}/servicos/${service.slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.title,
      serviceType: service.category,
      description: service.seoDescription,
      url,
      areaServed: { '@type': 'Country', name: 'Brasil' },
      provider: { '@id': `${SITE_URL}/#empresa` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Serviços', item: `${SITE_URL}/servicos` },
        { '@type': 'ListItem', position: 3, name: service.title, item: url },
      ],
    },
    ...(service.faq.length > 0
      ? [{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: service.faq.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }]
      : []),
  ];

  return (
    <Layout>
      <SEOHead title={service.seoTitle} description={service.seoDescription} jsonLd={jsonLd} />
      {/* Breadcrumb */}
      <div className="bg-background-alt border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link to="/servicos" className="hover:text-primary transition-colors flex items-center gap-1">
              <ArrowLeft size={14} />
              Serviços
            </Link>
            <span>/</span>
            <span className="text-foreground font-medium truncate">{service.title}</span>
          </div>
        </div>
      </div>

      <article className="container mx-auto px-4 py-10 md:py-14">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-secondary text-muted-foreground mb-4">
            {service.category}
          </span>
          <h1 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4">
            {service.title}
          </h1>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{service.shortSummary}</p>

          {/* Problem */}
          <section className="mb-10">
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">O problema que resolvemos</h2>
            {service.problemSolved.map((p, i) => (
              <p key={i} className="text-muted-foreground mb-3 leading-relaxed">{p}</p>
            ))}
          </section>

          {/* Description */}
          <section className="mb-10">
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">O que fazemos</h2>
            {service.description.map((p, i) => (
              <p key={i} className="text-muted-foreground mb-3 leading-relaxed">{p}</p>
            ))}
            {service.targetAudience && (
              <div className="bg-secondary rounded-lg p-4 mt-4">
                <p className="text-sm font-medium text-foreground">Para quem é</p>
                <p className="text-sm text-muted-foreground mt-1">{service.targetAudience}</p>
              </div>
            )}
            {service.notFor && (
              <div className="border border-border rounded-lg p-4 mt-4">
                <p className="text-sm font-medium text-foreground">Para quem não é</p>
                <p className="text-sm text-muted-foreground mt-1">{service.notFor}</p>
              </div>
            )}
          </section>

          {/* Deliverables */}
          <section className="mb-10">
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">O que entregamos</h2>
            <ul className="space-y-2">
              {service.deliverables.map((d, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-accent shrink-0 mt-1" />
                  <span className="text-muted-foreground">{d}</span>
                </li>
              ))}
            </ul>
          </section>

          {service.exclusions && service.exclusions.length > 0 && (
            <section className="mb-10">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-4">O que não entra neste escopo</h2>
              <ul className="space-y-2">
                {service.exclusions.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Steps */}
          <section className="mb-10">
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Etapas do processo</h2>
            <ol className="space-y-3">
              {service.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground pt-0.5">{s}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Required Documents */}
          <section className="mb-10">
            <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Documentos necessários</h2>
            <ul className="space-y-2">
              {service.requiredDocuments.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-muted-foreground">
                  <span className="text-primary">•</span>
                  {d}
                </li>
              ))}
            </ul>
          </section>

          {/* Timeline */}
          <section className="mb-10 bg-secondary rounded-lg p-5">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={18} className="text-primary" />
              <h2 className="font-heading text-lg font-semibold text-foreground">Prazo estimado</h2>
            </div>
            <p className="text-muted-foreground">{service.typicalTimeline}</p>
            <p className="text-xs text-muted-foreground mt-2 italic">
              O prazo conta a partir das informações e dos acessos combinados no início do trabalho.
            </p>
          </section>

          {/* FAQ */}
          {service.faq.length > 0 && (
            <section className="mb-10">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Perguntas frequentes</h2>
              <div className="space-y-2">
                {service.faq.map((f, i) => (
                  <div key={i} className="border border-border rounded-lg">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left"
                    >
                      <span className="font-medium text-foreground text-sm">{f.q}</span>
                      {openFaq === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                    {openFaq === i && (
                      <div className="px-4 pb-4">
                        <p className="text-sm text-muted-foreground">{f.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}


          {service.relatedSlugs && service.relatedSlugs.length > 0 && (
            <section className="mb-10">
              <h2 className="font-heading text-xl font-semibold text-foreground mb-4">Serviços relacionados</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.relatedSlugs.map(slug => services.find(s => s.slug === slug)).filter(Boolean).map(related => (
                  <Link key={related!.slug} to={`/servicos/${related!.slug}`} className="border border-border rounded-lg p-4 bg-card hover:shadow-md transition-shadow">
                    <span className="font-medium text-foreground">{related!.title}</span>
                    <span className="block text-sm text-muted-foreground mt-1">{related!.shortSummary}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* CTA */}
          <section className="bg-primary rounded-lg p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold text-primary-foreground mb-3">
              Precisa desse serviço?
            </h2>
            <p className="text-primary-foreground/80 mb-6">
              Fale conosco para um diagnóstico rápido e uma proposta sob medida.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a href={whatsappServiceUrl(service.title)} target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="gap-2 w-full sm:w-auto">
                  <MessageCircle size={18} />
                  WhatsApp
                </Button>
              </a>
            </div>
            <div className="bg-card rounded-lg p-5">
              <h3 className="font-heading text-base font-semibold text-foreground mb-3">Ou envie uma mensagem</h3>
              <ContactForm compact />
            </div>
          </section>
        </div>
      </article>
    </Layout>
  );
};

export default ServiceDetail;
