import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reduced } from '../lib/scroll.js';
import { progress } from '../field/progress.js';
import { cases } from '../content.js';

// "3.2× more qualified leads in 90 days" -> ["3.2×", "more qualified leads in 90 days"]
function splitResult(r) {
  const m = r.match(/^(Top \d+|[\d.]+×|\d+%)\s+(.*)$/);
  return m ? [m[1], m[2]] : ['', r];
}

/*
  Work that moved the numbers: one card per case study. The cards stick near
  the top of the screen and stack as you scroll; each one that is covered
  sinks back (a little smaller and darker) as the next lands on it.
*/
export default function Cases() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top bottom',
        end: 'top 35%',
        onUpdate: (s) => (progress.casesIn = s.progress),
      });

      if (reduced) return;
      const cards = gsap.utils.toArray('.case', el);
      const inner = cards.map((c) => c.querySelector('.case__in'));
      // how far card j has landed on the one before it: 0 while it is still
      // below that card, 1 once it sits in its own sticky place. Measured
      // from the cards' real positions, so it holds at any size.
      const landed = (j) => {
        const prev = cards[j - 1].getBoundingClientRect();
        const top = cards[j].getBoundingClientRect().top;
        const stick = parseFloat(getComputedStyle(cards[j]).top);
        return gsap.utils.clamp(0, 1, (prev.bottom - top) / (prev.bottom - stick));
      };
      // a card sinks a step further back for every card that lands on it,
      // so the edges peeking above the front card step down in width and
      // never sit on top of each other
      const update = () => {
        const land = cards.map((_, j) => (j ? landed(j) : 0));
        inner.forEach((_, i) => {
          let depth = 0;
          for (let j = i + 1; j < cards.length; j++) depth += land[j];
          gsap.set(inner[i], {
            scale: 1 - depth * 0.04,
            filter: `brightness(${1 - Math.min(depth, 1) * 0.5 - Math.max(depth - 1, 0) * 0.08})`,
          });
        });
      };
      ScrollTrigger.create({
        trigger: '.cases__stack',
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: update,
        onRefresh: update,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="cases" id="work" data-theme="dark" ref={root} aria-labelledby="cases-title">
      <div className="container">
        <div className="cases__head">
          <h2 className="cases__title" id="cases-title">Work that moved the numbers.</h2>
          <p>A closer look at how we build presence, win customers and set up the systems behind them, across every stage.</p>
        </div>

        <ol className="cases__stack" style={{ '--n': cases.length }}>
          {cases.map((c, i) => {
            const [fig, rest] = splitResult(c.result);
            return (
              <li className="case" key={c.client} style={{ '--k': i }}>
                <article className="case__in">
                  <div className="case__tx">
                    <p className="case__meta">{c.client}</p>
                    <p className="case__big">
                      {fig && <b>{fig}</b>}
                      <span>{rest}</span>
                    </p>
                    <a className="arrow-link case__link" href="#contact" aria-label={`Read the ${c.client} case study`}>
                      Read the case study
                    </a>
                  </div>
                  <div className="case__media">
                    <img src={c.src} alt={c.alt} loading="lazy" />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="cases__more">
          <p>Your industry not listed? Tell us what you sell and who buys it. We’ll tell you honestly whether we can help.</p>
          <a className="btn btn--green" href="#contact">Let’s talk</a>
        </div>
      </div>
    </section>
  );
}
