'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav__toggle');
  const list = document.querySelector('.nav__list');
  const links = list ? Array.from(list.querySelectorAll('a')) : [];

  const setScrolled = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };

  const closeMenu = () => {
    if (!list || !toggle) return;
    list.classList.remove('nav__list--open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };

  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  if (toggle && list) {
    toggle.addEventListener('click', () => {
      const open = list.classList.toggle('nav__list--open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
      if (open && links.length) links[0].focus();
    });

    links.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!list.classList.contains('nav__list--open')) return;
      closeMenu();
      toggle.focus();
    });
  }

  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const setActive = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('nav__link--active', isActive);
        if (isActive) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    };

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => spy.observe(section));

    const revealTargets = Array.from(
      document.querySelectorAll('.section .container, .hero__copy, .hero__portrait')
    );

    const reveal = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );

    revealTargets.forEach((target) => {
      target.classList.add('reveal');
      reveal.observe(target);
    });
  }
});
