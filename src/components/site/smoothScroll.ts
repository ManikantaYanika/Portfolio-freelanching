// Lerp-based wheel smoothing for desktop. Touch scrolling stays native.
let target = 0;
let current = 0;
let raf = 0;
let locked = false;

const maxY = () => document.documentElement.scrollHeight - window.innerHeight;

const tick = () => {
  current += (target - current) * 0.1;
  if (Math.abs(target - current) < 0.5) {
    current = target;
    window.scrollTo(0, current);
    raf = 0;
    return;
  }
  window.scrollTo(0, current);
  raf = requestAnimationFrame(tick);
};

const stop = () => {
  cancelAnimationFrame(raf);
  raf = 0;
};

export const setScrollLocked = (value: boolean) => {
  locked = value;
  stop();
  document.documentElement.style.overflow = value ? 'hidden' : '';
};

export const scrollToY = (y: number) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, y);
    return;
  }
  if (!raf) current = window.scrollY;
  target = Math.max(0, Math.min(y, maxY()));
  if (!raf) raf = requestAnimationFrame(tick);
};

export const initSmoothScroll = () => {
  const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const onWheel = (e: WheelEvent) => {
    if (!media.matches || locked || e.ctrlKey || e.defaultPrevented) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if ((e.target as Element).closest?.('textarea, [data-native-scroll]')) return;
    e.preventDefault();
    if (!raf) current = target = window.scrollY;
    const unit = e.deltaMode === 1 ? 40 : 1;
    target = Math.max(0, Math.min(target + e.deltaY * unit, maxY()));
    if (!raf) raf = requestAnimationFrame(tick);
  };
  // Keyboard, scrollbar drag, etc. take over immediately.
  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('keydown', stop);
  window.addEventListener('pointerdown', stop);
  return () => {
    stop();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('keydown', stop);
    window.removeEventListener('pointerdown', stop);
  };
};
