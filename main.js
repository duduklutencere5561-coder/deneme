// ---------- ders filtreleri ----------
const filters = document.getElementById('filters');
const cards = [...document.querySelectorAll('#courses .card')];

filters.addEventListener('click', e => {
  if (!e.target.classList.contains('chip')) return;
  filters.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  e.target.classList.add('active');
  const f = e.target.dataset.f;
  cards.forEach(c => {
    const show = f === 'all' || c.dataset.cat === f;
    c.style.display = show ? 'flex' : 'none';
  });
});

// ---------- scroll reveal ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add('in');
      io.unobserve(en.target);
    }
  });
}, { threshold: .15 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
