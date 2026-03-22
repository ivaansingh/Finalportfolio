/* ============================================================
   ABHISHEK RAJ PORTFOLIO — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     1. CUSTOM CURSOR
  ────────────────────────────────────────── */
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth lag on ring
  function animateRing() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover expand
  const hoverTargets = document.querySelectorAll(
    'a, button, .stat-box, .exp-card, .tool-card, .cert-pill, .skill-list li, .edu-item'
  );

  hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.classList.add('hovered');
      ring.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      dot.classList.remove('hovered');
      ring.classList.remove('hovered');
    });
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '0.4';
  });


  /* ──────────────────────────────────────────
     2. NAVBAR — scroll state + active link
  ────────────────────────────────────────── */
  const navbar   = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  function onScroll() {
    // Scrolled class
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link highlight
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });

    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load


  /* ──────────────────────────────────────────
     3. MOBILE MENU
  ────────────────────────────────────────── */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobMenu   = document.getElementById('mobMenu');
  const mobClose  = document.getElementById('mobClose');
  const mobLinks  = document.querySelectorAll('.mob-nav a');

  function openMenu() {
    mobMenu.classList.add('open');
    burgerBtn.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    mobMenu.classList.remove('open');
    burgerBtn.classList.remove('active');
    document.body.style.overflow = '';
  }

  burgerBtn.addEventListener('click', openMenu);
  mobClose.addEventListener('click', closeMenu);
  mobLinks.forEach(a => a.addEventListener('click', closeMenu));

  // Close on ESC
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });


  /* ──────────────────────────────────────────
     4. SCROLL REVEAL
  ────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings if multiple in same parent
        const siblings = entry.target.parentElement.querySelectorAll('.reveal');
        let delay = 0;
        siblings.forEach((sib, idx) => {
          if (sib === entry.target) delay = idx * 80;
        });
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ──────────────────────────────────────────
     5. HERO PARALLAX — ghost text + grid
  ────────────────────────────────────────── */
  const heroGhost = document.querySelector('.hero-ghost');

  function onScrollParallax() {
    if (!heroGhost) return;
    const y = window.scrollY;
    heroGhost.style.transform = `translate(-50%, calc(-50% + ${y * 0.22}px))`;
    heroGhost.style.opacity   = Math.max(0, 1 - y / 500);
  }

  window.addEventListener('scroll', onScrollParallax, { passive: true });


  /* ──────────────────────────────────────────
     6. STAT BOX — counter animation
  ────────────────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el   = entry.target;
      const text = el.textContent.trim();

      // Only animate purely numeric values
      const num = parseFloat(text);
      if (isNaN(num)) {
        // Non-numeric (e.g. "1st", "3mo") — do a quick typewriter-style reveal
        el.style.opacity = '0';
        let i = 0;
        const interval = setInterval(() => {
          el.textContent = text.slice(0, i + 1);
          el.style.opacity = '1';
          i++;
          if (i >= text.length) clearInterval(interval);
        }, 60);
      } else {
        // Numeric — count up
        const suffix   = text.replace(/[0-9.]/g, '');
        const duration = 1200;
        const start    = performance.now();

        function step(now) {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased    = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
          el.textContent = Math.round(eased * num) + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }

      countObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => countObserver.observe(el));


  /* ──────────────────────────────────────────
     7. EXP CARD — subtle 3D tilt on hover
  ────────────────────────────────────────── */
  const expCards = document.querySelectorAll('.exp-card');

  expCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = dy * -4;  // max 4deg
      const tiltY  = dx *  4;

      card.style.transform  = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(4px)`;
      card.style.transition = 'transform 0.1s ease, border-color 0.25s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
      card.style.transition = 'transform 0.45s ease, border-color 0.25s ease';
    });
  });


  /* ──────────────────────────────────────────
     8. TOOL CARD — magnetic hover drift
  ────────────────────────────────────────── */
  const toolCards = document.querySelectorAll('.tool-card');

  toolCards.forEach(card => {
    const img = card.querySelector('img');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 8;
      const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * 8;
      if (img) img.style.transform = `translate(${x}px, ${y}px) scale(1.1)`;
    });

    card.addEventListener('mouseleave', () => {
      if (img) img.style.transform = 'translate(0,0) scale(1)';
    });
  });


  /* ──────────────────────────────────────────
     9. CONNECT SECTION — typing effect on big text
  ────────────────────────────────────────── */
  const connectBig  = document.querySelector('.connect-big');
  let   connectSeen = false;

  if (connectBig) {
    const connectObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !connectSeen) {
          connectSeen = true;
          const original = connectBig.textContent;
          const chars    = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%&*';
          let   iteration = 0;

          const interval = setInterval(() => {
            connectBig.textContent = original
              .split('')
              .map((char, idx) => {
                if (char === ' ' || char === '.') return char;
                if (idx < iteration) return original[idx];
                return chars[Math.floor(Math.random() * chars.length)];
              })
              .join('');

            if (iteration >= original.length) clearInterval(interval);
            iteration += 0.6;
          }, 40);

          connectObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    connectObserver.observe(connectBig);
  }


  /* ──────────────────────────────────────────
     10. MARQUEE — pause on hover (already in CSS)
         + speed up on fast scroll
  ────────────────────────────────────────── */
  const marqueeTrack = document.querySelector('.marquee-track');
  let   lastScrollY  = window.scrollY;
  let   scrollVel    = 0;

  window.addEventListener('scroll', () => {
    scrollVel = Math.abs(window.scrollY - lastScrollY);
    lastScrollY = window.scrollY;

    if (marqueeTrack) {
      const speed = Math.max(6, 22 - scrollVel * 0.5);
      marqueeTrack.style.animationDuration = speed + 's';
    }
  }, { passive: true });


  /* ──────────────────────────────────────────
     11. SMOOTH ANCHOR SCROLL (offset for navbar)
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navH   = navbar.offsetHeight;
      const top    = target.getBoundingClientRect().top + window.scrollY - navH - 16;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ──────────────────────────────────────────
     12. PAGE LOAD — stagger hero lines
  ────────────────────────────────────────── */
  const heroLines = document.querySelectorAll('.hero-title span');
  heroLines.forEach((line, i) => {
    line.style.animationDelay = (0.4 + i * 0.12) + 's';
  });


  /* ──────────────────────────────────────────
     13. ACTIVE NAV LINK STYLE (add via JS)
  ────────────────────────────────────────── */
  const style = document.createElement('style');
  style.textContent = `
    .nav-links a.active {
      color: var(--white);
    }
    .nav-links a.active::after {
      width: 100%;
    }
  `;
  document.head.appendChild(style);

});
