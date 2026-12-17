import { useMemo, useState } from 'react';
import { articles, topicStage, stagePages, stageOrder, BASE } from '../site.js';
import { Shell, Hero, ArticleCard, Audit } from './parts.jsx';
import { ScrollTrigger } from '../lib/scroll.js';

const STEP = 12;
const inStage = (a, stage) => stage === 'all' || topicStage[a.topic] === stage;
const stageCount = Object.fromEntries(['all', ...stageOrder].map((k) => [k, articles.filter((a) => inStage(a, k)).length]));

// Every guide from scaleo.digital/blog, filtered by stage and topic. The cards
// link to the articles on the blog. On wide screens the filters sit in a
// sticky side column; on phones they become two scrolling rows.
export default function InsightsPage() {
  const [stage, setStage] = useState('all');
  const [topic, setTopic] = useState('all');
  const [shown, setShown] = useState(STEP);

  const topics = useMemo(() => {
    const m = new Map();
    articles.forEach((a) => inStage(a, stage) && m.set(a.topic, a.topicName));
    return [...m];
  }, [stage]);

  const list = articles.filter((a) => inStage(a, stage) && (topic === 'all' || a.topic === topic));
  const [lead, ...rest] = list;
  const visible = rest.slice(0, shown);
  const left = rest.length - visible.length;
  const filtered = stage !== 'all' || topic !== 'all';
  const where = topic !== 'all' ? topics.find(([t]) => t === topic)?.[1] : stage !== 'all' ? stagePages[stage].name : null;

  const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
  const chooseStage = (k) => {
    setStage(k);
    setTopic('all');
    setShown(STEP);
    refresh();
  };
  const chooseTopic = (t) => {
    setTopic(t);
    setShown(STEP);
    refresh();
  };
  const key = `${stage}/${topic}`;

  return (
    <Shell>
      <Hero crumbs={[['Home', BASE], ['Insights']]} name="Steal our playbook." size="md" lede="Practical guides on websites, search, ads and growth systems. Written by the people who do the work, for Indian startups and growing businesses.">
        <a className="btn btn--green" href="#guides">Start reading</a>
        <a className="arrow-link" href="#audit" data-modal="audit">Or let us do it</a>
      </Hero>

      <section className="svc-insights" id="guides" data-theme="light" aria-label="Guides">
        <div className="container svc-insights__layout">
          <aside className="svc-insights__side" aria-label="Filter guides" data-lenis-prevent>
            <div className="svc-facet" role="group" aria-labelledby="facet-stage">
              <h2 className="svc-facet__label" id="facet-stage">Stage</h2>
              <div className="svc-facet__list">
                {['all', ...stageOrder].map((k) => (
                  <button key={k} type="button" aria-pressed={stage === k} onClick={() => chooseStage(k)}>
                    <span>{k === 'all' ? 'All guides' : stagePages[k].name}</span>
                    <span className="svc-facet__n">{stageCount[k]}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="svc-facet svc-facet--topics" role="group" aria-labelledby="facet-topic">
              <h2 className="svc-facet__label" id="facet-topic">Topic</h2>
              <div className="svc-facet__list">
                <button type="button" aria-pressed={topic === 'all'} onClick={() => chooseTopic('all')}>
                  <span>Every topic</span>
                </button>
                {topics.map(([t, name]) => (
                  <button key={t} type="button" aria-pressed={topic === t} onClick={() => chooseTopic(t)}>
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="svc-insights__main">
            <div className="svc-insights__bar">
              <p className="svc-insights__count" aria-live="polite">
                {list.length} guides{where ? ` in ${where}` : ''}
              </p>
              {filtered && (
                <button type="button" className="svc-insights__clear" onClick={() => chooseStage('all')}>
                  Clear filters
                </button>
              )}
            </div>

            {lead && (
              <a className="svc-lead" href={lead.href} key={`lead-${key}`}>
                <span className="svc-lead__media">
                  <img src={lead.img} alt={lead.alt} width="960" height="600" />
                </span>
                <span className="svc-lead__body">
                  <span className="svc-card__topic">{lead.topicName}</span>
                  <span className="svc-lead__title">{lead.title}</span>
                  {lead.excerpt && <span className="svc-lead__excerpt">{lead.excerpt}</span>}
                  <span className="svc-card__meta">{lead.read}</span>
                </span>
              </a>
            )}

            <ul className="svc-cards svc-insights__grid" key={key}>
              {visible.map((a, i) => (
                <li key={a.href} style={{ '--i': i % STEP }}>
                  <ArticleCard a={a} />
                </li>
              ))}
            </ul>

            {left > 0 && (
              <button
                type="button"
                className="btn btn--ink svc-insights__more"
                onClick={() => {
                  setShown((n) => n + STEP);
                  refresh();
                }}
              >
                Show more guides
                <span className="svc-insights__left">{left} left</span>
              </button>
            )}
          </div>
        </div>
      </section>
      <Audit title="Rather skip the reading?" />
    </Shell>
  );
}
