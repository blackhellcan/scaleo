import { gsap, ScrollTrigger, reduced } from './scroll.js';

/*
  One motion language for every section.
  - EASE is a long, soft ease-out: quick to start, slow to settle. GSAP's
    expo.out traces cubic-bezier(0.16, 1, 0.3, 1).
  - Content reveals are short and small (24px over 0.64s). Big moves, such as
    headings and media, get the longer CHOR timing.
  - Neighbouring sections never cut: the outgoing one is washed into the next
    one's colour as that section arrives (handoff).
*/
export const EASE = 'expo.out';
export const EASE_IN_OUT = 'power4.inOut'; // ≈ cubic-bezier(0.76, 0, 0.24, 1)
export const T = { reveal: 0.64, mask: 0.8, chor: 1.2 };
export const RISE = 24;

// Lenis easing for anchor jumps: the same in-out curve as EASE_IN_OUT
export const snap = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/** Fade and rise a group into place once. Later items follow at shrinking gaps, like a wave. */
export function reveal(targets, { trigger, start = 'top 82%', y = RISE, duration = T.reveal, delay = 0 } = {}) {
  const els = gsap.utils.toArray(targets);
  if (!els.length || reduced) return null;
  return gsap.from(els, {
    y,
    opacity: 0,
    duration,
    delay,
    ease: EASE,
    stagger: { amount: Math.min(0.32, (els.length - 1) * 0.08), ease: 'power2.out' },
    scrollTrigger: { trigger: trigger || els[0], start, once: true },
  });
}

/**
 * Tint the end of a section towards the colour of the section that follows,
 * scrubbed to scroll. By the time the next section fills most of the screen the
 * two colours match, so the seam between them disappears.
 */
export function handoff(section, color) {
  if (!section || reduced) return null;
  const wash = document.createElement('div');
  wash.className = 'handoff';
  wash.setAttribute('aria-hidden', 'true');
  wash.style.background = color;
  section.appendChild(wash);
  const tween = gsap.fromTo(
    wash,
    { opacity: 0 },
    {
      opacity: 1,
      ease: 'power1.in',
      // the wash only starts once the section's bottom is past the middle of
      // the screen, so a section shorter than the screen is never washed
      // while it is still being read
      scrollTrigger: { trigger: section, start: 'bottom 55%', end: 'bottom 5%', scrub: true },
    },
  );
  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
    wash.remove();
  };
}

export { gsap, ScrollTrigger };
