(function () {
  function initReels(root) {
    if (!root || root.dataset.devReelsReady === 'true') return;
    var track = root.querySelector('[data-dev-reels-track]');
    var prev = root.querySelector('[data-dev-reels-prev]');
    var next = root.querySelector('[data-dev-reels-next]');
    if (!track || !prev || !next) return;

    function stepSize() {
      var card = track.querySelector('.dev-ys-reels__item');
      if (!card) return track.clientWidth * 0.8;
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap) || 0;
      return card.getBoundingClientRect().width + gap;
    }

    prev.addEventListener('click', function () {
      track.scrollBy({ left: -stepSize() * 2, behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
      track.scrollBy({ left: stepSize() * 2, behavior: 'smooth' });
    });
    root.dataset.devReelsReady = 'true';
  }

  function initAll(scope) {
    (scope || document).querySelectorAll('[data-dev-reels]').forEach(initReels);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initAll(document); });
  } else {
    initAll(document);
  }

  document.addEventListener('shopify:section:load', function (event) {
    initAll(event.target);
  });
})();