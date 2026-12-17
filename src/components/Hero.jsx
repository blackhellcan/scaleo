import { useLayoutEffect, useRef } from 'react';
import { gsap, ScrollTrigger, reduced } from '../lib/scroll.js';
import { progress } from '../field/progress.js';

const display = 'BEYOND GROWTH';
const DISPLAY_FONT = '"Plus Jakarta Sans"';
const DISPLAY_TRACKING = -0.02; // em, matches the CSS letter-spacing

const BLEED = 0.2; // share of the first and last letter that runs off-screen
const LINE_HEIGHT = 0.92; // matches the CSS line-height
const STACKED = '(max-width: 760px)'; // phones: one word per line

// Size the display so it runs past both screen edges, cutting 20% off the B
// on the left and the H on the right, and sit its letters exactly on the
// bottom edge of the hero. Measures letter shapes, not the text box.
// On phones the two words stack, BEYOND over GROWTH, each fitted on its own
// so both run edge to edge: BEYOND bleeds its B off the left, GROWTH its H
// off the right.
async function fitDisplay(el) {
  if (!el) return;
  try {
    await document.fonts?.load(`800 100px ${DISPLAY_FONT}`);
  } catch (e) {
    // fall through and measure with whatever font is ready
  }
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = `800 100px ${DISPLAY_FONT}`;
  const glyph = (ch) => {
    const g = ctx.measureText(ch);
    return g.actualBoundingBoxLeft + g.actualBoundingBoxRight;
  };
  const hasTracking = 'letterSpacing' in ctx;
  if (hasTracking) ctx.letterSpacing = `${DISPLAY_TRACKING * 100}px`;
  // ink of a run of text at 100px: where it starts and how wide it is
  const ink = (text) => {
    const m = ctx.measureText(text);
    // without canvas tracking, take the tightening between letters off by hand
    const right = m.actualBoundingBoxRight + (hasTracking ? 0 : DISPLAY_TRACKING * 100 * (text.length - 1));
    return { m, left: m.actualBoundingBoxLeft, width: right + m.actualBoundingBoxLeft };
  };

  const width = el.parentElement.clientWidth;
  const words = el.querySelectorAll('.hero__word');
  const stacked = window.matchMedia(STACKED).matches;
  let last; // the bottom line's measure and scale, for the vertical fit

  if (stacked) {
    const lines = display.split(' ');
    lines.forEach((text, i) => {
      const r = ink(text);
      // first line loses a slice of its first letter, last line of its last
      const cut = i === 0 ? BLEED * glyph(text[0]) : BLEED * glyph(text[text.length - 1]);
      const size = (100 * width) / (r.width - cut);
      const k = size / 100;
      const w = words[i];
      w.style.fontSize = `${size}px`;
      // pull the ink to the left edge; the first line goes a further slice past it
      w.style.marginLeft = `${(r.left - (i === 0 ? cut : 0)) * k}px`;
      last = { m: r.m, k };
    });
    el.style.fontSize = '';
    el.style.left = '0px';
  } else {
    words.forEach((w) => {
      w.style.fontSize = '';
      w.style.marginLeft = '';
    });
    const r = ink(display);
    const cut = BLEED * (glyph(display[0]) + glyph(display[display.length - 1]));
    const size = (100 * width) / (r.width - cut);
    const k = size / 100;
    el.style.fontSize = `${size}px`;
    // the first letter's ink starts a hair right of its origin; pull it to the
    // edge, then a further 20% of the B past it
    el.style.left = `${(r.left - BLEED * glyph(display[0])) * k}px`;
    last = { m: r.m, k };
  }

  // vertical: the line box centres the font's ascent + descent; drop the box
  // so the bottom of the capitals lands on the hero's bottom edge
  const { m, k } = last;
  const ascent = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
  const descent = m.fontBoundingBoxDescent ?? 0;
  const lineBox = LINE_HEIGHT * 100;
  const baseline = (lineBox - (ascent + descent)) / 2 + ascent;
  const belowInk = lineBox - baseline - m.actualBoundingBoxDescent;
  el.style.bottom = `${-belowInk * k}px`;
}

export default function Hero() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const el = root.current.querySelector('.hero__display');
    // refit whenever the hero's width changes: window resizes, and the
    // scrollbar appearing when the splash releases the page
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      // after fitting, re-measure the scroll exits: BEYOND GROWTH's fade ends
      // relative to its fitted height
      raf = requestAnimationFrame(() => fitDisplay(el).then(() => ScrollTrigger.refresh()));
    });
    ro.observe(root.current);

    const ctx = gsap.context(() => {
      if (reduced) return;

      // After the logo zooms through, the header slides down (CSS), then the
      // headline and buttons arrive together as one block, rising and fading
      // in, and the display line rises from below the bottom edge.
      const block = ['.hero__title', '.hero__lede', '.hero__actions'];
      gsap.set(block, { y: 48, opacity: 0 });
      gsap.set('.hero__display', { yPercent: 110 });

      const intro = () => {
        const tl = gsap.timeline({ delay: 0.25 }); // let the header lead
        tl.to(block, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0)
          .to('.hero__display', { yPercent: 0, duration: 1.2, ease: 'expo.out' }, 0.2)
          // only once everything is in place do the dots turn into arrows
          .to(progress, { intro: 1, duration: 1.4, ease: 'power2.inOut' });
      };
      window.addEventListener('scaleo:intro', intro, { once: true });


      // the headline block and BEYOND GROWTH leave together, as one move: both
      // hold almost still on screen, drifting up only 100px while fading from
      // 100% to 0 (each moves down by the scrolled distance minus 100px). The
      // fade runs over 100px plus 80% of BEYOND GROWTH's height of scroll. The
      // hero clips only its sides, so its lower edge never cuts the text
      const displayGap = () => {
        const d = root.current.querySelector('.hero__display');
        return d.offsetHeight + (parseFloat(d.style.bottom) || 0);
      };
      const exitLen = () => 100 + Math.max(40, 0.8 * displayGap());
      gsap.to(['.hero__content', '.hero__display'], {
        y: () => exitLen() - 100,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${exitLen()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // the next section overlaps the hero so it reaches the top of the screen
      // (and pins its paragraph) the moment this exit ends, with no empty
      // stretch of scroll between them. Set before each measure.
      const setOverlap = () =>
        document.documentElement.style.setProperty('--hero-overlap', `${root.current.offsetHeight - exitLen()}px`);
      setOverlap();
      ScrollTrigger.addEventListener('refreshInit', setOverlap);
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', setOverlap);
        document.documentElement.style.removeProperty('--hero-overlap');
      };
    }, root);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, []);

  return (
    <section className="hero" id="top" data-theme="light" ref={root}>
      <div className="hero__content container">
        <h1 className="hero__title">
          <span className="line"><span>Most agencies stop at clicks.</span></span>{' '}
          <span className="line"><span>We go Beyond them.</span></span>
        </h1>
        <p className="hero__lede">Websites, ads and growth systems for small and medium businesses. Built to win customers, not compliments.</p>
        <div className="hero__actions">
          <a className="btn btn--green" href="#fit" data-modal="fit">Check your fit</a>
          <a className="arrow-link" href={`${import.meta.env.BASE_URL}case-studies/`}>
            See the work
          </a>
        </div>
      </div>
      <p className="hero__display" aria-hidden="true">
        {display.split(' ').map((word, w) => (
          <span className="hero__word" key={w}>
            {w > 0 && ' '}
            {word.split('').map((c, i) => (
              <span className="ch" key={i}>{c}</span>
            ))}
          </span>
        ))}
      </p>
    </section>
  );
}
