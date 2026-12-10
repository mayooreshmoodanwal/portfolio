/* ============================================================
   AYUSH KUMAR SINGH — PORTFOLIO
   Interactive Logic
   
   1. Boot sequence animation
   2. Particle constellation (canvas)
   3. Custom cursor
   4. Scroll-triggered reveals
   5. Carousel (drag-to-scroll)
   6. Navigation scroll state
   7. Theme toggle
   8. Terminal commands
   9. Skill bar animations
   10. Easter eggs
   ============================================================ */

(function () {
  'use strict';

  /* ---------- CONSOLE EASTER EGG ---------- */
  const big  = 'font:700 28px/1.2 "Space Grotesk",sans-serif;color:#c45d2c;';
  const soft = 'font:400 13px/1.6 "Inter",sans-serif;color:#8a847a;';
  const tag  = 'font:500 11px/1.6 "JetBrains Mono",monospace;color:#0c0c10;background:#c45d2c;padding:2px 10px;border-radius:4px;';
  
  console.log('%cHey, you found the console.', big);
  console.log('%cThis site is hand-coded — no framework, no page builder.\nJust HTML, CSS, and JavaScript, built with care.\n\nThere might be a few secrets hidden around.', soft);
  console.log('%c secrets() ', tag, ' ← type this for hints');
  
  window.secrets = function () {
    console.log('%cA few things to try...', big);
    console.log('%c  → Type "konami" in the terminal\n  → Try the Konami code (↑↑↓↓←→←→BA)\n  → Hover over the project cards\n  → Watch the particles follow your cursor', soft);
    return '🔍 Happy exploring.';
  };

  /* ---------- DOM REFS ---------- */
  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => [...(p || document).querySelectorAll(s)];

  const cursor       = $('#cursor');
  const nav          = $('#nav');
  const bootOverlay  = $('#boot-overlay');
  const heroContent  = $('#hero-content');
  const heroCanvas   = $('#hero-canvas');
  const scrollCue    = $('#scroll-cue');
  const hamburger    = $('#hamburger');
  const mobileMenu   = $('#mobile-menu');
  const termInput    = $('#terminal-input');
  const termOutput   = $('#terminal-output');
  const termBody     = $('#terminal-body');
  const carouselWrap = $('#carousel-wrap');
  const carouselTrack = $('#carousel-track');

  /* ---------- 1. BOOT SEQUENCE ---------- */
  function runBootSequence() {
    const lines = $$('.boot-line');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      bootOverlay.classList.add('done');
      heroContent.classList.add('visible');
      return;
    }

    lines.forEach((line, i) => {
      const delay = parseInt(line.dataset.delay, 10) || (i * 300);
      setTimeout(() => line.classList.add('visible'), delay);
    });

    const totalBoot = 2200;
    setTimeout(() => {
      bootOverlay.classList.add('done');
      setTimeout(() => {
        heroContent.classList.add('visible');
      }, 200);
    }, totalBoot);
  }

  /* ---------- 2. PARTICLE CONSTELLATION ---------- */
  function initParticles() {
    const canvas = heroCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: -9999, y: -9999 };
    let raf;
    let w, h;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * window.devicePixelRatio;
      canvas.height = h * window.devicePixelRatio;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }

    function createParticles() {
      const count = Math.min(Math.floor((w * h) / 12000), 100);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          r: Math.random() * 1.5 + 0.5,
          o: Math.random() * 0.4 + 0.1,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.dataset.theme !== 'light';
      const dotColor = isDark ? '215,122,75' : '180,77,30';
      const dotAltColor = isDark ? '168,93,66' : '180,77,30';
      const lineColor = isDark ? '201,172,146' : '26,26,31';
      const connectDist = 120;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Mouse repulsion
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150 && dist > 0) {
          const force = (150 - dist) / 150 * 0.8;
          p.vx += (dx / dist) * force * 0.15;
          p.vy += (dy / dist) * force * 0.15;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Damping
        p.vx *= 0.995;
        p.vy *= 0.995;

        // Boundary wrap
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        const dotAlpha = isDark ? p.o * 0.65 : p.o;
        const activeDot = (i % 3 === 0) ? dotAltColor : dotColor;
        ctx.fillStyle = `rgba(${activeDot},${dotAlpha})`;
        ctx.fill();

        // Connect nearby
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const ddx = p.x - q.x;
          const ddy = p.y - q.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < connectDist) {
            const alpha = (1 - d / connectDist) * (isDark ? 0.042 : 0.06);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineColor},${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    document.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    document.addEventListener('mouseleave', () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });
  }

  /* ---------- 3. CUSTOM CURSOR ---------- */
  function initCursor() {
    if (!cursor || window.matchMedia('(hover: none)').matches) return;

    let cx = 0, cy = 0;
    let tx = 0, ty = 0;

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!cursor.classList.contains('visible')) {
        cursor.classList.add('visible');
        cx = tx;
        cy = ty;
      }
    });

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('visible');
    });

    document.addEventListener('mousedown', () => cursor.classList.add('click'));
    document.addEventListener('mouseup', () => cursor.classList.remove('click'));

    // Hover detection
    const hoverTargets = 'a, button, select, summary, .project-card, .detail-card, .skill-category, .interest-tag, .hero-tag, .social-link, .btn, .theme-toggle';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) cursor.classList.add('hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) cursor.classList.remove('hover');
    });

    function updateCursor() {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      requestAnimationFrame(updateCursor);
    }
    updateCursor();
  }

  /* ---------- 4. SCROLL REVEALS ---------- */
  function initReveals() {
    const reveals = $$('.reveal, .art-reveal');
    if (!reveals.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      reveals.forEach(el => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    reveals.forEach(el => observer.observe(el));
  }

  /* ---------- 5. SKILL BAR ANIMATIONS ---------- */
  function initSkillBars() {
    const bars = $$('.skill-item');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(el => observer.observe(el));
  }

  /* ---------- 6. CAROUSEL ---------- */
  function initCarousel() {
    if (!carouselWrap || !carouselTrack) return;

    let isDragging = false;
    let startX = 0;
    let scrollLeft = 0;
    let currentX = 0;
    let targetX = 0;
    let velocity = 0;

    // Get scroll bounds
    function getMaxScroll() {
      return carouselTrack.scrollWidth - carouselWrap.clientWidth;
    }

    function clampX(x) {
      return Math.max(-getMaxScroll(), Math.min(0, x));
    }

    function applyTransform() {
      carouselTrack.style.transform = `translateX(${currentX}px)`;
    }

    // Mouse events
    carouselWrap.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      scrollLeft = currentX;
      velocity = 0;
      carouselWrap.classList.add('dragging');
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      targetX = clampX(scrollLeft + dx);
      velocity = e.movementX;
    });

    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      carouselWrap.classList.remove('dragging');
      // Apply momentum
      targetX = clampX(targetX + velocity * 8);
    });

    // Touch events
    carouselWrap.addEventListener('touchstart', (e) => {
      isDragging = true;
      startX = e.touches[0].clientX;
      scrollLeft = currentX;
      velocity = 0;
    }, { passive: true });

    carouselWrap.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const dx = e.touches[0].clientX - startX;
      targetX = clampX(scrollLeft + dx);
    }, { passive: true });

    carouselWrap.addEventListener('touchend', () => {
      isDragging = false;
    });

    // Smooth follow
    function animate() {
      const diff = targetX - currentX;
      currentX += diff * 0.08;
      if (Math.abs(diff) > 0.1) {
        applyTransform();
      }
      requestAnimationFrame(animate);
    }
    animate();

    // Prevent link clicks during drag
    carouselWrap.addEventListener('click', (e) => {
      if (Math.abs(velocity) > 2) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  /* ---------- 7. NAVIGATION ---------- */
  function initNav() {
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 60);

      // Hide scroll cue after first scroll
      if (y > 100 && scrollCue) {
        scrollCue.style.opacity = '0';
        scrollCue.style.pointerEvents = 'none';
      }

      lastScroll = y;
    }, { passive: true });

    // Smooth scroll for nav links
    $$('.nav-links a, .mobile-menu a').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = $(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Close mobile menu if open
            closeMobileMenu();
          }
        }
      });
    });

    // Hamburger
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('open');
        if (isOpen) {
          closeMobileMenu();
        } else {
          mobileMenu.classList.add('open');
          hamburger.setAttribute('aria-expanded', 'true');
          document.body.style.overflow = 'hidden';
        }
      });
    }

    function closeMobileMenu() {
      if (mobileMenu) mobileMenu.classList.remove('open');
      if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  /* ---------- 8. THEME TOGGLE ---------- */
  function initTheme() {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (prefersDark ? 'dark' : 'dark'); // Default dark

    applyTheme(theme);

    $$('.theme-toggle').forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.dataset.theme;
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
        localStorage.setItem('theme', next);
      });
    });

    function applyTheme(t) {
      document.documentElement.dataset.theme = t;
      $$('.toggle-icon').forEach(icon => {
        icon.textContent = t === 'light' ? '◑' : '☀';
      });
      const themeMeta = $('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', t === 'light' ? '#f4efe6' : '#21171B');
      }
    }
  }

  /* ---------- 9. TERMINAL ---------- */
  function initTerminal() {
    if (!termInput || !termOutput || !termBody) return;

    const commands = {
      help: () => [
        'Available commands:',
        '  whoami     — Who is Ayush?',
        '  skills     — Technical skills',
        '  projects   — Project list',
        '  contact    — Contact information',
        '  education  — Academic background',
        '  interests  — What I care about',
        '  clear      — Clear terminal',
        '  konami     — ???',
      ],
      whoami: () => [
        'Ayush Kumar Singh',
        'AI Engineer · Full-Stack Builder · Startup Founder',
        'B.Tech AI/ML @ Mirai School of Technology',
        // 'President, NexCell Entrepreneurship Club',
        'Member, NexCell Entrepreneurship Club',
      ],
      skills: () => [
        'Languages:      C++, Python, TypeScript, JavaScript, Rust',
        'Frontend:       Next.js 15, React, Tailwind CSS, R3F',
        'Backend:        PostgreSQL, Node.js, Express, Drizzle ORM',
        'Infrastructure: AWS, Vercel, Upstash Redis, Cloudinary',
      ],
      projects: () => [
        '1. NexCell Platform — Full-stack club management system',
        '2. Nytrixal — Decentralized edge-compute network',
        '3. Event Judging — Competition management platform',
        '4. AI Chatbot — Self-trained conversational AI',
        '5. Auth Migration — Hybrid authentication architecture',
      ],
      contact: () => [
        'GitHub:   github.com/ayushkumarsingh',
        'LinkedIn: linkedin.com/in/ayushkumarsingh',
        '',
        'Always open to collaboration and interesting conversations.',
      ],
      education: () => [
        'B.Tech — AI & Machine Learning (1st Year)',
        'Dr. A.P.J. Abdul Kalam Technical University',
        'Mirai School of Technology, Ghaziabad',
        '',
        'Class 10: 87.4% (95/100 Mathematics) — Sunbeam English School',
      ],
      interests: () => [
        'AI · Machine Learning · Multi-Agent Systems',
        'Distributed Computing · Edge Computing',
        'Startup Building · Product Design',
        'System Architecture · VR Development',
        'Hackathons · Competitive Programming',
      ],
      konami: () => {
        openHextrisGame();
        return [
          '🕹️ HEXTRIS ARCADE MODE ACTIVATED!',
          'Launching game overlay...',
        ];
      },
      clear: () => null,
    };

    termInput.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const cmd = termInput.value.trim().toLowerCase();
      if (!cmd) return;

      // Add command echo
      addTermLine(`<span class="prompt">$</span> <span class="cmd">${escapeHtml(cmd)}</span>`);

      if (cmd === 'clear') {
        termOutput.innerHTML = '';
        termInput.value = '';
        return;
      }

      const handler = commands[cmd];
      if (handler) {
        const lines = handler();
        if (lines) {
          lines.forEach(line => {
            addTermLine(`<span class="result">${escapeHtml(line)}</span>`);
          });
        }
      } else {
        addTermLine(`<span class="result" style="color:var(--accent)">Unknown command: "${escapeHtml(cmd)}". Type "help" for available commands.</span>`);
      }

      termInput.value = '';
      termBody.scrollTop = termBody.scrollHeight;
    });

    function addTermLine(html) {
      const div = document.createElement('div');
      div.className = 't-line';
      div.innerHTML = html;
      termOutput.appendChild(div);
    }

    function escapeHtml(str) {
      const div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }
  }

  /* ---------- 10. HEXTRIS GAME MODAL LOGIC ---------- */
  function openHextrisGame() {
    const modal = $('#hextris-modal');
    const iframe = $('#hextris-iframe');
    if (!modal || !iframe) return;

    if (!iframe.src || iframe.src === 'about:blank' || iframe.src.endsWith('about:blank')) {
      iframe.src = './hextris/index.html';
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      try {
        iframe.contentWindow.focus();
      } catch (e) {}
    }, 250);
  }

  function closeHextrisGame() {
    const modal = $('#hextris-modal');
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initGameModalControls() {
    const closeBtn = $('#close-game-btn');
    const backdrop = $('#game-backdrop');

    if (closeBtn) closeBtn.addEventListener('click', closeHextrisGame);
    if (backdrop) backdrop.addEventListener('click', closeHextrisGame);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const modal = $('#hextris-modal');
        if (modal && modal.classList.contains('active')) {
          closeHextrisGame();
        }
      }
    });

    // Listen for ESC key or close signal sent from inside Hextris iframe
    window.addEventListener('message', (event) => {
      if (event.data && event.data.type === 'CLOSE_HEXTRIS') {
        closeHextrisGame();
      }
    });
  }

  /* ---------- 11. KONAMI CODE ---------- */
  function initKonami() {
    const code = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    let pos = 0;

    document.addEventListener('keydown', (e) => {
      // Don't trigger if modal is already open
      const modal = $('#hextris-modal');
      if (modal && modal.classList.contains('active')) return;

      if (e.keyCode === code[pos]) {
        pos++;
        if (pos === code.length) {
          pos = 0;
          triggerKonami();
        }
      } else {
        pos = 0;
      }
    });

    function triggerKonami() {
      // Rainbow border flash
      document.body.style.transition = 'box-shadow 0.5s ease';
      document.body.style.boxShadow = 'inset 0 0 0 4px var(--accent), inset 0 0 60px rgba(196,93,44,0.15)';
      
      console.log('%c🎉 KONAMI CODE ACTIVATED!', 'font:700 24px "Space Grotesk"; color:#D77A4B;');
      console.log('%cLaunching Hextris Arcade...', 'font:400 13px "Inter"; color:#B5A39B;');

      openHextrisGame();

      setTimeout(() => {
        document.body.style.boxShadow = 'none';
      }, 2000);
    }
  }

  /* ---------- 12. LOGO LINK (top) ---------- */
  function initLogoLink() {
    const logo = $('.logo');
    if (logo) {
      logo.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---------- 13. SUBTLE HERO ARTWORK MOTION ---------- */
  function initHeroArtworkMotion() {
    const layer = $('[data-hero-parallax]');
    if (!layer) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let scrollOffset = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    function update() {
      rafId = 0;
      if (document.documentElement.dataset.theme === 'light') {
        layer.style.transform = '';
        return;
      }
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      layer.style.transform = `translate3d(${curX.toFixed(2)}px, ${(curY + scrollOffset).toFixed(2)}px, 0)`;
      if (Math.abs(targetX - curX) > 0.1 || Math.abs(targetY - curY) > 0.1) {
        rafId = requestAnimationFrame(update);
      }
    }

    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      scrollOffset = y * 0.04;
      schedule();
    }, { passive: true });

    if (window.matchMedia('(hover: hover)').matches) {
      document.addEventListener('mousemove', (e) => {
        const nx = (e.clientX / window.innerWidth) - 0.5;
        const ny = (e.clientY / window.innerHeight) - 0.5;
        targetX = nx * -10;
        targetY = ny * -8;
        schedule();
      }, { passive: true });
    }
  }

  /* ---------- INIT ---------- */
  function init() {
    runBootSequence();
    initParticles();
    initCursor();
    initReveals();
    initSkillBars();
    initCarousel();
    initNav();
    initTheme();
    initTerminal();
    initGameModalControls();
    initKonami();
    initLogoLink();
    initHeroArtworkMotion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

