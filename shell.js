import {teacherAccounts, teacherAuthOrigin} from './account-config.js';

const page = document.body.dataset.page;
const home = page === 'home';
const homePath = home ? '' : 'index.html';
const mark = '<img src="assets/brand/waveform.svg" width="42" height="42" alt="">Patch Notes';
const mainLinks = [
  ['Teaching resources', 'teaching-resources.html', 'catalogue'],
  ['Free resources', 'free-resources.html', 'free-resources'],
  ['Virtual studio', 'studio.html', 'studio'],
  ['Knowledge hub', 'knowledge-hub.html', 'knowledge'],
  ['About', 'about.html', 'about'],
  ['Contact', 'contact.html', 'contact']
];
if (teacherAccounts.enabled) {
  try {
    if (teacherAuthOrigin()) mainLinks.push(['My Resources', 'account.html', 'account']);
  } catch { /* Keep the public navigation usable when sign-in is unconfigured. */ }
}
const infoLinks = [
  ['Privacy', 'site-information.html#privacy'],
  ['Resource licence', 'site-information.html#licence'],
  ['Digital delivery', 'site-information.html#delivery'],
  ['Terms', 'site-information.html#terms'],
  ['Returns and refunds', 'site-information.html#returns']
];

function links(items) {
  return items.map(([label, href, current]) =>
    `<a href="${href}"${current && current === page ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('');
}

const homeLink = `<a class="brand" href="${homePath || '#top'}" aria-label="Patch Notes home">${mark}</a>`;
document.querySelector('[data-site-header]').innerHTML = `
  <div class="wrap nav">
    ${homeLink}
    <button class="button outline menu-toggle" id="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" hidden>Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">${links(mainLinks)}</nav>
  </div>
`;
document.querySelector('[data-site-footer]').innerHTML = `
  <div class="wrap footer">
    <div class="footer-brand">
      ${homeLink}
      <p>Independent UK music education publishing.</p>
    </div>
    <nav aria-label="Explore Patch Notes">${links(mainLinks)}</nav>
    <nav aria-label="Site information">${links(infoLinks)}</nav>
  </div>
`;

const menuToggle = document.querySelector('#menu-toggle');
const siteNav = document.querySelector('#site-nav');
const mobileMenu = matchMedia('(max-width: 939px)');

function setMenu(open) {
  menuToggle.hidden = !mobileMenu.matches;
  menuToggle.setAttribute('aria-expanded', String(mobileMenu.matches && open));
  siteNav.hidden = mobileMenu.matches && !open;
}

mobileMenu.addEventListener('change', () => {
  const previousFocus = document.activeElement;
  setMenu(false);
  if (mobileMenu.matches && siteNav.contains(previousFocus)) menuToggle.focus();
  if (!mobileMenu.matches && previousFocus === menuToggle) siteNav.querySelector('a').focus();
});
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'Escape' || document.querySelector('dialog[open]') ||
      menuToggle.getAttribute('aria-expanded') !== 'true') return;
  setMenu(false);
  menuToggle.focus();
});
siteNav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!mobileMenu.matches || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  setMenu(false);
  if (link.getAttribute('href').startsWith('#')) {
    document.getElementById(link.hash.slice(1))?.focus({preventScroll: true});
  }
});
setMenu(false);
