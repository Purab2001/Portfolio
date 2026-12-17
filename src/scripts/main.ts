// Small progressive enhancements. The page is complete without them.
document.documentElement.classList.add('js');

const sections = [...document.querySelectorAll<HTMLElement>('[data-section]')];
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
const sheetLabel = document.querySelector<HTMLElement>('[data-sheet]');

// Highlight the section being read, and show its sheet number in the header.
function updateCurrent() {
  const line = window.innerHeight * 0.35;
  let current = sections[0];
  for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s;
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  if (sheetLabel) sheetLabel.textContent = current.dataset.section ?? '01';
  for (const a of links) {
    const on = a.dataset.nav === current.id;
    if (on) {
      a.setAttribute('aria-current', 'true');
      // On small screens the nav scrolls sideways: keep the active item in view.
      const nav = a.parentElement;
      if (nav && nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
      }
    } else {
      a.removeAttribute('aria-current');
    }
  }
}
let ticking = false;
window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateCurrent();
      ticking = false;
    });
  },
  { passive: true },
);
updateCurrent();

// Let blocks settle in as they enter the screen (skipped for reduced motion).
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const items = document.querySelectorAll<HTMLElement>('.case, .card, .services, .bom, .revs, .contact__card');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  for (const el of items) {
    if (el.getBoundingClientRect().top > window.innerHeight) {
      el.classList.add('reveal');
      io.observe(el);
    }
  }
}

// Screenshot lightbox on case-study pages. Without JS the link opens the image.
const box = document.querySelector<HTMLDialogElement>('dialog.lightbox');
if (box && typeof box.showModal === 'function') {
  const img = box.querySelector('img')!;
  const cap = box.querySelector<HTMLElement>('.lightbox__cap')!;
  let opener: HTMLElement | null = null;
  document.querySelectorAll<HTMLAnchorElement>('[data-lightbox]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      opener = a;
      img.src = a.href;
      img.alt = a.querySelector('img')?.alt ?? '';
      cap.textContent = a.dataset.caption ?? '';
      box.classList.toggle('lightbox--phone', a.classList.contains('shot--phone'));
      box.showModal();
    });
  });
  // Click outside the image closes it; Esc is handled by <dialog>.
  box.addEventListener('click', (e) => {
    if (e.target === box) box.close();
  });
  box.addEventListener('close', () => {
    img.removeAttribute('src');
    opener?.focus();
  });
}

// Contact form: posts to /api/send-email (EmailJS, keys kept on the server).
const form = document.querySelector<HTMLFormElement>('#contact-form');
if (form) {
  const status = form.querySelector<HTMLElement>('.form__status')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const say = (text: string, kind: 'ok' | 'error' | '') => {
    status.textContent = text;
    status.className = `form__status mono${kind ? ` is-${kind}` : ''}`;
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    button.disabled = true;
    say('Sending…', '');
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const out = await res.json().catch(() => ({}));
      if (res.ok && out.ok) {
        form.reset();
        say('Thanks, your brief is on its way. I’ll get back to you shortly.', 'ok');
      } else {
        say(out.error ?? 'The message could not be sent. Please email me directly.', 'error');
      }
    } catch {
      say('The message could not be sent. Please email me directly.', 'error');
    } finally {
      button.disabled = false;
    }
  });
}
