import { useEffect, useRef } from 'react';
import { gsap, reduced } from '../lib/scroll.js';
import { progress } from '../field/progress.js';
import { LOGO_PATHS as P, LOGO_VIEW as V } from './logoPaths.js';

const GREEN = '#60DD3B';
// the "o": ring centre and radii, from the logo's own geometry
const O = { x: 1257.69, y: 216.691, outer: 128, inner: 94 };
const RING_R = (O.outer + O.inner) / 2;
const RING_W = O.outer - O.inner;
// the zoom aims at the logo's exact centre, which sits in the open counter of the "a"
const CENTRE = { x: V.w / 2, y: V.h / 2 };
const KICK = 1.75; // when the e strikes the ball
const ZOOM_AT = 2.95; // when the zoom-through starts: after a short hold on the finished logo
const ZOOM = 1.2; // seconds for the zoom-through
const ZOOM_SCALE = 60; // far enough that every stroke has passed beyond the screen edges

// on-screen width of the wordmark: the same size the GIF logo had
const markWidth = () => Math.min(202, Math.max(108, window.innerWidth * 0.14));

/*
  The splash logo is drawn and animated as vector, never as pixels:
  1. On solid white, S-c-a-l-e pop in one after another while the word settles
     back to its final size.
  2. The "o" is born beside the e as a green ball in a black ring, overshoots,
     then settles.
  3. The e winds back and kicks the ball: it flies up into the top-right
     corner and shrinks away there as the green corner mark fades in, and the
     e springs back upright, leaving the finished logo.
  4. The camera zooms into the centre of the logo until it has passed beyond
     every edge, while the white falls away to the dotted ground. Zooming changes the SVG's viewBox,
     so the browser redraws the vector at every size and it stays sharp.
  5. The scroll lock releases: the header slides down, then the hero follows
     (Hero.jsx listens for `scaleo:intro`).
*/
// `skip`: the page was reached under the page cover, so the intro is not replayed
export default function Splash({ onDone, skip = false }) {
  const root = useRef(null);
  const svg = useRef(null);

  useEffect(() => {
    const el = root.current;
    const art = svg.current;

    // the field stays as dots through the zoom; Hero.jsx turns them into
    // arrows once its own entrance has finished
    const finish = () => {
      el.style.display = 'none';
      art.style.display = 'none';
      onDone && onDone();
      window.dispatchEvent(new Event('scaleo:intro'));
    };

    if (reduced) {
      progress.intro = 1;
      finish();
      return;
    }
    // under the page cover: no intro; the hero enters as the cover lifts off
    // (after every component has mounted and is listening for scaleo:intro)
    if (skip) {
      progress.intro = 1;
      el.style.display = 'none';
      art.style.display = 'none';
      const t = setTimeout(finish, 450);
      return () => clearTimeout(t);
    }

    // camera: `s` is the zoom factor; the viewBox is fitted to the screen each frame
    const cam = { s: 1 };
    const frame = () => {
      const W = window.innerWidth;
      const H = window.innerHeight;
      const vw = (V.w * W) / markWidth() / cam.s;
      const vh = (vw * H) / W;
      art.setAttribute('viewBox', `${CENTRE.x - vw / 2} ${CENTRE.y - vh / 2} ${vw} ${vh}`);
    };
    frame();
    window.addEventListener('resize', frame);

    const q = (s) => art.querySelectorAll(s);
    const letters = q('.sl-letter');
    gsap.set(letters, { scale: 0.25, opacity: 0, transformOrigin: '0% 100%' });
    gsap.set(q('.sl-word'), { scale: 1.45, transformOrigin: '0% 100%' });
    // the "o" is born small at the e's baseline and grows out to the right
    gsap.set(q('.sl-o'), { scale: 0, transformOrigin: '0% 100%' });
    gsap.set(q('.sl-ball'), { transformOrigin: '50% 50%' });
    gsap.set(q('.sl-open, .sl-arrow'), { opacity: 0 });
    // the "e" swings about a point near its foot, like a leg
    gsap.set(q('.sl-kick'), { transformOrigin: '55% 95%' });

    const tl = gsap.timeline({ delay: 0.25, onComplete: finish });
    tl
      // 1. the word types itself in while settling back to size
      .to(q('.sl-word'), { scale: 1, duration: 1.3, ease: 'expo.out' }, 0)
      .to(letters, { scale: 1, opacity: 1, duration: 0.45, stagger: 0.12, ease: 'back.out(1.7)' }, 0)
      // 2. the "o" lands as a ball beside the e, overshoots and settles
      .to(q('.sl-o'), { scale: 1, duration: 0.75, ease: 'back.out(2.2)' }, 0.62)
      // 3. the kick: the e winds back, then snaps forward into the ball
      .to(q('.sl-kick'), { rotation: 11, duration: 0.3, ease: 'power2.out' }, KICK - 0.3)
      .to(q('.sl-kick'), { rotation: -18, x: 10, duration: 0.1, ease: 'power3.in' }, KICK)
      // ...the ball is launched up into the corner and shrinks away there,
      // the ring opens and the green corner mark fades in where it landed
      .set(q('.sl-open'), { opacity: 1 }, KICK + 0.1)
      .set(q('.sl-full'), { opacity: 0 }, KICK + 0.1)
      .to(q('.sl-ball'), { x: 74, y: -74, duration: 0.55, ease: 'power3.out' }, KICK + 0.1)
      .to(q('.sl-ball'), { scale: 0, duration: 0.55, ease: 'power2.in' }, KICK + 0.1)
      .to(q('.sl-arrow'), { opacity: 1, duration: 0.4, ease: 'power1.out' }, KICK + 0.12)
      // ...and the e springs back upright
      .to(q('.sl-kick'), { rotation: 0, x: 0, duration: 0.6, ease: 'back.out(1.6)' }, KICK + 0.12)
      // a short hold on the finished logo, then
      // 4. zoom through the centre of the logo while the white falls away
      .to(cam, { s: ZOOM_SCALE, duration: ZOOM, ease: 'expo.in', onUpdate: frame }, ZOOM_AT)
      .to(el, { opacity: 0, duration: ZOOM * 0.55, ease: 'power1.in' }, ZOOM_AT + ZOOM * 0.45)
      .to(art, { opacity: 0, duration: ZOOM * 0.25, ease: 'power1.in' }, ZOOM_AT + ZOOM * 0.75);
    if (import.meta.env.DEV) window.__splash = tl; // lets the sequence be paused and scrubbed while developing

    return () => {
      tl.kill();
      window.removeEventListener('resize', frame);
    };
  }, [onDone, skip]);

  return (
    <>
      <div className="splash" ref={root} />
      <svg
        className="splash__logo"
        ref={svg}
        role="img"
        aria-label="Scaleo"
        preserveAspectRatio="xMidYMid meet"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="sl-word">
          {['S', 'c', 'a', 'l'].map((k) => (
            <path key={k} className="sl-letter" d={P[k]} fill="#000" fillRule="evenodd" clipRule="evenodd" />
          ))}
          {/* the e sits in its own group so it can swing and kick the ball */}
          <g className="sl-kick">
            <path className="sl-letter" d={P.e} fill="#000" fillRule="evenodd" clipRule="evenodd" />
          </g>
          {/* the "o" while it is a ball: a full ring with a green core */}
          <g className="sl-o">
            <circle className="sl-full" cx={O.x} cy={O.y} r={RING_R} fill="none" stroke="#000" strokeWidth={RING_W} />
            <circle className="sl-ball" cx={O.x} cy={O.y} r={O.inner + 1} fill={GREEN} />
          </g>
          {/* the finished "o": the open ring and its green corner mark */}
          <path className="sl-open" d={P.oRing} fill="#000" fillRule="evenodd" clipRule="evenodd" />
          <path className="sl-arrow" d={P.oArrow} fill={GREEN} fillRule="evenodd" clipRule="evenodd" />
        </g>
      </svg>
    </>
  );
}
