import { stagePages, servicePages, stageGuides, url, BASE } from '../site.js';
import { Shell, Hero, Head, Statement, Guides, Audit, AuditButton, StageNav } from './parts.jsx';

// A stage overview (Ignite, Grow, Beyond growth): what the stage is for, the
// services inside it, how the work is run, guides, and the other stages.
export default function StagePage({ pageKey }) {
  const s = stagePages[pageKey];
  return (
    <Shell>
      <Hero crumbs={[['Home', BASE], ['Services', `${BASE}#services`], [s.name]]} name={s.name} promise={s.promise} lede={s.lede}>
        <AuditButton stage={pageKey} />
        <a className="arrow-link" href="#services">See the services</a>
      </Hero>

      <Statement parts={s.statement} label={`What ${s.name} is for`} />

      <section className="svc-list" id="services" data-theme="light" aria-labelledby="svc-list-title">
        <div className="container">
          <Head id="svc-list-title" title={s.listTitle} intro={s.listIntro} />
          <ul className="svc-rows">
            {s.services.map((slug) => {
              const v = servicePages[slug];
              return (
                <li className="svc-row" key={slug}>
                  <h3><a href={url(v.path)}>{v.name}</a></h3>
                  <p>{v.short}</p>
                  <a className="arrow-link" href={url(v.path)} aria-hidden="true" tabIndex={-1}>Explore</a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="svc-principles" data-theme="dark" aria-labelledby="svc-principles-title">
        <div className="container">
          <Head id="svc-principles-title" title={s.principlesTitle} intro={s.principlesIntro} />
          <ul className="svc-principles__grid">
            {s.principles.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Guides guides={stageGuides(pageKey)} all={url('insights/')} />
      <StageNav current={pageKey} />
      <Audit stage={pageKey} />
    </Shell>
  );
}
