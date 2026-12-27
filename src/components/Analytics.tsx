import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import {
  classifyContactLink,
  getMeasurementId,
  loadGoogleAnalytics,
  normalizePagePath,
  readAnalyticsConsent,
  saveAnalyticsConsent,
  trackAnalyticsEvent,
  trackPageView,
  type AnalyticsConsent,
} from '@/lib/analytics';

const Analytics = () => {
  const location = useLocation();
  const measurementId = getMeasurementId();
  const [consent, setConsent] = useState<AnalyticsConsent>(() => readAnalyticsConsent());

  useEffect(() => {
    if (!measurementId || consent !== 'accepted') return;
    loadGoogleAnalytics(measurementId);
    trackPageView(location.pathname, document.title);
  }, [consent, location.pathname, measurementId]);

  useEffect(() => {
    if (!measurementId || consent !== 'accepted') return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const eventName = classifyContactLink(anchor.href);
      if (!eventName) return;
      trackAnalyticsEvent(eventName, {
        page_path: normalizePagePath(window.location.pathname),
        link_text: (anchor.textContent || '').trim().slice(0, 80),
      });
    };

    const onSubmit = () => {
      trackAnalyticsEvent('whatsapp_click', {
        page_path: normalizePagePath(window.location.pathname),
        link_text: 'Formulário de contato',
        contact_method: 'contact_form',
      });
    };

    document.addEventListener('click', onClick, true);
    document.addEventListener('submit', onSubmit, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('submit', onSubmit, true);
    };
  }, [consent, measurementId]);

  if (!measurementId || consent !== null) return null;

  const choose = (value: Exclude<AnalyticsConsent, null>) => {
    saveAnalyticsConsent(value);
    setConsent(value);
  };

  return (
    <div className="fixed bottom-4 left-4 right-20 z-50 max-w-md rounded-lg border bg-background p-4 shadow-lg sm:right-auto">
      <p className="text-sm leading-relaxed text-muted-foreground">
        Usamos medição de visitas para saber quais páginas geram contato. Você pode aceitar ou recusar.{' '}
        <Link to="/politica-de-privacidade" className="font-medium text-primary underline">
          Política de Privacidade
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={() => choose('accepted')}>Aceitar</Button>
        <Button size="sm" variant="outline" onClick={() => choose('declined')}>Recusar</Button>
      </div>
    </div>
  );
};

export default Analytics;
