/* ══════════════════════════════════════════════
   Twenty Two Photos — Script corregido
   ══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     CARRUSELES
  ────────────────────────────────────────── */
  function initCarousel(el) {

    const track = el.querySelector('.carousel-track');
    if (!track) return;

    const slides = [...track.querySelectorAll('.carousel-slide')];

    let current = 0;

    const autoplay = el.dataset.autoplay === 'true';
    const interval = parseInt(el.dataset.interval) || 5000;

    let timer = null;
    let isAnimating = false;

    function update() {

      if (isAnimating) return;

      isAnimating = true;

      track.style.transform = `translateX(-${current * 100}%)`;

      setTimeout(() => {
        isAnimating = false;
      }, 450);
    }

    function next() {
      current = (current + 1) % slides.length;
      update();
    }

    function prev() {
      current = (current - 1 + slides.length) % slides.length;
      update();
    }

    function startAutoplay() {

      if (!autoplay) return;

      stopAutoplay();

      timer = setInterval(() => {
        next();
      }, interval);
    }

    function stopAutoplay() {
      if (timer) clearInterval(timer);
    }

    /* BOTONES */
    const btnNext = el.querySelector('.next');
    const btnPrev = el.querySelector('.prev');

    btnNext?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      next();
      startAutoplay();
    });

    btnPrev?.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      prev();
      startAutoplay();
    });

    /* TOUCH */
    let startX = 0;
    let moveX = 0;

    el.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    el.addEventListener('touchmove', (e) => {
      moveX = e.touches[0].clientX;
    }, { passive: true });

    el.addEventListener('touchend', () => {

      const diff = startX - moveX;

      if (Math.abs(diff) > 50) {

        if (diff > 0) {
          next();
        } else {
          prev();
        }

        startAutoplay();
      }

      startX = 0;
      moveX = 0;

    });

    /* PAUSA HOVER */
    el.addEventListener('mouseenter', stopAutoplay);
    el.addEventListener('mouseleave', startAutoplay);

    update();
    startAutoplay();
  }

  document.querySelectorAll('.portfolio-carousel').forEach(initCarousel);

  /* ──────────────────────────────────────────
     LIGHTBOX
  ────────────────────────────────────────── */

  const lightbox = document.getElementById('lightbox');

  if (lightbox) {

    const lbImg = document.getElementById('lightbox-img');
    const lbCaption = document.getElementById('lightbox-caption');

    const btnClose = lightbox.querySelector('.close');
    const btnPrev = lightbox.querySelector('.prev');
    const btnNext = lightbox.querySelector('.next');

    let gallery = [];
    let index = 0;

    function render() {

      if (!gallery.length) return;

      lbImg.src = gallery[index];
      lbCaption.textContent = `${index + 1} / ${gallery.length}`;
    }

    function open(images, i = 0) {

      gallery = images;
      index = i;

      render();

      lightbox.classList.add('open');

      document.body.style.overflow = 'hidden';
    }

    function close() {

      lightbox.classList.remove('open');

      document.body.style.overflow = '';
    }

    function next() {

      index = (index + 1) % gallery.length;

      render();
    }

    function prev() {

      index = (index - 1 + gallery.length) % gallery.length;

      render();
    }

    btnClose?.addEventListener('click', close);

    btnNext?.addEventListener('click', (e) => {
      e.stopPropagation();
      next();
    });

    btnPrev?.addEventListener('click', (e) => {
      e.stopPropagation();
      prev();
    });

    lightbox.addEventListener('click', (e) => {

      if (e.target === lightbox) {
        close();
      }
    });

    document.addEventListener('keydown', (e) => {

      if (!lightbox.classList.contains('open')) return;

      if (e.key === 'Escape') close();

      if (e.key === 'ArrowRight') next();

      if (e.key === 'ArrowLeft') prev();
    });

    /* CLICK IMAGES */
    document.querySelectorAll('[data-gallery]').forEach((img) => {

      img.addEventListener('click', () => {

        const galleryId = img.dataset.gallery;

        const images = [
          ...document.querySelectorAll(`[data-gallery="${galleryId}"]`)
        ];

        const srcs = images.map(el => el.src);

        open(srcs, images.indexOf(img));
      });
    });
  }

  /* ──────────────────────────────────────────
     INFO VISUAL RESPONSIVE
  ────────────────────────────────────────── */
  function toggleInfoLayout() {

    const carousel = document.querySelector('.info-carousel');
    const visual = document.querySelector('.info-visual');

    if (!carousel || !visual) return;

    if (window.innerWidth <= 600) {

      carousel.style.display = 'block';
      visual.style.display = 'none';

    } else {

      carousel.style.display = 'none';
      visual.style.display = 'grid';
    }
  }

  toggleInfoLayout();

  window.addEventListener('resize', toggleInfoLayout);

  /* ──────────────────────────────────────────
     CONTACT BG
  ────────────────────────────────────────── */
  (function bgSlides() {

    const slides = document.querySelectorAll('.contact-slides .slide');

    if (!slides.length) return;

    let i = 0;

    slides[i].classList.add('active');

    setInterval(() => {

      slides[i].classList.remove('active');

      i = (i + 1) % slides.length;

      slides[i].classList.add('active');

    }, 4500);

  })();

});