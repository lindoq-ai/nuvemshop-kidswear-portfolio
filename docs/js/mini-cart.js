document.addEventListener('DOMContentLoaded', () => {
  const toggleButtons = document.querySelectorAll('[data-mini-cart-toggle]');
  const closeButton = document.querySelector('[data-mini-cart-close]');
  const miniCart = document.querySelector('[data-mini-cart]');

  if (!miniCart) return;

  const openCart = () => {
    miniCart.classList.add('mini-cart--open');
    miniCart.setAttribute('aria-hidden', 'false');
  };

  const closeCart = () => {
    miniCart.classList.remove('mini-cart--open');
    miniCart.setAttribute('aria-hidden', 'true');
  };

  toggleButtons.forEach((btn) =>
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      openCart();
    })
  );

  if (closeButton) {
    closeButton.addEventListener('click', (event) => {
      event.preventDefault();
      closeCart();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeCart();
    }
  });
});

