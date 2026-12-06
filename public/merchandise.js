// Delegation also covers the storefront appended beneath the manifesto.
document.addEventListener('contextmenu', event => {
  if (event.target instanceof Element && event.target.closest('.merchandise-image')) {
    event.preventDefault();
  }
});

document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const trigger = event.target.closest('button.merchandise-image');
  if (trigger && !document.querySelector('.merchandise-lightbox[open]')) openMerchandise(trigger);
});

function openMerchandise(trigger) {
  const thumbnail = trigger.querySelector('img');
  const dialog = document.createElement('dialog');
  dialog.className = 'merchandise-lightbox';
  dialog.setAttribute('aria-label', 'Merchandise preview');

  const square = document.createElement('div');
  square.className = 'merchandise-image';
  square.tabIndex = -1;
  square.setAttribute('autofocus', '');
  const artwork = document.createElement('img');
  artwork.src = thumbnail.src;
  artwork.alt = thumbnail.alt;
  artwork.draggable = false;
  square.append(artwork);
  dialog.append(square);
  document.body.append(dialog);

  const x = window.scrollX;
  const y = window.scrollY;
  const root = document.documentElement;
  root.style.setProperty('--merchandise-scroll-top', `${-y}px`);
  root.classList.add('merchandise-locked');
  dialog.showModal();
  // Establish the initial opacity so the native dialog can fade in.
  dialog.getBoundingClientRect();
  dialog.classList.add('is-visible');

  let closing = false;
  async function dismiss() {
    if (closing) return;
    closing = true;
    dialog.classList.remove('is-visible');
    await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished));
    dialog.close();
    dialog.remove();
    root.classList.remove('merchandise-locked');
    root.style.removeProperty('--merchandise-scroll-top');
    window.scrollTo({ left: x, top: y, behavior: 'instant' });
    trigger.focus({ preventScroll: true });
  }

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dismiss();
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    dismiss();
  });
}
