import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { nav, serviceGroups, menuCases, menuInsights } from '../content.js';
import { scroll } from '../lib/scroll.js';
import { snap } from '../lib/motion.js';
import { asset } from '../lib/asset.js';

const page = (p) => `${import.meta.env.BASE_URL}${p}`;

// Hides on scroll down, slides back on scroll up, and swaps to the dark logo
// whenever the section underneath it is dark. "Menu" opens a push-down drawer:
// the whole site slides down by the drawer's height to reveal the links.
// `home` is the home page's URL on inner pages: links then go back to its
// sections instead of travelling within the current page.
export default function Header({ home = '' }) {
  const ref = useRef(null);
  const drawer = useRef(null);
  const button = useRef(null);
  const [hidden, setHidden] = useState(false);
  const [theme, setTheme] = useState('light');
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState(0); // which menu item's panel is showing
  // the dark bar follows the menu directly; on close it fades out in step
  // with the drawer (styles.css), so there is no timed hand-over to wait for
  const drawerShown = open;

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const d = y - last;
      if (Math.abs(d) > 4) {
        setHidden(d > 0 && y > 120);
        last = y;
      }
      setSolid(y > 120);
      const probe = 44;
      const sections = document.querySelectorAll('[data-theme]');
      let t = 'light';
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) t = s.dataset.theme;
      }
      setTheme(t);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // the page is pushed down by exactly the drawer's height
  useLayoutEffect(() => {
    const el = drawer.current;
    const set = () => document.documentElement.style.setProperty('--drawer-h', `${el.offsetHeight}px`);
    const ro = new ResizeObserver(set);
    ro.observe(el);
    set();
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    // a closing flag lets the header's colour wait for the push-back (styles.css)
    if (!open && html.classList.contains('menu-open')) {
      html.classList.add('menu-closing');
      setTimeout(() => html.classList.remove('menu-closing'), 850);
    }
    html.classList.toggle('menu-open', open);
    if (scroll.lenis) open ? scroll.lenis.stop() : scroll.lenis.start();
    if (!open) return;
    setActive(0); // every opening starts on Services
    // focus moves into the drawer, Escape closes it and gives focus back
    const first = drawer.current.querySelector('a');
    const t = setTimeout(() => first && first.focus({ preventScroll: true }), 550); // once the drawer has come down
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current && button.current.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (e, href) => {
    setOpen(false);
    // inner pages and links to other pages: the browser (and the cover) take over
    if (home || !href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    // let the page settle back into place before travelling
    setTimeout(() => {
      if (scroll.lenis) scroll.lenis.scrollTo(target, { duration: 1.4, easing: snap });
      else target.scrollIntoView({ behavior: 'smooth' });
    }, 780); // after the dim lifts and the page is back in place
  };

  const shown = drawerShown ? 'dark' : theme;

  return (
    <>
      <div id="site-menu" ref={drawer} className="drawer" inert={!open} data-lenis-prevent>
        <div className="drawer__inner container">
          <nav className="drawer__nav" aria-label="Main">
            {nav.map((n, i) => (
              <a
                key={n.label}
                href={n.page ? page(n.page) : home + n.href}
                className={i === active ? 'is-active' : undefined}
                style={{ '--i': i }}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={(e) => go(e, n.page ? null : n.href)}
              >
                {n.label}
              </a>
            ))}
          </nav>
          {/* one panel per menu item, stacked in the same space so the
              drawer never changes height as they swap */}
          <div className="drawer__panels">
            <div className="drawer__panel drawer__panel--services" data-on={active === 0 || undefined} aria-hidden={active !== 0}>
              {serviceGroups.map((g, i) => (
                <div className="drawer__group" key={g.name} style={{ '--i': i }}>
                  <h2 className="drawer__stage">
                    <a href={page(g.page)} tabIndex={active === 0 ? 0 : -1} onClick={() => setOpen(false)}>{g.name}</a>
                  </h2>
                  <ul>
                    {g.items.map(([label, slug]) => (
                      <li key={slug}>
                        <a href={page(`services/${slug}/`)} tabIndex={active === 0 ? 0 : -1} onClick={() => setOpen(false)}>
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="drawer__panel drawer__panel--work" data-on={active === 1 || undefined} aria-hidden={active !== 1}>
              <div className="drawer__cases">
                {menuCases.map((c) => (
                  <a key={c.src} className="drawer__case" href={page('case-studies/')} tabIndex={active === 1 ? 0 : -1} onClick={() => setOpen(false)}>
                    <span className="drawer__case-media">
                      <img src={c.src} alt="" loading="lazy" />
                    </span>
                    <span className="drawer__list-title">{c.client}</span>
                    <span className="drawer__list-meta">{c.result}</span>
                  </a>
                ))}
              </div>
              <a className="drawer__more" href={page('case-studies/')} tabIndex={active === 1 ? 0 : -1} onClick={() => setOpen(false)}>
                View more
              </a>
            </div>
            <div className="drawer__panel drawer__panel--insights" data-on={active === 2 || undefined} aria-hidden={active !== 2}>
              <ul className="drawer__list">
                {menuInsights.map((a) => (
                  <li key={a.title}>
                    <span className="drawer__list-title">{a.title}</span>
                    <span className="drawer__list-meta">{a.meta}</span>
                  </li>
                ))}
              </ul>
              <a className="drawer__more" href={page('insights/')} tabIndex={active === 2 ? 0 : -1} onClick={() => setOpen(false)}>
                View more
              </a>
            </div>
            <div className="drawer__panel drawer__panel--about" data-on={active === 3 || undefined} aria-hidden={active !== 3}>
              <p className="drawer__about">
                Scaleo is a growth marketing team for small and medium businesses. We build your website, run your ads
                and set up the systems that turn visitors into customers, then keep tuning what works until the numbers
                show it.
              </p>
              <a className="btn btn--green drawer__cta" href={page('about/')} tabIndex={active === 3 ? 0 : -1} onClick={() => setOpen(false)}>
                Know more
              </a>
            </div>
          </div>
        </div>
      </div>
      <button className="drawer-scrim" aria-hidden="true" tabIndex={-1} onClick={() => setOpen(false)} />

      <header
        ref={ref}
        className={`header header--${shown}${hidden && !drawerShown ? ' is-hidden' : ''}${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}${drawerShown ? ' is-drawer' : ''}`}
      >
        <div className="header__inner container">
          <a href={home || '#top'} className="header__logo" onClick={(e) => go(e, '#top')} aria-label={home ? 'Scaleo Digital home' : 'Scaleo Digital, back to top'}>
            <img src={asset('assets/logo-full.svg')} alt="" width="121" height="30" className="logo-light" />
            <img src={asset('assets/logo-dark.svg')} alt="" width="121" height="30" className="logo-dark" />
            <img src={asset('assets/logo-lime.svg')} alt="" width="121" height="30" className="logo-lime" />
          </a>
          <button
            ref={button}
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="menu-btn__label">
              <span className="menu-btn__word" aria-hidden={open}>Menu</span>
              <span className="menu-btn__word" aria-hidden={!open}>Close</span>
            </span>
            <span className="menu-btn__icon" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>
    </>
  );
}
