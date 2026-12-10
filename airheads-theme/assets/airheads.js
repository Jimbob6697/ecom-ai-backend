/* AirHeads: the comfort-settings switcher (gentle breeze, warm glow, boost). */
(() => {
  function initComfort(root = document) {
    root.querySelectorAll('[data-comfort]').forEach((stage) => {
      if (stage.dataset.ready) return;
      stage.dataset.ready = 'true';
      const tabs = Array.from(stage.querySelectorAll('[data-comfort-tab]'));
      const panels = Array.from(stage.querySelectorAll('[data-comfort-panel]'));
      if (!tabs.length) return;

      const select = (level, focus) => {
        stage.dataset.level = level;
        tabs.forEach((tab) => {
          const active = tab.dataset.comfortTab === level;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', String(active));
          tab.tabIndex = active ? 0 : -1;
          if (active && focus) tab.focus();
        });
        panels.forEach((panel) => panel.classList.toggle('is-active', panel.dataset.comfortPanel === level));
      };

      tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => select(tab.dataset.comfortTab));
        tab.addEventListener('keydown', (event) => {
          if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
          event.preventDefault();
          const step = event.key === 'ArrowRight' ? 1 : -1;
          const next = tabs[(index + step + tabs.length) % tabs.length];
          select(next.dataset.comfortTab, true);
        });
        // In the theme editor, selecting a setting block shows it.
        tab.addEventListener('shopify:block:select', () => select(tab.dataset.comfortTab));
      });
      select(tabs[0].dataset.comfortTab);
    });
  }

  document.addEventListener('shopify:section:load', (event) => initComfort(event.target));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => initComfort());
  else initComfort();
})();
