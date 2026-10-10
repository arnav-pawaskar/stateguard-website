import { SUGGEST_PATH } from '../constants.js';
import { ADAPTERS } from '../data/content.js';
import { RouteLink } from '../router.jsx';
import { Reveal } from './Reveal.jsx';

/**
 * Which integrations ship today and which are on the way. The hero's "Soon ·
 * MCP adapter" pill anchors here.
 */
export function Adapters() {
  return (
    <section id="adapters" className="sg-section sg-adapters">
      <div className="sg-container sg-container--narrow">
        <Reveal className="sg-adapters__head">
          <div className="sg-eyebrow">Adapters</div>
          <h2 className="sg-h2">Plug into the stack you already run.</h2>
          <p className="sg-lede">
            The core has no dependencies. Adapters are opt-in extras for the libraries and
            protocols your pipeline already speaks.
          </p>
        </Reveal>

        <div className="sg-adapters__grid">
          {ADAPTERS.map((a, i) => {
            const live = a.status === 'live';
            return (
              <Reveal
                key={a.name}
                delay={i * 90}
                className={`sg-adapter${live ? '' : ' sg-adapter--soon'}`}
              >
                {live && <div aria-hidden="true" className="sg-hairline" />}

                <div className="sg-adapter__top">
                  <h3 className="sg-adapter__name">{a.name}</h3>
                  {live ? (
                    <span className="sg-badge sg-badge--live">Available</span>
                  ) : (
                    <span className="sg-badge sg-badge--soon">
                      <span aria-hidden="true" className="sg-badge__dot" />
                      Coming soon
                    </span>
                  )}
                </div>

                <p className="sg-adapter__body">{a.body}</p>

                {live ? (
                  <code className="sg-adapter__install">
                    <span aria-hidden="true" className="tok-accent">
                      ${' '}
                    </span>
                    pip install <span className="tok-str">&quot;{a.install}&quot;</span>
                  </code>
                ) : (
                  <RouteLink to={SUGGEST_PATH} className="sg-adapter__link">
                    Want it sooner? Tell us <span aria-hidden="true">→</span>
                  </RouteLink>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
