export const ANALYTICS_CONSENT_KEY = 'ics_analytics_consent';

export type AnalyticsConsent = 'accepted' | 'declined' | null;

export function normalizePagePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function classifyContactLink(href: string): 'whatsapp_click' | 'email_click' | 'phone_click' | null {
  const value = href.trim().toLowerCase();
  if (value.includes('wa.me/') || value.includes('api.whatsapp.com/')) return 'whatsapp_click';
  if (value.startsWith('mailto:')) return 'email_click';
  if (value.startsWith('tel:')) return 'phone_click';
  return null;
}

export function isValidMeasurementId(value: string | undefined): value is string {
  return Boolean(value && /^G-[A-Z0-9]+$/i.test(value.trim()));
}

export function getMeasurementId(): string | null {
  const value = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
  return isValidMeasurementId(value) ? value.trim() : null;
}

export function readAnalyticsConsent(): AnalyticsConsent {
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    return value === 'accepted' || value === 'declined' ? value : null;
  } catch {
    return null;
  }
}

export function saveAnalyticsConsent(consent: Exclude<AnalyticsConsent, null>): void {
  try {
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, consent);
  } catch {
    // A medição continua opcional quando o navegador bloqueia armazenamento.
  }
}

let loadedMeasurementId: string | null = null;

export function loadGoogleAnalytics(measurementId: string): void {
  if (loadedMeasurementId === measurementId) return;
  loadedMeasurementId = measurementId;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };

  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackAnalyticsEvent(
  eventName: string,
  parameters: Record<string, string | number | boolean> = {},
): void {
  if (readAnalyticsConsent() !== 'accepted' || !getMeasurementId()) return;
  window.gtag?.('event', eventName, parameters);
}

export function trackPageView(pathname: string, title: string): void {
  trackAnalyticsEvent('page_view', {
    page_path: normalizePagePath(pathname),
    page_title: title,
    page_location: `${window.location.origin}${normalizePagePath(pathname)}`,
  });
}
