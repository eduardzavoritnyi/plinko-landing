document.addEventListener('DOMContentLoaded', function () {
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const closeBtn = document.querySelector('.mobile-menu__close');
  const body = document.body;
  const stickyCta = document.getElementById('stickyCta');

  function openMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.add('is-active');
    mobileMenu.classList.add('is-active');
    body.classList.add('menu-open');
    burger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!burger || !mobileMenu) return;
    burger.classList.remove('is-active');
    mobileMenu.classList.remove('is-active');
    body.classList.remove('menu-open');
    burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      if (mobileMenu.classList.contains('is-active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }

  if (mobileMenu) {
    const menuLinks = mobileMenu.querySelectorAll('a');

    menuLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenu();
    }
  });

  function toggleStickyBar() {
    if (!stickyCta) return;

    if (window.scrollY > 50) {
      stickyCta.classList.add('is-visible');
      body.classList.add('has-sticky-bar');
    } else {
      stickyCta.classList.remove('is-visible');
      body.classList.remove('has-sticky-bar');
    }
  }

  window.addEventListener('scroll', toggleStickyBar);
  toggleStickyBar();
});
