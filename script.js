// ============================================
// RIVER EXPLORA ADVENTURE — Interactividad
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* Header: encoge y oscurece al hacer scroll */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menú móvil */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navToggleLabel = document.getElementById('navToggleLabel');

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    if (navToggleLabel) navToggleLabel.textContent = isOpen ? 'Cerrar' : 'Menú';
  });

  // Cierra el menú al tocar un enlace (útil en móvil)
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      if (navToggleLabel) navToggleLabel.textContent = 'Menú';
    });
  });

  /* Modal de detalle de tour */
  const modal = document.getElementById('tourModal');
  const modalImage = document.getElementById('modalImage');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalReserve = document.getElementById('modalReserve');
  const modalSeeMoreBtn = document.getElementById('modalSeeMoreBtn');
  const modalSeeMoreLabel = document.getElementById('modalSeeMoreLabel');
  const modalIncludesList = document.getElementById('modalIncludesList');
  const modalIncludesWrap = document.getElementById('modalIncludesWrap');

  function collapseIncludes() {
    modalIncludesList.classList.remove('is-open');
    modalSeeMoreBtn.setAttribute('aria-expanded', 'false');
    modalSeeMoreLabel.textContent = 'Ver más';
  }

  modalSeeMoreBtn.addEventListener('click', () => {
    const isOpen = modalIncludesList.classList.toggle('is-open');
    modalSeeMoreBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    modalSeeMoreLabel.textContent = isOpen ? 'Ver menos' : 'Ver más';
  });

  let lastFocused = null;

  function openTourModal(card) {
    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.title;
    modalBadge.textContent = card.dataset.badge || '';
    modalTitle.textContent = card.dataset.title || '';
    modalDesc.textContent = card.dataset.desc || '';
    const waText = encodeURIComponent(card.dataset.waText || 'Hola, quiero más información');
    modalReserve.href = `https://wa.me/51994221213?text=${waText}`;

    // Poblar el bloque "Ver más" con lo que incluye el tour
    modalIncludesList.innerHTML = '';
    const includes = (card.dataset.includes || '').split('|').map(s => s.trim()).filter(Boolean);
    if (includes.length) {
      includes.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        modalIncludesList.appendChild(li);
      });
      modalIncludesWrap.style.display = '';
    } else {
      modalIncludesWrap.style.display = 'none';
    }
    collapseIncludes();

    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.tour-modal-close').focus();
  }

  function closeTourModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll('.js-tour-card').forEach(card => {
    card.addEventListener('click', (e) => {
      // No abrir el modal si el clic fue directamente en el botón "Reservar" de la tarjeta
      if (e.target.closest('a')) return;
      openTourModal(card);
    });
  });

  modal.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeTourModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeTourModal();
  });

  /* Modal de imagen para tarjetas de naturaleza */
  const natureModal = document.getElementById('natureModal');
  const natureModalImage = document.getElementById('natureModalImage');
  const natureModalTitle = document.getElementById('natureModalTitle');
  const natureModalDesc = document.getElementById('natureModalDesc');

  function openNatureModal(card) {
    natureModalImage.src = card.dataset.image;
    natureModalImage.alt = card.dataset.title;
    natureModalTitle.textContent = card.dataset.title || '';
    natureModalDesc.textContent = card.dataset.desc || '';

    natureModal.classList.add('is-open');
    natureModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    natureModal.querySelector('.tour-modal-close').focus();
  }

  function closeNatureModal() {
    natureModal.classList.remove('is-open');
    natureModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-nature-card').forEach(card => {
    card.addEventListener('click', () => openNatureModal(card));
  });

  natureModal.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', closeNatureModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && natureModal.classList.contains('is-open')) closeNatureModal();
  });

  /* Calificación con estrellas */
  const stars = document.querySelectorAll('#starRating .star');
  const ratingFeedback = document.getElementById('ratingFeedback');
  const feedbackMessages = {
    1: 'Gracias por tu opinión. Vamos a mejorar. 🙏',
    2: 'Gracias por tu opinión. Vamos a mejorar. 🙏',
    3: '¡Gracias! Seguiremos esforzándonos por ti. 🌿',
    4: '¡Gracias por calificarnos! Nos alegra que la hayas pasado bien. 🌊',
    5: '¡Excelente! Gracias por tu confianza y por vivir la aventura con nosotros. 🌟'
  };
  let selectedRating = 0;

  function paintStars(upTo, className) {
    stars.forEach(star => {
      const value = Number(star.dataset.value);
      star.classList.toggle(className, value <= upTo);
    });
  }

  stars.forEach(star => {
    star.addEventListener('mouseenter', () => paintStars(Number(star.dataset.value), 'hovered'));
    star.addEventListener('mouseleave', () => paintStars(0, 'hovered'));

    star.addEventListener('click', () => {
      selectedRating = Number(star.dataset.value);
      paintStars(selectedRating, 'selected');
      stars.forEach(s => s.classList.remove('hovered'));
      stars.forEach(s => s.setAttribute('aria-pressed', s === star ? 'true' : 'false'));

      ratingFeedback.textContent = feedbackMessages[selectedRating] || '¡Gracias por tu calificación!';
      ratingFeedback.classList.remove('is-shown');
      // Forzar reflow para reiniciar la animación de aparición cada vez
      void ratingFeedback.offsetWidth;
      ratingFeedback.classList.add('is-shown');
    });
  });

  /* Animación de aparición al hacer scroll */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // pequeño escalonado para que las tarjetas de una misma fila
          // no aparezcan todas exactamente al mismo tiempo
          setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Sin soporte de IntersectionObserver: muestra todo directamente
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

});