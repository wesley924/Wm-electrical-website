(function () {
  var btn = document.querySelector('.hamburger');
  var menu = document.getElementById('m-menu');
  if (!btn || !menu) return;


  function setOpen(open) {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  }
  btn.setAttribute('aria-controls', 'm-menu');
  setOpen(false);

  btn.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  window.matchMedia('(min-width:901px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
})();
