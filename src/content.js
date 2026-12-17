import { asset } from './lib/asset.js';

// Copy comes from the Figma file. Anything in [square brackets] is a
// placeholder waiting for real data from the Scaleo team.

// the push-down menu: page links on the left, Services open by default
export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Our work', href: '#work' },
  { label: 'Insights', href: '#insights' },
  { label: 'About us', href: '#about' },
];

// what sits under each stage, shown beside Services in the menu
export const serviceGroups = [
  {
    name: 'Ignite',
    items: ['Website design and development', 'E-commerce websites', 'Online presence set-up'],
  },
  {
    name: 'Grow',
    items: ['Google Ads', 'Meta Ads', 'SEO', 'AEO / GEO', 'SMO', 'Lead generation'],
  },
  {
    name: 'Beyond growth',
    items: [
      'CRO',
      'CRM implementation',
      'Marketing automation',
      'Analytics and attribution',
      'Remarketing and retention',
      'AI-powered marketing',
    ],
  },
];

export const stages = [
  {
    key: 'ignite',
    name: 'Ignite',
    promise: 'Establish your presence.',
    copy: 'Website development, e-commerce builds and online presence setup. The foundations every later campaign stands on.',
    cta: 'Ignite now',
  },
  {
    key: 'grow',
    name: 'Grow',
    promise: 'Attract. Acquire. Grow.',
    copy: 'Google Ads, Meta Ads, SEO, AI search optimisation, social and lead generation. Demand you can see, measure and steer.',
    cta: 'Let’s grow',
  },
  {
    key: 'beyond',
    name: 'Beyond growth',
    promise: 'Optimise. Expand. Scale.',
    copy: 'CRO, CRM implementation, marketing automation, analytics and retention. The systems that keep growth compounding.',
    cta: 'I’m ready',
  },
];

// Images and positions follow the Figma "7" frame.
// DUMMY CONTENT: client names and results are placeholders until real case studies are in
export const cases = [
  { col: 0, src: asset('assets/case-3.png'), client: 'Greenfield Homes', result: '3.2× more qualified leads in 90 days' },
  { col: 0, src: asset('assets/case-4.png'), client: 'Brightline Dental', result: '68% more booked appointments from Google Ads' },
  { col: 1, src: asset('assets/case-1.png'), client: 'Lumen Realty', result: '41% lower cost per lead on Meta Ads' },
  { col: 1, src: asset('assets/case-5.png'), client: 'Kova Skincare', result: '2.4× online revenue after the store rebuild' },
  { col: 2, src: asset('assets/case-2.png'), client: 'Northpeak Consulting', result: 'Top 3 on Google for 18 core search terms' },
].map((c) => ({ ...c, alt: `${c.client} case study` }));

// tags restate each step's copy as short labels; they add no new claims
export const steps = [
  { title: 'Intro call', copy: 'We talk about where you are, what you sell and what is in the way.', tags: ['Where you are', 'What you sell', 'What is in the way'] },
  { title: 'Scope & quote', copy: 'You get a written plan with owners, dates and a price before work starts.', tags: ['Written plan', 'Owners and dates', 'Price up front'] },
  { title: 'Plan and build', copy: 'We set up the site, tracking and campaigns, and show you progress as we go.', tags: ['Site', 'Tracking', 'Campaigns'] },
  { title: 'Launch & support', copy: 'We go live, watch the numbers and keep tuning what works.', tags: ['Go live', 'Watch the numbers', 'Keep tuning'] },
];

export const faqs = [
  {
    q: 'How do I know if we’re a fit?',
    a: 'Take the fit check. Five questions, two minutes. If we’re not the right partner, we’ll say so and point you somewhere better.',
  },
  // DUMMY CONTENT: the five answers below are stand-ins until the Scaleo team
  // confirms its real timelines, budgets and terms
  {
    q: 'How fast will I see results?',
    a: 'Paid campaigns usually show first leads within the first few weeks. SEO and content take longer, often a few months. We agree what to expect, stage by stage, before we start.',
  },
  {
    q: 'Is there a minimum budget?',
    a: 'It depends on the stage. A website build is a fixed project price. Campaigns need enough ad spend to learn from, and we’ll tell you honestly if yours is too small to work.',
  },
  {
    q: 'Will you lock me into a long contract?',
    a: 'No. Projects have a clear scope and end date. Ongoing work runs month to month with a short notice period, so we keep your business by getting results.',
  },
  {
    q: 'How will I know it’s working?',
    a: 'You get a monthly report in plain language: leads, cost per lead, sales and what we are changing next. You can also see the live dashboard at any time.',
  },
  {
    q: 'Who owns the accounts and data?',
    a: 'You do. Ad accounts, analytics, your website and every piece of data are set up in your name. If we ever part ways, you keep all of it.',
  },
];

export const footerColumns = [
  {
    title: 'Ignite',
    promise: 'Establish your presence.',
    links: ['Website development', 'E-commerce website development', 'Online presence setup'],
  },
  {
    title: 'Grow',
    promise: 'Attract. Acquire. Grow.',
    links: ['Google Ads', 'Meta Ads', 'SEO', 'AI search optimisation', 'SMO', 'Lead generation'],
  },
  {
    title: 'Beyond growth',
    promise: 'Optimise. Expand. Scale.',
    links: ['CRO', 'CRM implementation', 'Marketing automation', 'Analytics & attribution', 'Remarketing & retention', 'AI-powered marketing'],
  },
  { title: 'Company', links: ['About', 'Careers', 'Insights', 'Growth audit', 'Contact'] },
];

export const contact = {
  email: 'info@scaleo.digital',
  phones: ['+91 86930 93035', '+91 90822 45418'],
  whatsapp: '+91 86930 93035',
  office: 'Yusuf Villa, opp. Gaurav City, Unique Gardens, Beverly Park, Mira Road East, Mira Bhayandar, Maharashtra 401107',
};

// DUMMY CONTENT for the menu panels: replace with real case studies and articles
// the menu shows the top two case studies
export const menuCases = [cases[0], cases[2]];
export const menuInsights = [
  { title: 'How small businesses can win at local SEO in 2026', meta: 'SEO · 6 min read' },
  { title: 'AEO and GEO: getting found in AI search answers', meta: 'AI search · 8 min read' },
  { title: 'Five CRO fixes that pay back in a month', meta: 'Conversion · 5 min read' },
];
