import { useCallback, useEffect, useState } from 'react';
import { CopyProvider, MotionProvider, useIsoLayoutEffect } from './context.jsx';
import { Atmosphere } from './components/Atmosphere.jsx';
import { Nav } from './components/Nav.jsx';
import { Footer } from './components/Footer.jsx';
import { Landing } from './pages/Landing.jsx';
import { Docs } from './pages/Docs.jsx';
import { Suggest } from './pages/Suggest.jsx';
import { DOCS_PATH, SUGGEST_PATH } from './constants.js';
import { ROUTE_META } from './routes.js';
import { RouteProvider, useRoute } from './router.jsx';

const THEME_KEY = 'stateguard-theme';

const VIEWS = {
  '/': Landing,
  [DOCS_PATH]: Docs,
  [SUGGEST_PATH]: Suggest,
};

function Shell() {
  /* 'light' on the server and on the first client render, so hydration matches
     the prerendered HTML. public/theme-init.js has already put the stored theme
     on <html> before first paint; this just catches React's state up to it. */
  const [theme, setTheme] = useState('light');
  const route = useRoute();
  const View = VIEWS[route];

  useIsoLayoutEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  }, []);

  useEffect(() => {
    document.title = ROUTE_META[route].title;
  }, [route]);

  // Written in the handler, not an effect: an effect would also run on mount
  // with the initial 'light' and clobber a stored dark preference.
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* non-fatal — the toggle still works for this session */
      }
      return next;
    });
  }, []);

  return (
    <div id="top" className="sg-root">
      {/* First thing in the tab order — otherwise every page starts with the
          wordmark, the nav links, the theme toggle and the copy button. */}
      <a href="#sg-main" className="sg-skip">
        Skip to content
      </a>
      <Atmosphere />
      <div className="sg-content">
        <Nav theme={theme} onToggleTheme={toggleTheme} />
        {/* tabIndex -1 so the skip link can actually move focus here, not just
            scroll — Safari and Firefox will not focus a plain <main>. */}
        <main id="sg-main" tabIndex={-1}>
          <View />
        </main>
        <Footer />
      </div>
    </div>
  );
}

/** `path` is only passed when prerendering; the browser reads location. */
export default function App({ path = null }) {
  return (
    <RouteProvider path={path}>
      <MotionProvider>
        <CopyProvider>
          <Shell />
        </CopyProvider>
      </MotionProvider>
    </RouteProvider>
  );
}
