/* A deliberately tiny highlighter for the handful of snippets on the site:
   JSON, shell and Python. It only colors; it never changes the text, so what
   is shown is byte-for-byte what the copy button copies. */

const PY_KEYWORDS = new Set(['from', 'import', 'class', 'def', 'return', 'if', 'for', 'in', 'is']);

function json(code) {
  const parts = code.split(/("(?:[^"\\]|\\.)*")/g);
  return parts.map((p, i) => {
    if (i % 2 === 0) return <span key={i} className="tok-punct">{p}</span>;
    const isKey = /^\s*:/.test(parts[i + 1] ?? '');
    return (
      <span key={i} className={isKey ? 'tok-fn' : 'tok-str'}>
        {p}
      </span>
    );
  });
}

function shell(code) {
  return code.split(/(\s+)/).map((w, i) => {
    let cls = null;
    if (/^--?[\w-]+$/.test(w)) cls = 'tok-num';
    else if (w === '\\') cls = 'tok-punct';
    else if (w === 'stateguard' || w === 'uvx' || w === 'pip') cls = 'tok-fn';
    else if (/^<.*>$/.test(w)) cls = 'tok-muted';
    return cls ? (
      <span key={i} className={cls}>
        {w}
      </span>
    ) : (
      w
    );
  });
}

function python(code) {
  return code.split('\n').flatMap((line, li) => {
    const out = [];
    const hash = line.indexOf('#');
    const body = hash === -1 ? line : line.slice(0, hash);
    body.split(/("(?:[^"\\]|\\.)*"|\b\d+(?:\.\d+)?\b|\b\w+\b)/g).forEach((t, i) => {
      const key = `${li}-${i}`;
      if (!t) return;
      if (t.startsWith('"')) out.push(<span key={key} className="tok-str">{t}</span>);
      else if (/^\d/.test(t)) out.push(<span key={key} className="tok-num">{t}</span>);
      else if (PY_KEYWORDS.has(t)) out.push(<span key={key} className="tok-key">{t}</span>);
      else out.push(t);
    });
    if (hash !== -1) out.push(<span key={`${li}-c`} className="tok-com">{line.slice(hash)}</span>);
    if (li > 0) out.unshift('\n');
    return out;
  });
}

export function highlight(code, lang) {
  if (lang === 'json') return json(code);
  if (lang === 'bash') return shell(code);
  if (lang === 'python') return python(code);
  return code;
}

/** Prose with `backticked` spans rendered as inline code. */
export function rich(text) {
  return text.split(/`([^`]+)`/g).map((part, i) =>
    i % 2 ? (
      <code key={i} className="sg-mono-inline">
        {part}
      </code>
    ) : (
      part
    ),
  );
}
