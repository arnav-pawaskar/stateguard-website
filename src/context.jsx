import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

/* useLayoutEffect on the client (so a state correction lands before first
   paint), a no-op on the server, where layout effects never run anyway. */
export const useIsoLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

/* ---------------------------------------------------------------- motion --
   One source of truth for `prefers-reduced-motion`. When it's set we skip the
   JS-driven reveals and loops entirely (the CSS also kills every animation),
   so the page renders in its final state with no movement at all.

   Starts false on BOTH server and client so hydration matches the prerendered
   HTML, then corrects itself before paint. Under reduced motion the CSS already
   shows .sg-reveal / .sg-load content, so that first frame is never hidden. */

const MotionContext = createContext(false);

export function MotionProvider({ children }) {
  const [reduce, setReduce] = useState(false);

  useIsoLayoutEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(mq.matches);
    const onChange = (e) => setReduce(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return <MotionContext.Provider value={reduce}>{children}</MotionContext.Provider>;
}

export function useReducedMotion() {
  return useContext(MotionContext);
}

/* ------------------------------------------------------------------ copy --
   Every copy button on a page shares one "which button fired last" slot, so
   only that button shows its transient "copied" label. */

const CopyContext = createContext({ copied: null, copy: () => {} });

export function CopyProvider({ children }) {
  const [copied, setCopied] = useState(null);
  const timer = useRef(null);

  const copy = useCallback((id, text) => {
    try {
      navigator.clipboard?.writeText(text);
    } catch {
      /* clipboard unavailable (insecure context, denied permission) — the
         label still confirms the interaction, which is the useful part */
    }
    clearTimeout(timer.current);
    setCopied(id);
    timer.current = setTimeout(() => setCopied(null), 1600);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return <CopyContext.Provider value={{ copied, copy }}>{children}</CopyContext.Provider>;
}

export function useCopy() {
  return useContext(CopyContext);
}

/* ----------------------------------------------------------------- timer --
   Interval that pauses itself under reduced motion. */

export function useCycle(callback, delay) {
  const reduce = useReducedMotion();
  const saved = useRef(callback);
  saved.current = callback;

  useEffect(() => {
    if (reduce) return undefined;
    const id = setInterval(() => saved.current(), delay);
    return () => clearInterval(id);
  }, [reduce, delay]);
}
