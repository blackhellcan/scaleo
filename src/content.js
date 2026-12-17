import { asset } from './lib/asset.js';

// Copy comes from the Figma file. Anything in [square brackets] is a
// placeholder waiting for real data from the Scaleo team.

// the push-down menu: page links on the left, Services open by default
// `href` is a section of the home page; `page` is an inner page
export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'Our work', page: 'case-studies/' },
  { label: 'Insights', page: 'insights/' },
  { label: 'About us', page: 'about/' },
];

// what sits under each stage, shown beside Services in the menu
export const serviceGroups = [
  // each item: [label, the service page's slug under services/]
  {
    name: 'Ignite',
    page: 'services/ignite/',
    items: [['Website design and development', 'website-development'], ['E-commerce websites', 'ecommerce-website-development'], ['Online presence set-up', 'online-presence-setup']],
  },
  {
    name: 'Grow',
    page: 'services/grow/',
    items: [['Google Ads', 'google-ads'], ['Meta Ads', 'meta-ads'], ['SEO', 'seo'], ['AEO / GEO', 'ai-search-optimisation'], ['SMO', 'smo'], ['Lead generation', 'lead-generation']],
  },
  {
    name: 'Beyond growth',
    page: 'services/beyond-growth/',
    items: [
      ['CRO', 'cro'],
      ['CRM implementation', 'crm-implementation'],
      ['Marketing automation', 'marketing-automation'],
      ['Analytics and attribution', 'analytics-and-attribution'],
      ['Remarketing and retention', 'remarketing-and-retention'],
      ['AI-powered marketing', 'ai-powered-marketing'],
    ],
  },
];

export const stages = [
  {
    key: 'ignite',
    name: 'Ignite',
    promise: 'Establish your presence.',
    copy: 'A website that pulls its weight, a shop that’s ready to sell and a presence people can actually find. Everything after this stands on it.',
    cta: 'Ignite now',
    page: 'services/ignite/',
  },
  {
    key: 'grow',
    name: 'Grow',
    promise: 'Attract. Acquire. Grow.',
    copy: 'Google Ads, Meta Ads, SEO, AI search and social, tuned for leads you can count, not likes you can screenshot.',
    cta: 'Let’s grow',
    page: 'services/grow/',
  },
  {
    key: 'beyond',
    name: 'Beyond growth',
    promise: 'Optimise. Expand. Scale.',
    copy: 'CRO, CRM, automation, analytics and retention. The unglamorous systems that turn one good month into a habit.',
    cta: 'I’m ready',
    page: 'services/beyond-growth/',
  },
];

// Images and positions follow the Figma "7" frame.
// DUMMY CONTENT: client names and results are placeholders until real case studies are in
export const cases = [
  { col: 0, src: asset('assets/case-3.jpg'), client: 'Greenfield Homes', result: '3.2× more qualified leads in 90 days' },
  { col: 0, src: asset('assets/case-4.jpg'), client: 'Brightline Dental', result: '68% more booked appointments from Google Ads' },
  { col: 1, src: asset('assets/case-1.jpg'), client: 'Lumen Realty', result: '41% lower cost per lead on Meta Ads' },
  { col: 1, src: asset('assets/case-5.jpg'), client: 'Kova Skincare', result: '2.4× online revenue after the store rebuild' },
  { col: 2, src: asset('assets/case-2.jpg'), client: 'Northpeak Consulting', result: 'Top 3 on Google for 18 core search terms' },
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
    page: 'services/ignite/',
    links: [['Website development', 'services/website-development/'], ['E-commerce website development', 'services/ecommerce-website-development/'], ['Online presence setup', 'services/online-presence-setup/']],
  },
  {
    title: 'Grow',
    promise: 'Attract. Acquire. Grow.',
    page: 'services/grow/',
    links: [['Google Ads', 'services/google-ads/'], ['Meta Ads', 'services/meta-ads/'], ['SEO', 'services/seo/'], ['AI search optimisation', 'services/ai-search-optimisation/'], ['SMO', 'services/smo/'], ['Lead generation', 'services/lead-generation/']],
  },
  {
    title: 'Beyond growth',
    promise: 'Optimise. Expand. Scale.',
    page: 'services/beyond-growth/',
    links: [['CRO', 'services/cro/'], ['CRM implementation', 'services/crm-implementation/'], ['Marketing automation', 'services/marketing-automation/'], ['Analytics & attribution', 'services/analytics-and-attribution/'], ['Remarketing & retention', 'services/remarketing-and-retention/'], ['AI-powered marketing', 'services/ai-powered-marketing/']],
  },
  // a link starting with http or # is used as it is; the rest are site pages
  { title: 'Company', links: [['About', 'about/'], ['Careers', 'https://scaleo.digital/careers/'], ['Case studies', 'case-studies/'], ['Insights', 'insights/'], ['Contact', '#contact']] },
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
