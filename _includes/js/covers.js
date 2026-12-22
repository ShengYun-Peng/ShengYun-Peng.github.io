// Use the static preview until a visitor interacts with an animated cover.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.cover-image img').forEach(function (img) {
  const link = img.closest('a');
  function classify() {
    if (!img.naturalWidth) return;
    const ratio = (img.naturalWidth / img.naturalHeight) / (link.offsetWidth / link.offsetHeight);
    img.classList.toggle('slide-horizontal', ratio > 1.1);
    img.classList.toggle('slide-vertical', ratio < 0.9);
  }
  if (img.complete) classify();
  img.addEventListener('load', classify);

  if (!img.dataset.animation) return;
  const preview = img.srcset;
  function updateAnimation() {
    const play = !reducedMotion.matches && link.matches(':hover, :focus-visible');
    img.srcset = play ? img.dataset.animation : preview;
  }
  ['mouseenter', 'mouseleave', 'focus', 'blur'].forEach(function (event) {
    link.addEventListener(event, updateAnimation);
  });
  reducedMotion.addEventListener('change', updateAnimation);
});

if (window.matchMedia('(max-width: 768px)').matches && !reducedMotion.matches) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('cover--in-view', entry.isIntersecting);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.cover').forEach(function (cover) { observer.observe(cover); });
}
