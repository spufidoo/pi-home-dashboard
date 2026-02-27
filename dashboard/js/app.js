/**
 * Home Dashboard - Main Application
 * Carousel, tap-to-open, header clock
 */
(function () {
  'use strict';

  const config = typeof DASHBOARD_CONFIG !== 'undefined' ? DASHBOARD_CONFIG : { modules: [] };
  const modules = config.modules || [];

  let swiper = null;

  function initHeaderClock() {
    const headerTime = document.getElementById('headerTime');
    const headerDate = document.getElementById('headerDate');

    function update() {
      const now = new Date();
      headerTime.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      headerDate.textContent = now.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    }

    update();
    setInterval(update, 1000);
  }

  function buildCarouselCards() {
    const wrapper = document.getElementById('carouselWrapper');
    if (!wrapper) return;

    wrapper.innerHTML = modules.map((m) => `
      <div class="swiper-slide" data-module-id="${m.id}" data-view="${m.view}">
        <div class="module-card" role="button" tabindex="0">
          <span class="module-card-icon">${m.icon}</span>
          <span class="module-card-name">${m.name}</span>
          <span class="module-card-desc">${m.description}</span>
        </div>
      </div>
    `).join('');
  }

  function initCarousel() {
    buildCarouselCards();

    swiper = new Swiper('.carousel', {
      slidesPerView: 'auto',
      centeredSlides: true,
      spaceBetween: 24,
      grabCursor: true,
      touchRatio: 1,
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        320: { slidesPerView: 1.2 },
        480: { slidesPerView: 1.5 },
        720: { slidesPerView: 2.5 },
      },
    });

    // Tap to open centered slide
    document.querySelectorAll('.module-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const slide = card.closest('.swiper-slide');
        if (slide && slide.classList.contains('swiper-slide-active')) {
          const view = slide.dataset.view;
          if (view) openOverlay(view);
        }
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  function openOverlay(viewUrl) {
    const overlay = document.getElementById('overlay');
    const frame = document.getElementById('overlayFrame');
    if (!overlay || !frame) return;

    frame.src = viewUrl;
    overlay.classList.add('active');
  }

  function closeOverlay() {
    const overlay = document.getElementById('overlay');
    const frame = document.getElementById('overlayFrame');
    if (overlay) overlay.classList.remove('active');
    if (frame) frame.src = 'about:blank';
  }

  function initOverlay() {
    const closeBtn = document.getElementById('overlayClose');
    const overlay = document.getElementById('overlay');

    if (closeBtn) closeBtn.addEventListener('click', closeOverlay);
    overlay?.addEventListener('click', (e) => {
      if (e.target === overlay) closeOverlay();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeOverlay();
    });
  }

  function init() {
    initHeaderClock();
    initCarousel();
    initOverlay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
