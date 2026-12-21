(function () {
  var head = document.querySelector('.sr-head');
  var btn = document.querySelector('.sr-navtoggle');
  var nav = document.getElementById('sr-nav');
  if (!head || !btn || !nav) return;
  function set(open) {
    head.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () {
    set(!head.classList.contains('is-open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) set(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') set(false);
  });
  document.addEventListener('click', function (e) {
    if (!head.contains(e.target)) set(false);
  });
})();
