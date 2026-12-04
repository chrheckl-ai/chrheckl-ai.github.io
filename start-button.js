// Kleiner Button "Übersicht" für alle Seiten unter chrheckl-ai.github.io.
// Er erscheint nur auf Geräten, auf denen die Übersicht (chrheckl-ai.github.io)
// schon einmal geöffnet wurde. Schüler und Kollegen sehen ihn nicht.
(function () {
  try {
    if (localStorage.getItem('ch-uebersicht') !== '1') return;
  } catch (e) { return; }
  var p = location.pathname;
  if (p === '/' || p === '/index.html') return;

  function add() {
    if (document.getElementById('ch-uebersicht-btn')) return;
    var a = document.createElement('a');
    a.id = 'ch-uebersicht-btn';
    a.href = '/';
    a.setAttribute('aria-label', 'Zur Übersicht aller Seiten');
    a.innerHTML = '<span aria-hidden="true" style="font-size:17px;line-height:1">&#8962;</span><span>Übersicht</span>';
    a.style.cssText = [
      'position:fixed',
      'left:14px',
      'bottom:calc(env(safe-area-inset-bottom, 0px) + 14px)',
      'z-index:2147483646',
      'display:flex', 'align-items:center', 'gap:6px',
      'padding:10px 14px',
      'border-radius:999px',
      'background:rgba(31,35,40,.88)',
      'color:#fff',
      'font:600 15px/1 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif',
      'text-decoration:none',
      'box-shadow:0 4px 14px rgba(0,0,0,.25)',
      '-webkit-backdrop-filter:blur(6px)', 'backdrop-filter:blur(6px)'
    ].join(';');
    document.body.appendChild(a);
  }

  if (document.body) add();
  else document.addEventListener('DOMContentLoaded', add);
})();
