import { useRef, useState } from 'react';
import { PIP_INSTALL } from '../config/install.js';
import { useCopy, useIsoLayoutEffect } from '../context.jsx';

/**
 * One-line copyable pip install, read from src/config/install.js.
 * `id` scopes the transient "copied" label to the button that was clicked.
 */
export function InstallBox({ id, className = '' }) {
  const { copied, copy } = useCopy();
  const cmdRef = useRef(null);
  const [clipped, setClipped] = useState(false);

  // Fade the right edge only when the command is actually cut off. Once the
  // visitor scrolls to the end, the fade comes off so the last characters read.
  useIsoLayoutEffect(() => {
    const el = cmdRef.current;
    if (!el) return undefined;
    const measure = () =>
      setClipped(el.scrollWidth - el.clientWidth - el.scrollLeft > 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener('scroll', measure, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', measure);
    };
  }, []);

  return (
    <div className={`sg-install ${className}`.trim()}>
      <span className="sg-install__prompt" aria-hidden="true">
        $
      </span>
      <span ref={cmdRef} className={`sg-install__cmd${clipped ? ' is-clipped' : ''}`} tabIndex={0}>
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
