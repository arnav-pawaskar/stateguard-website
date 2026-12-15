import { MODES } from '../data/content.js';
import { Reveal } from './Reveal.jsx';
import { rich } from './highlight.jsx';

export function HowItWorks() {
  return (
    <section id="how" className="sg-section sg-section--band">
      <div className="sg-container">
        <Reveal className="sg-how__head">
          <div className="sg-eyebrow">How it works</div>
          <h2 className="sg-h2">A relay between the client and the server.</h2>
          <p className="sg-lede">
            StateGuard sits between the MCP client and the MCP server. It runs as the
            server&apos;s command over stdio, or in front of the server&apos;s URL over
            Streamable HTTP. Neither side changes.
          </p>
        </Reveal>

        <Reveal className="sg-how__flow" role="group" aria-label="Where StateGuard sits">
          <div className="sg-how__node">
            <div className="sg-how__nodelabel">your agent</div>
            <div className="sg-how__nodename">MCP client</div>
          </div>

          <span aria-hidden="true" className="sg-how__arrow">
            →
          </span>

          <div className="sg-how__engine">
            <div className="sg-how__enginelabel">StateGuard relay</div>
            <ul className="sg-how__chips">
              <li className="sg-how__chip is-active">
                stdio
                <span className="sg-how__chipnote">as the server command</span>
              </li>
              <li className="sg-how__chip is-active">
                Streamable HTTP
                <span className="sg-how__chipnote">in front of the URL</span>
              </li>
            </ul>
          </div>

          <span aria-hidden="true" className="sg-how__arrow">
            →
          </span>

          <div className="sg-how__node">
            <div className="sg-how__nodelabel">unchanged</div>
            <div className="sg-how__nodename">MCP server</div>
          </div>
        </Reveal>

        <p className="sg-how__caption">
          <strong>Neither side changes.</strong>
        </p>

        <div className="sg-features__grid sg-how__modes">
          {MODES.map((m, i) => (
            <Reveal key={m.title} delay={i * 70} className="sg-feature">
              <div aria-hidden="true" className="sg-hairline" />
              <div aria-hidden="true" className="sg-feature__icon">
                {m.icon}
              </div>
              <h3 className="sg-feature__title">{m.title}</h3>
              <p className="sg-feature__body">{rich(m.body)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
