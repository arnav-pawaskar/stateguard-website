import { DISCUSSIONS_URL, FIELD_REPORT_URL } from '../constants.js';
import { ExternalLink } from '../router.jsx';
import { Reveal } from './Reveal.jsx';

/** "Tell us what happened" band. `#suggest` kept so old /#suggest links land here. */
export function FieldReport() {
  return (
    <section id="suggest" className="sg-suggest">
      <Reveal className="sg-suggest__panel">
        <div aria-hidden="true" className="sg-hairline" />
        <div className="sg-suggest__inner">
          <div>
            <div className="sg-eyebrow" style={{ marginBottom: 12 }}>
              Field reports
            </div>
            <h2 className="sg-suggest__h2">Tell us what happened.</h2>
            <p className="sg-suggest__lede">
              Tried it? Open a field report: what you wrapped, what StateGuard saw, and what
              confused you. A <code className="sg-mono-inline">stateguard report</code> bundle
              is masked by default. Questions are welcome in Discussions.
            </p>
          </div>
          <div className="sg-suggest__ctas">
            <ExternalLink href={FIELD_REPORT_URL} className="sg-btn sg-btn--primary">
              Open a field report{' '}
              <span aria-hidden="true">
                ↗
              </span>
            </ExternalLink>
            <ExternalLink href={DISCUSSIONS_URL} className="sg-btn sg-btn--secondary">
              Discussions{' '}
              <span aria-hidden="true" className="sg-btn__ext">
                ↗
              </span>
            </ExternalLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
