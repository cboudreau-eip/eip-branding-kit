(() => {
  const base = '../..';
  // This DS's global stylesheet(s)
  for (const p of ['styles.css']) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  // Compiled component bundle (window.MedicareFAQDesignSystem_ff1225).
  // async=false preserves execution order so the bundle is ready before
  // the babel-transpiled screen files read the namespace.
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.async = false;
  s.onerror = () => console.error('ds-base.js: failed to load ' + s.src + ' — in a consuming project, point `base` at the bound _ds/<folder> tree relative to this page.');
  document.head.appendChild(s);
})();
