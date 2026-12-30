import { Link } from 'react-router-dom';
import { Calendar, Clock, ExternalLink, Linkedin } from 'lucide-react';
import Layout from '@/components/Layout';
import PageHero from '@/components/PageHero';
import SEOHead from '@/components/SEOHead';
import { articles } from '@/data/articles';
import { linkedinPosts } from '@/data/linkedinPosts';
import heroArticles from '@/assets/hero-articles.jpg';

const Articles = () => {
  return (
    <Layout>
      <SEOHead
        title="Artigos sobre Coleta Urbana, Resíduos e Licenciamento | ICS"
        description="Artigos práticos sobre rota de coleta, custo por tonelada, contratos de limpeza urbana, resíduos, licenciamento e conformidade."
      />
      <PageHero
        title="Artigos"
        description="Leitura de campo sobre coleta urbana, resíduos, contratos e licenciamento."
        image={heroArticles}
      />

      {/* LinkedIn Posts Section — lightweight links instead of heavy embeds */}
      {linkedinPosts.length > 0 && (
        <section className="container mx-auto px-4 py-10 border-b border-border">
          <div className="flex items-center gap-3 mb-6">
            <Linkedin size={24} className="text-[#0A66C2]" />
            <h2 className="font-heading text-xl font-bold text-foreground">Posts do LinkedIn</h2>
            <a
              href="https://www.linkedin.com/in/sergio-vieira-ambiental"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto text-sm text-primary hover:underline"
            >
              Ver perfil completo →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {linkedinPosts.map((post, index) => (
              <a
                key={index}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border border-border rounded-lg p-4 bg-card hover:shadow-sm transition-shadow"
              >
                <Linkedin size={20} className="text-[#0A66C2] shrink-0" />
                <span className="text-sm font-medium text-foreground line-clamp-1">{post.label || 'Ver post no LinkedIn'}</span>
                <ExternalLink size={14} className="text-muted-foreground shrink-0 ml-auto" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Artigos escritos */}
      <section className="container mx-auto px-4 py-10">
        <h2 className="font-heading text-xl font-bold text-foreground mb-6">Artigos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => {
            const isExternal = !!article.externalLink;
            const Wrapper = isExternal ? 'a' : Link;
            const wrapperProps = isExternal
              ? { href: article.externalLink, target: '_blank', rel: 'noopener noreferrer' }
              : { to: `/artigos/${article.slug}` };
            return (
              <Wrapper
                key={article.slug}
                {...(wrapperProps as any)}
                className="group border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-card"
              >
                {article.coverImage ? (
                  <img src={article.coverImage} alt={article.title} className="w-full h-40 object-cover" loading="lazy" />
                ) : (
                  <div className="bg-primary/5 h-40 flex items-center justify-center">
                    <span className="font-heading text-5xl font-bold text-primary/20">{article.category.charAt(0)}</span>
                  </div>
                )}
                <div className="p-5">
                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-secondary text-muted-foreground mb-3">
                    {article.category}
                  </span>
                  <h3 className="font-heading text-base font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {article.title}
                    {isExternal && <ExternalLink size={14} className="inline ml-1 opacity-60" />}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(`${article.date}T12:00:00`).toLocaleDateString('pt-BR')}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {article.readingTime}</span>
                  </div>
                </div>
              </Wrapper>
            );
          })}
        </div>
      </section>
    </Layout>
  );
};

export default Articles;
