import { useState } from 'react';
import { useCycle } from '../context.jsx';
import { GitHubLink } from '../router.jsx';
import { LoadIn } from './Reveal.jsx';

/* One tools/call whose answer is lost, played against the two kinds of server.
   Each line is [who, what, tone]. */
const SCENARIOS = [
  {
    id: 'unkeyed',
    tab: 'server keeps no keys',
    lines: [
      ['client → relay', 'tools/call refund_payment', ''],
      ['relay → server', 'forwarded', ''],
      ['server ⇢ relay', 'response lost', 'err'],
      ['relay', 'a write with no key: not re-sent', 'muted'],
      ['relay → client', 'outcome unknown', 'warn'],
    ],
    status: 'outcome unknown · not re-sent',
  },
  {
    id: 'keyed',
    tab: 'keyed server',
    lines: [
      ['client → relay', 'tools/call refund_payment', ''],
      ['relay → server', 'forwarded with an idempotency key', ''],
      ['server ⇢ relay', 'response lost', 'err'],
      ['relay → server', 're-sent with the same key', 'muted'],
      ['server → relay', 'replayed: original result', 'ok'],
    ],
    status: 'replayed: original result',
  },
];

/**
 * The hero's code card. Auto-advances between the two outcomes; under reduced
 * motion it stays put and the two buttons switch it by hand.
 */
function CallTerminal() {
  const [index, setIndex] = useState(0);
  // A click hands control to the visitor: stop the loop so it does not flip
  // away from what they just chose.
  const [paused, setPaused] = useState(false);

  useCycle(() => {
    if (!paused) setIndex((i) => (i + 1) % SCENARIOS.length);
  }, 4200);

  const s = SCENARIOS[index];

  return (
    <div className="sg-term">
      <div aria-hidden="true" className="sg-term__ring" />
      <div className="sg-term__body">
        <div className="sg-term__bar">
          <span aria-hidden="true" className="sg-term__dot sg-term__dot--red" />
          <span aria-hidden="true" className="sg-term__dot sg-term__dot--amber" />
          <span aria-hidden="true" className="sg-term__dot sg-term__dot--green" />
          <span className="sg-term__title">one call, answer lost</span>
        </div>

        {/* key on the scenario so the lines re-run their stagger on each switch */}
        <ol key={s.id} className="sg-call" aria-label={`Example call: ${s.tab}`}>
          {s.lines.map(([who, what, tone], i) => (
            <li key={i} className="sg-call__line" style={{ '--i': i }}>
              <span className="sg-call__who">{who}</span>
              <span className={`sg-call__what${tone ? ` is-${tone}` : ''}`}>{what}</span>
            </li>
          ))}
        </ol>

        <div className="sg-term__foot">
          <div className="sg-term__statusrow">
            {/* No aria-live: this flips every few seconds for as long as the page
                is open. The text stays in the DOM and is readable on demand. */}
            <span className={`sg-term__status is-${s.id}`}>
              <span aria-hidden="true" className="sg-term__status-dot" />
              {s.status}
            </span>
          </div>
          <div className="sg-call__tabs" role="group" aria-label="Choose the server">
            {SCENARIOS.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                className="sg-term__replay"
                aria-pressed={i === index}
                onClick={() => {
                  setPaused(true);
                  setIndex(i);
                }}
              >
                {sc.tab}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="sg-hero">
      <div aria-hidden="true" className="sg-hero__watermark" />
      <div className="sg-container sg-hero__grid">
        <div className="sg-hero__copy">
          <LoadIn step={0} as="div" className="sg-hero__pill">
            <span aria-hidden="true" className="sg-hero__pill-dot" />
            Open source · Apache-2.0 · Python 3.11+
          </LoadIn>

          <LoadIn step={1} as="h1" className="sg-hero__h1">
            <span className="sg-hero__shimmer">Safe retries</span> for MCP tool&nbsp;calls.
          </LoadIn>

          <LoadIn step={2} as="p" className="sg-hero__sub">
            StateGuard never re-sends an uncertain write, and it tells your agent
            &lsquo;outcome unknown&rsquo; instead of guessing.
          </LoadIn>

          <LoadIn step={3} className="sg-hero__ctas">
            <a href="#try" className="sg-btn sg-btn--primary">
              Try it in two minutes <span aria-hidden="true">→</span>
            </a>
            <GitHubLink className="sg-btn sg-btn--secondary">
              View on GitHub{' '}
              <span aria-hidden="true" className="sg-btn__ext">
                ↗
              </span>
            </GitHubLink>
          </LoadIn>
        </div>

        <LoadIn step={3} className="sg-hero__terminal-col">
          <CallTerminal />
        </LoadIn>
      </div>
    </section>
  );
}
