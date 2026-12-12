
(() => {
  'use strict';

  // Mobile navigation
  const toggle = document.querySelector(
    '.express-page .menu-toggle'
  );

  const nav = document.querySelector(
    '.express-page #primary-nav'
  );

  if (toggle && nav) {
    const closeMenu = ({ returnFocus = false } = {}) => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');

      if (returnFocus) {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => {
      const isExpanded =
        toggle.getAttribute('aria-expanded') === 'true';

      toggle.setAttribute(
        'aria-expanded',
        String(!isExpanded)
      );

      nav.classList.toggle('is-open', !isExpanded);
    });

    nav.addEventListener('click', event => {
      if (
        event.target instanceof Element &&
        event.target.closest('a')
      ) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', event => {
      if (
        event.key === 'Escape' &&
        toggle.getAttribute('aria-expanded') === 'true'
      ) {
        closeMenu({ returnFocus: true });
      }
    });
  }

  // Checkout controls use the service slug and sample price on each button.
  const samplePrices = {
    'company-establishment': 950,
    'us-llc-corporation-setup': 11800,
    'us-company-formation': 11800,
    'uk-ltd-company-formation': 3500,
    'external-company-formation-and-setup': 5000,
    'national-credit-registration': 2500,
    'psira-registration': 1800,
    'sahpra-registration': 3500,
    'coida-registration': 1200,
    'coida-filing': 950,
    'transport-permits-cbrta': 2500,
    'transport-permits-nptr': 2500,
    'transport-permits-pre': 2000,
    'transport-permits-sars-itac': 2500,
    'tremcard-placards': 750,
    'fic-registration-onboarding-pack': 4500,
    'import-export-licence': 1800,
    'trade-agreements-support': 1500,
    'industry-bbbee': 1200,
    'npo-npc-registration': 6500,
    'board-pack': 2500,
    'cooperative-pack': 3500,
    'trademark-search-filing': 2200,
    'appointment-scheduling-reminders': 500,
    'transcription': 120
  };

  document
    .querySelectorAll('[data-checkout]')
    .forEach(button => {
      button.addEventListener('click', () => {
        const card = button.closest('.service-card');
        const title = card?.querySelector('h4')?.textContent.trim();
        const samplePrice = samplePrices[button.dataset.checkout];

        if (title && samplePrice > 0 && typeof window.openCheckoutModal === 'function') {
          window.openCheckoutModal(button.dataset.checkout, title, samplePrice);
        }
      });
    });

  document.querySelectorAll('.service-card').forEach(card => {
    const heading = card.querySelector('h4')?.textContent.trim();
    const slug = heading?.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!heading || !slug || card.querySelector('[data-checkout]')) return;

    const isBoardPack = heading === 'Board Pack';
    const isCooperativePack = heading === 'Cooperative Pack';
    const isExternalFormation = heading === 'External Company Formation and Setup';
    if (!isBoardPack && !isCooperativePack && !isExternalFormation) return;

    const serviceSlug = isBoardPack
      ? 'board-pack'
      : isCooperativePack
        ? 'cooperative-pack'
        : 'external-company-formation-and-setup';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button-outline checkout';
    button.dataset.checkout = serviceSlug;
    button.textContent = 'Buy Now';
    button.addEventListener('click', () => {
      const amount = samplePrices[serviceSlug];
      if (typeof window.openCheckoutModal === 'function') {
        window.openCheckoutModal(serviceSlug, heading, amount);
      }
    });
    card.append(button);
  });

  document.querySelectorAll('[data-checkout]').forEach(button => {
    const amount = samplePrices[button.dataset.checkout];
    const card = button.closest('.service-card');
    const price = card?.querySelector('.price');
    if (amount && price && !price.textContent.includes('R')) {
      price.innerHTML = `Sample price <b>R${amount.toLocaleString('en-ZA', { minimumFractionDigits: 2 })} excl. VAT</b>`;
    }
  });
})();
