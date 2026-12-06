// Delegation also covers the storefront appended beneath the manifesto.
document.addEventListener('contextmenu', event => {
  if (event.target instanceof Element && event.target.closest('.merchandise-image')) {
    event.preventDefault();
  }
});
