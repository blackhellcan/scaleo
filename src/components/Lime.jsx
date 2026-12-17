import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, clamp, reduced } from '../lib/scroll.js';
import { progress, seedScreen } from '../field/progress.js';
import { LOGO_PATHS } from './logoPaths.js';

// The logo's corner arrow: a 128-unit square from (1257.69, 88.69) with a
// 34-unit band, the same proportions as the arrows on the ground.
const A = { x: 1257.69, y: 88.6913, size: 128, band: 34 };
// a point in the middle of the band's corner, kept on screen as it shrinks
const ANCHOR = { a: 1 - A.band / 2 / A.size, b: A.band / 2 / A.size };
const LIME = '#00d600';
const GREEN = '#00d600'; // the ignite green on the ground

// The statement's dots have already grown into a solid lime screen, so this
// section arrives lime on lime with no visible edge. Once it has the screen,
// one centred question fades in. The field behind turns light and tilts for
// Ignite. Scrolling on, the lime screen shrinks into the Scaleo arrow, which
// lands on the ground as the first Ignite arrow and lights it.
export default function Lime() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const ctx = gsap.context(() => {
      // the question is wiped in, in its own time, once the lime has the
      // whole screen; scrolling back up wipes it away again. A wipe rather
      // than a fade, so the words are never half see-through: black and white
      // at partial opacity over the green read as a muddy dark green
      const HIDE = 'inset(0% 0% 100% 0%)';
      const SHOW = 'inset(0% 0% -10% 0%)';
      gsap.set('.lime__title', { clipPath: HIDE, y: 24 });
      const show = (on) =>
        gsap.to('.lime__title', {
          clipPath: on ? SHOW : HIDE,
          y: on ? 0 : 24,
          duration: on ? 0.9 : 0.4,
          ease: on ? 'expo.out' : 'power2.in',
          overwrite: 'auto',
        });
      ScrollTrigger.create({
        trigger: el,
        start: 'top 2%',
        onEnter: () => show(true),
        onLeaveBack: () => show(false),
      });

      // The section rises under the statement's bloom with its fill hidden,
      // so nothing shows over the paragraph. Once pinned, the bloom has made
      // the screen lime: the fill switches on (same colour, no visible change)
      // and the field turns light under it, out of sight, in one timed move.
      gsap.set('.lime__fill', { visibility: 'hidden' });
      // while it lies under the statement it must not set the header's theme
      el.removeAttribute('data-theme');
      const light = (on) => {
        gsap.set('.lime__fill', { visibility: on ? 'visible' : 'hidden' });
        if (on) el.dataset.theme = 'lime';
        else el.removeAttribute('data-theme');
        gsap.to(progress, { lightIn: on ? 1 : 0, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' });
      };
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        onEnter: () => light(true),
        onLeaveBack: () => light(false),
      });

      // the morph: 0 is the full lime screen, 1 the arrow on the ground
      const morph = { t: 0 };
      const svg = el.querySelector('.lime__morph');
      const path = svg.querySelector('path');
      const fill = el.querySelector('.lime__fill');
      const lerp = gsap.utils.interpolate;
      const tint = gsap.utils.interpolate(LIME, GREEN);
      const smooth = (x) => x * x * (3 - 2 * x);

      const render = () => {
        const t = morph.t;
        progress.limeMorph = t;
        const useMorph = !reduced && seedScreen.ok && !document.documentElement.classList.contains('no-webgl');
        if (!useMorph) {
          // no field to land on: the lime simply fades
          fill.style.opacity = String(1 - clamp((t - 0.2) / 0.6));
          svg.style.visibility = 'hidden';
          return;
        }
        // the first arrow is only lit once the lime section has been reached
        progress.seed = t > 0.93 && el.getBoundingClientRect().top <= 1 ? 1 : 0;
        if (el.hasAttribute('data-theme')) el.dataset.theme = t > 0.35 ? 'light' : 'lime';
        if (t <= 0) {
          svg.style.visibility = 'hidden';
          fill.style.opacity = '1';
          return;
        }
        fill.style.opacity = '0';
        svg.style.visibility = 'visible';

        const W = window.innerWidth;
        const H = window.innerHeight;
        // start: so large that the band alone covers the screen
        const s0 = (2.4 * Math.hypot(W, H)) / (A.band / A.size);
        // end: the ground arrow, its edges as screen vectors
        const { cx, cy, xx, xy, zx, zy } = seedScreen;
        const s1 = Math.sqrt(Math.abs(xx * zy - xy * zx)) || 1;
        const p = smooth(t);
        // size shrinks evenly in log scale (a steady zoom out); the shape
        // turns and leans into the ground's perspective as it lands
        const k = Math.exp(lerp(Math.log(s0), Math.log(s1), t));
        const m = [lerp(1, xx / s1, p), lerp(0, xy / s1, p), lerp(0, zx / s1, p), lerp(1, zy / s1, p)].map((v) => v * k);
        const end = { x: cx + (ANCHOR.a - 0.5) * xx + (ANCHOR.b - 0.5) * zx, y: cy + (ANCHOR.a - 0.5) * xy + (ANCHOR.b - 0.5) * zy };
        const ax = lerp(W / 2, end.x, p);
        const ay = lerp(H / 2, end.y, p);
        const ex = ax - (m[0] * ANCHOR.a + m[2] * ANCHOR.b);
        const ey = ay - (m[1] * ANCHOR.a + m[3] * ANCHOR.b);
        const n = 1 / A.size;
        path.setAttribute(
          'transform',
          `matrix(${m[0] * n} ${m[1] * n} ${m[2] * n} ${m[3] * n} ${ex - (m[0] * A.x + m[2] * A.y) * n} ${ey - (m[1] * A.x + m[3] * A.y) * n})`,
        );
        path.setAttribute('fill', tint(clamp((t - 0.72) / 0.22)));
        // hands over to the real arrow on the ground, which lights green
        svg.style.opacity = String(1 - clamp((t - 0.94) / 0.06));
      };
      // the field's camera is still settling while this runs, so follow it
      // every frame rather than only on scroll
      gsap.ticker.add(render);

      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (s) => (progress.stagesIn = clamp(s.progress / 0.5)),
        },
      })
        // leaves upward behind a wipe, never fading, for the same reason
        .to('.lime__inner', { y: -48, clipPath: 'inset(0% 0% 100% 0%)', duration: 0.2 }, 0.16)
        .to(morph, { t: 1, duration: 0.52 }, 0.4)
        .set({}, {}, 1);

      return () => {
        gsap.ticker.remove(render);
        progress.seed = 0;
      };
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="lime" data-theme="lime" ref={root} aria-labelledby="lime-title">
      <div className="sticky">
        <div className="lime__fill" />
        <svg className="lime__morph" aria-hidden="true" focusable="false">
          <path d={LOGO_PATHS.oArrow} fill="#00d600" />
        </svg>
        <div className="lime__inner container">
          <h2 className="lime__title" id="lime-title">
            <span>What does our</span> <span className="lime__title-hl">marketing agency do for you?</span>
          </h2>
        </div>
      </div>
    </section>
  );
}
