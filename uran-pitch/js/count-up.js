// Numbers with data-count climb from 0 to their value: on an ordinary slide when it opens,
// inside a click-by-click card when that card comes forward.
(() => {
  const DURATION = 1800;
  const START_DELAY = 350;
  const stage = document.getElementById('stage');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let activeSlide = null;
  let activeCard = null;

  function show(number, value) {
    number.textContent = 'comma' in number.dataset ? value.toLocaleString('en-US') : String(value);
  }

  function climb(numbers) {
    cancelAnimationFrame(frame);
    if (!numbers.length || reducedMotion.matches) return;
    const start = performance.now() + START_DELAY;
    const step = (now) => {
      const progress = Math.min(1, Math.max(0, (now - start) / DURATION));
      const eased = 1 - (1 - progress) ** 3;
      numbers.forEach((number) => show(number, Math.round(Number(number.dataset.count) * eased)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    step(performance.now());
  }

  function follow() {
    const slide = stage.querySelector(':scope > section.active');
    const card = slide ? slide.querySelector('.current-fragment') : null;
    if (slide !== activeSlide) {
      activeSlide = slide;
      activeCard = card;
      const plain = slide ? Array.from(slide.querySelectorAll('[data-count]')).filter((n) => !n.closest('.fragment')) : [];
      climb(card ? Array.from(card.querySelectorAll('[data-count]')) : plain);
      return;
    }
    if (card === activeCard) return;
    activeCard = card;
    if (card) climb(Array.from(card.querySelectorAll('[data-count]')));
  }

  new MutationObserver(follow).observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });
  follow();
})();
