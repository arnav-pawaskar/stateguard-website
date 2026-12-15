import { DOCS_PATH, SUGGEST_PATH } from './constants.js';

/* Per-route <head> data. Read by App (document.title on client navigation) and
   by scripts/prerender.mjs (the static HTML each route is served as). */
export const ROUTE_META = {
  '/': {
    title: 'StateGuard — Safe retries for MCP tool calls',
    description:
      "Open-source relay for MCP servers. StateGuard never re-sends an uncertain write and tells your agent 'outcome unknown' instead of guessing.",
  },
  [DOCS_PATH]: {
    title: 'Docs · StateGuard',
    description:
      'Where to read about StateGuard: the README, the four start-here guides and the onboarding guide, on GitHub.',
  },
  [SUGGEST_PATH]: {
    title: 'Tell us what happened · StateGuard',
    description:
      'Tried StateGuard? Open a field report: what you wrapped, what StateGuard saw, and what confused you.',
  },
};

export const ROUTES = Object.keys(ROUTE_META);
