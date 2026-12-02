/* Elansu product page: band and cup picker, size finder, gallery, follow-along bar. */
(() => {
  // Several sections load this file; it only needs to run once.
  if (window.elansuProductPage) return;
  window.elansuProductPage = true;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const CUP_ORDER = ['AA', 'A', 'B', 'C', 'D', 'DD', 'E', 'F', 'FF', 'G', 'GG', 'H', 'HH', 'J', 'JJ', 'K', 'KK', 'L'];
  const splitSize = (value) => {
    const match = String(value).trim().match(/^(\d{2})\s*([A-Za-z]+)$/);
    return match ? { band: match[1], cup: match[2].toUpperCase() } : null;
  };

  function initProduct(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = 'true';

    let variants = [];
    try {
      variants = JSON.parse($('[data-epdp-variants]', root).textContent);
    } catch (error) {
      return;
    }
    const colourIndex = Number(root.dataset.colourPosition) - 1;
    const sizeIndex = Number(root.dataset.sizePosition) - 1;
    const idField = $('[data-epdp-id]', root);
    const labels = root.dataset;

    /* ---- Gallery ---- */
    const track = $('[data-epdp-track]', root);
    const thumbs = $$('[data-epdp-thumb]', root);
    const slides = track ? [...track.children] : [];
    const goTo = (index) => {
      const slide = slides[index];
      if (slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    };
    thumbs.forEach((thumb) => thumb.addEventListener('click', () => goTo(Number(thumb.dataset.epdpThumb))));
    if (track && thumbs.length) {
      let timer;
      track.addEventListener(
        'scroll',
        () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            const index = Math.round(track.scrollLeft / track.clientWidth);
            thumbs.forEach((thumb, position) => thumb.classList.toggle('is-active', position === index));
          }, 60);
        },
        { passive: true }
      );
    }

    /* ---- Selection ---- */
    const initial = variants.find((variant) => String(variant.id) === String(idField.value)) || variants[0];
    const state = { options: [...initial.options] };
    const sizeSelect = $('[data-epdp-size-select]', root);
    const picker = $('[data-epdp-picker]', root);
    const bandsHolder = $('[data-epdp-bands]', root);
    const cupsHolder = $('[data-epdp-cups]', root);

    const sizes = sizeIndex >= 0 ? [...new Set(variants.map((variant) => variant.options[sizeIndex]))] : [];
    const parsed = sizes.map(splitSize);
    const usePicker = Boolean(picker) && sizes.length > 0 && parsed.every(Boolean);
    const bands = [...new Set(parsed.filter(Boolean).map((size) => size.band))];
    const cups = [...new Set(parsed.filter(Boolean).map((size) => size.cup))].sort((a, b) => {
      const first = CUP_ORDER.indexOf(a);
      const second = CUP_ORDER.indexOf(b);
      return (first < 0 ? 99 : first) - (second < 0 ? 99 : second);
    });
    let band = null;
    let cup = null;
    if (usePicker) {
      const start = splitSize(state.options[sizeIndex]);
      band = start.band;
      cup = start.cup;
    }

    // The variant for a colour and size, if one exists.
    const findVariant = (options) => variants.find((variant) => variant.options.every((value, index) => value === options[index]));
    const withSize = (size) => state.options.map((value, index) => (index === sizeIndex ? size : value));

    const chip = (text, group, pressed, status) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `epdp-chip${status ? ` is-${status}` : ''}`;
      button.textContent = text;
      button.dataset[group] = text;
      button.setAttribute('role', 'radio');
      button.setAttribute('aria-checked', String(pressed));
      if (status === 'none') button.disabled = true;
      return button;
    };

    const renderPicker = () => {
      if (!usePicker) return;
      bandsHolder.innerHTML = '';
      cupsHolder.innerHTML = '';
      bands.forEach((value) => {
        const matches = variants.filter((variant) => {
          const size = splitSize(variant.options[sizeIndex]);
          return size.band === value && (colourIndex < 0 || variant.options[colourIndex] === state.options[colourIndex]);
        });
        const status = !matches.length ? 'none' : matches.some((variant) => variant.available) ? '' : 'soon';
        bandsHolder.append(chip(value, 'band', value === band, status));
      });
      cups.forEach((value) => {
        const variant = findVariant(withSize(`${band}${value}`));
        const status = !variant ? 'none' : variant.available ? '' : 'soon';
        cupsHolder.append(chip(value, 'cup', value === cup, status));
      });
    };

    const update = () => {
      if (usePicker) {
        // Keep the cup when the band changes, or fall back to the first cup that band comes in.
        if (!findVariant(withSize(`${band}${cup}`))) {
          const fallback = cups.find((value) => findVariant(withSize(`${band}${value}`)));
          if (fallback) cup = fallback;
        }
        state.options[sizeIndex] = `${band}${cup}`;
        if (sizeSelect) sizeSelect.value = state.options[sizeIndex];
      }
      renderPicker();

      const variant = findVariant(state.options);
      $$('[data-epdp-option]', root).forEach((holder) => {
        const current = $('[data-epdp-current]', holder);
        const index = Number(holder.dataset.epdpOption) - 1;
        if (current) current.textContent = state.options[index];
      });
      const addButtons = $$('[data-epdp-add]', root);
      const addLabels = $$('[data-epdp-add-label]', root);
      const waitlist = $('[data-epdp-waitlist]', root);
      const stock = $('[data-epdp-stock]', root);
      const summary = $('[data-epdp-summary]', root);
      if (summary) summary.textContent = state.options.join(' · ');

      if (!variant) {
        addButtons.forEach((button) => (button.disabled = true));
        addLabels.forEach((label) => (label.textContent = labels.labelUnavailable));
        if (waitlist) waitlist.hidden = false;
        if (stock) stock.textContent = '';
        return;
      }
      idField.value = variant.id;
      addButtons.forEach((button) => (button.disabled = !variant.available));
      addLabels.forEach((label) => (label.textContent = variant.available ? labels.labelAdd : labels.labelSoldOut));
      $$('[data-epdp-price]', root).forEach((element) => (element.innerHTML = variant.price));
      if (waitlist) waitlist.hidden = variant.available;
      if (stock) {
        const threshold = Number(labels.lowStock);
        const low = variant.available && variant.stock > 0 && threshold > 0 && variant.stock <= threshold;
        stock.className = `epdp-stock${low ? ' is-low' : variant.available ? ' is-in' : ''}`;
        stock.textContent = low ? labels.labelLow.replace('[count]', variant.stock) : variant.available ? labels.labelIn : '';
      }
      if (variant.media) {
        const index = slides.findIndex((slide) => slide.dataset.mediaId === String(variant.media));
        if (index > -1) goTo(index);
      }
      const url = new URL(window.location.href);
      url.searchParams.set('variant', variant.id);
      window.history.replaceState({}, '', url);
    };

    if (usePicker) {
      picker.hidden = false;
      root.classList.add('has-picker');
    }

    root.addEventListener('click', (event) => {
      const bandButton = event.target.closest('[data-band]');
      const cupButton = event.target.closest('[data-cup]');
      if (bandButton) {
        band = bandButton.dataset.band;
        update();
        const next = $(`[data-band="${band}"]`, bandsHolder);
        if (next) next.focus();
      } else if (cupButton) {
        cup = cupButton.dataset.cup;
        update();
        const next = $(`[data-cup="${cup}"]`, cupsHolder);
        if (next) next.focus();
      }
    });
    root.addEventListener('change', (event) => {
      if (event.target.matches('[data-epdp-colour]')) {
        state.options[colourIndex] = event.target.value;
        update();
      } else if (event.target.matches('[data-epdp-size-select]')) {
        state.options[sizeIndex] = event.target.value;
        const size = splitSize(event.target.value);
        if (size && usePicker) {
          band = size.band;
          cup = size.cup;
        }
        update();
      } else if (event.target.matches('[data-epdp-plain]')) {
        const holder = event.target.closest('[data-epdp-option]');
        state.options[Number(holder.dataset.epdpOption) - 1] = event.target.value;
        update();
      }
    });
    update();

    /* ---- Size guide pop-up and finder ---- */
    document.addEventListener('click', (event) => {
      const opener = event.target.closest('[data-epdp-open]');
      if (opener) {
        const dialog = document.getElementById(opener.dataset.epdpOpen);
        if (dialog && dialog.showModal) dialog.showModal();
        return;
      }
      const dialog = event.target.closest('[data-epdp-dialog]');
      if (dialog && (event.target === dialog || event.target.closest('[data-epdp-close]'))) dialog.close();
    });

    const finder = $('[data-epdp-finder]', root);
    if (finder) {
      const finderCups = (labels.finderCups || '')
        .split(',')
        .map((value) => value.trim().toUpperCase())
        .filter(Boolean);
      const offset = Number(labels.finderOffset) || 0;
      const result = $('[data-epdp-result]', finder);
      const text = $('[data-epdp-result-text]', finder);
      const use = $('[data-epdp-use]', finder);
      const message = (name) => $(`[data-epdp-msg="${name}"]`, finder).innerHTML;
      let suggestion = null;

      $('[data-epdp-find]', finder).addEventListener('click', () => {
        const unit = $('[data-epdp-unit]:checked', finder).value;
        const toInches = (value) => (unit === 'cm' ? value / 2.54 : value);
        const underband = toInches(parseFloat($('[data-epdp-underband]', finder).value));
        const bust = toInches(parseFloat($('[data-epdp-bust]', finder).value));
        result.hidden = false;
        use.hidden = true;
        suggestion = null;
        if (!underband || !bust || bust <= underband) {
          text.innerHTML = message('invalid');
          return;
        }
        // Bands are even numbers; an underband from one inch under to half an inch over rounds to that band.
        const bandSize = 2 * Math.round(underband / 2);
        const cupIndex = Math.floor(bust + 0.05) - (bandSize + offset);
        const cupName = finderCups[Math.max(0, Math.min(finderCups.length - 1, cupIndex))];
        const size = `${bandSize}${cupName}`;
        const inRange = cupIndex >= 0 && cupIndex < finderCups.length && sizes.includes(size);
        if (!inRange) {
          const shown = cupIndex >= 0 && cupIndex < finderCups.length ? size : `${bandSize}`;
          text.innerHTML = message('unmade').replace('[size]', `<strong>${shown}</strong>`);
          return;
        }
        suggestion = size;
        text.innerHTML = message('found').replace('[size]', `<strong>${size}</strong>`);
        use.hidden = false;
      });

      use.addEventListener('click', () => {
        if (!suggestion) return;
        state.options[sizeIndex] = suggestion;
        const size = splitSize(suggestion);
        if (size && usePicker) {
          band = size.band;
          cup = size.cup;
        }
        update();
        finder.closest('dialog').close();
        const target = $('.epdp-size', root);
        if (target) target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
    }

    /* ---- Follow-along bar ---- */
    const bar = $('[data-epdp-bar]', root);
    const mainButton = $('.epdp-buy__actions [data-epdp-add]', root);
    if (bar && mainButton && 'IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {
        const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        bar.classList.toggle('is-visible', passed);
        bar.setAttribute('aria-hidden', String(!passed));
        $$('button', bar).forEach((button) => (button.tabIndex = passed ? 0 : -1));
      }).observe(mainButton);
    }
  }

  /* Sections fade up as they come into view. */
  function initReveal(root = document) {
    const items = $$('[data-epdp-reveal]', root);
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((item) => observer.observe(item));
  }

  /* Features: the photo stays put while each selling point appears and takes focus in turn. */
  function initFeatures(root = document) {
    $$('[data-epdp-features]', root).forEach((holder) => {
      if (holder.dataset.ready) return;
      holder.dataset.ready = 'true';
      const items = $$('[data-epdp-feature]', holder);
      if (!items.length || !('IntersectionObserver' in window)) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const photos = $$('[data-epdp-photo]', holder);
      const count = $('[data-epdp-feature-count]', holder);
      const progress = $('[data-epdp-feature-progress]', holder);
      holder.classList.add('is-live');

      const activate = (item) => {
        const index = items.indexOf(item);
        items.forEach((other, position) => {
          other.classList.toggle('is-active', other === item);
          other.classList.toggle('is-seen', position <= index);
        });
        const wanted = item.dataset.photo || '1';
        const match = photos.find((photo) => photo.dataset.epdpPhoto === wanted) || photos[0];
        photos.forEach((photo) => photo.classList.toggle('is-active', photo === match));
        if (count) count.textContent = String(index + 1).padStart(2, '0');
        if (progress) progress.style.transform = `scaleX(${(index + 1) / items.length})`;
      };

      // The item crossing the middle band of the screen is the one in focus.
      // On small screens the photo is pinned across the top, so the band sits lower.
      const small = window.matchMedia('(max-width: 989px)').matches;
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((entry) => entry.isIntersecting && activate(entry.target)),
        { rootMargin: small ? '-62% 0px -28% 0px' : '-45% 0px -45% 0px' }
      );
      items.forEach((item) => observer.observe(item));
      activate(items[0]);
    });
  }

  const init = (root = document) => {
    $$('[data-epdp-product]', root).forEach(initProduct);
    initFeatures(root);
    initReveal(root);
  };
  document.documentElement.classList.add('epdp-js');
  document.addEventListener('shopify:section:load', (event) => init(event.target));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
  else init();
})();
