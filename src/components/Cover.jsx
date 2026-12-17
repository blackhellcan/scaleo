import { useEffect, useRef } from 'react';
import { gsap, reduced, scroll } from '../lib/scroll.js';
import { arrivedUnderCover, markCover } from '../lib/cover.js';
import { LOGO_PATHS as P, LOGO_VIEW as V } from './logoPaths.js';

const GREEN = '#60DD3B'; // the logo's own green, used only inside the logo
const LETTERS = ['S', 'c', 'a', 'l', 'e', 'oRing'];

// a link that opens another page of this site (not the same page, not a new tab)
function pageLink(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = e.target.closest('a[href]');
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  if (url.pathname === location.pathname) return null; // same page: a hash jump
  return url;
}

/*
  Leaving: the dark cover slides up from the bottom while the wordmark types
  in, the green corner mark pops last, and the browser moves to the next page.
  Arriving: the next page opens with the cover still up and the logo showing;
  after a beat the cover lifts off the top, revealing the page underneath.
*/
export default function Cover() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    const q = (s) => el.querySelectorAll(s);
    const letters = q('.cv-l');
    const mark = q('.cv-mark');
    let busy = false;

    const hide = () => {
      gsap.set(el, { yPercent: 100, visibility: 'hidden' });
      document.documentElement.classList.remove('cover-in');
    };

    // arriving: start covered with the logo complete, then lift away
    if (arrivedUnderCover && !reduced) {
      gsap.set(el, { yPercent: 0, visibility: 'visible' });
      scroll.lenis?.stop();
      gsap
        .timeline({ delay: 0.15, onComplete: () => { hide(); scroll.lenis?.start(); } })
        .to(q('.cv-logo'), { y: -40, opacity: 0, duration: 0.45, ease: 'power2.in' }, 0)
        .to(el, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, 0.15)
        .set(el, { visibility: 'hidden' });
      document.documentElement.classList.remove('cover-in');
    } else {
      hide();
    }

    const onClick = (e) => {
      const url = pageLink(e);
      if (!url) return;
      e.preventDefault();
      if (busy) return;
      busy = true;
      markCover();
      if (reduced) {
        location.href = url.href;
        return;
      }
      scroll.lenis?.stop();
      gsap.set(q('.cv-logo'), { y: 0, opacity: 1 });
      gsap.set(letters, { yPercent: 60, opacity: 0 });
      gsap.set(mark, { scale: 0, transformOrigin: '0% 100%' });
      gsap
        .timeline({ onComplete: () => (location.href = url.href) })
        .set(el, { yPercent: 100, visibility: 'visible' })
        .to(el, { yPercent: 0, duration: 0.8, ease: 'power4.inOut' }, 0)
        .to(letters, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'expo.out' }, 0.35)
        .to(mark, { scale: 1, duration: 0.5, ease: 'back.out(2.4)' }, 0.75)
        .to({}, { duration: 0.2 }); // a beat on the finished logo before the page goes
    };

    // coming back with the browser's back button restores the page as it was
    // left (cover up), so drop it again
    const onShow = (e) => {
      if (!e.persisted) return;
      busy = false;
      gsap.killTweensOf(el);
      hide();
      scroll.lenis?.start();
    };

    document.addEventListener('click', onClick);
    window.addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  return (
    <div className="cover" ref={root} aria-hidden="true">
      <svg className="cv-logo" viewBox={`0 0 ${V.w} ${V.h}`} xmlns="http://www.w3.org/2000/svg">
        {LETTERS.map((k) => (
          <path key={k} className="cv-l" d={P[k]} fill="#fff" fillRule="evenodd" clipRule="evenodd" />
        ))}
        <path className="cv-mark" d={P.oArrow} fill={GREEN} fillRule="evenodd" clipRule="evenodd" />
      </svg>
    </div>
  );
}
