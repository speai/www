/* Home news 3.1 — category filtering for the dense card grid (filters and all-updates link on one row). */
(function () {
  var toolbar = document.querySelector('.hm-news-toolbar');
  var grid = document.querySelector('[data-news-grid]');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-news-filter]'));
  if (!grid || !tabs.length) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.hm-news-card'));
  toolbar && toolbar.setAttribute('data-ready', '');
  function apply(cat) {
    cards.forEach(function (card) {
      var show = cat === 'all' || card.getAttribute('data-site') === cat;
      card.hidden = !show;
    });
    tabs.forEach(function (tab) {
      tab.setAttribute('aria-pressed', tab.getAttribute('data-news-filter') === cat ? 'true' : 'false');
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { apply(tab.getAttribute('data-news-filter')); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      var next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });
})();