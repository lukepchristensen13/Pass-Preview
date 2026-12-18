const toolbar = document.querySelector('.toolbar');
const passView = document.querySelector('#pass-view');
const walletView = document.querySelector('#wallet-view');
const closePass = document.querySelector('#close-pass');
const openPass = document.querySelector('#open-pass');
const options = document.querySelector('#options');
const optionsButton = document.querySelector('#toggle-options');
const optionsPanel = document.querySelector('#pass-options');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function setOptions(open) {
  optionsPanel.hidden = !open;
  optionsButton.setAttribute('aria-expanded', String(open));
}

function updateToolbar() {
  toolbar.classList.toggle('is-scrolled', window.scrollY > 16);
}

function showPass(open) {
  setOptions(false);
  passView.hidden = !open;
  walletView.hidden = open;
  closePass.style.visibility = open ? '' : 'hidden';
  options.style.visibility = open ? '' : 'hidden';
  window.scrollTo({ top: 0, behavior: 'instant' });
  updateToolbar();
  (open ? closePass : openPass).focus({ preventScroll: true });
}

closePass.addEventListener('click', () => showPass(false));
openPass.addEventListener('click', () => showPass(true));
optionsButton.addEventListener('click', () => setOptions(optionsPanel.hidden));

document.querySelector('#back-to-top').addEventListener('click', () => {
  setOptions(false);
  optionsButton.focus({ preventScroll: true });
  window.scrollTo({
    top: 0,
    behavior: motionPreference.matches ? 'instant' : 'smooth',
  });
});

document.addEventListener('click', (event) => {
  if (!optionsPanel.hidden && !options.contains(event.target)) setOptions(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !optionsPanel.hidden) {
    setOptions(false);
    optionsButton.focus({ preventScroll: true });
  }
});

for (const trigger of document.querySelectorAll('[data-open]')) {
  const dialog = document.querySelector(`#${trigger.dataset.open}-dialog`);
  const returnFocus = options.contains(trigger) ? optionsButton : trigger;

  trigger.addEventListener('click', () => {
    setOptions(false);
    dialog.showModal();
  });

  dialog.addEventListener('close', () => returnFocus.focus({ preventScroll: true }));
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
}

window.addEventListener('scroll', updateToolbar, { passive: true });
window.addEventListener('pageshow', updateToolbar);
updateToolbar();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch((error) => {
    console.warn('Offline setup could not complete.', error);
  });
}
