import { useState, useEffect, useCallback } from 'react';

const NAV_EVENT = 'vtn:navigate';

const DEFAULT_META = {
  title: 'Vithusan Vijayakumar — AI/ML Student & Developer',
  description:
    'Vithusan Vijayakumar - AI/ML Student & Developer Portfolio. 3rd Year, 1st Semester IT undergraduate specializing in Artificial Intelligence at SLIIT.',
  ogTitle: 'Vithusan Vijayakumar - AI/ML Student & Developer',
  ogDescription:
    '3rd Year IT undergraduate specializing in Artificial Intelligence at SLIIT.',
};

export function normalizePathname(pathname) {
  if (!pathname) return '/';
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function parseRoute(pathname) {
  const normalized = normalizePathname(pathname);
  if (normalized === '/profile') {
    return { page: 'profile', slug: null };
  }
  const projectMatch = normalized.match(/^\/projects\/([^/]+)$/);
  if (projectMatch) {
    return { page: 'project', slug: decodeURIComponent(projectMatch[1]) };
  }
  return { page: 'home', slug: null };
}

export function navigate(to, { replace = false, hash = '' } = {}) {
  if (typeof window === 'undefined') return;
  const target = `${to}${hash}`;
  if (replace) {
    window.history.replaceState({}, '', target);
  } else {
    window.history.pushState({}, '', target);
  }
  window.dispatchEvent(new CustomEvent(NAV_EVENT, { detail: { to, hash } }));
}

export function navigateToHomeSection(sectionId) {
  if (typeof window === 'undefined') return;
  const current = parseRoute(window.location.pathname);

  if (current.page === 'home') {
    if (sectionId) {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  navigate('/', { hash: sectionId ? `#${sectionId}` : '' });
}

export function useRoute() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined'
      ? parseRoute(window.location.pathname)
      : { page: 'home', slug: null }
  );

  const syncRoute = useCallback(() => {
    setRoute(parseRoute(window.location.pathname));
  }, []);

  useEffect(() => {
    window.addEventListener('popstate', syncRoute);
    window.addEventListener(NAV_EVENT, syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener(NAV_EVENT, syncRoute);
    };
  }, [syncRoute]);

  return route;
}

function setMetaContent(selector, content) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

export function setPageMeta(meta = DEFAULT_META) {
  if (typeof document === 'undefined') return;
  const title = meta.title || DEFAULT_META.title;
  const description = meta.description || DEFAULT_META.description;
  const ogTitle = meta.ogTitle || title;
  const ogDescription = meta.ogDescription || description;

  document.title = title;
  setMetaContent('meta[name="description"]', description);
  setMetaContent('meta[property="og:title"]', ogTitle);
  setMetaContent('meta[property="og:description"]', ogDescription);
}

export function resetPageMeta() {
  setPageMeta(DEFAULT_META);
}
