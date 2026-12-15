import { START_HERE } from '../data/content.js';
import { ExternalLink } from '../router.jsx';
import { rich } from './highlight.jsx';
import { Reveal } from './Reveal.jsx';

export function StartHere() {
  return (
    <section id="start" className="sg-section sg-section--band">
      <div className="sg-container">
        <Reveal className="sg-features__head">
          <div className="sg-eyebrow">Start here</div>
          <h2 className="sg-h2">Pick the page that matches how you got here.</h2>
        </Reveal>

        <div className="sg-adapters__grid sg-start__grid">
          {START_HERE.map((d, i) => (
            <Reveal key={d.href} delay={i * 70} className="sg-adapter">
              <div aria-hidden="true" className="sg-hairline" />
              <h3 className="sg-adapter__name sg-start__title">{d.title}</h3>
              <p className="sg-adapter__body">{rich(d.body)}</p>
              <ExternalLink href={d.href} className="sg-adapter__link">
                Read on GitHub <span aria-hidden="true">↗</span>
              </ExternalLink>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
