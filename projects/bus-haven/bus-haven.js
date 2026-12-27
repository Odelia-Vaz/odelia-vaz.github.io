// Mobile contents toggle. Links and all text remain accessible with JS disabled.
(() => {
  const aside = document.querySelector('.bus-case .case-contents');
  const toggle = aside?.querySelector('.bus-contents-toggle');
  const links = aside?.querySelector('.contents-links');
  if (!aside || !toggle || !links) return;
  const small = window.matchMedia('(max-width: 800px)');
  const setExpanded = value => {
    toggle.setAttribute('aria-expanded', String(value));
    aside.classList.toggle('bus-contents-closed', !value);
  };
  const sync = () => {
    toggle.hidden = !small.matches;
    aside.classList.toggle('bus-mobile-js', small.matches);
    setExpanded(!small.matches);
  };
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', event => {
    if (event.target.closest('a') && small.matches) setExpanded(false);
  });
  small.addEventListener('change', sync);
  sync();
})();
