/* ============================================================
   FORNO & ALMA — Script Principal
   Animacoes, interatividade e efeitos visuais
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============ LOADER CINEMATICO ============
  const loader = document.getElementById('loader');
  if (loader) {
    const hideLoader = () => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    };

    document.body.style.overflow = 'hidden';

    window.addEventListener('load', () => {
      setTimeout(hideLoader, 2800);
    });

    setTimeout(hideLoader, 4000);
  }

  // ============ CURSOR GLOW ============
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow && window.matchMedia('(hover: hover)').matches) {
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
  }

  // ============ HEADER SCROLL ============
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  // ============ MOBILE MENU ============
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !expanded);
      nav.classList.toggle('open');
      document.body.style.overflow = !expanded ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ============ SMOOTH SCROLL ============
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ============ REVEAL ON SCROLL (IntersectionObserver) ============
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ============ COUNTER ANIMATION ============
  const stats = document.querySelectorAll('.stat');
  if (stats.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stat = entry.target;
          const target = parseInt(stat.dataset.count);
          const numberEl = stat.querySelector('.stat-number');
          if (!numberEl || stat.dataset.counted) return;

          stat.dataset.counted = 'true';
          const duration = 2000;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);

            numberEl.textContent = current.toLocaleString('pt-BR');

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              numberEl.textContent = target.toLocaleString('pt-BR');
            }
          }

          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(stat);
        }
      });
    }, { threshold: 0.5 });

    stats.forEach(stat => counterObserver.observe(stat));
  }

  // ============ HERO PARTICLES ============
  const heroParticles = document.getElementById('heroParticles');
  if (heroParticles) {
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.style.left = Math.random() * 100 + '%';
      const size = (Math.random() * 4 + 2) + 'px';
      particle.style.width = size;
      particle.style.height = size;
      particle.style.animationDuration = (Math.random() * 10 + 8) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      particle.style.opacity = Math.random() * 0.5 + 0.1;
      heroParticles.appendChild(particle);
    }
  }

  // ============ 3D CARDS TAP TO FLIP (MOBILE) ============
  if (!window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.product-card-3d').forEach(card => {
      card.addEventListener('click', () => {
        card.classList.toggle('tapped');
      });
    });
  }

  // ============ TILT EFFECT ON CARDS ============
  const tiltCards = document.querySelectorAll('.tilt-card');
  if (window.matchMedia('(hover: hover)').matches) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -5;
        const rotateY = (x - centerX) / centerX * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
      });
    });
  }

  // ============ PARALLAX EFFECT ============
  const parallaxBanner = document.querySelector('.parallax-banner img');
  if (parallaxBanner) {
    window.addEventListener('scroll', () => {
      const banner = parallaxBanner.closest('.parallax-banner');
      const rect = banner.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const speed = 0.3;
        const yPos = rect.top * speed;
        parallaxBanner.style.transform = `translateY(${yPos}px)`;
      }
    }, { passive: true });
  }

  // ============ MENU FILTERS (Cardapio page) ============
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCategories = document.querySelectorAll('.menu-category');

  if (filterBtns.length > 0 && menuCategories.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        menuCategories.forEach(cat => {
          if (filter === 'all' || cat.dataset.category === filter) {
            cat.classList.remove('hidden');
            cat.style.animation = 'fadeInUp 0.5s ease forwards';
          } else {
            cat.classList.add('hidden');
          }
        });
      });
    });
  }

  // ============ CONTACT FORM ============
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const required = contactForm.querySelectorAll('[required]');

      required.forEach(field => {
        const group = field.closest('.form-group');
        if (!field.value.trim()) {
          group.classList.add('error');
          isValid = false;
        } else {
          group.classList.remove('error');
        }

        if (field.type === 'email' && field.value) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(field.value)) {
            group.classList.add('error');
            isValid = false;
          }
        }
      });

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.classList.add('loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.classList.remove('loading');
        submitBtn.classList.add('success');

        setTimeout(() => {
          submitBtn.classList.remove('success');
          submitBtn.disabled = false;
          contactForm.reset();
        }, 3000);
      }, 1500);
    });

    contactForm.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.form-group').classList.remove('error');
      });
    });
  }

  // ============ ACTIVE NAV LINK ON SCROLL ============
  const sections = document.querySelectorAll('section[id]');
  if (sections.length > 0) {
    const navLinks = document.querySelectorAll('nav ul li a');

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-100px 0px -50% 0px' });

    sections.forEach(section => sectionObserver.observe(section));
  }

});

// ============ FADE IN UP ANIMATION (for filters) ============
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(styleSheet);
