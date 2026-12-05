// Runs in the static page, before the Wiki bundles. Let an in-progress native
// gesture settle before React can replace the scroll target during hydration.
(() => {
  const events = new AbortController();
  const options = {capture: true, passive: true, signal: events.signal};
  let release, timer, touching = false;
  const interaction = window.robotKitInteraction = {
    pending: null,
    dispose() {
      events.abort();
      clearTimeout(timer);
      finish();
      delete window.robotKitInteraction;
    },
  };
  function begin() {
    clearTimeout(timer);
    if (!interaction.pending) interaction.pending = new Promise(resolve => { release = resolve; });
  }
  function finish() {
    interaction.pending = null;
    release?.();
    release = null;
  }
  function settle() {
    clearTimeout(timer);
    if (!touching) timer = setTimeout(finish, 160);
  }
  const track = '.is-native .rotating-showcase-stage';
  document.addEventListener('touchstart', event => {
    if (event.target.closest?.(track)) {
      touching = true;
      begin();
    }
  }, options);
  function endTouch(event) {
    if (touching && !event.touches.length) {
      touching = false;
      settle();
    }
  }
  document.addEventListener('touchend', endTouch, options);
  document.addEventListener('touchcancel', endTouch, options);
  document.addEventListener('scroll', event => {
    if (event.target.matches?.(track)) {
      begin();
      settle();
    }
  }, options);

  // Use the fragment links without scrolling the whole document to the card.
  document.addEventListener('click', event => {
    const link = event.target.closest?.('.native-product-slide a:is([data-showcase-control], [data-preview])');
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1))?.closest('.native-product-slide');
    const stage = link.closest(track);
    if (!target || !stage?.contains(target)) return;
    event.preventDefault();
    const dx = target.getBoundingClientRect().left - stage.getBoundingClientRect().left
      + (target.offsetWidth - stage.clientWidth) / 2;
    stage.scrollTo({left: stage.scrollLeft + dx, behavior: 'instant'});
    const source = link.closest('.native-product-slide').querySelector('details');
    if (source.open) source.open = false;
    if (link.hasAttribute('data-preview')) {
      target.querySelector('details').open = true;
      target.querySelector('summary').focus({preventScroll: true});
    } else {
      target.querySelector('[data-showcase-control="' + link.dataset.showcaseControl + '"]').focus({preventScroll: true});
    }
  }, {signal: events.signal});
})();
