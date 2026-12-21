/* ==========================================================================
   RISEONIC REALTY REAL ESTATE BROKER LLC — INTERACTIVE FILM ENGINE
   --------------------------------------------------------------------------
   Easy-to-edit configuration sits right at the top:
     - RISEONIC_CONFIG.videos        (exact relative paths inside vidies/)
     - RISEONIC_CONFIG.contact       (phone, WhatsApp, email, office address)
     - RISEONIC_CONFIG.areas         (Popular Areas in Dubai array)
     - RISEONIC_CONFIG.listings      (For Sale placeholder property cards)
   ========================================================================== */

const RISEONIC_CONFIG = {
  brandName: 'RISEONIC REALTY',
  videos: {
    // Assigned alphabetically from vidies/:
    // 1st file -> Hero (text-mask & dim background)
    // 2nd file -> Chapters (scroll-scrubbed in Chapter 1) & About frame
    hero: 'vidies/pexels-media-30481177.mp4',
    chapters: 'vidies/pexels-media-32200837.mp4',
    about: 'vidies/pexels-media-32200837.mp4',
  },
  contact: {
    phoneDisplay: '+971 56 536 1662',
    phoneHref: 'tel:+971565361662',
    whatsappNumber: '971565361662',
    email: 'Contact@riseonic.ae',
    address: '1603 Lake Central Tower, Marasi Drive, Business Bay, Dubai',
  },

  // Edit Popular Areas in Dubai in this single array:
  areas: [
    {
      id: 'downtown-dubai',
      num: '01',
      name: 'Downtown Dubai',
      tag: 'Boulevard towers & landmark addresses',
      image: 'images/areas/downtown-dubai.jpg',
    },
    {
      id: 'dubai-marina',
      num: '02',
      name: 'Dubai Marina',
      tag: 'Waterfront promenades & marina skyline',
      image: 'images/areas/dubai-marina.jpg',
    },
    {
      id: 'palm-jumeirah',
      num: '03',
      name: 'Palm Jumeirah',
      tag: 'Private beachfront estates & crescent living',
      image: 'images/areas/palm-jumeirah.jpg',
    },
    {
      id: 'business-bay',
      num: '04',
      name: 'Business Bay',
      tag: 'Dubai Canal residences & architectural hubs',
      image: 'images/areas/business-bay.jpg',
    },
    {
      id: 'jvc',
      num: '05',
      name: 'Jumeirah Village Circle',
      tag: 'Contemporary sanctuaries & community living',
      image: 'images/areas/jvc.jpg',
    },
    {
      id: 'dubai-hills',
      num: '06',
      name: 'Dubai Hills',
      tag: 'Championship greens & bespoke modern villas',
      image: 'images/areas/dubai-hills.jpg',
    },
  ],

  // Placeholder property cards — replace with live inventory when ready:
  listings: [
    {
      id: 'res-01',
      name: '[Residence Name — Placeholder]',
      area: 'Downtown Dubai',
      type: 'Penthouse',
      budget: 'tier-3',
      price: 'AED [PRICE — PLACEHOLDER]',
      bedrooms: '[X] Bedrooms',
      image: 'images/listings/listing-1.jpg',
    },
    {
      id: 'res-02',
      name: '[Waterfront Residence — Placeholder]',
      area: 'Dubai Marina',
      type: 'Apartment',
      budget: 'tier-2',
      price: 'AED [PRICE — PLACEHOLDER]',
      bedrooms: '[X] Bedrooms',
      image: 'images/listings/listing-2.jpg',
    },
    {
      id: 'res-03',
      name: '[Canal Suite — Placeholder]',
      area: 'Business Bay',
      type: 'Apartment',
      budget: 'tier-1',
      price: 'AED [PRICE — PLACEHOLDER]',
      bedrooms: '[X] Bedrooms',
      image: 'images/listings/listing-3.jpg',
    },
    {
      id: 'res-04',
      name: '[Fairway Estate — Placeholder]',
      area: 'Dubai Hills',
      type: 'Villa',
      budget: 'tier-3',
      price: 'AED [PRICE — PLACEHOLDER]',
      bedrooms: '[X] Bedrooms',
      image: 'images/listings/listing-4.jpg',
    },
    {
      id: 'res-05',
      name: '[Beachfront Villa — Placeholder]',
      area: 'Palm Jumeirah',
      type: 'Villa',
      budget: 'tier-3',
      price: 'AED [PRICE — PLACEHOLDER]',
      bedrooms: '[X] Bedrooms',
      image: 'images/areas/palm-jumeirah.jpg',
    },
    {
      id: 'res-06',
      name: '[Garden Townhouse — Placeholder]',
      area: 'Jumeirah Village Circle',
      type: 'Townhouse',
      budget: 'tier-1',
      price: 'AED [PRICE — PLACEHOLDER]',
      bedrooms: '[X] Bedrooms',
      image: 'images/areas/jvc.jpg',
    },
  ],
};

// Runtime environment helpers
const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobileViewport = () => window.matchMedia('(max-width: 900px)').matches;
const hasFinePointer = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function buildWhatsAppUrl(message) {
  return `https://wa.me/${RISEONIC_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* ==========================================================================
   1. RENDER DYNAMIC AREAS, LISTINGS & WORD-REVEAL TOKENS
   ========================================================================== */
function renderAreas() {
  const track = document.getElementById('areas-track');
  const areaSelect = document.getElementById('filter-area');
  if (!track || !areaSelect) return;

  track.innerHTML = RISEONIC_CONFIG.areas
    .map(
      (area) => `
      <article class="area-card" data-area="${area.name}">
        <div class="area-card-media">
          <img
            src="${area.image}"
            alt="${area.name}, Dubai"
            class="area-card-img"
            loading="lazy"
          />
          <span class="area-card-num">${area.num}</span>
        </div>
        <div class="area-card-body">
          <div>
            <h3 class="area-card-name">${area.name}</h3>
            <p class="area-card-tag">${area.tag}</p>
          </div>
          <button
            type="button"
            class="area-card-link drawn-link mono-label js-view-area-homes"
            data-area="${area.name}"
            data-cursor="View"
          >
            <span>View homes</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  RISEONIC_CONFIG.areas.forEach((area) => {
    const opt = document.createElement('option');
    opt.value = area.name;
    opt.textContent = area.name;
    areaSelect.appendChild(opt);
  });
}

function renderListings(filters = { area: 'all', type: 'all', budget: 'all' }) {
  const grid = document.getElementById('listings-grid');
  if (!grid) return;

  const filtered = RISEONIC_CONFIG.listings.filter((item) => {
    const matchArea = filters.area === 'all' || item.area === filters.area;
    const matchType = filters.type === 'all' || item.type === filters.type;
    const matchBudget = filters.budget === 'all' || item.budget === filters.budget;
    return matchArea && matchType && matchBudget;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="listings-empty">
        <p class="mono-label">NO PLACEHOLDER LISTINGS MATCH THIS COMBINATION</p>
        <p style="margin-top:10px;">Reset filters to view all representative UAE homes.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((item) => {
      const waMsg = `Hello Riseonic Realty, I would like to enquire about ${item.name} in ${item.area} (${item.type}).`;
      return `
        <article class="listing-card">
          <div class="listing-media">
            <img src="${item.image}" alt="${item.name} in ${item.area}" loading="lazy" />
            <span class="listing-badge mono-label">${item.type}</span>
          </div>
          <div class="listing-body">
            <div>
              <span class="mono-label listing-area">${item.area}</span>
              <h3 class="listing-name">${item.name}</h3>
            </div>
            <div class="listing-specs">
              <span class="listing-price">${item.price}</span>
              <span class="listing-beds">${item.bedrooms}</span>
            </div>
            <a
              href="${buildWhatsAppUrl(waMsg)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-ghost listing-enquire magnetic-btn"
              data-cursor="View"
            >
              <span>Enquire</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `;
    })
    .join('');
}

function prepareWordSpans() {
  document.querySelectorAll('.word-reveal-text').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words
      .map((word) => `<span class="word-span">${word}</span>`)
      .join(' ');
  });
}

/* ==========================================================================
   2. PRELOADER (0 -> 100 COUNTER, LETTER REVEAL, CURTAIN SPLIT)
   ========================================================================== */
function runPreloader(onComplete) {
  const preloader = document.getElementById('preloader');
  const titleEl = document.getElementById('preloader-title');
  const counterEl = document.getElementById('preloader-counter');
  const logoEl = document.querySelector('.preloader-logo');
  const topCurtain = document.querySelector('.preloader-curtain--top');
  const bottomCurtain = document.querySelector('.preloader-curtain--bottom');
  const innerEl = document.querySelector('.preloader-inner');

  if (!preloader || !titleEl || !counterEl) {
    document.body.classList.remove('is-loading');
    if (onComplete) onComplete();
    return;
  }

  // Split "RISEONIC REALTY" into individual letter spans
  const chars = RISEONIC_CONFIG.brandName.split('');
  titleEl.innerHTML = chars
    .map((ch) =>
      ch === ' '
        ? `<span class="preloader-char">&nbsp;</span>`
        : `<span class="preloader-char">${ch}</span>`
    )
    .join('');

  if (prefersReducedMotion() || typeof gsap === 'undefined') {
    counterEl.textContent = '100';
    preloader.classList.add('is-done');
    document.body.classList.remove('is-loading');
    if (onComplete) onComplete();
    return;
  }

  const counterObj = { value: 0 };
  const tl = gsap.timeline({
    onComplete: () => {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      if (onComplete) onComplete();
    },
  });

  tl.to(logoEl, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 0)
    .to(
      '.preloader-char',
      {
        y: '0%',
        opacity: 1,
        stagger: 0.032,
        duration: 0.55,
        ease: 'power3.out',
      },
      0.08
    )
    .to(
      counterObj,
      {
        value: 100,
        duration: 1.35,
        ease: 'power2.inOut',
        onUpdate: () => {
          counterEl.textContent = String(Math.round(counterObj.value)).padStart(3, '0');
        },
      },
      0.05
    )
    .to(innerEl, { opacity: 0, duration: 0.28, ease: 'power2.in' }, '+=0.12')
    .to(
      topCurtain,
      { yPercent: -102, duration: 0.85, ease: 'power4.inOut' },
      '<0.05'
    )
    .to(
      bottomCurtain,
      { yPercent: 102, duration: 0.85, ease: 'power4.inOut' },
      '<'
    );

  // Safety fallback in case anything interrupts GSAP
  setTimeout(() => {
    if (document.body.classList.contains('is-loading')) {
      preloader.classList.add('is-done');
      document.body.classList.remove('is-loading');
    }
  }, 4200);
}

/* ==========================================================================
   3. HERO: VIDEO-IN-TEXT MASK + LETTER COUNTER-MOUSE PARALLAX
   ========================================================================== */
function initHeroTextMask() {
  const stage = document.getElementById('hero-headline-stage');
  const canvas = document.getElementById('hero-text-canvas');
  const video = document.getElementById('hero-bg-video');
  if (!stage || !canvas || !video) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const lines = ['FIND YOUR', 'DREAM HOME'];
  const mouse = { tx: 0, ty: 0, x: 0, y: 0 };
  let isActive = false;
  let rafId = null;

  if (hasFinePointer() && !prefersReducedMotion()) {
    window.addEventListener(
      'pointermove',
      (e) => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, stage.clientWidth);
    const mobile = isMobileViewport();
    let fontSize = mobile
      ? Math.min(72, Math.max(48, w * 0.175))
      : Math.min(196, Math.max(76, w * 0.145));

    // Fit widest line safely inside stage width to avoid edge clipping
    ctx.font = `400 ${fontSize}px "Anton", Impact, sans-serif`;
    let widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    while (widest > w * 0.94 && fontSize > 38) {
      fontSize -= 2;
      ctx.font = `400 ${fontSize}px "Anton", Impact, sans-serif`;
      widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    }

    const lineHeight = fontSize * 0.92;
    const h = Math.ceil(lineHeight * lines.length + fontSize * 0.28);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    return { dpr, w, h, fontSize, lineHeight };
  }

  let dims = resizeCanvas();
  window.addEventListener('resize', () => {
    dims = resizeCanvas();
  });

  function drawFrame() {
    rafId = requestAnimationFrame(drawFrame);

    if (video.readyState < 2 || video.videoWidth === 0) {
      return;
    }

    if (!isActive) {
      isActive = true;
      stage.classList.add('canvas-active');
    }

    // Smooth mouse lerp
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;

    const { dpr, w, h, fontSize, lineHeight } = dims;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.font = `400 ${fontSize}px "Anton", Impact, sans-serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    // 1. Draw solid white glyph mask with per-letter counter-mouse shift
    const positions = [];
    lines.forEach((line, lineIdx) => {
      const chars = line.split('');
      const totalWidth = ctx.measureText(line).width;
      let cursorX = (w - totalWidth) / 2;
      const baseY = lineIdx * lineHeight + fontSize * 0.56;

      chars.forEach((ch, charIdx) => {
        const cw = ctx.measureText(ch).width;
        // Subtle opposite-to-mouse shift weighted by glyph index on desktop
        const depth = !isMobileViewport() && !prefersReducedMotion()
          ? 7 + ((charIdx + lineIdx * 3) % 5) * 2.2
          : 0;
        const ox = -mouse.x * depth;
        const oy = -mouse.y * (depth * 0.7);

        if (ch !== ' ') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(ch, cursorX + ox, baseY + oy);
          positions.push({ ch, x: cursorX + ox, y: baseY + oy });
        }
        cursorX += cw;
      });
    });

    // 2. Composite live v1 video exclusively inside the masked letters
    ctx.globalCompositeOperation = 'source-in';
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const scale = Math.max(w / vw, h / vh);
    const dw = vw * scale;
    const dh = vh * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.drawImage(video, dx, dy, dw, dh);

    // 3. Hairline champagne-gold edge stroke for crisp separation over dark frames
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = isMobileViewport() ? 0.9 : 1.25;
    ctx.strokeStyle = 'rgba(241, 236, 226, 0.36)';
    positions.forEach((p) => {
      ctx.strokeText(p.ch, p.x, p.y);
    });

    ctx.restore();
  }

  // Ensure hero video plays; if autoplay is blocked or fails, fallback text stays visible
  const startRender = () => {
    if (!rafId) drawFrame();
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      dims = resizeCanvas();
      startRender();
    });
  } else {
    startRender();
  }

  video.play().catch(() => {
    // Keep fallback outlined headline cleanly visible if autoplay is blocked
  });
}

/* ==========================================================================
   4. CUSTOM CURSOR & MAGNETIC BUTTONS (DESKTOP ONLY)
   ========================================================================== */
function initCursorAndMagnetics() {
  if (!hasFinePointer() || prefersReducedMotion()) return;

  const cursor = document.getElementById('custom-cursor');
  const cursorLabel = document.getElementById('cursor-label');
  if (cursor && cursorLabel) {
    document.body.classList.add('has-custom-cursor');
    const dot = cursor.querySelector('.cursor-dot');
    const ring = cursor.querySelector('.cursor-ring');
    const pos = { x: -100, y: -100, rx: -100, ry: -100 };

    window.addEventListener(
      'pointermove',
      (e) => {
        pos.x = e.clientX;
        pos.y = e.clientY;
        cursor.classList.add('is-visible');
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      cursor.classList.remove('is-visible');
    });

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const label = target.getAttribute('data-cursor');
        cursorLabel.textContent = label || '';
        cursor.classList.toggle('has-label', Boolean(label));
      } else {
        cursorLabel.textContent = '';
        cursor.classList.remove('has-label');
      }
    });

    const tickCursor = () => {
      pos.rx += (pos.x - pos.rx) * 0.16;
      pos.ry += (pos.y - pos.ry) * 0.16;
      if (dot) dot.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring) ring.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0)`;
      requestAnimationFrame(tickCursor);
    };
    requestAnimationFrame(tickCursor);
  }

  // Magnetic buttons (delegated so dynamically rendered listing buttons work too)
  document.addEventListener('pointermove', (e) => {
    const btn = e.target.closest('.magnetic-btn');
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  });

  document.addEventListener(
    'pointerout',
    (e) => {
      const btn = e.target.closest('.magnetic-btn');
      if (btn && !btn.contains(e.relatedTarget)) {
        btn.style.transform = '';
      }
    }
  );
}

/* ==========================================================================
   5. MENU OVERLAY & PRIVACY MODAL
   ========================================================================== */
function initOverlays(lenis) {
  const toggleBtn = document.getElementById('menu-toggle');
  const overlay = document.getElementById('menu-overlay');
  const labelSpan = toggleBtn ? toggleBtn.querySelector('.menu-toggle-label') : null;
  let isOpen = false;

  function setMenuState(open) {
    isOpen = open;
    if (!toggleBtn || !overlay) return;
    toggleBtn.setAttribute('aria-expanded', String(open));
    overlay.setAttribute('aria-hidden', String(!open));
    overlay.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (labelSpan) labelSpan.textContent = open ? 'Close' : 'Menu';

    if (lenis) {
      open ? lenis.stop() : lenis.start();
    }

    if (typeof gsap !== 'undefined' && !prefersReducedMotion()) {
      if (open) {
        gsap.to(overlay, { opacity: 1, duration: 0.35, ease: 'power2.out' });
        gsap.fromTo(
          '.menu-link',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.045, duration: 0.55, ease: 'power3.out', delay: 0.08 }
        );
      } else {
        gsap.to(overlay, { opacity: 0, duration: 0.28, ease: 'power2.in' });
      }
    } else {
      overlay.style.opacity = open ? '1' : '0';
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => setMenuState(!isOpen));
  }

  document.querySelectorAll('.menu-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      setMenuState(false);
      if (targetId && targetId.startsWith('#') && lenis) {
        e.preventDefault();
        setTimeout(() => lenis.scrollTo(targetId, { offset: -10 }), 220);
      }
    });
  });

  // Privacy modal
  const openPrivacy = document.getElementById('open-privacy');
  const closePrivacy = document.getElementById('close-privacy');
  const modal = document.getElementById('privacy-modal');

  const setModal = (show) => {
    if (!modal) return;
    modal.classList.toggle('is-open', show);
    modal.setAttribute('aria-hidden', String(!show));
    document.body.classList.toggle('modal-open', show);
  };

  if (openPrivacy) openPrivacy.addEventListener('click', () => setModal(true));
  if (closePrivacy) closePrivacy.addEventListener('click', () => setModal(false));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) setModal(false);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isOpen) setMenuState(false);
      if (modal && modal.classList.contains('is-open')) setModal(false);
    }
  });
}

/* ==========================================================================
   6. LAZY VIDEO LOADING & OFF-SCREEN PAUSE (DESKTOP ONLY FOR BELOW-FOLD)
   ========================================================================== */
function initLazyVideos() {
  if (isMobileViewport()) {
    // Only v1 plays on mobile in the hero
    return;
  }

  const videos = document.querySelectorAll('video[data-src]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          if (!video.src && video.dataset.src) {
            video.src = video.dataset.src;
            video.load();
          }
          // Chapter 1 video is scroll-scrubbed rather than auto-played
          if (video.id !== 'chapter-1-video') {
            video.play().catch(() => {});
          }
        } else if (video.id !== 'chapter-1-video') {
          video.pause();
        }
      });
    },
    { rootMargin: '250px 0px' }
  );

  videos.forEach((v) => observer.observe(v));
}

/* ==========================================================================
   7. GSAP + SCROLLTRIGGER CHOREOGRAPHY
   ========================================================================== */
function initScrollChoreography(lenis) {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  // Sync ScrollTrigger with Lenis
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Top gold scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        progressBar.style.transform = `scaleX(${self.progress})`;
      },
    });
  }

  // Smooth anchor scrolling across page
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    if (anchor.classList.contains('menu-link')) return;
    anchor.addEventListener('click', (e) => {
      const target = anchor.getAttribute('href');
      if (target && target.length > 1 && document.querySelector(target)) {
        e.preventDefault();
        if (lenis) lenis.scrollTo(target);
        else document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  if (prefersReducedMotion()) return;

  const mobile = isMobileViewport();

  // --- CHAPTERS ---
  if (!mobile) {
    const ch1 = document.getElementById('chapter-1');
    const ch2 = document.getElementById('chapter-2');
    const ch3 = document.getElementById('chapter-3');
    const ch1Video = document.getElementById('chapter-1-video');

    if (ch1Video && ch1Video.dataset.src && !ch1Video.src) {
      ch1Video.src = ch1Video.dataset.src;
      ch1Video.load();
    }

    const chTl = gsap.timeline({
      scrollTrigger: {
        trigger: '#chapters',
        start: 'top top',
        end: '+=260%',
        pin: '#chapters-stage',
        scrub: 0.65,
        onUpdate: (self) => {
          // Scroll-scrub v2 during Chapter 1 (first 40% of chapters timeline)
          if (ch1Video && ch1Video.readyState >= 1 && ch1Video.duration) {
            const p = Math.min(1, Math.max(0, self.progress / 0.42));
            ch1Video.currentTime = p * Math.max(0.1, ch1Video.duration - 0.1);
          }
        },
      },
    });

    // Word-by-word reveal for Chapter 1 on enter
    if (ch1) {
      gsap.from(ch1.querySelectorAll('.word-span'), {
        y: 16,
        opacity: 0.15,
        stagger: 0.025,
        duration: 0.6,
        scrollTrigger: {
          trigger: '#chapters',
          start: 'top 65%',
          once: true,
        },
      });
    }

    // Circular clip-path expansion for Chapter 2 & Chapter 3
    if (ch2) {
      chTl
        .fromTo(
          ch2,
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(88% at 50% 50%)', duration: 1, ease: 'none' },
          0.35
        )
        .from(
          ch2.querySelectorAll('.word-span'),
          { opacity: 0.12, y: 12, stagger: 0.02, duration: 0.35 },
          0.65
        );
    }

    if (ch3) {
      chTl
        .fromTo(
          ch3,
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(88% at 50% 50%)', duration: 1, ease: 'none' },
          1.45
        )
        .from(
          ch3.querySelectorAll('.word-span'),
          { opacity: 0.12, y: 12, stagger: 0.02, duration: 0.35 },
          1.75
        );
    }
  } else {
    // Mobile: lighter circular clip-path reveal per chapter panel
    document.querySelectorAll('.chapter-panel').forEach((panel) => {
      gsap.fromTo(
        panel,
        { clipPath: 'circle(24% at 50% 55%)' },
        {
          clipPath: 'circle(95% at 50% 50%)',
          ease: 'none',
          scrollTrigger: {
            trigger: panel,
            start: 'top 85%',
            end: 'top 25%',
            scrub: true,
          },
        }
      );
    });
  }

  // --- KINETIC MARQUEE (Opposite directions, speed reacts to scroll velocity) ---
  const marqueeTweens = [];
  document.querySelectorAll('.marquee-row').forEach((row) => {
    const inner = row.querySelector('.marquee-inner');
    const dir = Number(row.dataset.direction || 1);
    if (!inner) return;

    const baseDuration = mobile ? 34 : 20;
    const tween = gsap.fromTo(
      inner,
      { xPercent: dir > 0 ? 0 : -50 },
      {
        xPercent: dir > 0 ? -50 : 0,
        duration: baseDuration,
        ease: 'none',
        repeat: -1,
      }
    );
    marqueeTweens.push(tween);
  });

  ScrollTrigger.create({
    trigger: '#marquee',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      const vel = Math.min(4.5, Math.abs(self.getVelocity()) / 450);
      const targetScale = 1 + vel * (mobile ? 0.45 : 1.2);
      marqueeTweens.forEach((tw) => {
        gsap.to(tw, { timeScale: targetScale, duration: 0.35, overwrite: 'auto' });
      });
    },
  });

  // --- POPULAR AREAS: PINNED HORIZONTAL GALLERY ON DESKTOP + DRAG ---
  const areasViewport = document.getElementById('areas-gallery-viewport');
  const areasTrack = document.getElementById('areas-track');
  if (!mobile && areasViewport && areasTrack) {
    const getScrollDistance = () =>
      Math.max(0, areasTrack.scrollWidth - areasViewport.clientWidth);

    const hTween = gsap.to(areasTrack, {
      x: () => -getScrollDistance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '#areas',
        start: 'top top',
        end: () => `+=${Math.max(600, getScrollDistance() * 1.1)}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
      },
    });

    // Desktop drag support alongside pinned gallery
    let isDragging = false;
    let startX = 0;
    let dragOffset = 0;

    areasViewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a')) return;
      isDragging = true;
      startX = e.clientX;
      const st = hTween.scrollTrigger;
      dragOffset = st ? st.scroll() : window.scrollY;
      areasViewport.setPointerCapture(e.pointerId);
    });

    areasViewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const delta = startX - e.clientX;
      window.scrollTo({ top: dragOffset + delta * 1.35 });
    });

    const endDrag = () => {
      isDragging = false;
    };
    areasViewport.addEventListener('pointerup', endDrag);
    areasViewport.addEventListener('pointercancel', endDrag);
  }

  // --- ABOUT: CLIP-PATH FRAME REVEAL & PLACEHOLDER COUNT-UP ---
  const aboutFrame = document.getElementById('about-video-frame');
  if (aboutFrame) {
    gsap.to(aboutFrame, {
      clipPath: 'inset(0% 0 0 0)',
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#about',
        start: 'top 72%',
        once: true,
      },
    });
  }

  const counterEl = document.getElementById('about-counter');
  if (counterEl) {
    const roll = { n: 0 };
    ScrollTrigger.create({
      trigger: counterEl,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(roll, {
          n: 99,
          duration: 1.25,
          ease: 'power2.out',
          onUpdate: () => {
            counterEl.textContent = String(Math.floor(roll.n)).padStart(2, '0');
          },
          onComplete: () => {
            counterEl.textContent = counterEl.dataset.placeholderFinal || '[XX]+';
          },
        });
      },
    });
  }

  // --- FINALE: OUTLINE TO SOLID CHAMPAGNE GOLD FILL ---
  const finaleFill = document.getElementById('finale-text-fill');
  if (finaleFill) {
    gsap.fromTo(
      finaleFill,
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)',
        ease: 'none',
        scrollTrigger: {
          trigger: '#finale',
          start: 'top 75%',
          end: 'center 42%',
          scrub: 0.6,
        },
      }
    );
  }

  // --- FOOTER GIANT WORDMARK RISING ON SCROLL ---
  const footerWordmark = document.getElementById('footer-wordmark');
  if (footerWordmark) {
    gsap.fromTo(
      footerWordmark,
      { yPercent: 38 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '#footer',
          start: 'top 95%',
          end: 'bottom bottom',
          scrub: 0.6,
        },
      }
    );
  }
}

/* ==========================================================================
   8. 3D CITY DISC, LIQUID RIPPLE HOVER, TESTIMONIALS DRAG, & GUIDE/FILTERS
   ========================================================================== */
function initCityDisc() {
  const disc = document.getElementById('city-disc-img');
  const stage = document.getElementById('city-disc-stage');
  if (!disc || !stage || isMobileViewport() || prefersReducedMotion()) return;

  let rotZ = 0;
  let tiltX = 10;
  let tiltY = -8;
  let targetTiltX = 10;
  let targetTiltY = -8;

  stage.addEventListener(
    'pointermove',
    (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetTiltY = nx * 24;
      targetTiltX = -ny * 18 + 8;
    },
    { passive: true }
  );

  stage.addEventListener('pointerleave', () => {
    targetTiltX = 10;
    targetTiltY = -8;
  });

  function animateDisc() {
    rotZ = (rotZ + 0.08) % 360;
    const scrollShift = (window.scrollY || 0) * 0.02;
    tiltX += (targetTiltX - tiltX) * 0.07;
    tiltY += (targetTiltY - tiltY) * 0.07;

    disc.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${(rotZ + scrollShift).toFixed(2)}deg)`;
    requestAnimationFrame(animateDisc);
  }
  requestAnimationFrame(animateDisc);
}

function initLiquidRippleHover() {
  if (!hasFinePointer() || prefersReducedMotion() || typeof gsap === 'undefined') return;
  const disp = document.getElementById('ripple-displacement');
  const turb = document.getElementById('ripple-turbulence');
  if (!disp || !turb) return;

  const track = document.getElementById('areas-track');
  if (!track) return;

  track.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.area-card');
    if (!card) return;
    gsap.fromTo(
      disp,
      { attr: { scale: 32 } },
      { attr: { scale: 12 }, duration: 0.75, ease: 'power2.out', overwrite: 'auto' }
    );
    gsap.fromTo(
      turb,
      { attr: { baseFrequency: '0.022 0.028' } },
      { attr: { baseFrequency: '0.010 0.014' }, duration: 0.85, ease: 'power2.out', overwrite: 'auto' }
    );
  });

  track.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.area-card');
    if (card && !card.contains(e.relatedTarget)) {
      gsap.to(disp, { attr: { scale: 0 }, duration: 0.45, ease: 'power2.out' });
    }
  });
}

function initTestimonialsDrag() {
  const viewport = document.getElementById('testimonials-viewport');
  const track = document.getElementById('testimonials-track');
  if (!viewport || !track || isMobileViewport()) return;

  let isDown = false;
  let startX = 0;
  let currentX = 0;
  let prevX = 0;

  const maxOffset = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

  viewport.addEventListener('pointerdown', (e) => {
    isDown = true;
    startX = e.clientX;
    prevX = currentX;
    viewport.setPointerCapture(e.pointerId);
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const delta = e.clientX - startX;
    const limit = maxOffset();
    currentX = Math.max(-limit, Math.min(0, prevX + delta));
    track.style.transform = `translate3d(${currentX}px, 0, 0)`;
  });

  const release = () => {
    isDown = false;
  };
  viewport.addEventListener('pointerup', release);
  viewport.addEventListener('pointercancel', release);
}

function initGuideAndFilters(lenis) {
  // Guide tap/keyboard toggles
  document.querySelectorAll('.guide-panel').forEach((panel) => {
    const toggle = () => {
      const expanded = panel.classList.toggle('is-expanded');
      panel.setAttribute('aria-expanded', String(expanded));
    };
    panel.addEventListener('click', toggle);
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });

  // Listings filters
  const areaSelect = document.getElementById('filter-area');
  const typeSelect = document.getElementById('filter-type');
  const budgetSelect = document.getElementById('filter-budget');
  const resetBtn = document.getElementById('filter-reset');

  const applyFilters = () => {
    renderListings({
      area: areaSelect ? areaSelect.value : 'all',
      type: typeSelect ? typeSelect.value : 'all',
      budget: budgetSelect ? budgetSelect.value : 'all',
    });
  };

  [areaSelect, typeSelect, budgetSelect].forEach((sel) => {
    if (sel) sel.addEventListener('change', applyFilters);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (areaSelect) areaSelect.value = 'all';
      if (typeSelect) typeSelect.value = 'all';
      if (budgetSelect) budgetSelect.value = 'all';
      applyFilters();
    });
  }

  // "View homes" from Popular Areas cards filters For Sale & scrolls smoothly
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-view-area-homes');
    if (!btn) return;
    const areaName = btn.dataset.area;
    if (areaSelect && areaName) {
      areaSelect.value = areaName;
      applyFilters();
    }
    const target = document.getElementById('for-sale');
    if (target) {
      if (lenis) lenis.scrollTo(target);
      else target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ==========================================================================
   9. BOOTSTRAP
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderAreas();
  renderListings();
  prepareWordSpans();

  let lenis = null;
  if (typeof Lenis !== 'undefined' && !prefersReducedMotion()) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
  }

  initCursorAndMagnetics();
  initOverlays(lenis);
  initLazyVideos();
  initCityDisc();
  initLiquidRippleHover();
  initTestimonialsDrag();
  initGuideAndFilters(lenis);
  initHeroTextMask();
  initScrollChoreography(lenis);

  runPreloader(() => {
    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  });
});
