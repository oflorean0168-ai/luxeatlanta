/* ================================================
   LUXE MIDTOWN ATLANTA — MAIN JAVASCRIPT
   eXcellence & eXecution
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Navbar scroll behavior --- */
  const nav = document.querySelector('.nav');
  const handleScroll = () => {
    nav && nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Mobile nav --- */
  const hamburger = document.querySelector('.nav__hamburger');
  const mobileNav = document.querySelector('.nav__mobile');
  const mobileClose = document.querySelector('.nav__mobile-close');
  hamburger?.addEventListener('click', () => mobileNav?.classList.add('open'));
  mobileClose?.addEventListener('click', () => mobileNav?.classList.remove('open'));
  mobileNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileNav.classList.remove('open'));
  });

  /* --- Scroll reveal animation --- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => observer.observe(el));
  }

  /* --- Gallery filter tabs --- */
  const filterBtns = document.querySelectorAll('[data-filter]');
  const galleryItems = document.querySelectorAll('[data-category]');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        galleryItems.forEach(item => {
          const show = filter === 'all' || item.dataset.category === filter;
          item.style.display = show ? '' : 'none';
          if (show) item.style.animation = 'fadeInUp 0.5s ease both';
        });
      });
    });
  }

  /* --- Floor plan filter --- */
  const fpBtns = document.querySelectorAll('[data-fp-filter]');
  const fpItems = document.querySelectorAll('[data-fp-type]');
  if (fpBtns.length) {
    fpBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        fpBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.fpFilter;
        fpItems.forEach(item => {
          item.style.display = (filter === 'all' || item.dataset.fpType === filter) ? '' : 'none';
        });
      });
    });
  }

  /* --- Availability filter --- */
  const avBtns = document.querySelectorAll('[data-av-filter]');
  const avItems = document.querySelectorAll('[data-av-type]');
  if (avBtns.length) {
    avBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        avBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.avFilter;
        avItems.forEach(item => {
          item.style.display = (filter === 'all' || item.dataset.avType === filter) ? '' : 'none';
        });
      });
    });
  }

  /* --- Tour form validation --- */
  const tourForm = document.querySelector('#tour-form');
  tourForm?.addEventListener('submit', e => {
    e.preventDefault();
    const name = tourForm.querySelector('[name="name"]')?.value.trim();
    const email = tourForm.querySelector('[name="email"]')?.value.trim();
    const phone = tourForm.querySelector('[name="phone"]')?.value.trim();
    const date = tourForm.querySelector('[name="date"]')?.value;
    if (!name || !email || !phone || !date) { showToast('Please fill in all required fields.', 'error'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { showToast('Please enter a valid email address.', 'error'); return; }
    showToast('Tour request received! We\'ll contact you within 24 hours.', 'success');
    tourForm.reset();
  });

  /* --- Contact form --- */
  const contactForm = document.querySelector('#contact-form');
  contactForm?.addEventListener('submit', e => {
    e.preventDefault();
    showToast('Message sent! Our team will be in touch shortly.', 'success');
    contactForm.reset();
  });

  /* --- Toast notification (safe DOM construction) --- */
  function showToast(msg, type) {
    const toast = document.createElement('div');
    toast.className = 'toast toast--' + (type || 'success');
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  /* --- Sticky CTA banner --- */
  const stickyCTA = document.querySelector('.sticky-cta');
  if (stickyCTA) {
    const hero = document.querySelector('.hero');
    const heroH = hero ? hero.offsetHeight : 600;
    window.addEventListener('scroll', () => {
      stickyCTA.classList.toggle('visible', window.scrollY > heroH);
    }, { passive: true });
    stickyCTA.querySelector('.sticky-cta__close')?.addEventListener('click', () => {
      stickyCTA.style.display = 'none';
    });
  }

  /* --- Number counter animation --- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const cObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCount(entry.target); cObs.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => cObs.observe(c));
  }
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const start = performance.now();
    const update = now => {
      const p = Math.min((now - start) / 1800, 1);
      el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target);
      if (p < 1) requestAnimationFrame(update);
      else el.textContent = target;
    };
    requestAnimationFrame(update);
  }

  /* --- Active nav link highlight --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.style.color = 'var(--gold)';
  });

});

/* --- Inject global animated styles --- */
(function injectStyles() {
  const style = document.createElement('style');
  const css = [
    '[data-reveal]{opacity:0;transform:translateY(28px);transition:opacity .7s ease,transform .7s ease}',
    '[data-reveal].revealed{opacity:1;transform:none}',
    '[data-reveal="left"]{transform:translateX(-28px)}',
    '[data-reveal="right"]{transform:translateX(28px)}',
    '[data-reveal="left"].revealed,[data-reveal="right"].revealed{transform:none}',
    '@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}',

    /* Toast */
    '.toast{position:fixed;bottom:32px;left:50%;transform:translateX(-50%) translateY(20px);background:#1A1A1A;color:#fff;padding:14px 32px;border-radius:40px;font-size:.9rem;opacity:0;transition:opacity .35s ease,transform .35s ease;z-index:9999;white-space:nowrap;border-left:4px solid #C9A56D}',
    '.toast--error{border-left-color:#e05555}',
    '.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}',

    /* Sticky CTA */
    '.sticky-cta{position:fixed;bottom:0;left:0;right:0;z-index:900;background:#1A1A1A;padding:16px 40px;display:flex;align-items:center;justify-content:space-between;transform:translateY(100%);transition:transform .4s ease;border-top:2px solid #C9A56D}',
    '.sticky-cta.visible{transform:translateY(0)}',
    '.sticky-cta__text{color:#fff;font-size:.9rem}',
    '.sticky-cta__text strong{color:#C9A56D;font-size:1.05rem}',
    '.sticky-cta__actions{display:flex;gap:12px;align-items:center}',
    '.sticky-cta__close{color:rgba(255,255,255,.4);font-size:1.4rem;margin-left:16px;cursor:pointer;background:none;border:none}'
  ].join('\n');
  style.textContent = css;
  document.head.appendChild(style);
}());
