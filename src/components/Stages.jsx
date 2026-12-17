import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, clamp } from '../lib/scroll.js';
import { progress } from '../field/progress.js';
import { stages } from '../content.js';

// Pages 4, 5 and 6 share one pinned stage. Scroll moves the arrow field from
// ignite (green fill) to grow (skyscrapers) to beyond growth (the logo "o").
export default function Stages() {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  // the light-on-dark colours follow the ground, not the active stage, so
  // whatever copy is on screen stays readable as the field turns dark
  const [dark, setDark] = useState(false);

  useLayoutEffect(() => {
    const el = root.current;
    const ctx = gsap.context(() => {
      // The copy stacks with the scroll: each stage rises up from below into
      // place while the one before it is pushed back (smaller, higher,
      // softer) and fades, like the next card landing on a pile. Scrubbed, so
      // it runs both ways and stops when the scroll stops.
      // where each stage takes over, in step with the field (ArrowField):
      // Grow's bars start at 0.36, Beyond growth's logo at 0.6 with the
      // ground dark by 0.67, so its copy hands over around 0.68
      const B = [0, 0.36, 0.68];
      const W = 0.1; // share of the scroll each hand-over takes
      const panels = gsap.utils.toArray('.stage', el);
      const outCubic = (x) => 1 - (1 - x) ** 3;
      const inOut = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
      const render = (p) => {
        const vh = window.innerHeight / 100;
        panels.forEach((panel, j) => {
          const e = j === 0 ? 1 : clamp((p - (B[j] - W / 2)) / W);
          const l = j === panels.length - 1 ? 0 : clamp((p - (B[j + 1] - W / 2)) / W);
          const ee = outCubic(e);
          const ll = inOut(l);
          const alpha = clamp(ee * 1.4) * (1 - clamp(ll * 1.5));
          gsap.set(panel, {
            y: (1 - ee) * 55 * vh - ll * 8 * vh,
            scale: 1 - ll * 0.08,
            filter: ll > 0 ? `blur(${(ll * 4).toFixed(2)}px)` : 'none',
            autoAlpha: alpha,
            transformOrigin: '0% 0%',
          });
        });
      };
      render(0);
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: (s) => render(s.progress),
          onUpdate: (s) => {
            const p = s.progress;
            progress.stage = p;
            render(p);
            const i = p < B[1] ? 0 : p < B[2] ? 1 : 2;
            if (i !== activeRef.current) {
              activeRef.current = i;
              setActive(i);
            }
            el.dataset.theme = p > 0.64 ? 'dark' : 'light';
            setDark(p > 0.64);
          },
        },
      });

      // the Ignite copy and the stage index arrive with the lime morph: they
      // rise and fade in as the lime arrow shrinks towards the ground
      const sticky = el.querySelector('.sticky');
      let last = -1;
      const intro = () => {
        const k = clamp((progress.limeMorph - 0.42) / 0.42);
        if (k === last) return;
        last = k;
        const e = 1 - (1 - k) ** 3;
        sticky.style.opacity = String(e);
        sticky.style.transform = k < 1 ? `translate3d(0, ${(1 - e) * 48}px, 0)` : '';
        sticky.style.visibility = k <= 0 ? 'hidden' : '';
      };
      gsap.ticker.add(intro);
      return () => gsap.ticker.remove(intro);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className={`stages is-${stages[active].key}${dark ? ' is-dark' : ''}`} id="services" data-theme={dark ? 'dark' : 'light'} ref={root} aria-label="Services in three stages">
      <h2 className="sr-only">Services in three stages</h2>
      <div className="sticky">
        <div className="stages__panels container">
          {stages.map((s, i) => (
            <article className="stage" key={s.key} aria-hidden={i !== active}>
              <h3 className="stage__name">{s.name}</h3>
              <p className="stage__promise">{s.promise}</p>
              <p className="stage__copy">{s.copy}</p>
              <div className="stage__actions">
                <a className="btn btn--green" href="#contact" data-modal="enquiry" data-stage={s.key} tabIndex={i === active ? 0 : -1}>{s.cta}</a>
                <a className="arrow-link" href={s.page ? import.meta.env.BASE_URL + s.page : '#contact'} tabIndex={i === active ? 0 : -1}>
                  Know more
                </a>
              </div>
            </article>
          ))}
        </div>
        <ol className="stages__index container" aria-label="Stages">
          {stages.map((s, i) => (
            <li key={s.key} className={i === active ? 'is-active' : ''} aria-current={i === active ? 'step' : undefined}>
              <span>0{i + 1}</span> {s.name}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
