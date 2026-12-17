import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, reduced } from '../lib/scroll.js';
import { EASE } from '../lib/motion.js';
import { faqs } from '../content.js';
import { asset } from '../lib/asset.js';

export default function Faq() {
  const root = useRef(null);
  const [open, setOpen] = useState(0);

  // the answer opens at a deliberate pace and closes faster, so a click
  // always feels answered; with reduced motion it simply appears
  useLayoutEffect(() => {
    root.current.querySelectorAll('.faq__a').forEach((a, i) => {
      const on = i === open;
      gsap.to(a, {
        height: on ? 'auto' : 0,
        opacity: on ? 1 : 0,
        duration: reduced ? 0 : on ? 0.45 : 0.28,
        ease: on ? EASE : 'power2.in',
        overwrite: true,
      });
    });
  }, [open]);

  return (
    <section className="faq" data-theme="dark" ref={root} aria-labelledby="faq-title">
      <div className="faq__inner container">
        <div className="faq__head">
          <h2 id="faq-title">Good questions. Straight answers.</h2>
          <p>
            Still curious? <a href="mailto:info@scaleo.digital">Ask us</a>. A real person, not a bot, replies within one working day.
          </p>
        </div>
        <ul className="faq__list">
          {faqs.map((f, i) => (
            <li className={`faq__item${i === open ? ' is-open' : ''}`} key={i}>
              <h3>
                <button aria-expanded={i === open} aria-controls={`faq-a-${i}`} id={`faq-q-${i}`} onClick={() => setOpen(i === open ? -1 : i)}>
                  <span>{f.q}</span>
                  <img src={asset('assets/chevron-down.svg')} alt="" width="24" height="24" />
                </button>
              </h3>
              <div className="faq__a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} style={{ height: i === 0 ? 'auto' : 0, opacity: i === 0 ? 1 : 0 }}>
                <p>{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
