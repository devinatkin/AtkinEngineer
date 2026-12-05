(() => {
  const panel = document.querySelector('[data-scope]');
  if (!panel) return;
  const toggle = panel.querySelector('[data-scope-toggle]');
  const status = panel.querySelector('[data-scope-state]');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let running = !motion.matches;

  function update() {
    panel.dataset.running = String(running);
    status.textContent = running ? 'RUN' : 'HOLD';
    toggle.textContent = running ? 'Hold' : 'Run';
    toggle.setAttribute('aria-label', running ? 'Hold scope animation' : 'Run scope animation');
  }

  toggle.addEventListener('click', () => {
    running = !running;
    update();
  });
  if (motion.addEventListener) {
    motion.addEventListener('change', (event) => {
      if (event.matches) {
        running = false;
        update();
      }
    });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      panel.dataset.offscreen = String(!entry.isIntersecting);
    }).observe(panel);
  }
  update();
  toggle.hidden = false;
})();
