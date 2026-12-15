import { PUBLIC_REPORTS } from '../data/content.js';
import { ExternalLink } from '../router.jsx';
import { Reveal } from './Reveal.jsx';

export function Problem() {
  return (
    <section id="problem" className="sg-problem">
      <div className="sg-container">
        <Reveal className="sg-problem__head">
          <div className="sg-eyebrow">The problem</div>
          <h2 className="sg-h2">
            Your agent called <span className="sg-mono-h">refund_payment</span>. The response
            never came back. <span className="sg-grad-text">Did the refund happen?</span>
          </h2>
          <p className="sg-lede">
            Since the 2026-07-28 revision of the Model Context Protocol, a client whose
            response stream breaks must re-issue the request with a new request ID, and{' '}
            <span className="sg-mono-inline">tools/call</span> carries no idempotency key. For a
            tool that charges, refunds, books or sends, the re-issue is a second effect.
            Frameworks that stop re-sending fix the duplicate, but they still can&apos;t say
            whether the first call ran.
          </p>
          <p className="sg-problem__reports">
            <span>Public reports:</span>
            {PUBLIC_REPORTS.map((r) => (
              <ExternalLink key={r.href} href={r.href}>
                {r.label}
              </ExternalLink>
            ))}
          </p>
        </Reveal>

        <div className="sg-problem__grid">
          <Reveal className="sg-code sg-problem__card">
            <div className="sg-problem__cardhead">
              <span className="sg-problem__cardlabel">without StateGuard</span>
              <span className="sg-problem__badge sg-problem__badge--err">
                ✕ runs twice, or &ldquo;failed&rdquo; when it ran
              </span>
            </div>
            <pre className="sg-pre" tabIndex={0}>
              <span className="tok-com"># the client re-issues the call</span>
              {'\n'}
              <span className="tok-accent">→</span> tools/call refund_payment
              {'\n'}
              <span className="tok-err">✕ response stream broke</span>
              {'\n'}
              <span className="tok-accent">→</span> tools/call refund_payment{' '}
              <span className="tok-com"># new request ID</span>
              {'\n'}
              <span className="tok-accent">←</span> <span className="tok-err">refund issued</span>
              {'         '}
              <span className="tok-com"># a second refund</span>
              {'\n\n'}
              <span className="tok-com"># the client does not re-issue</span>
              {'\n'}
              <span className="tok-accent">←</span> <span className="tok-err">error: call failed</span>
              {'    '}
              <span className="tok-com"># but the refund ran</span>
            </pre>
          </Reveal>

          <Reveal delay={90} className="sg-code sg-problem__card sg-problem__card--ok">
            <div className="sg-problem__cardhead">
              <span className="sg-problem__cardlabel">with StateGuard</span>
              <span className="sg-problem__badge sg-problem__badge--ok">
                ✓ the truth, or the original result
              </span>
            </div>
            <pre className="sg-pre" tabIndex={0}>
              <span className="tok-com"># a write, on a server that keeps no keys</span>
              {'\n'}
              <span className="tok-accent">→</span> tools/call refund_payment
              {'\n'}
              <span className="tok-err">✕ response stream broke</span>
              {'\n'}
              <span className="tok-muted">  not re-sent</span>
              {'\n'}
              <span className="tok-accent">←</span>{' '}
              <span className="tok-num">outcome unknown</span>
              {'       '}
              <span className="tok-com"># check before trying again</span>
              {'\n\n'}
              <span className="tok-com"># the same call, on a keyed server</span>
              {'\n'}
              <span className="tok-muted">  re-sent with the same idempotency key</span>
              {'\n'}
              <span className="tok-accent">←</span>{' '}
              <span className="tok-ok">replayed: original result</span>
            </pre>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
