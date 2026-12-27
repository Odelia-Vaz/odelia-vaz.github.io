// Mobile contents toggle. Links and all text remain accessible with JS disabled.
(() => {
  const aside = document.querySelector('.craft-case .case-contents');
  const toggle = aside?.querySelector('.craft-contents-toggle');
  const links = aside?.querySelector('.contents-links');
  if (!aside || !toggle || !links) return;
  const small = window.matchMedia('(max-width: 800px)');
  const setExpanded = value => {
    toggle.setAttribute('aria-expanded', String(value));
    aside.classList.toggle('craft-contents-closed', !value);
  };
  const sync = () => {
    toggle.hidden = !small.matches;
    aside.classList.toggle('craft-mobile-js', small.matches);
    setExpanded(!small.matches);
  };
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', event => {
    if (event.target.closest('a') && small.matches) setExpanded(false);
  });
  small.addEventListener('change', sync);
  sync();
})();
