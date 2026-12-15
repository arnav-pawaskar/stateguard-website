import { EVIDENCE, EVIDENCE_LABEL } from '../data/content.js';
import { ExternalLink } from '../router.jsx';
import { Reveal } from './Reveal.jsx';

export function Evidence() {
  return (
    <section id="evidence" className="sg-section">
      <div className="sg-container">
        <Reveal className="sg-features__head">
          <div className="sg-eyebrow">Evidence</div>
          <h2 className="sg-h2">Evidence from controlled tests.</h2>
          <p className="sg-lede">
            No production reliability figure exists yet. Every number here comes from
            controlled tests with injected faults on pinned servers.
          </p>
        </Reveal>

        <div className="sg-evidence__grid">
          {EVIDENCE.map((e, i) => (
            <Reveal key={e.title} delay={i * 80} className="sg-adapter sg-evidence">
              <div aria-hidden="true" className="sg-hairline" />
              <span className="sg-evidence__label">{EVIDENCE_LABEL}</span>
              <h3 className="sg-evidence__title">{e.title}</h3>
              <p className="sg-evidence__text">
                <strong className="sg-evidence__figure">{e.figure}</strong> {e.body}
              </p>
              <ExternalLink href={e.link.href} className="sg-adapter__link">
                {e.link.label} <span aria-hidden="true">↗</span>
              </ExternalLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
