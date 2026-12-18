const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const desktop = matchMedia(
  '(min-width: 801px) and (hover: hover) and (pointer: fine)',
);
const grid = document.querySelector<HTMLElement>('.grid-background');
const pending = new Set(document.querySelectorAll('main .section'));
let observer: IntersectionObserver | undefined;

function reveal() {
  observer?.disconnect();
  document
    .querySelectorAll('.entering')
    .forEach((el) => el.classList.remove('entering'));
  if (!motion.matches || typeof IntersectionObserver !== 'function') return;
  observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !pending.delete(target)) continue;
      observer?.unobserve(target);
      if (target.matches(':focus-within, :target')) continue;
      target.classList.add('entering');
      const clear = () => target.classList.remove('entering');
      target.addEventListener('animationend', clear, { once: true });
      target.addEventListener('focusin', clear, { once: true });
    }
    if (!pending.size) observer?.disconnect();
  });
  pending.forEach((el) => observer?.observe(el));
}

function followLight(layer: HTMLElement) {
  const hero = layer.parentElement!;
  let frame = 0;
  let x = 0;
  let y = 0;
  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    layer.style.removeProperty('--light-x');
    layer.style.removeProperty('--light-y');
    window.removeEventListener('scroll', schedule);
  }
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const rect = layer.getBoundingClientRect();
      if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
        reset();
        return;
      }
      layer.style.setProperty('--light-x', x - rect.left + 'px');
      layer.style.setProperty('--light-y', y - rect.top + 'px');
    });
  }
  function move(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    x = event.clientX;
    y = event.clientY;
    window.addEventListener('scroll', schedule, { passive: true });
    schedule();
  }
  function update() {
    reset();
    hero.removeEventListener('pointermove', move);
    if (motion.matches && desktop.matches)
      hero.addEventListener('pointermove', move);
  }
  hero.addEventListener('pointerleave', reset);
  hero.addEventListener('pointercancel', reset);
  desktop.addEventListener('change', update);
  motion.addEventListener('change', update);
  update();
}

if (grid) {
  followLight(grid);
  motion.addEventListener('change', reveal);
  reveal();
}
