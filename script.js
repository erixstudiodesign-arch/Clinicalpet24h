(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5581998484715';
  const header = document.querySelector('.site-header');
  const main = document.querySelector('main');
  const footer = document.querySelector('.site-footer');
  const pageRegions = [document.querySelector('.skip-link'), header, main, footer, document.querySelector('.whatsapp-float')].filter(Boolean);

  const setPageInert = (state) => pageRegions.forEach((region) => { region.inert = state; });
  const setScrollLocked = (locked) => document.body.classList.toggle('modal-open', locked);

  // ---------- Menu móvel ----------
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const menuIsOpen = () => menuButton?.getAttribute('aria-expanded') === 'true';

  // ---------- Cabeçalho: aparece ao passar o cursor no topo (apenas desktop) ----------
  if (header) {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let cursorAtTop = false;
    const updateHeader = () => {
      const hasFocus = header.contains(document.activeElement);
      const shouldHide = canHover.matches && window.scrollY > 80 && !cursorAtTop && !menuIsOpen() && !hasFocus;
      header.classList.toggle('is-hidden', shouldHide);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    header.addEventListener('focusin', updateHeader);
    header.addEventListener('focusout', () => window.requestAnimationFrame(updateHeader));
    document.addEventListener('mousemove', (e) => {
      const atTop = e.clientY <= 80;
      if (atTop !== cursorAtTop) {
        cursorAtTop = atTop;
        updateHeader();
      }
    }, { passive: true });
    document.addEventListener('mouseleave', () => {
      cursorAtTop = false;
      updateHeader();
    });
  }

  // ---------- WhatsApp flutuante: some enquanto o hero está visível (não cobre o animal) ----------
  const heroSection = document.querySelector('.hero');
  const whatsappFloat = document.querySelector('.whatsapp-float');
  if (heroSection && whatsappFloat && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(([entry]) => {
      whatsappFloat.classList.toggle('hero-visible', entry.isIntersecting);
    }, { threshold: 0.12 });
    heroObserver.observe(heroSection);
  }

  // ---------- Mapa e imagem da clínica: modo dia / noite conforme horário ----------
  const hour = new Date().getHours();
  const isNight = hour < 6 || hour >= 18;
  const mapContainer = document.querySelector('.store-left');
  if (mapContainer) {
    mapContainer.classList.toggle('night-mode', isNight);
  }
  const clinicPhoto = document.querySelector('.store-right img');
  if (clinicPhoto) {
    clinicPhoto.src = isNight
      ? 'assets/opt/night.jpg'
      : 'assets/opt/day.jpg';
  }

  // ---------- Animação suave ao rolar a página ----------
  const revealTargets = document.querySelectorAll('section:not(.hero), .info-card, .team-card, .service-item, .gallery-thumb, .site-footer');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  const setMenu = (open) => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menuButton.innerHTML = open
      ? '<svg aria-hidden="true"><use href="#i-close"/></svg>'
      : '<svg aria-hidden="true"><use href="#i-menu"/></svg>';
    nav.classList.toggle('open', open);
  };

  menuButton?.addEventListener('click', (event) => {
    event.stopPropagation();
    setMenu(!menuIsOpen());
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (event) => {
    if (!menuIsOpen() || header?.contains(event.target)) return;
    setMenu(false);
  });
  window.matchMedia('(min-width: 1000px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });

  // ---------- Foco preso em diálogos ----------
  const focusableSelector = [
    'a[href]', 'button:not([disabled])', 'input:not([disabled])',
    'textarea:not([disabled])', 'select:not([disabled])', '[tabindex]:not([tabindex="-1"])'
  ].join(', ');

  const trapTab = (container, event) => {
    const items = [...container.querySelectorAll(focusableSelector)];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  };

  // ---------- Modal de agendamento ----------
  const appointmentModal = document.querySelector('.appointment-modal');
  const appointmentForm = document.querySelector('#appointment-form');
  const appointmentIsOpen = () => Boolean(appointmentModal?.classList.contains('open'));
  let lastAppointmentTrigger = null;

  const openAppointment = (trigger) => {
    if (!appointmentModal) return;
    setMenu(false);
    lastAppointmentTrigger = trigger instanceof HTMLElement ? trigger : document.activeElement;
    appointmentModal.classList.add('open');
    appointmentModal.setAttribute('aria-hidden', 'false');
    setPageInert(true);
    setScrollLocked(true);
    const firstField = appointmentForm?.querySelector('input, textarea');
    (firstField || appointmentModal.querySelector('.modal-close'))?.focus();
  };

  const closeAppointment = () => {
    if (!appointmentModal || !appointmentIsOpen()) return;
    appointmentModal.classList.remove('open');
    appointmentModal.setAttribute('aria-hidden', 'true');
    setPageInert(false);
    setScrollLocked(false);
    lastAppointmentTrigger?.focus?.();
    lastAppointmentTrigger = null;
  };

  document.querySelectorAll('[data-appointment]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openAppointment(trigger);
    });
  });
  appointmentModal?.querySelector('.modal-close')?.addEventListener('click', closeAppointment);
  appointmentModal?.addEventListener('click', (event) => {
    if (event.target === appointmentModal) closeAppointment();
  });

  // ---------- Galeria / lightbox ----------
  const thumbs = [...document.querySelectorAll('.gallery-thumb')];
  const galleryItems = thumbs.map((button) => {
    const img = button.querySelector('img');
    return { src: img?.getAttribute('src') || '', alt: img?.getAttribute('alt') || '' };
  });
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
  const lightboxIsOpen = () => Boolean(lightbox?.classList.contains('open'));
  let activeImage = 0;
  let lastLightboxTrigger = null;

  const showImage = (index) => {
    if (!galleryItems.length || !lightboxImage) return;
    activeImage = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeImage];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    if (lightboxCaption) {
      lightboxCaption.textContent = `Foto ${activeImage + 1} de ${galleryItems.length} — ${item.alt}`;
    }
  };

  const openLightbox = (index, trigger) => {
    if (!lightbox) return;
    lastLightboxTrigger = trigger instanceof HTMLElement ? trigger : document.activeElement;
    showImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    setPageInert(true);
    setScrollLocked(true);
    lightbox.querySelector('.lightbox-close')?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxIsOpen()) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    setPageInert(false);
    setScrollLocked(false);
    lastLightboxTrigger?.focus?.();
    lastLightboxTrigger = null;
  };

  thumbs.forEach((button) => {
    button.addEventListener('click', () => openLightbox(Number(button.dataset.index), button));
  });
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.querySelector('.lightbox-prev')?.addEventListener('click', () => showImage(activeImage - 1));
  lightbox?.querySelector('.lightbox-next')?.addEventListener('click', () => showImage(activeImage + 1));
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  // ---------- Teclado: Escape, Tab e setas ----------
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (appointmentIsOpen()) { closeAppointment(); return; }
      if (lightboxIsOpen()) { closeLightbox(); return; }
      if (menuIsOpen()) { setMenu(false); menuButton?.focus(); return; }
    }
    if (event.key === 'Tab') {
      if (appointmentIsOpen() && appointmentModal) trapTab(appointmentModal, event);
      else if (lightboxIsOpen() && lightbox) trapTab(lightbox, event);
    }
    if (lightboxIsOpen()) {
      if (event.key === 'ArrowRight') { event.preventDefault(); showImage(activeImage + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(activeImage - 1); }
    }
  });

  // ---------- Agendamento: abre o WhatsApp com a mensagem pronta ----------
  const openWhatsApp = (bodyText) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(bodyText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  appointmentForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const phone = String(data.get('phone') || '').trim() || 'não informado';
    const message = String(data.get('message') || '').trim() || 'Sem observações.';
    const feedback = form.querySelector('.form-feedback');
    openWhatsApp(
      `Olá, equipe do Clinical Pet 24h!\n\nGostaria de agendar uma consulta.\n\nNome: ${name}\nE-mail: ${email}\nTelefone: ${phone}\nMotivo da consulta: ${message}\n\nObrigado(a)!`
    );
    if (feedback) {
      feedback.textContent = 'Abrimos o WhatsApp com a solicitação pronta. Se nada abrir, chame no (81) 99848-4715.';
    }
  });

  // ---------- Destaque do link ativo conforme a rolagem ----------
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute('href').slice(1);
      return { link, section: document.getElementById(id) };
    })
    .filter((entry) => entry.section)
    .sort((a, b) => a.section.offsetTop - b.section.offsetTop);

  let spyQueued = false;
  const updateActiveLink = () => {
    spyQueued = false;
    if (!sections.length) return;
    const marker = window.scrollY + 130;
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    let current = sections[0];
    for (const entry of sections) {
      if (entry.section.offsetTop <= marker) current = entry;
    }
    if (atBottom) current = sections[sections.length - 1];
    sections.forEach(({ link }) => {
      const isActive = link === current.link;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const queueSpy = () => {
    if (spyQueued) return;
    spyQueued = true;
    window.requestAnimationFrame(updateActiveLink);
  };
  window.addEventListener('scroll', queueSpy, { passive: true });
  window.addEventListener('resize', queueSpy);
  updateActiveLink();

  // ---------- Ano dos direitos autorais ----------
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
