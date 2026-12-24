// Cuenta pulsaciones de WhatsApp, teléfono y correo: solo página y canal. Sin cookies, identificadores ni datos escritos.
(() => {
  if (new URLSearchParams(location.search).has('boab_qa')) return;
  const channelOf = href => {
    let url;
    try { url = new URL(href, location.href); } catch { return; }
    if (url.protocol === 'tel:') return 'telefono';
    if (url.protocol === 'mailto:') return 'correo';
    if (url.protocol === 'https:' && ['wa.me', 'api.whatsapp.com'].includes(url.hostname)) return 'whatsapp';
  };
  const count = href => {
    const channel = channelOf(href);
    if (!channel) return;
    fetch('https://mac-server.tail011c69.ts.net/clics', {
      method: 'POST',
      body: JSON.stringify({ page: location.pathname.replace(/index\.html$/, ''), channel }),
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer'
    }).catch(() => {});
  };
  const clicked = event => {
    if (!event.isTrusted || event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.target.closest?.('a[href]');
    if (link) count(link.href);
  };
  document.addEventListener('click', clicked);
  document.addEventListener('auxclick', clicked);

  // Los formularios abren WhatsApp con window.open, sin pasar por un enlace.
  const open = window.open;
  window.open = function (href, ...rest) {
    if (href) count(String(href));
    return open.call(window, href, ...rest);
  };
})();
