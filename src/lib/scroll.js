import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const scroll = { lenis: null };

export function initScroll() {
  if (reduced) return null;
  const lenis = new Lenis({ lerp: 0.11, smoothWheel: true }) // a wheel tick is half-way in ~0.1s, settled by ~0.7s;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  scroll.lenis = lenis;
  if (import.meta.env.DEV) window.__lenis = lenis;
  return lenis;
}

export function lockScroll(locked) {
  document.documentElement.classList.toggle('is-locked', locked);
  if (scroll.lenis) locked ? scroll.lenis.stop() : scroll.lenis.start();
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export { gsap, ScrollTrigger };
