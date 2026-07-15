document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loading screen ---------- */
  const loader = document.getElementById('loader');
  if (loader) {
    requestAnimationFrame(() => loader.classList.add('show'));
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hide'), 700);
    });
    // Fallback in case 'load' takes too long / assets blocked
    setTimeout(() => loader.classList.add('hide'), 2500);
  }

  /* ---------- Scroll progress bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  const updateProgress = () => {
    if (!progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress);
  updateProgress();

  /* ---------- Dark mode toggle ---------- */
  const themeSwitch = document.getElementById('themeSwitch');
  const knob = themeSwitch ? themeSwitch.querySelector('.knob') : null;
  const themeColorMeta = document.getElementById('themeColorMeta');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (prefersDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (knob) knob.textContent = '☾';
    if (themeColorMeta) themeColorMeta.setAttribute('content', '#17130F');
  }
  if (themeSwitch) {
    themeSwitch.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
      if (knob) knob.textContent = isDark ? '☀' : '☾';
      if (themeColorMeta) themeColorMeta.setAttribute('content', isDark ? '#2E2018' : '#17130F');
    });
  }

  /* ---------- Active navbar on scroll ---------- */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
  sections.forEach(sec => sectionObserver.observe(sec));

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 480);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Navbar scroll + blur ---------- */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    if (window.scrollY > 20) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const overlay = document.getElementById('navOverlay');

  const closeMobileNav = () => {
    links && links.classList.remove('mobile-open');
    toggle && toggle.classList.remove('active');
    toggle && toggle.setAttribute('aria-expanded', 'false');
    overlay && overlay.classList.remove('show');
    document.body.classList.remove('no-scroll');
  };

  const openMobileNav = () => {
    links && links.classList.add('mobile-open');
    toggle && toggle.classList.add('active');
    toggle && toggle.setAttribute('aria-expanded', 'true');
    overlay && overlay.classList.add('show');
    document.body.classList.add('no-scroll');
  };

  if (toggle) {
    toggle.addEventListener('click', () => {
      const isOpen = links.classList.contains('mobile-open');
      isOpen ? closeMobileNav() : openMobileNav();
    });
  }
  if (overlay) {
    overlay.addEventListener('click', closeMobileNav);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileNav();
  });

  /* ---------- Reveal on scroll (fade + slide up) ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('is-visible'), i * 60);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Testimonials auto slide ---------- */
  const track = document.querySelector('.testi-track');
  const dots = document.querySelectorAll('.testi-dot');
  let current = 0;
  let autoSlide;

  const goTo = (index) => {
    current = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
  };

  const startAuto = () => {
    autoSlide = setInterval(() => {
      goTo((current + 1) % dots.length);
    }, 5000);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(autoSlide);
      goTo(i);
      startAuto();
    });
  });

  if (track && dots.length) startAuto();

  /* ---------- Smooth anchor scroll close mobile menu ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', () => {
      closeMobileNav();
    });
  });

});
