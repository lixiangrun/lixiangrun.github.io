// Keep the template's single-row navigation. Move overflow links into its menu.
const nav = document.querySelector('#site-nav');
nav.dataset.ready = 'true';
const primaryLinks = nav.querySelector('.visible-links');
const moreLinks = nav.querySelector('.hidden-links');
const toggle = nav.querySelector('button');

function setMenuOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.classList.toggle('close', open);
  moreLinks.classList.toggle('hidden', !open);
}

function fitLinks() {
  const restoreToggleFocus = moreLinks.contains(document.activeElement);
  setMenuOpen(false);
  primaryLinks.append(...moreLinks.children);
  toggle.classList.add('hidden');
  if (primaryLinks.offsetWidth > nav.clientWidth) {
    toggle.classList.remove('hidden');
    const room = nav.clientWidth - toggle.offsetWidth - 8;
    while (primaryLinks.offsetWidth > room && primaryLinks.childElementCount > 1) {
      moreLinks.prepend(primaryLinks.lastElementChild);
    }
    if (restoreToggleFocus) toggle.focus();
  }
}

toggle.addEventListener('click', () => {
  setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    toggle.focus();
  }
});

fitLinks();
window.addEventListener('resize', fitLinks);
