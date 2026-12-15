import { useCopy } from '../context.jsx';
import { highlight } from './highlight.jsx';

/**
 * Dark code card with a label and a copy button. The button copies `code`
 * exactly as displayed. `id` scopes the transient "copied" label.
 */
export function CodeCard({ id, label, copyLabel, code, lang, className = '' }) {
  const { copied, copy } = useCopy();

  return (
    <div className={`sg-code sg-codecard ${className}`.trim()}>
      <div className="sg-codecard__head">
        <span className="sg-codecard__label">{label}</span>
        <button
          type="button"
          className="sg-install__copy"
          onClick={() => copy(id, code)}
          aria-label={copyLabel ?? `Copy ${label}`}
        >
          {copied === id ? 'copied ✓' : 'copy'}
        </button>
      </div>
      {/* tabIndex so keyboard users can scroll a long line sideways */}
      <pre className="sg-pre sg-codecard__pre" tabIndex={0}>
        <code>{highlight(code, lang)}</code>
      </pre>
    </div>
  );
}
