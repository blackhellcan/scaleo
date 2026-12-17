import { caseStudies, stagePages, BASE } from '../site.js';
import { Shell, Hero, Head, Audit, AuditButton } from './parts.jsx';

// DUMMY CONTENT: every case study here is a placeholder until real ones are in
export default function CasesPage() {
  return (
    <Shell>
      <Hero crumbs={[['Home', BASE], ['Case studies']]} name="Proof beats promises." size="md" lede="Different businesses, different stages, same question at the end of every project: did the numbers move?">
        <AuditButton />
        <a className="arrow-link" href="#work">See the work</a>
      </Hero>

      <section className="svc-cases" id="work" data-theme="light" aria-label="Case studies">
        <div className="container">
          <ul className="svc-cases__list">
            {caseStudies.map((c) => {
              const [big, ...rest] = c.result.split(' ');
              return (
                <li className="svc-case" key={c.client}>
                  <div className="svc-case__media">
                    <img src={c.src} alt={c.alt} loading="lazy" />
                  </div>
                  <div className="svc-case__body">
                    <p className="svc-case__meta">
                      {c.client} <span>{c.industry}</span>
                    </p>
                    <p className="svc-case__big">
                      <b>{big}</b> {rest.join(' ')}
                    </p>
                    <p className="svc-case__summary">{c.summary}</p>
                    <ul className="svc-case__tags" aria-label="Services">
                      <li>{stagePages[c.stage].name}</li>
                      {c.services.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="svc-more" data-theme="dark" aria-labelledby="svc-more-title">
        <div className="container">
          <Head id="svc-more-title" title="Don’t see your industry?" intro="Tell us what you sell and who buys it. If we can’t help, we’ll say so and save us both the meeting." />
          <a className="btn btn--green" href="#contact" data-modal="contact">Let’s talk</a>
        </div>
      </section>
      <Audit title="Want to be the next one on this page?" />
    </Shell>
  );
}
