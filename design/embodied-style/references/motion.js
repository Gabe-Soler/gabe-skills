/* ==========================================================================
   Embodied style — motion layer (dependency-free classic script, ~6 KB)

   <script src="motion.js" defer></script>                            ← works on file:// too
   Bundlers: `import './motion.js'` (side effect). It auto-runs once on DOM ready.
   SPA route change / injected markup: window.EmbodiedMotion.init(containerEl).
   React/Vue/Svelte: call EmbodiedMotion.init(ref) in useEffect/onMounted/onMount.
     init() is idempotent. Scroll-driven state (header, dark page, hero expand) is ONE
     global controller that re-queries the DOM every tick, so re-initialising for each
     route never stacks handlers. In frameworks, render split headings yourself
     (.e-word > .e-word__in with --e-wd) and add data-e-split-done so this script only
     observes them and never rewrites nodes the framework owns.
   It adds .e-js (a "JS available" hook for your own CSS) and .e-motion (gates the
   hidden pre-reveal states) to <html>; without the script nothing is ever hidden.

   Attributes / classes it reads:
     data-e-split                 word-by-word masked reveal (headings)
     data-e-animate="fade-up|fade-in|slide-left|slide-right"  (+ data-e-delay="0.2")
     data-e-dark                  page turns charcoal while this section holds the viewport
     .e-footer                    page turns charcoal as the footer is revealed
     data-e-hero-expand           hero media widens to the slab edges while scrolling
     data-e-marquee               infinite auto-scroll (pauses on hover); data-e-speed="30" px/s
     data-e-tabs                  tabs/panels with arrow keys; data-e-autoplay="7000" ms + progress line
     .e-header                    .is-scrolled after 1px, hides on scroll-down, returns on scroll-up
     data-e-menu-toggle           opens the mobile header menu (delegated, survives re-renders)
   Content is fully visible without JS and with prefers-reduced-motion.

   Source parameters, for projects that already ship GSAP 3 + Lenis:
     new Lenis({ smoothWheel: true, smoothTouch: false, normalizeWheel: true });
     lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
     // split headings
     const s = new SplitText(el, { type: 'words', wordsClass: 'word', mask: 'words' });
     gsap.set(s.words, { yPercent: 150 });
     gsap.to(s.words, { yPercent: 0, duration: .5, delay: .1, stagger: { amount: .4 },
       scrollTrigger: { trigger: el, start: '40px bottom', toggleActions: 'play none none none' } });
     // fade-up
     gsap.from(el, { y: 60, opacity: 0, duration: .8, ease: 'power2.out',
       scrollTrigger: { trigger: el, start: '20px bottom' } });
     // fade-in: opacity 0, 1s, start 'top 90%'.  slide-left/right: x ±100, .9s, start 'top 85%'.
     // hero media
     gsap.to(media, { width: () => slab.getBoundingClientRect().width, ease: 'none',
       scrollTrigger: { trigger: hero, start: 'top top', endTrigger: mediaWrap, end: 'top top', scrub: .5 } });
     // logo marquee: Splide loop + AutoScroll { speed: .5, pauseOnHover: true }, gap .5rem
   ========================================================================== */

(function () {
'use strict';
if (typeof window === 'undefined' || window.EmbodiedMotion) return;

const html = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Global scroll controller (one per page, live DOM queries) ---------- */
let controller = null;
function getController() {
  if (controller) return controller;
  let lastY = scrollY, ticking = false;
  let heroMedia = null, expand = 0, expandTarget = 0, looping = false;

  const expandLoop = () => {
    if (!heroMedia || !heroMedia.isConnected) { looping = false; return; }
    expand += (expandTarget - expand) * 0.12;                 // scrub smoothing ≈ GSAP scrub: .5
    if (Math.abs(expandTarget - expand) < 0.0005) expand = expandTarget;
    heroMedia.style.setProperty('--e-expand', expand.toFixed(4));
    if (expand === expandTarget) { looping = false; return; }
    requestAnimationFrame(expandLoop);
  };

  const tick = () => {
    const y = scrollY, vh = innerHeight;
    const header = document.querySelector('.e-header');
    if (header) {
      header.classList.toggle('is-scrolled', y > 1);
      if (!header.classList.contains('is-open')) {
        if (y > lastY && y > 120) header.classList.add('is-hidden');
        else if (y < lastY || y <= 120) header.classList.remove('is-hidden');
      }
    }
    lastY = y;

    let dark = false;
    document.querySelectorAll('[data-e-dark]').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.3 && r.bottom > vh * 0.55) dark = true;
    });
    const footer = document.querySelector('.e-footer');
    if (footer) {
      const r = footer.getBoundingClientRect();
      if (r.top < vh - 1 && document.documentElement.scrollHeight - (y + vh) < r.height + 2) dark = true;
    }
    html.classList.toggle('e-is-dark', dark);

    const media = reduce ? null : document.querySelector('[data-e-hero-expand]');
    if (media !== heroMedia) { heroMedia = media; expand = 0; }
    if (heroMedia) {
      const hero = heroMedia.closest('.e-hero, section, header') || heroMedia.parentElement;
      const start = hero.getBoundingClientRect().top + y;
      const end = heroMedia.parentElement.getBoundingClientRect().top + y;
      expandTarget = Math.min(Math.max((y - start) / Math.max(end - start, 1), 0), 1);
      if (!looping && expandTarget !== expand) { looping = true; requestAnimationFrame(expandLoop); }
    }
    ticking = false;
  };
  const refresh = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', refresh, { passive: true });
  addEventListener('resize', refresh, { passive: true });

  // Mobile menu: delegated so it keeps working when a framework re-renders the header.
  const setMenu = (hdr, btn, open) => { hdr.classList.toggle('is-open', open); if (btn) btn.setAttribute('aria-expanded', String(open)); };
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-e-menu-toggle]');
    if (btn) { const hdr = btn.closest('.e-header'); if (hdr) setMenu(hdr, btn, !hdr.classList.contains('is-open')); return; }
    const link = e.target.closest('.e-header__menu a');
    if (link) { const hdr = link.closest('.e-header'); setMenu(hdr, hdr.querySelector('[data-e-menu-toggle]'), false); }
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.e-header.is-open').forEach(h => setMenu(h, h.querySelector('[data-e-menu-toggle]'), false));
  });

  controller = { refresh };
  return controller;
}

/* ---------- Content behaviours (per container, idempotent) ---------- */
const reveal = (els, margin) => {
  els = els.filter(el => !el.classList.contains('is-in') && !el.dataset.eObserved);
  if (!els.length) return;
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) { target.classList.add('is-in'); io.unobserve(target); }
    });
  }, { rootMargin: margin });
  els.forEach(el => { el.dataset.eObserved = '1'; io.observe(el); });
};

function splitWords(el) {
  if (el.dataset.eSplitDone) return;
  el.dataset.eSplitDone = '1';
  if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  const words = [];
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'e-word'; w.setAttribute('aria-hidden', 'true');
          const i = document.createElement('span'); i.className = 'e-word__in'; i.textContent = part;
          w.append(i); frag.append(w); words.push(i);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== 'BR') {
        child.setAttribute('aria-hidden', 'true'); walk(child);
      }
    });
  };
  walk(el);
  const n = Math.max(words.length - 1, 1);
  words.forEach((w, k) => w.style.setProperty('--e-wd', `${(0.1 + (0.4 * k) / n).toFixed(3)}s`));
}

function initMarquee(m) {
  const track = m.querySelector('.e-marquee__track') || m.firstElementChild;
  if (!track || m.classList.contains('is-ready') || reduce) return;
  [...track.children].forEach((c) => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); d.querySelectorAll('a,button').forEach(x => x.tabIndex = -1); track.append(d); });
  const speed = parseFloat(m.dataset.eSpeed || '30');                 // px per second (Splide speed .5 ≈ 30px/s)
  const setDur = () => m.style.setProperty('--e-marquee-dur', `${(track.scrollWidth / 2) / speed}s`);
  setDur(); addEventListener('resize', setDur, { passive: true });
  m.classList.add('is-ready');
}

function initTabs(box) {
  if (box.dataset.eTabsReady) return;
  box.dataset.eTabsReady = '1';
  const tabs = [...box.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
  const auto = reduce ? 0 : parseInt(box.dataset.eAutoplay || '0', 10);
  let idx = Math.max(tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'), 0), t0 = performance.now(), paused = false;
  const select = (i, focus) => {
    idx = (i + tabs.length) % tabs.length; t0 = performance.now();
    tabs.forEach((t, k) => {
      const on = k === idx;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      t.style.setProperty('--p', on && !auto ? '100%' : '0%');
      const p = panels[k]; if (!p) return;
      p.classList.toggle('is-active', on);
      if (p.classList.contains('e-tabpanel')) p.hidden = !on;
    });
    if (focus) tabs[idx].focus();
  };
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => select(k));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); select(idx + 1, true); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); select(idx - 1, true); }
    });
    if (auto) t.dataset.progress = '';
  });
  select(idx);
  if (auto) {
    box.addEventListener('pointerenter', () => { paused = true; });
    box.addEventListener('pointerleave', () => { paused = false; t0 = performance.now() - parseFloat(tabs[idx].style.getPropertyValue('--p') || 0) / 100 * auto; });
    const tick = (now) => {
      if (!box.isConnected) return;
      if (!paused) {
        const p = Math.min((now - t0) / auto, 1);
        tabs[idx].style.setProperty('--p', `${(p * 100).toFixed(2)}%`);
        if (p >= 1) select(idx + 1);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

function init(root = document) {
  html.classList.add('e-js');
  if (!reduce) html.classList.add('e-motion');
  const ctl = getController();

  const splitEls = [...root.querySelectorAll('[data-e-split]')];
  splitEls.forEach(splitWords);
  reveal(splitEls, '0px 0px -40px 0px');

  const anim = [...root.querySelectorAll('[data-e-animate]')];
  anim.forEach(el => { if (el.dataset.eDelay) el.style.setProperty('--e-delay', `${parseFloat(el.dataset.eDelay)}s`); });
  reveal(anim.filter(el => el.dataset.eAnimate === 'fade-up'), '0px 0px -20px 0px');
  reveal(anim.filter(el => el.dataset.eAnimate === 'fade-in'), '0px 0px -10% 0px');
  reveal(anim.filter(el => /^slide-/.test(el.dataset.eAnimate)), '0px 0px -15% 0px');

  root.querySelectorAll('[data-e-marquee]').forEach(initMarquee);
  root.querySelectorAll('[data-e-tabs]').forEach(initTabs);
  ctl.refresh();
}

window.EmbodiedMotion = { init, refresh: () => getController().refresh() };
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => init());
else init();
})();
