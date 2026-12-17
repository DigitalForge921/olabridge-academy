(() => {
  document.addEventListener('click', event => {
    const launcher = event.target.closest('[data-video-launch]');
    if (!launcher) return;
    const source = launcher.dataset.videoUrl;
    if (!source || !source.startsWith('https://www.youtube-nocookie.com/embed/')) return;
    const frame = document.createElement('iframe');
    const url = new URL(source);
    url.searchParams.set('autoplay', '1');
    url.searchParams.set('rel', '0');
    frame.src = url.toString();
    frame.title = launcher.dataset.videoTitle || 'Vidéo OlaBridge Academy';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.className = 'video-player';
    launcher.replaceWith(frame);
  });

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      toggle.innerHTML = open
        ? '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="m18 6-12 12M6 6l12 12"/></svg>'
        : '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    reveals.forEach(element => observer.observe(element));
  } else {
    reveals.forEach(element => element.classList.add('is-visible'));
  }

  const countdown = document.querySelector('[data-countdown]');
  if (countdown) {
    const target = Date.parse(countdown.dataset.target || '');
    const label = countdown.querySelector('[data-countdown-label]');
    if (!Number.isFinite(target)) countdown.hidden = true;
    let interval;
    const renderCountdown = () => {
      if (!Number.isFinite(target)) return;
      const remaining = Math.max(0, target - Date.now());
      const seconds = Math.floor(remaining / 1000);
      const values = {
        days: Math.floor(seconds / 86400),
        hours: Math.floor((seconds % 86400) / 3600),
        minutes: Math.floor((seconds % 3600) / 60),
        seconds: seconds % 60,
      };
      Object.entries(values).forEach(([key, value]) => {
        const node = countdown.querySelector(`[data-${key}]`);
        const nextValue = String(value).padStart(2, '0');
        if (node && node.textContent !== nextValue) {
          node.textContent = nextValue;
          node.classList.remove('countdown-tick');
          void node.offsetWidth;
          node.classList.add('countdown-tick');
        }
      });
      if (remaining === 0) {
        countdown.classList.add('countdown-finished');
        if (label) label.textContent = 'LA SESSION A COMMENCÉ';
        window.clearInterval(interval);
      }
    };
    renderCountdown();
    if (target > Date.now()) interval = window.setInterval(renderCountdown, 1000);
  }

  const courseSelect = document.getElementById('course');
  const courseSummary = document.getElementById('course-summary');
  if (courseSelect && courseSummary) {
    const updateCourseSummary = () => {
      const option = courseSelect.selectedOptions[0];
      if (!option) return;
      const key = option.value;
      const format = courseSummary.querySelector('#summary-course-format');
      const caveat = courseSummary.querySelector('#summary-course-caveat');
      courseSummary.querySelector('#summary-course-name').textContent = option.dataset.label;
      courseSummary.querySelector('#summary-course-date').textContent = option.dataset.date;
      courseSummary.querySelector('#summary-course-reference').textContent = `${Number(option.dataset.reference).toLocaleString('fr-FR')} FCFA`;
      courseSummary.querySelector('#summary-course-promo').innerHTML = `${Number(option.dataset.promotion).toLocaleString('fr-FR')} <small>FCFA</small>`;
      if (format) format.textContent = 'En ligne · appel de groupe';
      if (caveat) caveat.textContent = key === 'cargo'
        ? 'Inclut les programmes Importateur et Sourcing, plus le cargo et l’organisation des partenaires logistiques. Accompagnement à vie après la formation. OlaBridge Academy ne réalise pas le dédouanement.'
        : key === 'sourcing'
          ? 'Inclut le programme Importateur, plus le sourcing international : recherche, comparaison, négociation, évaluation des fournisseurs et bonus pratiques. Accompagnement à vie.'
          : 'Fondamentaux, importation depuis la Chine, la France, les États-Unis et Dubaï, recherche de transitaire et préparation de votre première importation. Accompagnement à vie.';
    };
    courseSelect.addEventListener('change', updateCourseSummary);
  }
  const carousel = document.querySelector('[data-carousel]');
  if (!carousel) return;
  const slides = [...carousel.querySelectorAll('[data-slide]')];
  const dots = [...carousel.querySelectorAll('[data-dot]')];
  const current = carousel.querySelector('[data-current]');
  const progress = carousel.querySelector('[data-progress]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let timer = null;

  function animateProgress() {
    if (!progress) return;
    progress.classList.remove('run');
    void progress.offsetWidth;
    progress.classList.add('run');
  }

  function showSlide(index, resetTimer = true) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === activeIndex;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', String(!active));
    });
    dots.forEach((dot, i) => {
      const active = i === activeIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-pressed', String(active));
    });
    if (current) current.textContent = String(activeIndex + 1).padStart(2, '0');
    animateProgress();
    if (resetTimer) startTimer();
  }

  function startTimer() {
    window.clearInterval(timer);
    if (reducedMotion || document.hidden || carousel.contains(document.activeElement)) return;
    animateProgress();
    timer = window.setInterval(() => showSlide(activeIndex + 1, false), 6500);
  }

  carousel.querySelector('[data-prev]')?.addEventListener('click', () => showSlide(activeIndex - 1));
  carousel.querySelector('[data-next]')?.addEventListener('click', () => showSlide(activeIndex + 1));
  dots.forEach(dot => dot.addEventListener('click', () => showSlide(Number(dot.dataset.dot))));
  carousel.addEventListener('focusin', () => window.clearInterval(timer));
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) startTimer();
  });
  document.addEventListener('visibilitychange', startTimer);
  startTimer();
})();
