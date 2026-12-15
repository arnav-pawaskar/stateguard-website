/* Apply the stored theme before first paint, so a dark session never flashes
   the light default. Loaded as a plain, render-blocking <script src> from
   <head>: it is a file rather than an inline script so the CSP can stay
   `script-src 'self'` with no hash to keep in sync. Keep it tiny. */
try {
  var t = localStorage.getItem('stateguard-theme');
  if (t === 'dark' || t === 'light') document.documentElement.dataset.theme = t;
} catch (e) {}
