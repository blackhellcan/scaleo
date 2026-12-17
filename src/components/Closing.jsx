import { useLayoutEffect, useRef } from 'react';
import { gsap, reduced } from '../lib/scroll.js';
import { EASE, T } from '../lib/motion.js';
import { footerColumns } from '../content.js';
import { socials } from './Icons.jsx';
import { asset } from '../lib/asset.js';

/* Suggested closing run (pages 10 to 12):
   10. Secondary CTA: the arrow field comes back, dark, with the pointer focus
       from the hero. Bookends the story and invites the fit check.
   12. Footer: built from the footer frame in Figma. */

// the closing heading, word by word, with the colour of each word on green
const CTA_WORDS = [
  ['Done', 'ink'],
  ['guessing?', 'ink'],
  ['Let’s', 'ink'],
  ['plan', 'ink'],
  ['what’s', 'wh'],
  ['next.', 'wh'],
];

/*
  Closing CTA. The page turns green and "Done guessing? Let’s plan what’s next."
  falls into place in pieces: every letter is cut into three shards that fly
  in from all sides and lock together. A light sweeps across the finished
  line, then a white circle rises from the bottom, carries the line away and
  leaves the call to action on white.
*/
export function Cta() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const el = root.current;
    if (reduced) {
      el.classList.add('is-calm');
      return undefined;
    }
    const ctx = gsap.context(() => {
      const r = (a) => (Math.random() * 2 - 1) * a;
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: el,
          start: 'top 45%',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (s) => {
            el.dataset.theme = s.progress > 0.74 ? 'light' : 'lime';
          },
        },
      });
      tl.fromTo(
        '.cta__t .s',
        {
          x: () => r(window.innerWidth * 0.45),
          y: () => r(window.innerHeight * 0.6),
          rotation: () => r(140),
          scale: () => 0.4 + Math.random() * 1.4,
          opacity: 0,
        },
        { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out', stagger: { amount: 0.16, from: 'random' } },
        0
      )
        .fromTo('.cta__shine', { opacity: 0, '--sx': '130%' }, { opacity: 1, duration: 0.04 }, 0.47)
        .to('.cta__shine', { '--sx': '-30%', duration: 0.14 }, 0.47)
        .to('.cta__shine', { opacity: 0, duration: 0.04 }, 0.59)
        .fromTo('.cta__white', { clipPath: 'circle(0vmax at 50% 100%)' }, { clipPath: 'circle(150vmax at 50% 100%)', duration: 0.34, ease: 'power2.in' }, 0.6)
        .to('.cta__title', { yPercent: -120, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.66)
        .fromTo('.cta__end > *', { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 0.14, stagger: 0.03, ease: 'power3.out' }, 0.82);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="cta" id="fit" data-theme="lime" ref={root} aria-labelledby="cta-title">
      <div className="cta__stage">
        <div className="cta__white" aria-hidden="true" />
        <div className="cta__title">
          <h2 className="cta__t" id="cta-title">
            <span className="sr-only">Done guessing? Let’s plan what’s next.</span>
            <span aria-hidden="true">
              {CTA_WORDS.map(([w, tone], wi) => (
                <span className={`w ${tone}`} key={wi}>
                  {[...w].map((ch, ci) => (
                    <span className="c" key={ci}>
                      <span className="g">{ch}</span>
                      <span className="s s1">{ch}</span>
                      <span className="s s2">{ch}</span>
                      <span className="s s3">{ch}</span>
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </h2>
          {/* the same letters again, outlined, for the light that sweeps over them */}
          <p className="cta__t cta__shine" aria-hidden="true">
            {CTA_WORDS.map(([w], wi) => (
              <span className="w" key={wi}>
                {[...w].map((ch, ci) => (
                  <span className="c" key={ci}>
                    <span className="g">{ch}</span>
                  </span>
                ))}
              </span>
            ))}
          </p>
        </div>
        <div className="cta__end container">
          <p className="cta__copy">Five questions, two minutes. If we’re not the right partner, we’ll tell you straight and point you somewhere better.</p>
          <div className="cta__actions">
            <a className="btn btn--ink" href="#contact" data-modal="fit">Check your fit</a>
            <a className="arrow-link" href="#contact" data-modal="call">Book a call</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const root = useRef(null);
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer__title .line > span', {
        yPercent: 110,
        duration: T.mask,
        stagger: 0.08,
        ease: EASE,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });

      // the footer slides in over the last section (the FAQ at home, the
      // closing section on inner pages): while the footer rises, that section
      // is carried down by exactly the distance scrolled, so it holds still on
      // screen and dims as it is covered
      const last = document.querySelector('.faq') || document.querySelector('#main > :last-child');
      if (last && !reduced) {
        const cover = () => Math.min(root.current.offsetHeight, window.innerHeight, last.offsetHeight);
        const st = { trigger: root.current, start: 'top bottom', end: () => `+=${cover()}`, scrub: true, invalidateOnRefresh: true };
        gsap.fromTo(last, { y: 0 }, { y: cover, ease: 'none', scrollTrigger: st });
        const inner = last.querySelector('.faq__inner') || last.firstElementChild || last;
        gsap.fromTo(inner, { opacity: 1 }, { opacity: 0.25, ease: 'none', scrollTrigger: { ...st } });
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <footer className="footer" id="contact" data-theme="dark" ref={root}>
      <div className="container">
        <div className="footer__top">
          <div>
            <h2 className="footer__title">
              <span className="line"><span>Beyond growth.</span></span>
            </h2>
            <p className="footer__lead">Websites, ads and growth systems for startups and growing businesses. Practical marketing, progress you can measure and systems that last.</p>
            <ul className="footer__social" aria-label="Scaleo on social media">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href="#" aria-label={s.label}>{s.icon}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <nav className="footer__cols" aria-label="Footer">
          {footerColumns.map((c) => (
            <div key={c.title}>
              <h3>{c.page ? <a href={import.meta.env.BASE_URL + c.page}>{c.title}</a> : c.title}</h3>
              {c.promise && <p className="footer__promise">{c.promise}</p>}
              <ul>
                {c.links.map(([label, to]) => (
                  <li key={label}>
                    <a href={/^(https?:|#)/.test(to) ? to : import.meta.env.BASE_URL + to}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__base">
          <img src={asset('assets/logo-dark.svg')} alt="Scaleo Digital" width="222" height="56" className="footer__logo" />
          <p className="footer__legal">© 2026 Scaleo Digital · scaleo.digital</p>
        </div>
      </div>
    </footer>
  );
}
