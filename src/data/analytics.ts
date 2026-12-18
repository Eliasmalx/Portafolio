import type { BeforeSendEvent } from '@vercel/analytics';

export function isMeasuredPath(path: string) {
  return ['/', '/en', '/en/', '/servicios', '/servicios/'].includes(path);
}

export function filterVisit(event: BeforeSendEvent, origin: string) {
  if (event.type !== 'pageview') return null;
  const url = URL.parse(event.url, origin);
  if (!url || url.origin !== origin || !isMeasuredPath(url.pathname)) {
    return null;
  }
  return { ...event, url: origin + url.pathname };
}
