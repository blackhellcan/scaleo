import { useEffect, useLayoutEffect, useRef } from 'react';
import { initScroll, gsap, reduced, ScrollTrigger } from '../lib/scroll.js';
import { EASE, T } from '../lib/motion.js';
import { arrivedUnderCover } from '../lib/cover.js';
import { BASE, url, stagePages, stageOrder } from '../site.js';
import Header from '../components/Header.jsx';
import { Footer } from '../components/Closing.jsx';
import Cover from '../components/Cover.jsx';
import Modals from '../components/Modals.jsx';

// The frame every inner page shares: header, smooth scroll, footer and the
// page cover. The page title gets the one entrance; the rest simply reads.
export function Shell({ children }) {
  const root = useRef(null);

  useEffect(() => {
    initScroll();
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (location.hash) {
      const t = document.querySelector(location.hash);
      t && setTimeout(() => t.scrollIntoView(), 50);
    }
  }, []);

  useLayoutEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      const d = arrivedUnderCover ? 0.55 : 0.1; // under the cover, rise as it lifts
      gsap.from('.svc-hero__name .line > span', { yPercent: 110, duration: T.chor, ease: EASE, delay: d, stagger: 0.08 });
      gsap.from('.svc-hero__body > *', { y: 24, opacity: 0, duration: T.reveal, ease: EASE, stagger: 0.08, delay: d + 0.25 });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header home={BASE} />
      <main id="main" className="svc" ref={root}>
        {children}
      </main>
      <Footer />
      <Cover />
      <Modals />
    </>
  );
}

// page hero: breadcrumb, the name at display size, promise, lede and actions
export function Hero({ crumbs, name, size = 'xl', promise, lede, children }) {
  const lines = Array.isArray(name) ? name : [name];
  return (
    <section className="svc-hero" data-theme="light" aria-labelledby="svc-title">
      <div className="container">
        <nav className="svc-hero__crumbs" aria-label="Breadcrumb">
          <ol>
            {crumbs.map(([label, href]) => (
              <li key={label}>{href ? <a href={href}>{label}</a> : <span aria-current="page">{label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1 className={`svc-hero__name svc-hero__name--${size}`} id="svc-title">
          {lines.map((l, i) => (
            <span className="line" key={i}><span>{l}</span></span>
          ))}
        </h1>
        <div className="svc-hero__body">
          {promise ? <p className="svc-hero__promise">{promise}</p> : <span />}
          <div>
            <p className="svc-hero__lede">{lede}</p>
            <div className="svc-hero__actions">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Head({ id, title, intro }) {
  return (
    <div className="svc-head">
      <h2 id={id}>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}

// white words over 60%, the home page's statement rule
export function Statement({ parts, label }) {
  return (
    <section className="svc-statement" data-theme="dark" aria-label={label}>
      <p className="container">{parts.map(([t, hl], i) => (hl ? <em key={i}>{t}</em> : t))}</p>
    </section>
  );
}

export function Guides({ guides, title = 'Don’t take our word for it. Read the playbook.', intro = 'We publish how we do it. Free, practical and written for businesses that would rather know than guess.', all = 'https://scaleo.digital/blog/', allLabel = 'All growth guides' }) {
  return (
    <section className="svc-guides" data-theme="light" aria-labelledby="svc-guides-title">
      <div className="container">
        <Head id="svc-guides-title" title={title} intro={intro} />
        <ul className="svc-cards">
          {guides.map((g) => (
            <li key={g.href}>
              <ArticleCard a={g} />
            </li>
          ))}
        </ul>
        <a className="arrow-link svc-guides__all" href={all}>{allLabel}</a>
      </div>
    </section>
  );
}

export function ArticleCard({ a }) {
  return (
    <a className="svc-card" href={a.href}>
      <span className="svc-card__media">
        <img src={a.img} alt={a.alt} loading="lazy" width="640" height="400" />
      </span>
      <span className="svc-card__topic">{a.topicName}</span>
      <span className="svc-card__title">{a.title}</span>
      <span className="svc-card__meta">{a.read}</span>
    </a>
  );
}

// the audit button: named for the service where there is one
export function AuditButton({ service, stage, className = 'btn btn--green' }) {
  return (
    <a className={className} href="#audit" data-modal="audit" data-service={service?.slug} data-stage={stage}>
      {service ? `Request a ${service.audit}` : 'Request an audit'}
    </a>
  );
}

export function CallLink() {
  return (
    <a className="arrow-link" href="#contact" data-modal="call">Book a call</a>
  );
}

const AUDIT_TITLES = {
  ignite: 'Not sure your website is pulling its weight?',
  grow: 'Not sure where your budget is leaking?',
  beyond: 'Not sure what your setup is missing?',
};

export function Audit({ title, service, stage }) {
  title = title || AUDIT_TITLES[stage] || 'Not sure where your budget is leaking?';
  return (
    <section className="svc-audit" id="audit" data-theme="lime" aria-labelledby="svc-audit-title">
      <div className="container">
        <h2 id="svc-audit-title">{title}</h2>
        <p>
          {service
            ? `Request a ${service.audit}. We look at what you have today, then show you what to fix first.`
            : 'Request an audit. We review your website, ads and tracking, then show you what to fix first.'}
        </p>
        <div className="svc-audit__actions">
          <AuditButton service={service} stage={stage} className="btn btn--ink" />
          <CallLink />
        </div>
      </div>
    </section>
  );
}

// links to the stages other than `current`
export function StageNav({ current, label = 'Other stages' }) {
  const i = stageOrder.indexOf(current);
  return (
    <nav className="svc-next" data-theme="light" aria-label={label}>
      <div className="container">
        {stageOrder
          .filter((k) => k !== current)
          .map((k) => {
            const s = stagePages[k];
            const when = i < 0 ? 'Stage' : stageOrder.indexOf(k) < i ? `Before ${stagePages[current].name}` : `After ${stagePages[current].name}`;
            return (
              <a key={k} href={url(s.path)} className="svc-next__link">
                <span className="svc-next__when">{when}</span>
                <span className="svc-next__name">{s.name}</span>
                <span className="svc-next__promise">{s.promise}</span>
              </a>
            );
          })}
      </div>
    </nav>
  );
}
