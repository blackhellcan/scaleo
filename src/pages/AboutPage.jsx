import { about, stagePages, stageOrder, url, BASE } from '../site.js';
import { contact } from '../content.js';
import { asset } from '../lib/asset.js';
import { Shell, Hero, Head, Statement, Audit, AuditButton } from './parts.jsx';

// About: who Scaleo is, how the team works, the people, open roles and where
// to find the office. Facts come from scaleo.digital (careers page and the
// reviewer notes on its guides).
const WAYS = [
  { title: 'Every task moves a number', copy: 'Leads, sales, cost per lead or retention. If it does not move one of them, we do not do it.' },
  { title: 'One team, the whole journey', copy: 'Websites, ads, SEO, AI search, CRM and automation under one roof, so nothing gets lost between agencies.' },
  { title: 'Director-led', copy: 'You work with the people who run the place, not a junior who reports to someone who reports to them.' },
  { title: 'Straight answers', copy: 'If we are not the right fit, or your budget is too small to work, we will tell you before you spend it.' },
];

export default function AboutPage() {
  return (
    <Shell>
      <Hero crumbs={[['Home', BASE], ['About']]} name={['Less noise.', 'More numbers.']} size="md" lede="Scaleo Digital is a growth marketing agency in Mira Road, Mumbai. We build websites, run campaigns and set up the systems that help startups and growing businesses grow.">
        <AuditButton />
        <a className="arrow-link" href="#people">Meet the team</a>
      </Hero>

      <Statement
        label="What we believe"
        parts={[
          ['Most agencies sell activity: posts, reports, ', 0], ['busy work', 1],
          ['. We sell outcomes you can count: ', 0], ['enquiries', 1], [', ', 0], ['sales', 1], [' and ', 0], ['customers who stay', 1], ['.', 0],
        ]}
      />

      <section className="svc-list" data-theme="light" aria-labelledby="about-stages-title">
        <div className="container">
          <Head id="about-stages-title" title="Three stages. Wherever you are." intro="Starting out, scaling up or tightening the machine: there is a stage for that, and we know which one you are in." />
          <ul className="svc-rows">
            {stageOrder.map((k) => {
              const s = stagePages[k];
              return (
                <li className="svc-row" key={k}>
                  <h3><a href={url(s.path)}>{s.name}</a></h3>
                  <p>{s.promise} {s.lede}</p>
                  <a className="arrow-link" href={url(s.path)} aria-hidden="true" tabIndex={-1}>Explore</a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="svc-principles" data-theme="dark" aria-labelledby="about-ways-title">
        <div className="container">
          <Head id="about-ways-title" title="How we work." intro="A small team, close to the work and allergic to vanity metrics." />
          <ul className="svc-principles__grid svc-principles__grid--4">
            {WAYS.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="svc-people" id="people" data-theme="light" aria-labelledby="about-people-title">
        <div className="container">
          <Head id="about-people-title" title="The people you’ll actually talk to." intro="No hand-offs to someone you have never met." />
          <ul className="svc-people__grid">
            {about.people.map((p) => (
              <li key={p.name}>
                <div className="svc-people__photo">
                  <img src={asset(p.photo)} alt={`${p.name}, ${p.role} at Scaleo Digital`} loading="lazy" />
                </div>
                <h3>{p.name}</h3>
                <p className="svc-people__role">{p.role}</p>
                <p className="svc-people__bio">{p.bio}</p>
                <a className="arrow-link" href={p.linkedin}>LinkedIn<span className="sr-only">: {p.name}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="svc-roles" data-theme="dark" aria-labelledby="about-roles-title">
        <div className="container">
          <Head id="about-roles-title" title="Like clear goals? Join us." intro="We hire people who like work they can measure. Each role has its own page with the details, pay and an apply button." />
          <ul className="svc-roles__list">
            {about.roles.map((r) => (
              <li key={r.href}>
                <a href={r.href}>
                  <span className="svc-roles__title">{r.title}</span>
                  <span className="svc-roles__meta">{r.meta}</span>
                </a>
              </li>
            ))}
          </ul>
          <a className="arrow-link svc-guides__all" href="https://scaleo.digital/careers/">All roles and how hiring works</a>
        </div>
      </section>

      <section className="svc-office" data-theme="light" aria-labelledby="about-office-title">
        <div className="container">
          <Head id="about-office-title" title="Come say hello." />
          <dl className="svc-office__grid">
            <div>
              <dt>Office</dt>
              <dd>{contact.office}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>{p}</a>)}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd><a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`}>{contact.whatsapp}</a></dd>
            </div>
          </dl>
        </div>
      </section>
      <Audit title="Ready when you are." />
    </Shell>
  );
}
