/* ===========================================================
   EL CONQUISTADOR DE YECAPIXTLA — SCRIPT PRINCIPAL
=========================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PRELOADER ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('is-hidden'), 250);
  });

  /* ---------- NAVBAR: cambia al hacer scroll ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  };

  /* ---------- MENÚ HAMBURGUESA ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuToggle.classList.remove('is-active');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  /* ---------- CARTA: TABS ---------- */
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.carta__panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.cat;

      tabs.forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        const match = panel.id === `panel-${cat}`;
        panel.classList.toggle('is-active', match);
        panel.hidden = !match;
      });
    });
  });

  /* ---------- SCROLL REVEAL (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- CONTADORES ANIMADOS ---------- */
  const counters = document.querySelectorAll('.counter__num');
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString('es-MX');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('es-MX');
    };
    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(c => counterObserver.observe(c));

  /* ---------- BOTÓN VOLVER ARRIBA ---------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- VALIDACIÓN DE FORMULARIO ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const validators = {
    nombre: (v) => v.trim().length >= 3 ? '' : 'Escribe tu nombre completo.',
    telefono: (v) => /^\d{10}$/.test(v.replace(/\s/g, '')) ? '' : 'Ingresa un teléfono a 10 dígitos.',
    mensaje: (v) => v.trim().length >= 10 ? '' : 'Cuéntanos un poco más (mínimo 10 caracteres).'
  };

  const showError = (field, message) => {
    const group = field.closest('.form-group');
    const errorEl = form.querySelector(`.form-error[data-for="${field.name}"]`);
    group.classList.toggle('has-error', Boolean(message));
    if (errorEl) errorEl.textContent = message;
  };

  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => {
      const validate = validators[field.name];
      if (validate) showError(field, validate(field.value));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    Object.keys(validators).forEach(name => {
      const field = form.elements[name];
      const message = validators[name](field.value);
      showError(field, message);
      if (message) isValid = false;
    });

    if (isValid) {
      successMsg.hidden = false;
      form.reset();
      form.querySelectorAll('.form-group').forEach(g => g.classList.remove('has-error'));
      setTimeout(() => { successMsg.hidden = true; }, 5000);
    }
  });

  /* ---------- NEWSLETTER FOOTER ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMsg = document.getElementById('newsletterMsg');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.reset();
      newsletterMsg.hidden = false;
      setTimeout(() => { newsletterMsg.hidden = true; }, 4000);
    });
  }

  /* ---------- AÑO DINÁMICO EN FOOTER ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
