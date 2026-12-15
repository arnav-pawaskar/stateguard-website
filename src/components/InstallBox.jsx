import { PIP_INSTALL } from '../config/install.js';
import { useCopy } from '../context.jsx';

/**
 * One-line copyable pip install, read from src/config/install.js.
 * `id` scopes the transient "copied" label to the button that was clicked.
 */
export function InstallBox({ id, className = '' }) {
  const { copied, copy } = useCopy();

  return (
    <div className={`sg-install ${className}`.trim()}>
      <span className="sg-install__prompt" aria-hidden="true">
        $
      </span>
      <span className="sg-install__cmd" tabIndex={0}>
        {PIP_INSTALL}
      </span>
      <button
        type="button"
        className="sg-install__copy"
        onClick={() => copy(id, PIP_INSTALL)}
        aria-label="Copy pip install command"
      >
        {copied === id ? 'copied ✓' : 'copy'}
      </button>
    </div>
  );
}
