import { useEffect, useMemo, useRef, useState } from 'react';
import { scroll } from '../lib/scroll.js';
import { submitForm } from '../lib/forms.js';
import { stagePages, servicePages, stageOrder, url } from '../site.js';
import { contact } from '../content.js';

/*
  One modal host for the whole site. Any link or button with data-modal opens
  a sheet from the right (full screen on phones):
    data-modal="fit"      the five-question fit check
    data-modal="enquiry"  basic details, with data-stage / data-service preselected
    data-modal="audit"    the same form, framed as an audit request
    data-modal="contact"  a simple contact form
    data-modal="call"     pick a day and a time for a call
  The href stays as a fallback for when scripts are off.
*/
export default function Modals() {
  const dialog = useRef(null);
  const [state, setState] = useState(null); // { kind, stage, service }

  useEffect(() => {
    const open = (detail) => setState({ ...detail, n: Date.now() });
    const onClick = (e) => {
      const el = e.target.closest('[data-modal]');
      if (!el || e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      open({ kind: el.dataset.modal, stage: el.dataset.stage, service: el.dataset.service });
    };
    const onEvent = (e) => open(e.detail);
    document.addEventListener('click', onClick);
    window.addEventListener('scaleo:modal', onEvent);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scaleo:modal', onEvent);
    };
  }, []);

  useEffect(() => {
    const d = dialog.current;
    if (state && !d.open) {
      d.showModal();
      scroll.lenis?.stop();
      document.documentElement.classList.add('modal-open');
    }
  }, [state]);

  const close = () => {
    const d = dialog.current;
    d.classList.add('is-closing');
    setTimeout(() => {
      d.classList.remove('is-closing');
      d.close();
    }, 320);
  };
  const onClose = () => {
    scroll.lenis?.start();
    document.documentElement.classList.remove('modal-open');
    setState(null);
  };
  // Escape: play the closing slide instead of vanishing
  const onCancel = (e) => {
    e.preventDefault();
    close();
  };
  const go = (kind, extra = {}) => setState((s) => ({ ...s, ...extra, kind, n: Date.now() }));

  const kind = state?.kind;
  return (
    <dialog
      ref={dialog}
      className="modal"
      onClose={onClose}
      onCancel={onCancel}
      onClick={(e) => e.target === dialog.current && close()}
      aria-labelledby="modal-title"
      data-lenis-prevent
    >
      <div className="modal__sheet">
        <button type="button" className="modal__close" onClick={close}>
          Close
        </button>
        {kind === 'fit' && <FitCheck key={state.n} go={go} close={close} />}
        {(kind === 'enquiry' || kind === 'audit') && <Enquiry key={state.n} audit={kind === 'audit'} stage={state.stage} service={state.service} close={close} />}
        {kind === 'contact' && <Contact key={state.n} close={close} />}
        {kind === 'call' && <Call key={state.n} close={close} />}
      </div>
    </dialog>
  );
}

// ---------- shared bits ----------
function Field({ label, name, type = 'text', required, autoComplete, placeholder, as }) {
  const Tag = as || 'input';
  return (
    <label className="input-field">
      <span className="field__label">
        {label}
        {!required && <span className="field__opt"> (optional)</span>}
      </span>
      <Tag className="field__input" name={name} type={as ? undefined : type} required={required} autoComplete={autoComplete} placeholder={placeholder} rows={as ? 4 : undefined} />
    </label>
  );
}

function useSubmit(kind, extra) {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus('sending');
    const data = { ...Object.fromEntries(new FormData(form)), ...(typeof extra === 'function' ? extra() : extra) };
    const res = await submitForm(kind, data).catch(() => ({ ok: false }));
    setStatus(res.ok ? 'sent' : 'error');
  };
  return [status, onSubmit];
}

function Sent({ title, copy, close }) {
  return (
    <div className="modal__done" role="status">
      <h2 id="modal-title" className="modal__title">{title}</h2>
      <p className="modal__lede">{copy}</p>
      <button type="button" className="btn btn--ink" onClick={close}>Back to the site</button>
    </div>
  );
}

function SubmitRow({ status, label }) {
  return (
    <div className="modal__submit">
      <button className="btn btn--green" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : label}
      </button>
      {status === 'error' && <p className="modal__error" role="alert">That didn’t go through. Try again, or email us at {contact.email}.</p>}
      <p className="modal__fine">We only use your details to reply. No spam, ever.</p>
    </div>
  );
}

// ---------- the fit check: five questions, then a straight answer ----------
// TO CONFIRM: questions, options and the budget bands
const QUESTIONS = [
  {
    q: 'Where is your business right now?',
    a: [
      ['Just getting started', { ignite: 2 }],
      ['Up and running, want more customers', { grow: 2 }],
      ['Growing, but held together with tape', { beyond: 2 }],
    ],
  },
  {
    q: 'How is your website doing?',
    a: [
      ['We don’t have one yet', { ignite: 3 }],
      ['We have one, but it brings in very little', { ignite: 1, grow: 1 }],
      ['It works. We need more people on it', { grow: 2 }],
      ['It gets traffic, but too few turn into customers', { beyond: 2 }],
    ],
  },
  {
    q: 'Where do most customers find you today?',
    a: [
      ['Word of mouth and referrals', { ignite: 1, grow: 1 }],
      ['Google search or Maps', { grow: 1 }],
      ['Instagram, Facebook or WhatsApp', { grow: 1 }],
      ['Paid ads, and they are getting expensive', { beyond: 2 }],
    ],
  },
  {
    q: 'Roughly what do you spend on marketing each month?',
    a: [
      ['Under ₹25,000', { low: 1 }],
      ['₹25,000 to ₹1 lakh', {}],
      ['₹1 lakh to ₹5 lakh', { grow: 1 }],
      ['Over ₹5 lakh', { beyond: 1 }],
    ],
  },
  {
    q: 'What would make the next six months a win?',
    a: [
      ['Looking credible and easy to find online', { ignite: 2 }],
      ['A steady flow of enquiries', { grow: 2 }],
      ['Converting and keeping more of the customers we get', { beyond: 2 }],
    ],
  },
];

function FitCheck({ go, close }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const done = step >= QUESTIONS.length;

  const result = useMemo(() => {
    if (!done) return null;
    const t = { ignite: 0, grow: 0, beyond: 0, low: 0 };
    answers.forEach((a) => Object.entries(a).forEach(([k, v]) => (t[k] += v)));
    const stage = stageOrder.reduce((best, k) => (t[k] > t[best] ? k : best), 'ignite');
    return { stage, low: t.low > 0 && stage !== 'ignite' };
  }, [done, answers]);

  if (done) {
    const s = stagePages[result.stage];
    return (
      <div className="fit-result">
        <h2 id="modal-title" className="modal__title">
          You’re a <span>{s.name}</span> business.
        </h2>
        <p className="modal__lede">{s.lede}</p>
        {result.low && (
          <p className="fit-result__note">
            Straight answer: with a monthly budget under ₹25,000, paid campaigns struggle to learn. We’d start with the
            foundations and our free guides, and talk ads when the budget can do them justice.
          </p>
        )}
        <div className="modal__actions">
          <button type="button" className="btn btn--green" onClick={() => go('enquiry', { stage: result.stage })}>
            Talk to us about {s.name}
          </button>
          <a className="arrow-link" href={url(s.path)} onClick={close}>See what {s.name} includes</a>
        </div>
        <button type="button" className="fit-result__again" onClick={() => { setStep(0); setAnswers([]); }}>
          Start again
        </button>
      </div>
    );
  }

  const q = QUESTIONS[step];
  return (
    <div className="fit">
      <div className="fit__progress" aria-hidden="true">
        {QUESTIONS.map((_, i) => (
          <i key={i} className={i <= step ? 'is-on' : ''} />
        ))}
      </div>
      <p className="fit__count">
        Question {step + 1} of {QUESTIONS.length}
      </p>
      <h2 id="modal-title" className="modal__title">{q.q}</h2>
      <ul className="fit__options">
        {q.a.map(([label, score]) => (
          <li key={label}>
            <button type="button" onClick={() => { setAnswers((a) => [...a.slice(0, step), score]); setStep(step + 1); }}>
              {label}
            </button>
          </li>
        ))}
      </ul>
      {step > 0 && (
        <button type="button" className="fit__back" onClick={() => setStep(step - 1)}>
          Back
        </button>
      )}
    </div>
  );
}

// ---------- enquiry: basic details with the stage (and service) chosen ----------
function Enquiry({ audit, stage: initialStage, service, close }) {
  const svc = service && servicePages[service];
  const [stage, setStage] = useState(svc?.stage || initialStage || 'grow');
  const [picked, setPicked] = useState(svc ? [service] : []);
  const [status, onSubmit] = useSubmit(audit ? 'audit' : 'enquiry', () => ({ stage, services: picked.join(', ') }));
  const s = stagePages[stage];

  if (status === 'sent')
    return <Sent close={close} title="Got it. Talk soon." copy="A real person will reply within one working day, usually much sooner. Keep an eye on your email and WhatsApp." />;

  const title = audit ? (svc ? `Request a ${svc.audit}.` : 'Request an audit.') : `Let’s get you started with ${s.name}.`;
  return (
    <form className="modal__form" onSubmit={onSubmit} noValidate>
      <h2 id="modal-title" className="modal__title">{title}</h2>
      <p className="modal__lede">
        {audit
          ? 'We review your website, ads and tracking, then show you what to fix first. Tell us where to send it.'
          : 'A few basics and we will come back with a plan, a timeline and a price. No pressure, no 40-slide deck.'}
      </p>

      <fieldset className="chips">
        <legend className="field__label">Which stage are you in?</legend>
        {stageOrder.map((k) => (
          <label key={k} className="chip">
            <input type="radio" name="stage-pick" checked={stage === k} onChange={() => { setStage(k); setPicked([]); }} />
            <span>{stagePages[k].name}</span>
          </label>
        ))}
      </fieldset>
      <fieldset className="chips chips--small">
        <legend className="field__label">
          What do you need? <span className="field__opt">(optional)</span>
        </legend>
        {s.services.map((slug) => (
          <label key={slug} className="chip">
            <input
              type="checkbox"
              checked={picked.includes(slug)}
              onChange={(e) => setPicked((p) => (e.target.checked ? [...p, slug] : p.filter((x) => x !== slug)))}
            />
            <span>{servicePages[slug].name}</span>
          </label>
        ))}
      </fieldset>

      <div className="modal__grid">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field label="Business name" name="business" required autoComplete="organization" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel" />
        <Field label="Website" name="website" type="url" autoComplete="url" placeholder="https://" />
      </div>
      <Field label="Anything we should know?" name="message" as="textarea" />
      <SubmitRow status={status} label={audit ? 'Request my audit' : 'Send my details'} />
    </form>
  );
}

// ---------- contact: the simple version ----------
function Contact({ close }) {
  const [status, onSubmit] = useSubmit('contact', {});
  if (status === 'sent') return <Sent close={close} title="Message received." copy="We reply to every message within one working day. Promise." />;
  return (
    <form className="modal__form" onSubmit={onSubmit} noValidate>
      <h2 id="modal-title" className="modal__title">Let’s talk.</h2>
      <p className="modal__lede">Tell us what you sell, who buys it and what is in the way. We’ll tell you honestly whether we can help.</p>
      <div className="modal__grid">
        <Field label="Your name" name="name" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone or WhatsApp" name="phone" type="tel" autoComplete="tel" />
        <Field label="Business name" name="business" autoComplete="organization" />
      </div>
      <Field label="Your message" name="message" as="textarea" required />
      <SubmitRow status={status} label="Send message" />
      <p className="modal__alt">
        Prefer email? <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
    </form>
  );
}

// ---------- book a call: a day, a time, then who you are ----------
// TO CONFIRM: working days and call slots (Monday to Saturday, 10:00 to 18:00 IST)
const SLOTS = ['10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'];
const fmtDay = new Intl.DateTimeFormat('en-GB', { weekday: 'short' });
const fmtDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric' });
const fmtMonth = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
const fmtLong = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

function Call({ close }) {
  const days = useMemo(() => {
    const out = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    while (out.length < 12) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0) out.push(new Date(d)); // no Sundays
    }
    return out;
  }, []);
  const [day, setDay] = useState(null);
  const [time, setTime] = useState(null);
  const [status, onSubmit] = useSubmit('call', () => ({ day: day?.toDateString(), time: `${time} IST` }));

  if (status === 'sent')
    return <Sent close={close} title="You’re booked in." copy={`${fmtLong.format(day)} at ${time} IST. We’ll confirm by email and WhatsApp, with a link to join.`} />;

  return (
    <form className="modal__form" onSubmit={onSubmit} noValidate>
      <h2 id="modal-title" className="modal__title">Book a call.</h2>
      <p className="modal__lede">Thirty minutes, no slides. Pick a time that suits you and we will come prepared.</p>

      <fieldset className="cal">
        <legend className="field__label">{fmtMonth.format(days[0])}</legend>
        <div className="cal__days">
          {days.map((d) => (
            <label key={d.toISOString()} className="cal__day">
              <input type="radio" name="day-pick" checked={day?.getTime() === d.getTime()} onChange={() => { setDay(d); setTime(null); }} />
              <span>
                <small>{fmtDay.format(d)}</small>
                <b>{fmtDate.format(d)}</b>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {day && (
        <fieldset className="cal">
          <legend className="field__label">Times on {fmtLong.format(day)} (IST)</legend>
          <div className="cal__times">
            {SLOTS.map((t) => (
              <label key={t} className="chip">
                <input type="radio" name="time-pick" checked={time === t} onChange={() => setTime(t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {day && time && (
        <>
          <div className="modal__grid">
            <Field label="Your name" name="name" required autoComplete="name" />
            <Field label="Email" name="email" type="email" required autoComplete="email" />
            <Field label="Phone or WhatsApp" name="phone" type="tel" required autoComplete="tel" />
            <Field label="Business name" name="business" autoComplete="organization" />
          </div>
          <Field label="What would you like to talk about?" name="message" as="textarea" />
          <SubmitRow status={status} label={`Book ${fmtDay.format(day)} ${fmtDate.format(day)} at ${time}`} />
        </>
      )}
    </form>
  );
}
