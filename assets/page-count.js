/* Anonymous page-load counts for Boots & Body Cameras. No cookies or visitor IDs. */
(function () {
  'use strict';
  if (location.hostname !== 'boots.vtfbs.com' || !['/', '/index.html'].includes(location.pathname)) return;
  function count() {
    if (window.__bootsPageCountSent || document.prerendering || document.visibilityState === 'prerender') return;
    window.__bootsPageCountSent = true;
    var bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    var event = Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    var path = new URLSearchParams(location.search).get('counter_qa') === '1' ? '/boots-qa' : '/boots';
    fetch('https://shuttered-page-counts.steve760060.chatgpt.site/api/count', {
      method: 'POST', mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
      headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ path: path, event: event })
    }).catch(function () {});
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', count, {once: true});
  else count();
})();
