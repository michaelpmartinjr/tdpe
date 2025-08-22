(function () {
  window.global = window;
  window.process = window.process || { env: { NODE_ENV: "production" } };
  function start() {
    var el = document.getElementById('tdpe-root') || (function(){var d=document.createElement('div'); d.id='tdpe-root'; document.body.appendChild(d); return d;})();
    var api = (window.TDPE || (globalThis && globalThis.TDPE));
    if (api && typeof api.mount === 'function') api.mount('#tdpe-root'); else console.error('TDPE not ready');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
