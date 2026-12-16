/* Buddy Bottle: colour tint, hero colour switcher and the "3 in 1" scroll animation. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Dark or light text on a given colour, so buttons stay readable on every bottle colour.
  const textOn = (hex) => {
    const value = (hex || '').replace('#', '');
    if (value.length !== 6 && value.length !== 3) return null;
    const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return luminance > 0.32 ? '#17181c' : '#ffffff';
  };

  const setTint = (root, hex) => {
    if (!root) return;
    if (!hex) {
      root.style.removeProperty('--tint');
      root.style.removeProperty('--on-tint');
      return;
    }
    root.style.setProperty('--tint', hex);
    root.style.setProperty('--on-tint', textOn(hex) || '#17181c');
  };

  /* Product pages and featured products: tint follows the chosen colour. */
  function initTint(root = document) {
    root.querySelectorAll('[data-tint-root]').forEach((scope) => {
      if (scope.dataset.tintReady || scope.matches('[data-hero-bottle]')) return;
      scope.dataset.tintReady = 'true';
      const apply = () => {
        const input = scope.querySelector('[data-option-input][data-swatch-color]:checked');
        if (input) setTint(scope, input.dataset.swatchColor);
      };
      scope.addEventListener('change', (event) => {
        if (event.target.matches('[data-option-input][data-swatch-color]')) apply();
      });
      apply();
    });
  }

  /* Hero: swatches swap the bottle, the tint, the button link and its price. */
  function initHero(root = document) {
    root.querySelectorAll('[data-hero-bottle]').forEach((hero) => {
      if (hero.dataset.ready) return;
      hero.dataset.ready = 'true';
      const shots = Array.from(hero.querySelectorAll('[data-hero-shot]'));
      const name = hero.querySelector('[data-hero-colour-name]');
      const cta = hero.querySelector('[data-hero-cta]');
      const price = hero.querySelector('.hero-bottle__price');
      const select = (input) => {
        if (!input) {
          if (shots[0]) shots[0].classList.add('is-active');
          return;
        }
        let matched = false;
        shots.forEach((shot) => {
          const on = shot.dataset.heroShot === input.value;
          shot.classList.toggle('is-active', on);
          if (on) matched = true;
        });
        if (!matched && shots[0]) shots[0].classList.add('is-active');
        if (name) name.textContent = input.value;
        if (cta && input.dataset.url) cta.href = input.dataset.url;
        if (price && input.dataset.price) price.textContent = input.dataset.price;
        setTint(hero, input.dataset.swatchColor);
      };
      hero.addEventListener('change', (event) => {
        if (event.target.matches('[data-hero-swatch]')) select(event.target);
      });
      select(hero.querySelector('[data-hero-swatch]:checked') || hero.querySelector('[data-hero-swatch]'));
    });
  }

  /* "3 in 1": the bottle comes apart as the section scrolls through the screen. */
  function initThree(root = document) {
    root.querySelectorAll('[data-three]').forEach((section) => {
      if (section.dataset.ready) return;
      section.dataset.ready = 'true';
      const stage = section.querySelector('.three__stage');
      const parts = Array.from(section.querySelectorAll('[data-three-part]'));
      if (!stage || reduceMotion || (window.Shopify && window.Shopify.designMode)) return;
      section.classList.add('three--live');
      let active = false;
      let ticking = false;
      const update = () => {
        ticking = false;
        const rect = stage.getBoundingClientRect();
        const view = window.innerHeight;
        // 0 when the stage enters the lower part of the screen, 1 once its middle reaches the middle.
        const start = view * 0.92;
        const end = view * 0.5 - rect.height * 0.5;
        const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end)));
        section.style.setProperty('--p', progress.toFixed(3));
        parts.forEach((part, index) => {
          part.classList.toggle('is-on', progress >= (index + 0.6) / (parts.length + 0.6));
        });
      };
      const onScroll = () => {
        if (!active || ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      };
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(
          ([entry]) => {
            active = entry.isIntersecting;
            if (active) update();
          },
          { rootMargin: '20% 0px' }
        ).observe(section);
      } else {
        active = true;
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      update();
    });
  }

  const init = (root) => {
    initTint(root);
    initHero(root);
    initThree(root);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init(document));
  else init(document);
  document.addEventListener('shopify:section:load', (event) => init(event.target));
})();
