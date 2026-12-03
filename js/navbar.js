/* Shared responsive navigation behavior. */

(function () {
  window.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        const isOpen = !navMenu.classList.contains('open');
        menuToggle.classList.toggle('open', isOpen);
        navMenu.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });

      navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          menuToggle.classList.remove('open');
          navMenu.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
      const isCurrentPage = link.getAttribute('href') === currentPage;
      link.classList.toggle('active', isCurrentPage);

      if (isCurrentPage) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (!navbar) return;

    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const shouldHide = currentScrollY > lastScrollY && currentScrollY > 100;
      navbar.classList.toggle('nav-hidden', shouldHide);
      navbar.classList.toggle('nav-visible', !shouldHide);
      lastScrollY = currentScrollY;
    }, { passive: true });
  });
})();
