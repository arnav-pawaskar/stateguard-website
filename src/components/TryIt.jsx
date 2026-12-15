import { PUBLISHED_ON_PYPI } from '../config/install.js';
import { ONBOARDING_URL, UV_URL } from '../constants.js';
import { TRY_STEPS } from '../data/content.js';
import { ExternalLink } from '../router.jsx';
import { CodeCard } from './CodeCard.jsx';
import { rich } from './highlight.jsx';
import { Reveal } from './Reveal.jsx';

/** The README's "Try it in two minutes", step for step. */
export function TryIt() {
  return (
    <section id="try" className="sg-section sg-try">
      <div className="sg-container sg-container--narrow">
        <Reveal className="sg-try__head">
          <div className="sg-eyebrow">Quick start</div>
          <h2 className="sg-h2">Try it in two minutes.</h2>
          <p className="sg-lede">
            Start in Shadow Mode, which changes nothing and logs what StateGuard would have
            done. Then protect the server.
          </p>
        </Reveal>

        <ol className="sg-try__steps">
          {TRY_STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} className="sg-try__step">
              <div aria-hidden="true" className="sg-try__num">
                {i + 1}
              </div>
              <div className="sg-try__body">
                <h3 className="sg-try__title">{step.title}</h3>
                {step.intro && <p className="sg-try__text">{rich(step.intro)}</p>}
                {step.cards.map((c) => (
                  <CodeCard key={c.id} {...c} className="sg-try__card" />
                ))}
                {step.outro && <p className="sg-try__text">{rich(step.outro)}</p>}
                {i === TRY_STEPS.length - 1 && (
                  <p className="sg-try__text">
                    Tools you do not declare are never resent. Per-client setup, HTTP servers
                    and <code className="sg-mono-inline">--keys auto</code> are in{' '}
                    <ExternalLink href={ONBOARDING_URL}>the onboarding guide ↗</ExternalLink>.{' '}
                    <code className="sg-mono-inline">stateguard doctor -- &lt;server command&gt;</code>{' '}
                    checks your machine and one server before you start.
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal className="sg-try__notes">
          <p>
            <strong>
              You need <ExternalLink href={UV_URL}>uv</ExternalLink>. Nothing else is
              installed:
            </strong>{' '}
            <code className="sg-mono-inline">uvx</code> fetches StateGuard the first time it
            runs.
          </p>
          {!PUBLISHED_ON_PYPI && (
            <p>
              The PyPI package named <code className="sg-mono-inline">stateguard</code> is an
              unrelated project. This one is <code className="sg-mono-inline">sguard</code>;
              until 0.2.0 is published there, install it from GitHub as above.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
