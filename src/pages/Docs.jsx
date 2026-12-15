import { ONBOARDING_URL, README_URL, readmeSection } from '../constants.js';
import { START_HERE } from '../data/content.js';
import { ExternalLink, RouteLink } from '../router.jsx';
import { rich } from '../components/highlight.jsx';

/* A hub, not a copy: the docs live next to the code on GitHub, so the site
   links there instead of duplicating content that would go stale. */
const GROUPS = [
  {
    title: 'README',
    links: [
      { label: 'Try it in two minutes', href: readmeSection('try-it-in-two-minutes') },
      { label: 'What it does not do', href: readmeSection('what-it-does-not-do') },
      {
        label: 'Evidence from controlled tests',
        href: readmeSection('evidence-from-controlled-tests'),
      },
      { label: 'Contract repair', href: readmeSection('contract-repair') },
    ],
  },
  {
    title: 'Start here',
    links: START_HERE.map((d) => ({ label: d.title, href: d.href })),
  },
  {
    title: 'Set up',
    links: [
      {
        label: 'Onboarding guide',
        note: 'Per-client setup (Claude Desktop, Cursor, Claude Code), HTTP servers and `--keys auto`.',
        href: ONBOARDING_URL,
      },
    ],
  },
];

export function Docs() {
  return (
    <section className="sg-docs">
      <div className="sg-docs__panel">
        <div aria-hidden="true" className="sg-hairline" />

        <div className="sg-eyebrow">Documentation</div>

        <h1 className="sg-docs__h1">
          The docs live <span className="sg-grad-text">on GitHub.</span>
        </h1>

        <p className="sg-docs__lede">
          They sit next to the code, so they change when the code does. Start with the
          README, or pick the page that matches how you got here.
        </p>

        <div className="sg-docs__groups">
          {GROUPS.map((g) => (
            <div key={g.title} className="sg-docs__group">
              <h2 className="sg-docs__grouptitle">{g.title}</h2>
              <ul className="sg-docs__list">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <ExternalLink href={l.href} className="sg-docs__link">
                      {l.label} <span aria-hidden="true">↗</span>
                    </ExternalLink>
                    {l.note && <p className="sg-docs__note">{rich(l.note)}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="sg-docs__buttons">
          <ExternalLink href={README_URL} className="sg-btn sg-btn--primary">
            Read the README <span aria-hidden="true">↗</span>
          </ExternalLink>
          <RouteLink to="/" className="sg-btn sg-btn--secondary">
            <span aria-hidden="true">←</span> Back to home
          </RouteLink>
        </div>
      </div>
    </section>
  );
}
