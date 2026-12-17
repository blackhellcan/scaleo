import { stagePages, servicePages, url, BASE } from '../site.js';
import { Shell, Hero, Head, Guides, Audit, AuditButton, CallLink } from './parts.jsx';

// One service: what it is, what is included, the guides behind it, and the
// other services in the same stage.
export default function ServicePage({ pageKey }) {
  const v = servicePages[pageKey];
  const stage = stagePages[v.stage];
  const siblings = stage.services.filter((s) => s !== pageKey).map((s) => servicePages[s]);
  return (
    <Shell>
      <Hero
        crumbs={[['Home', BASE], ['Services', `${BASE}#services`], [stage.name, url(stage.path)], [v.name]]}
        name={v.name}
        size="lg"
        promise={v.short}
        lede={v.lede}
      >
        <AuditButton service={v} />
        <CallLink />
      </Hero>

      <section className="svc-includes" data-theme="dark" aria-labelledby="svc-includes-title">
        <div className="container">
          <Head id="svc-includes-title" title="What you actually get." intro={`Part of ${stage.name}. ${stage.promise}`} />
          <ol className="svc-includes__grid">
            {v.includes.map(([title, copy]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Guides
        guides={v.guides}
        title={`How we think about ${v.name.replace(/ \(.*\)/, '')}.`}
        intro="The guides we wrote on it. Read them, use them, and call us when you would rather we did it."
        all={url('insights/')}
      />
      <nav className="svc-siblings" data-theme="light" aria-label={`More in ${stage.name}`}>
        <div className="container">
          <h2>More in <a href={url(stage.path)}>{stage.name}</a></h2>
          <ul>
            {siblings.map((s) => (
              <li key={s.slug}>
                <a href={url(s.path)}>
                  <span className="svc-siblings__name">{s.name}</span>
                  <span className="svc-siblings__short">{s.short}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <Audit service={v} stage={v.stage} />
    </Shell>
  );
}
