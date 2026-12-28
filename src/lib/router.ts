import { useEffect, useState } from 'react';

export interface RouteState {
  path: string;
  segments: string[];
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '').trim();
  const clean = raw === '' || raw === '/' ? '/' : raw.startsWith('/') ? raw : `/${raw}`;
  const pathWithoutQuery = clean.split('?')[0];
  const segments = pathWithoutQuery.split('/').filter(Boolean);
  return {
    path: pathWithoutQuery === '/' ? '/' : `/${segments.join('/')}`,
    segments,
  };
}

export function navigateTo(path: string): void {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  window.location.hash = normalized === '/' ? '#/' : `#${normalized}`;
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

export function useHashRoute(): RouteState {
  const [route, setRoute] = useState<RouteState>(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return route;
}
