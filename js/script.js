/* =================================================================
   script.js — Main Portfolio JavaScript
   Reads from js/data.js (portfolioData array) and renders cards
   into #design-grid and #animation-grid dynamically.
   ================================================================= */
'use strict';

// ── 1. AOS Init ──────────────────────────────────────────────────
AOS.init({
  duration: 700,
  easing: 'ease-out-cubic',
  once: true,
  offset: 60,
  disable: false,
  mirror: false,
});

// ── 2. Navbar Scroll Effect ───────────────────────────────────────
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('back-top');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavItems = document.querySelectorAll('.mob-nav-item');

window.addEventListener('scroll', () => {
  // Navbar glass effect
  navbar.classList.toggle('scrolled', window.scrollY > 60);

  // Back-to-top visibility
  backTop.classList.toggle('visible', window.scrollY > 400);

  // Active nav-link highlight (top navbar + mobile bottom nav)
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  // Top navbar links
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });
  // Mobile bottom nav items
  mobileNavItems.forEach(item => {
    const href = item.getAttribute('href');
    const matches = href === `#${current}` || (href === '#hero' && current === 'hero');
    item.classList.toggle('active', matches);
  });
}, { passive: true });

// ── 3. Mobile Menu Toggle ─────────────────────────────────────────
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-link');

menuBtn.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
});

mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuBtn.classList.remove('open');
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ── 4. Back to Top ────────────────────────────────────────────────
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 5. Particle Canvas (Hero) ─────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const isMobile = window.innerWidth < 768;
  const COUNT = isMobile ? 40 : 80;

  function rand(min, max) { return Math.random() * (max - min) + min; }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = rand(0, W);
      this.y = rand(0, H);
      this.r = rand(0.8, isMobile ? 1.8 : 2.5);
      this.vx = rand(-0.2, 0.2);
      this.vy = rand(-0.3, -0.08);
      this.alpha = rand(0.2, 0.65);
      this.hue = Math.random() > 0.5 ? 240 : 280;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -5 || this.x < -5 || this.x > W + 5) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue},80%,70%,${this.alpha})`;
      ctx.fill();
    }
  }

  const particles = Array.from({ length: COUNT }, () => new Particle());

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
})();

// ── 6. Typing Effect (Hero subtitle) ─────────────────────────────
(function typeEffect() {
  const el = document.getElementById('typed-text');
  if (!el) return;

  const texts = [
    'Graphic Designer',
    '2D Animator',
    'Video Editor',
    'Creative Director',
    'Brand Strategist',
  ];
  let ti = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 80, SPEED_DEL = 40, PAUSE = 1800;

  function tick() {
    const text = texts[ti];
    if (deleting) {
      ci--;
      el.textContent = text.substring(0, ci);
      if (ci === 0) {
        deleting = false;
        ti = (ti + 1) % texts.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, SPEED_DEL);
    } else {
      ci++;
      el.textContent = text.substring(0, ci);
      if (ci === text.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    }
  }
  setTimeout(tick, 1200);
})();

// ── 7. Contact Form Feedback ──────────────────────────────────────
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
      this.reset();
    }, 3500);
  });
}

// ── 8. Counter Animation (Stats) ─────────────────────────────────
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current + (el.dataset.suffix || '');
      if (current >= target) clearInterval(timer);
    }, 25);
  });
}

const aboutSection = document.getElementById('about');
if (aboutSection) {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateCounters(); observer.disconnect(); }
  }, { threshold: 0.3 });
  observer.observe(aboutSection);
}

// ── 9. Lightbox ───────────────────────────────────────────────────
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
}

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Helper — attach lightbox to rendered design cards
function bindDesignCards() {
  document.querySelectorAll('.photo-card[data-src]').forEach(card => {
    // Prevent double-binding
    if (card.dataset.bound) return;
    card.dataset.bound = '1';

    card.addEventListener('click', () => {
      openLightbox(card.dataset.src, card.dataset.alt);
    });
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openLightbox(card.dataset.src, card.dataset.alt);
    });
  });
}

// Helper — mobile tap overlay for design cards
function bindTapOverlays() {
  document.querySelectorAll('.photo-card').forEach(card => {
    if (card.dataset.tapBound) return;
    card.dataset.tapBound = '1';
    card.addEventListener('touchstart', () => {
      document.querySelectorAll('.photo-card').forEach(c => {
        if (c !== card) c.classList.remove('tapped');
      });
      card.classList.toggle('tapped');
    }, { passive: true });
  });
}

// ── 10. RENDER FUNCTIONS (core feature) ──────────────────────────

/* ---------- Graphic Design Card ----------
   Renders as a photo-card with hover/tap overlay (same style as
   the photo grid), but also opens the lightbox on click.
   If mediaUrl is empty, shows a stylized gradient placeholder.
*/
function buildDesignCard(item, index) {
  const delay = index * 80;
  const hasSrc = item.mediaUrl && !item.mediaUrl.includes('youtube');

  const mediaHtml = hasSrc
    ? `<img src="${item.mediaUrl}" alt="${item.title}" loading="lazy"
           style="width:100%;height:100%;object-fit:cover;display:block;" />`
    : `<div style="width:100%;height:100%;
            background:linear-gradient(135deg,#1e293b 0%,#312e81 50%,#1e1b4b 100%);
            display:flex;flex-direction:column;align-items:center;
            justify-content:center;gap:0.5rem;" aria-hidden="true">
         <span style="font-size:2.5rem;">🎨</span>
         <span style="font-size:0.7rem;color:#6366f1;font-weight:600;
               letter-spacing:0.08em;text-transform:uppercase;">
           Add your image
         </span>
       </div>`;

  const tagsHtml = (item.tags || [])
    .map(t => `<span class="video-tag">${t}</span>`)
    .join('');

  // Only add data-src / data-alt (for lightbox) when a real image exists
  const lightboxAttrs = hasSrc
    ? `data-src="${item.mediaUrl}" data-alt="${item.title}"`
    : '';

  return `
    <div class="photo-card"
      data-aos="zoom-in"
      data-aos-delay="${delay}"
      ${lightboxAttrs}
      tabindex="0"
      role="button"
      aria-label="View design — ${item.title}">

      <span class="photo-badge"
            style="background:${item.badgeColor || 'rgba(99,102,241,0.80)'};">
        ${item.badge || item.type}
      </span>

      ${mediaHtml}

      <div class="photo-overlay">
        <div class="flex flex-wrap mb-1">${tagsHtml}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </div>`;
}

/* ---------- Animation / Video Card ----------
   Renders as a video-card. If mediaUrl is a YouTube embed URL it
   renders a real <iframe>. Otherwise it shows the animated play
   button placeholder (click-to-load pattern).
*/
function buildAnimationCard(item, index) {
  const delay = index * 100;
  const isYoutube    = item.mediaUrl && item.mediaUrl.includes('youtube');
  const isLocalVideo = item.mediaUrl && /\.(mp4|webm|ogg|mov)$/i.test(item.mediaUrl);

  let playerHtml;
  if (isYoutube) {
    playerHtml = `
      <iframe
        src="${item.mediaUrl}"
        title="${item.title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
        loading="lazy">
      </iframe>`;

  } else if (isLocalVideo) {
    // Derive MIME type from extension
    const ext  = item.mediaUrl.split('.').pop().toLowerCase();
    const mime = ({ mp4:'video/mp4', webm:'video/webm', ogg:'video/ogg', mov:'video/mp4' })[ext] || 'video/mp4';
    playerHtml = `
      <video controls preload="metadata" playsinline
             style="position:absolute;top:0;left:0;width:100%;height:100%;
                    object-fit:cover;background:#020617;">
        <source src="${item.mediaUrl}" type="${mime}" />
        Your browser does not support the video tag.
      </video>`;
  } else {
    // Click-to-load placeholder — replaces itself with an iframe on click
    const embedSrc = item.mediaUrl
      ? item.mediaUrl + '?autoplay=1'
      : 'https://www.youtube.com/embed/VIDEO_ID_HERE?autoplay=1';

    playerHtml = `
      <div class="video-placeholder"
           onclick="this.innerHTML='<iframe src=\\'${embedSrc}\\' style=\\'position:absolute;top:0;left:0;width:100%;height:100%;border:none;\\' allow=\\'autoplay\\' allowfullscreen></iframe>'">
        <div class="play-btn mb-4">
          <svg class="w-6 h-6 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
        <p class="text-slate-400 text-xs text-center px-4">${item.title}</p>
        <p class="text-slate-600 text-xs text-center mt-1 px-4">
          ${item.mediaUrl ? 'Tap to play' : 'Add YouTube embed URL in data.js'}
        </p>
      </div>`;
  }

  const tagsHtml = (item.tags || [])
    .map(t => `<span class="video-tag">${t}</span>`)
    .join('');

  return `
    <div class="video-card" data-aos="fade-up" data-aos-delay="${delay}">
      <div class="video-wrapper">${playerHtml}</div>
      <div class="video-card-body">
        <div class="flex flex-wrap mb-3">${tagsHtml}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    </div>`;
}

/* ---------- Main render orchestrator ---------- */
function renderPortfolio() {
  const designGrid = document.getElementById('design-grid');
  const animationGrid = document.getElementById('animation-grid');

  // `const` at top-level doesn't attach to window — use typeof instead
  if (typeof portfolioData === 'undefined' || !Array.isArray(portfolioData)) {
    console.warn('portfolioData not found. Make sure data.js is loaded before script.js.');
    return;
  }

  const designs = portfolioData.filter(i => i.type === 'design');
  const animations = portfolioData.filter(i => i.type === 'animation');

  // ── Render Designs ──
  if (designGrid) {
    if (designs.length === 0) {
      designGrid.innerHTML = `
        <div class="col-span-3 text-center py-16 text-slate-500">
          <p class="text-4xl mb-3">🎨</p>
          <p class="font-medium">No designs yet — add items with <code class="text-indigo-400">type: 'design'</code> in <strong>js/data.js</strong></p>
        </div>`;
    } else {
      designGrid.innerHTML = designs
        .map((item, i) => buildDesignCard(item, i))
        .join('');
    }
  }

  // ── Render Animations ──
  if (animationGrid) {
    if (animations.length === 0) {
      animationGrid.innerHTML = `
        <div class="col-span-2 text-center py-16 text-slate-500">
          <p class="text-4xl mb-3">🎬</p>
          <p class="font-medium">No animations yet — add items with <code class="text-indigo-400">type: 'animation'</code> in <strong>js/data.js</strong></p>
        </div>`;
    } else {
      animationGrid.innerHTML = animations
        .map((item, i) => buildAnimationCard(item, i))
        .join('');
    }
  }

  // Re-init AOS to pick up the newly injected [data-aos] elements
  AOS.refresh();

  // Bind lightbox & tap overlays to the freshly rendered cards
  bindDesignCards();
  bindTapOverlays();
}

// ── 11. Page Loader ───────────────────────────────────────────────
(function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  function hideLoader() {
    // Minimum display time of 600ms so the animation is always seen
    setTimeout(() => {
      loader.classList.add('hidden');
      // Remove from DOM after transition ends (keeps accessibility tree clean)
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    }, 600);
  }

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader, { once: true });
  }
})();

// Run exactly once — handle both deferred and inline script placement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderPortfolio, { once: true });
} else {
  renderPortfolio();
}
