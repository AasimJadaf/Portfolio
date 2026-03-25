/**
 * animations.js
 * Drop this in your HTML: <script src="animations.js" defer></script>
 * Works alongside styles.css — no dependencies needed.
 */

/* ── 1. Scroll Reveal (generic .reveal / .reveal-left / .reveal-right) ── */
const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
    revealObserver.observe(el);
  });
  
  /* ── 2. Section Heading underline grow ── */
  const headingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('heading-visible');
          headingObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  
  document
    .querySelectorAll('.about h2, .skills h2, .projects h2, .contact h2')
    .forEach((el) => headingObserver.observe(el));
  
  /* ── 3. Skills tag stagger ── */
  const skillsSection = document.querySelector('.skills');
  if (skillsSection) {
    document.querySelectorAll('.skill-list span').forEach((tag, i) => {
      tag.style.setProperty('--i', i);
    });
  
    const skillsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          skillsSection.classList.add('skills-visible');
          skillsObserver.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    skillsObserver.observe(skillsSection);
  }
  
  /* ── 4. Project cards staggered entrance ── */
  const cards = document.querySelectorAll('.card');
  if (cards.length) {
    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('card-visible');
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  
    cards.forEach((card, i) => {
      card.style.setProperty('--card-delay', `${i * 120}ms`);
      cardObserver.observe(card);
    });
  }
  
  /* ── 5. Active nav link highlight on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  
  if (sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.style.color = '';
              link.style.background = '';
              if (link.getAttribute('href') === `#${id}`) {
                link.style.color = 'var(--accent)';
                link.style.background = 'var(--accent-dim)';
              }
            });
          }
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => navObserver.observe(s));
  }
  
  /* ── 6. Mouse-tracking card tilt ── */
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `
        perspective(600px)
        rotateX(${(-y * 8).toFixed(2)}deg)
        rotateY(${( x * 8).toFixed(2)}deg)
        translateY(-6px) scale(1.01)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
  
  /* ── 7. Navbar background intensifies on scroll ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.style.background = 'rgba(3,7,18,0.96)';
        navbar.style.boxShadow = '0 4px 32px rgba(0,0,0,0.5)';
      } else {
        navbar.style.background = 'rgba(3,7,18,0.8)';
        navbar.style.boxShadow = 'none';
      }
    }, { passive: true });
  }
  
  /* ── 8. Blinking cursor auto-inject (hero h1) ── */
  const heroH1 = document.querySelector('.hero h1');
  if (heroH1 && !heroH1.querySelector('.cursor')) {
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    heroH1.appendChild(cursor);
  }
  
  /* ── 9. Floating orbs auto-inject into .hero ── */
  const hero = document.querySelector('.hero');
  if (hero && !hero.querySelector('.hero-orbs')) {
    const orbs = document.createElement('div');
    orbs.className = 'hero-orbs';
    orbs.innerHTML = `
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    `;
    hero.prepend(orbs);
  }