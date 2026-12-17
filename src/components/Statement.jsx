import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, clamp } from '../lib/scroll.js';
import { progress } from '../field/progress.js';

// Frames 1.5 → 2: as the hero's content leaves, the screen switches to black
// in one quick move. After a beat the statement rises in from below with every
// word dim, and the words fill in one by one as it travels to the centre.
// After a hold, the dots turn lime and grow until the screen is solid lime,
// which becomes the ground of the lime section that follows.
const parts = [
  ['No vanity metrics. No fluff. We build ', 0], ['brands', 1], [', launch ', 0], ['online shops', 1], [', sharpen ', 0],
  ['campaigns', 1], [' and shoot ', 0], ['content', 1], [' that sells, and we’re not done until ', 0], ['your numbers', 1],
  [' say so.', 0],
];

// one span per word, so the fill can travel word by word
const words = parts.flatMap(([t, hl]) =>
  t.split(/(\s+)/).filter(Boolean).map((w) => (/^\s+$/.test(w) ? [w, null] : [w, hl])),
);

// disabled state: every word dim; filled: highlights white, the rest 60%
const DIM = 0.18;
const filled = (i, w) => (w.classList.contains('hl') ? 1 : 0.6);

export default function Statement() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current;
    const ctx = gsap.context(() => {
      // the dark switch is timed, not scrubbed: it runs as soon as this
      // section reaches the top (right as the hero's content has gone), and
      // runs back if the page scrolls back up
      const dark = (on) => gsap.to(progress, { darkIn: on ? 1 : 0, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' });
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        onEnter: () => dark(true),
        onLeaveBack: () => dark(false),
      });

      const ws = gsap.utils.toArray('.statement .w');
      gsap.set(ws, { opacity: DIM });

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            const q = s.progress;
            progress.dark2 = clamp(q / 0.4);
            // once the paragraph has held at the centre, the dots turn lime
            // and swell until they fill the screen (ArrowField.js)
            progress.bloom = clamp((q - 0.5) / 0.38);
            el.dataset.theme = q > 0.86 ? 'lime' : 'dark';
          },
        },
      });
      // 1. a beat of plain black after the hero leaves (0 to 0.08)
      // 2. the paragraph rises in from below the screen in its disabled
      //    state, every word dim (0.08 to 0.42)
      // 3. as it travels to the centre the words fill in one after another,
      //    the last one landing just as it arrives
      // 4. it holds at the centre (0.42 to 0.5)
      // 5. the dots turn lime and grow (0.5 to 0.88) while the paragraph
      //    keeps moving up and out of the top, leaving a solid lime screen
      tl.fromTo('.statement__text', { y: '62vh', opacity: 1 }, { y: 0, duration: 0.34, ease: 'power1.out' }, 0.08)
        .to(ws, { opacity: filled, duration: 0.03, stagger: { each: 0.29 / ws.length } }, 0.1)
        // as the dots turn lime and fill in, the paragraph carries on upward,
        // with the scroll, until it has left through the top of the screen
        .to('.statement__text', { y: '-68vh', duration: 0.38, ease: 'none' }, 0.5)
        // keep the timeline one unit long so its positions match the scroll
        // progress used above
        .set({}, {}, 1);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="statement" id="about" data-theme="dark" ref={root} aria-label="What we do">
      <div className="sticky">
        <p className="statement__text container">
          <span>
            {words.map(([t, hl], i) =>
              hl === null ? t : (
                <span key={i} className={`w${hl ? ' hl' : ''}`}>{t}</span>
              ),
            )}
          </span>
        </p>
      </div>
    </section>
  );
}
