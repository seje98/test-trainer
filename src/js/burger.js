import { debounce, BREAKPOINTS } from '../utils';

document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.querySelector('.js-burger-btn');
  const mobileMenu = document.querySelector('.js-mobile-menu');
  const mobileMenuOverlay = document.querySelector('.js-mobile-menu-overlay');
  const body = document.body;

  if (!burgerBtn || !mobileMenu || !mobileMenuOverlay) {
    return;
  }

  const toggleMenu = () => {
    const isActive = mobileMenu.classList.contains('active');
    
    if (isActive) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  const openMenu = () => {
    burgerBtn.classList.add('active');
    mobileMenu.classList.add('active');
    mobileMenuOverlay.classList.add('active');
    body.style.overflow = 'hidden';
    burgerBtn.setAttribute('aria-label', 'Закрыть меню');
  };

  const closeMenu = () => {
    burgerBtn.classList.remove('active');
    mobileMenu.classList.remove('active');
    mobileMenuOverlay.classList.remove('active');
    body.style.overflow = '';
    burgerBtn.setAttribute('aria-label', 'Открыть меню');
  };

  burgerBtn.addEventListener('click', toggleMenu);

  mobileMenuOverlay.addEventListener('click', closeMenu);

  const menuLinks = mobileMenu.querySelectorAll('.mobile-menu__link');
  menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
      closeMenu();
    }
  });

  const handleResize = debounce(() => {
    if (window.innerWidth > BREAKPOINTS.MOBILE && mobileMenu.classList.contains('active')) {
      closeMenu();
    }
  }, 250);

  window.addEventListener('resize', handleResize);
});