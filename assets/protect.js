/* سرمد — حماية المحتوى من النسخ والطباعة + علامة مائية واحدة */
(function () {
  var FIELD = 'input, textarea, select, [contenteditable], [contenteditable="true"], [contenteditable=""]';
  function inField(el) {
    try { return !!(el && el.closest && el.closest(FIELD)); } catch (e) { return false; }
  }
  function block(e) { if (inField(e.target)) return; e.preventDefault(); return false; }
  ['contextmenu', 'copy', 'cut', 'dragstart', 'selectstart'].forEach(function (t) {
    document.addEventListener(t, block, true);
  });
  document.addEventListener('keydown', function (e) {
    if (inField(e.target)) return;
    if (!(e.ctrlKey || e.metaKey)) return;
    var k = (e.key || '').toLowerCase();
    if (k === 'c' || k === 'x' || k === 's' || k === 'u' || k === 'a' || k === 'p') { e.preventDefault(); return false; }
  }, true);

  function wm() {
    if (document.getElementById('sr-wm')) return;
    var d = document.createElement('div');
    d.id = 'sr-wm';
    d.setAttribute('aria-hidden', 'true');
    var t = document.createElement('span');
    t.textContent = 'سرمد';
    d.appendChild(t);
    document.body.appendChild(d);
    function fit() {
      var head = document.querySelector('.sr-head') || document.querySelector('header');
      var w = window.innerWidth, h = window.innerHeight;
      var top = head ? Math.max(0, Math.round(head.getBoundingClientRect().bottom)) : 0;
      if (h - top < 120) { d.style.display = 'none'; return; }
      d.style.display = '';
      d.style.top = top + 'px';
      d.style.left = '0px';
      d.style.width = w + 'px';
      d.style.height = (h - top) + 'px';
      t.style.fontSize = Math.round(Math.sqrt(w * w + h * h) * 0.26) + 'px';
      var ang = -Math.atan2(h, w) * 180 / Math.PI - 2;
      t.style.transform = 'translate(-50%,-50%) rotate(' + ang.toFixed(2) + 'deg)';
    }
    fit();
    window.addEventListener('resize', fit);
  }

  function start() { wm(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
