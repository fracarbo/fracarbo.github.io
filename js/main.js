// Headline reveal: wrap every word, then reveal when the element enters the viewport.
document.querySelectorAll('[data-reveal]').forEach((el) => {
  const accentFrom = Number(el.dataset.accentFrom ?? -1);
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', words.join(' '));
  el.innerHTML = words
    .map((w, i) => `<span class="reveal-word" aria-hidden="true"><span style="--i:${i}"${accentFrom >= 0 && i >= accentFrom ? ' class="accent"' : ''}>${w}</span></span>`)
    .join(' ');
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-revealed'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('[data-reveal], .stagger, .fade-up').forEach((el) => io.observe(el));

// Stagger index on children
document.querySelectorAll('.stagger').forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i)));

// Active nav link
const links = [...document.querySelectorAll('.nav__links a')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${e.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('section[id]').forEach((s) => spy.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();
