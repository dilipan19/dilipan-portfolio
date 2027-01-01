import { roles, purposes } from '../data/portfolio';
const id = import.meta.env.PUBLIC_GA_MEASUREMENT_ID;
const key = 'portfolio-analytics';
export const privacySignal =
  navigator.doNotTrack === '1' ||
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
export const available = !!id && /^G-[A-Z0-9]+$/.test(id) && !privacySignal && import.meta.env.PROD;
const ga = window as Window & { dataLayer?: IArguments[] };
let active = false;
let loaded = false;
function tag(..._args: unknown[]) {
  (ga.dataLayer ??= []).push(arguments);
}
export function preference() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function choose(allow: boolean) {
  if (!available) return;
  try {
    localStorage.setItem(key, allow ? 'yes' : 'no');
  } catch {
    /* Session only */
  }
  active = allow;
  Reflect.set(ga, 'ga-disable-' + id, !allow);
  if (!allow) {
    if (loaded) tag('consent', 'update', { analytics_storage: 'denied' });
    return;
  }
  if (loaded) {
    tag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  tag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  tag('js', new Date());
  tag('config', id, {
    page_location: location.origin + location.pathname,
    page_referrer: '',
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(script);
}
type Action =
  | 'email_menu_opened'
  | 'email_address_copied'
  | 'contact_form_started'
  | 'contact_form_submitted'
  | 'contact_form_failed'
  | 'email_provider_selected'
  | 'resume_download_clicked'
  | 'social_link_clicked'
  | 'portfolio_section_viewed';
export function track(action: Action, params: Record<string, string> = {}) {
  if (active) tag('event', action, params);
}
export function trackAcceptance(data: FormData) {
  const role = String(data.get('visitor_role'));
  const purpose = String(data.get('enquiry_purpose'));
  if (roles.includes(role) && purposes.includes(purpose))
    track('contact_form_submitted', { role_category: role, purpose_category: purpose });
}
export function observePortfolio() {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a');
    if (!link) return;
    const { provider, resume, social } = link.dataset;
    if (provider) track('email_provider_selected', { email_provider: provider });
    if (resume) track('resume_download_clicked', { link_location: resume });
    if (social) track('social_link_clicked', { social_platform: social });
  });
  if (!('IntersectionObserver' in window)) return;
  const seen = new Set<Element>();
  const timers = new Map<Element, number>();
  const sections = document.querySelectorAll('main section[id],main .hero');
  let observer: IntersectionObserver;
  function restart() {
    observer?.disconnect();
    timers.forEach((timer) => clearTimeout(timer));
    timers.clear();
    if (!active || document.hidden) return;
    // Tall sections need a lower ratio to cover half the viewport.
    const thresholds = Array.from(sections, (el) =>
      Math.min(0.5, innerHeight / (2 * el.getBoundingClientRect().height)),
    );
    observer = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRect, boundingClientRect } of entries) {
          if (seen.has(target)) continue;
          if (intersectionRect.height < Math.min(innerHeight, boundingClientRect.height) * 0.5) {
            clearTimeout(timers.get(target));
            timers.delete(target);
          } else if (!timers.has(target)) {
            timers.set(
              target,
              window.setTimeout(() => {
                timers.delete(target);
                if (!active || document.hidden) return;
                track('portfolio_section_viewed', { section_id: target.id || 'hero' });
                seen.add(target);
                observer.unobserve(target);
              }, 1000),
            );
          }
        }
      },
      { threshold: thresholds },
    );
    sections.forEach((section) => {
      if (!seen.has(section)) observer.observe(section);
    });
  }
  document.addEventListener('visibilitychange', restart);
  window.addEventListener('resize', restart);
  if ('ResizeObserver' in window) {
    const resize = new ResizeObserver(restart);
    sections.forEach((section) => resize.observe(section));
  }
  restart();
  return restart;
}
