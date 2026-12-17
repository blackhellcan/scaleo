import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, clamp, reduced } from '../lib/scroll.js';
import { steps } from '../content.js';
import { T } from '../lib/motion.js';
import ProcessDots from './ProcessDots.jsx';
import { asset } from '../lib/asset.js';

const STEP_DEG = 29; // spacing between steps on the ring
const START_DEG = -65; // the Scaleo "o" marks where the journey starts

// Scroll position (0 to 1) to a step index that holds on each step and moves
// on between them, so every step gets a still moment
function stepAt(p) {
  const raw = clamp(p) * (steps.length - 1);
  const base = Math.min(Math.floor(raw), steps.length - 2);
  const f = raw - base;
  const t = clamp((f - 0.3) / 0.4);
  return base + t * t * (3 - 2 * t);
}

export default function Process() {
  const root = useRef(null);
  const pos = useRef(0); // the eased step index, read by the dot icon every frame
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useLayoutEffect(() => {
    const el = root.current;
    const panels = gsap.utils.toArray('.step', el);
    const spin = el.querySelector('.ring__spin');
    const vh = () => window.innerHeight / 100;

    const render = (p) => {
      const at = stepAt(p);
      pos.current = at;
      spin.style.transform = `rotate(${-at * STEP_DEG}deg)`;
      panels.forEach((panel, i) => {
        // d < 0: still to come (below); d > 0: done (moving up and away)
        const d = at - i;
        const a = Math.abs(d);
        gsap.set(panel, {
          y: -d * 22 * vh(),
          autoAlpha: clamp(1 - a * 1.7),
          filter: a > 0.01 ? `blur(${Math.min(a, 1) * 12}px)` : 'none',
        });
      });
      const i = Math.round(at);
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }
    };

    const ctx = gsap.context(() => {
      gsap.from('.ring', { rotate: 40, opacity: 0, duration: T.chor, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 60%' } });
      gsap.from('.process__dots', { opacity: 0, duration: T.chor, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 60%' } });
      render(0);
      gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: reduced ? false : true,
          onUpdate: (s) => render(s.progress),
          onRefresh: (s) => render(s.progress),
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="process" data-theme="dark" ref={root} aria-labelledby="process-title">
      <div className="sticky">
        <div className="process__head container">
          <div>
            <h2 id="process-title">No black box. Just four steps.</h2>
            <p>Clear owners, real dates and a price before anything starts. You’ll always know what’s happening and who’s on it.</p>
          </div>
          <p className="process__count" aria-hidden="true">
            <span>0{active + 1}</span> / 0{steps.length}
          </p>
        </div>

        <div className="ring" aria-hidden="true">
          <img className="ring__line" src={asset('assets/process-ring.svg')} alt="" width="707" height="707" />
          <div className="ring__spin">
            <span className="ring__mark" style={{ '--a': `${START_DEG}deg` }}>
              <img src={asset('assets/process-o-85.svg')} alt="" width="14" height="14" />
            </span>
            {steps.map((s, i) => (
              <span key={i} className={`ring__dot${i === active ? ' is-active' : i < active ? ' is-done' : ''}`} style={{ '--a': `${i * STEP_DEG}deg` }}>
                <i />
                <b>0{i + 1}</b>
              </span>
            ))}
          </div>
        </div>

        <ol className="process__list">
          {steps.map((s, i) => (
            <li key={i} className="step" aria-current={i === active ? 'step' : undefined}>
              <h3>
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p>{s.copy}</p>
              <ul className="step__tags">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <ProcessDots pos={pos} />
      </div>
    </section>
  );
}
