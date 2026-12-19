/* ==========================================================================
   RHODIUM · METALLSTURM — Personal Construct № 01
   Vanilla JavaScript. No dependencies, no trackers, no cookies.
   ========================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Header: elevation + reading progress ---------- */
  const header = document.querySelector('[data-header]');
  const progressBar = document.querySelector('[data-scroll-progress]');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  let ticking = false;

  const updateScroll = () => {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.setProperty('--progress', value.toFixed(4));
    }
    // Scroll spy: the section crossing the upper-middle of the viewport is current.
    const probe = y + window.innerHeight * 0.42;
    let currentId = '';
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + y;
      if (probe >= top && probe < top + section.offsetHeight) currentId = section.id;
    });
    navLinks.forEach((link) => {
      if (currentId && link.getAttribute('href') === `#${currentId}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  };
  const requestScroll = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScroll);
    }
  };
  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll, { passive: true });
  updateScroll();

  /* ---------- Mobile navigation ---------- */
  const headerEl = header || document.querySelector('.site-header');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menuLabel = document.querySelector('[data-menu-label]');
  const nav = document.getElementById('primary-nav');

  const setMenu = (open) => {
    if (!headerEl || !menuToggle) return;
    headerEl.classList.toggle('menu-open', open);
    body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    if (menuLabel) menuLabel.textContent = open ? '关闭' : '菜单';
  };

  if (menuToggle && headerEl) {
    menuToggle.addEventListener('click', () => {
      setMenu(!headerEl.classList.contains('menu-open'));
    });
    if (nav) {
      nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    }
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && headerEl.classList.contains('menu-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
    const desktop = window.matchMedia('(min-width: 1021px)');
    const onBreakpoint = (event) => { if (event.matches) setMenu(false); };
    if (desktop.addEventListener) desktop.addEventListener('change', onBreakpoint);
    else if (desktop.addListener) desktop.addListener(onBreakpoint);
  }

  /* ---------- Scroll reveal ---------- */
  const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    revealItems.forEach((el) => el.classList.add('is-in'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -7% 0px' });
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Hero: light pointer parallax ---------- */
  const hero = document.querySelector('.hero');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (hero && finePointer.matches && !reduceMotion.matches) {
    let raf = 0;
    let lastX = 0;
    let lastY = 0;
    const paint = () => {
      hero.style.setProperty('--mx', lastX.toFixed(3));
      hero.style.setProperty('--my', lastY.toFixed(3));
      raf = 0;
    };
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      lastX = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2));
      lastY = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2));
      if (!raf) raf = window.requestAnimationFrame(paint);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      lastX = 0;
      lastY = 0;
      if (!raf) raf = window.requestAnimationFrame(paint);
    }, { passive: true });
  }

  /* ---------- Copy GitHub handle ---------- */
  const copyButton = document.querySelector('[data-copy-handle]');
  const copyLabel = document.querySelector('[data-copy-label]');
  const copyStatus = document.querySelector('[data-copy-status]');
  let copyResetTimer = 0;

  const writeClipboard = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* fall through to legacy copy */ }
    try {
      const holder = document.createElement('textarea');
      holder.value = text;
      holder.setAttribute('readonly', '');
      holder.style.position = 'fixed';
      holder.style.top = '-1000px';
      holder.style.opacity = '0';
      body.appendChild(holder);
      holder.select();
      holder.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      holder.remove();
      return ok;
    } catch (_) {
      return false;
    }
  };

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const handle = copyButton.getAttribute('data-handle') || 'Metallsturm';
      const ok = await writeClipboard(handle);
      window.clearTimeout(copyResetTimer);
      copyButton.classList.toggle('is-copied', ok);
      if (copyLabel) copyLabel.textContent = ok ? '已复制' : '复制失败';
      if (copyStatus) copyStatus.textContent = ok ? `已复制 @${handle} 到剪贴板` : '请手动选择用户名 @Metallsturm';
      copyResetTimer = window.setTimeout(() => {
        copyButton.classList.remove('is-copied');
        if (copyLabel) copyLabel.textContent = '复制用户名';
        if (copyStatus) copyStatus.textContent = '';
      }, 2600);
    });
  }

  /* ---------- Live footer clock in Asia/Shanghai ---------- */
  const clock = document.querySelector('[data-clock]');
  if (clock) {
    let formatter;
    try {
      formatter = new Intl.DateTimeFormat('zh-CN', {
        timeZone: 'Asia/Shanghai', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
      });
    } catch (_) {
      formatter = new Intl.DateTimeFormat('zh-CN', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      });
    }
    const paintClock = () => { clock.textContent = formatter.format(new Date()); };
    paintClock();
    window.setInterval(paintClock, 1000);
  }

  /* ---------- Current year ---------- */
  document.querySelectorAll('[data-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  /* ---------- Graceful anchor scrolling when the fixed header is present ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - (id === '#top' ? 0 : headerEl.offsetHeight + 8);
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', id === '#top' ? location.pathname : id);
    });
  });
})();
