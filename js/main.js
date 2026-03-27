/* =============================================
   SARTHAK PATKAR PORTFOLIO — main.js
   ============================================= */

/* ===== CURSOR ===== */
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top  = my + 'px';
});

(function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animRing);
})();

document.addEventListener('mouseover', e => {
  if (e.target.closest('a,button,input,textarea,.card,.stat-box,.ach-card,.edu-card,.cert-item')) {
    ring.classList.add('hover');
  }
});
document.addEventListener('mouseout', e => {
  if (e.target.closest('a,button,input,textarea,.card,.stat-box,.ach-card,.edu-card,.cert-item')) {
    ring.classList.remove('hover');
  }
});

/* ===== LOADER ===== */
const loader = document.getElementById('loader');
const loaderBar = document.querySelector('.loader-bar');
const loaderPct = document.querySelector('.loader-pct');

let pct = 0;
const loadInterval = setInterval(() => {
  pct += Math.random() * 18;
  if (pct >= 100) { pct = 100; clearInterval(loadInterval); }
  loaderBar.style.width = pct + '%';
  loaderPct.textContent = Math.floor(pct) + '%';
  if (pct === 100) {
    setTimeout(() => { loader.classList.add('hidden'); }, 350);
  }
}, 80);

/* ===== ROUTER — SPA navigation ===== */
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('[data-page]');

function showPage(id) {
  pages.forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + id);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    // run page-specific init
    if (id === 'skills') initSkillBars();
    if (id === 'achievements') initAch();
    initReveal();
  }
}

function setActiveLink(id) {
  navLinks.forEach(a => {
    a.classList.toggle('active', a.dataset.page === id);
  });
}

function navigate(id) {
  history.pushState({ page: id }, '', '#' + id);
  showPage(id);
  setActiveLink(id);
  // close mobile nav if open
  document.querySelector('.mobile-nav')?.classList.remove('open');
  document.querySelector('.hamburger')?.classList.remove('open');
}

navLinks.forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    navigate(a.dataset.page);
  });
});

window.addEventListener('popstate', e => {
  const id = (e.state?.page) || getHashPage();
  showPage(id);
  setActiveLink(id);
});

function getHashPage() {
  return location.hash.replace('#', '') || 'home';
}

// Initial load
const initPage = getHashPage();
showPage(initPage);
setActiveLink(initPage);

/* ===== NAVBAR scroll ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ===== HAMBURGER ===== */
const hamburger = document.querySelector('.hamburger');
const mobileNav  = document.querySelector('.mobile-nav');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
});

/* ===== REVEAL ON SCROLL ===== */
function initReveal() {
  const els = document.querySelectorAll('.page.active .reveal, .page.active .card, .page.active .skill-card, .page.active .ach-card, .page.active .edu-card, .page.active .proj-card, .page.active .cert-item, .page.active .hq-card');
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('shown'), i * 70);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => {
    el.classList.remove('shown');
    io.observe(el);
  });
}

/* ===== SKILL BARS ===== */
function initSkillBars() {
  const fills = document.querySelectorAll('#page-skills .sb-fill');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const target = e.target.dataset.pct || '80';
        setTimeout(() => { e.target.style.width = target + '%'; }, 200);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  fills.forEach(f => { f.style.width = '0%'; io.observe(f); });
}

/* ===== ACHIEVEMENT COUNTER ===== */
function initAch() {
  const vals = document.querySelectorAll('#page-achievements .ach-val[data-count]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        countUp(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  vals.forEach(v => io.observe(v));
}

function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const isFloat = String(target).includes('.');
  const dur = 1200;
  const start = performance.now();
  const from = 0;
  function step(now) {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    const val = from + (target - from) * ease;
    el.textContent = (isFloat ? val.toFixed(2) : Math.floor(val)) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ===== CONTACT FORM (mock) ===== */
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');
form?.addEventListener('submit', e => {
  e.preventDefault();
  formMsg.textContent = '⏳ Sending...';
  setTimeout(() => {
    formMsg.textContent = '✓ Message sent! I\'ll get back to you soon.';
    form.reset();
    setTimeout(() => { formMsg.textContent = ''; }, 5000);
  }, 1200);
});

/* ===== TYPED HERO EFFECT ===== */
const typedEl = document.getElementById('typed-role');
if (typedEl) {
  const roles = ['CS & AI Undergrad', 'Backend Developer', 'DSA Enthusiast', 'IoT Engineer', 'Patent Holder'];
  let ri = 0, ci = 0, deleting = false;
  function typeLoop() {
    const current = roles[ri];
    if (!deleting) {
      typedEl.textContent = current.slice(0, ++ci);
      if (ci === current.length) { deleting = true; setTimeout(typeLoop, 1600); return; }
    } else {
      typedEl.textContent = current.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();
}
