import { DISCUSSIONS_URL, FIELD_REPORT_URL, SUGGEST_FORM_URL } from '../constants.js';
import { ExternalLink, RouteLink } from '../router.jsx';
import { Reveal } from '../components/Reveal.jsx';

/**
 * /suggest — "Tell us what happened". Field reports go to a GitHub issue
 * template, where the maintainers and other users can see them. The old Google
 * Form stays reachable as a secondary link only.
 */
export function Suggest() {
  return (
    <section className="sg-section sg-suggestpage">
      <div className="sg-container sg-container--narrow">
        <Reveal className="sg-suggestpage__head">
          <div className="sg-eyebrow">Field reports</div>
          <h1 className="sg-suggestpage__h1">
            Tell us <span className="sg-grad-text">what happened.</span>
          </h1>
          <p className="sg-lede">
            Tried StateGuard? Tell us what you wrapped, what StateGuard saw, and what confused
            you. If it did not fit your case, that report is just as useful.
          </p>
        </Reveal>

        <div className="sg-adapters__grid sg-suggestpage__options">
          <Reveal className="sg-adapter">
            <div aria-hidden="true" className="sg-hairline" />
            <h2 className="sg-adapter__name">Open a field report</h2>
            <p className="sg-adapter__body">
              A GitHub issue from the field-report template. A{' '}
              <code className="sg-mono-inline">stateguard report</code> bundle is masked by
              default, so you can attach it.
            </p>
            <ExternalLink href={FIELD_REPORT_URL} className="sg-btn sg-btn--primary sg-suggestpage__btn">
              Open a field report <span aria-hidden="true">↗</span>
            </ExternalLink>
          </Reveal>

          <Reveal delay={90} className="sg-adapter">
            <h2 className="sg-adapter__name">Ask a question</h2>
            <p className="sg-adapter__body">
              Not sure it applies to your setup, or something is unclear? Questions are
              welcome in GitHub Discussions.
            </p>
            <ExternalLink href={DISCUSSIONS_URL} className="sg-btn sg-btn--secondary sg-suggestpage__btn">
              Go to Discussions{' '}
              <span aria-hidden="true" className="sg-btn__ext">
                ↗
              </span>
            </ExternalLink>
          </Reveal>
        </div>

        <Reveal className="sg-suggestpage__foot">
          <p className="sg-suggestpage__fallback">
            Prefer a form?{' '}
            <ExternalLink href={SUGGEST_FORM_URL}>Use the Google Form instead ↗</ExternalLink>
          </p>
          <RouteLink to="/" className="sg-btn sg-btn--secondary">
            <span aria-hidden="true">←</span> Back to home
          </RouteLink>
        </Reveal>
      </div>
    </section>
  );
}
