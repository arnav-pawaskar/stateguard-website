import { LIMITS } from '../data/content.js';
import { rich } from './highlight.jsx';
import { Reveal } from './Reveal.jsx';

/** The README's "What it does not do". Said up front, on purpose. */
export function Limits() {
  return (
    <section id="limits" className="sg-section sg-section--band">
      <div className="sg-container sg-container--narrow">
        <Reveal className="sg-limits__head">
          <div className="sg-eyebrow">Limits</div>
          <h2 className="sg-h2">What it does not do.</h2>
          <p className="sg-lede">Read these before you rely on it.</p>
        </Reveal>

        <ul className="sg-limits">
          {LIMITS.map((l) => (
            <Reveal as="li" key={l.title} className="sg-limit">
              <span aria-hidden="true" className="sg-limit__mark">
                —
              </span>
              <div>
                <h3 className="sg-limit__title">{rich(l.title)}</h3>
                <p className="sg-limit__body">{rich(l.body)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
