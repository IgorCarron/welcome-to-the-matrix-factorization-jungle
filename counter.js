// Original Matrix Factorization Jungle Statcounter project, one hit per document.
(() => {
  const hosts = ['igorcarron.github.io', 'matrix-jungle-carron.igorcarron.chatgpt.site'];
  if (!hosts.includes(location.hostname) || document.querySelector('script[data-jungle-counter]')) return;
  window.sc_project = 13196972;
  window.sc_invisible = 1;
  window.sc_security = '68d6eb6e';
  const counter = document.createElement('script');
  counter.dataset.jungleCounter = '';
  counter.src = 'https://www.statcounter.com/counter/counter.js';
  counter.async = true;
  document.head.append(counter);
})();
