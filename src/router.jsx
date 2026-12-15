import { createContext, useContext, useEffect, useState } from 'react';
import { GITHUB_URL } from './constants.js';
import { ROUTES } from './routes.js';

/* A small client-side router. The site is three pages; pulling in a routing
   library for that would cost more than it explains.

   Every route is also prerendered to static HTML at build time
   (scripts/prerender.mjs), so the server renders with an explicit path from
   RouteProvider instead of reading `window`. */

const normalize = (p) => {
  const trimmed = p.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
};

/* Unknown paths are served the landing page (by the host's catch-all rewrite),
   so they resolve to '/' here too — otherwise anchors and the page would differ
   between the served HTML and the hydrated app. */
const resolve = (p) => {
  const n = normalize(p);
  return ROUTES.includes(n) ? n : '/';
};

const InitialPath = createContext(null);

export function RouteProvider({ path, children }) {
  return <InitialPath.Provider value={path}>{children}</InitialPath.Provider>;
}

/** Current route, kept in sync with history navigation. */
export function useRoute() {
  const initial = useContext(InitialPath);
  const [path, setPath] = useState(() =>
    resolve(initial ?? (typeof window === 'undefined' ? '/' : window.location.pathname)),
  );

  useEffect(() => {
    const onPop = () => setPath(resolve(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return path;
}

export function navigate(to) {
  if (normalize(window.location.pathname) === normalize(to)) {
    // already here — treat it as "back to the top", which is what a wordmark
    // click means on the page it points at
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.history.pushState({}, '', to);
  // useRoute listens on popstate, which pushState does not emit
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

/** Internal link — client-side navigation, but still a real href so
    middle-click, ctrl-click and "copy link address" all behave. */
export function RouteLink({ to, children, ...rest }) {
  const onClick = (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

/** Any off-site link — new tab, and never leaks the referrer opener. */
export function ExternalLink({ href, children, ...rest }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

/** External link to the repo root. */
export function GitHubLink({ children, ...rest }) {
  return (
    <ExternalLink href={GITHUB_URL} {...rest}>
      {children}
    </ExternalLink>
  );
}

/**
 * In-page anchors only resolve on the landing page. From anywhere else they
 * need to point back home first, or they silently do nothing.
 */
export function useAnchor() {
  const route = useRoute();
  const prefix = route === '/' ? '' : '/';
  return (hash) => `${prefix}${hash}`;
}
