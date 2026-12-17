// Content for the inner pages: the three stage overviews, the fifteen service
// pages, case studies, insights and about. Service copy is rewritten in the
// site's voice from the topic pages and guides on scaleo.digital; the guides
// themselves are the real articles (src/data/articles.json).
import articles from './data/articles.json';
import { cases } from './content.js';

export const BASE = import.meta.env.BASE_URL;
export const BLOG = 'https://scaleo.digital/blog/';
export const url = (path) => `${BASE}${path}`;

// ---------- the three stages ----------
export const stagePages = {
  ignite: {
    key: 'ignite',
    name: 'Ignite',
    path: 'services/ignite/',
    promise: 'Establish your presence.',
    lede: 'Before you spend a rupee on ads, you need somewhere worth sending people. Ignite builds the website, the shop and the profiles everything else stands on.',
    statement: [
      ['Nobody trusts a business they can’t find. Ignite gets you ', 0],
      ['found', 1], [', ', 0], ['trusted', 1], [' and ', 0], ['ready to sell', 1], ['.', 0],
    ],
    listTitle: 'Three foundations. No shortcuts.',
    listIntro: 'Get these right once and every campaign after them works harder.',
    // TO CONFIRM: how Scaleo runs Ignite work
    principles: [
      { title: 'Built for enquiries, not awards', copy: 'Every page has one job: get the visitor to call, message or buy.' },
      { title: 'Fast on every phone', copy: 'Speed and mobile layout come first, because that is where your customers are.' },
      { title: 'Yours from day one', copy: 'Domain, hosting, website and accounts sit in your name, not ours.' },
    ],
    principlesTitle: 'What we won’t compromise on.',
    principlesIntro: 'A good-looking site that nobody finds or trusts is just an expensive brochure.',
    services: ['website-development', 'ecommerce-website-development', 'online-presence-setup'],
  },
  grow: {
    key: 'grow',
    name: 'Grow',
    path: 'services/grow/',
    promise: 'Attract. Acquire. Grow.',
    lede: 'Google Ads, Meta Ads, SEO, AI search, social and lead generation, run for enquiries you can count, not likes you can screenshot.',
    statement: [
      ['Traffic is easy to buy. ', 0], ['Customers', 1],
      [' aren’t. Grow is where searches, scrolls and clicks turn into ', 0],
      ['calls', 1], [', ', 0], ['WhatsApp messages', 1], [' and ', 0], ['form enquiries', 1], ['.', 0],
    ],
    listTitle: 'Six ways in. One question at the end.',
    listIntro: 'Run one channel or all six. Each one answers to the same test: did it bring in a customer?',
    // TO CONFIRM: how Scaleo runs Grow work, drawn from the practices its guides teach
    principles: [
      { title: 'Tracking before spending', copy: 'Calls, forms and WhatsApp clicks are tracked before the first ad runs, so every enquiry has a cost and a source.' },
      { title: 'Buyers, not browsers', copy: 'Enquiries are sorted by intent, and the ones that became customers are fed back to Google and Meta so they find more like them.' },
      { title: 'Weekly, not monthly', copy: 'Search terms, wasted spend and creative get looked at every week, not when the report is due.' },
    ],
    principlesTitle: 'How we keep the spend honest.',
    principlesIntro: 'Ad platforms are happy to take your money. Our job is to make sure it comes back.',
    services: ['google-ads', 'meta-ads', 'seo', 'ai-search-optimisation', 'smo', 'lead-generation'],
  },
  beyond: {
    key: 'beyond',
    name: 'Beyond growth',
    path: 'services/beyond-growth/',
    promise: 'Optimise. Expand. Scale.',
    lede: 'Getting customers is one thing. Converting more of them, keeping them and knowing exactly where they came from is where growth starts to compound.',
    statement: [
      ['One good month is luck. ', 0], ['Twelve', 1],
      [' is a system. Beyond growth builds the ', 0],
      ['tracking', 1], [', ', 0], ['follow-up', 1], [' and ', 0], ['retention', 1], [' that make it repeatable.', 0],
    ],
    listTitle: 'The unglamorous stuff that compounds.',
    listIntro: 'Nobody brags about their CRM. They just quietly out-grow the people who don’t have one.',
    // TO CONFIRM: how Scaleo runs Beyond growth work
    principles: [
      { title: 'Measure before you optimise', copy: 'Tracking you can trust comes first, so every change is judged on real numbers.' },
      { title: 'Squeeze the traffic you have', copy: 'Fix where visitors drop off before paying to bring in more of them.' },
      { title: 'Automate the boring, keep the human', copy: 'Follow-ups and handovers run on time, every time, in your voice.' },
    ],
    principlesTitle: 'Systems over heroics.',
    principlesIntro: 'Growth that depends on one person remembering to follow up is not growth. It is luck.',
    services: ['cro', 'crm-implementation', 'marketing-automation', 'analytics-and-attribution', 'remarketing-and-retention', 'ai-powered-marketing'],
  },
};
export const stageOrder = ['ignite', 'grow', 'beyond'];

// ---------- the fifteen services ----------
// `topics` pick the guides from scaleo.digital/blog; `picks` names articles
// directly where a service has no topic of its own
export const servicePages = {
  // Ignite
  'website-development': {
    name: 'Website development',
    short: 'A business website that loads fast, reads clearly and turns visits into enquiries.',
    lede: 'Your website is either your best salesperson or your most expensive brochure. We build the first kind: fast, clear and set up to bring in enquiries.',
    includes: [
      ['Planning that starts with the customer', 'What the site needs to say, to whom, and the one action every page pushes.'],
      ['Built on WordPress', 'Fast, secure sites with the right theme and only the plugins you need.'],
      ['Speed and Core Web Vitals', 'Pages that load quickly on a phone and pass Google’s checks.'],
      ['Ready for ads and tracking', 'Contact options, service pages and tracking in place before you pay for traffic.'],
    ],
    topics: ['website-development', 'wordpress-development'],
  },
  'ecommerce-website-development': {
    name: 'E-commerce websites',
    short: 'Online shops people can find, trust at checkout and come back to.',
    lede: 'Pretty product photos don’t pay the bills. Checkouts do. We build shops that get found, earn trust and make buying the easy part.',
    includes: [
      ['Shopify stores', 'Themes chosen for speed, mobile layout and product pages, not demo photos.'],
      ['Collections and product pages', 'Structured so shoppers find things fast and Google can rank them.'],
      ['Checkout and apps', 'A checkout people trust, and only the apps that earn their place.'],
      ['E-commerce SEO', 'Category and product pages built to rank, without the duplicate and filter mess most shops have.'],
    ],
    topics: ['e-commerce', 'shopify-development'],
  },
  'online-presence-setup': {
    name: 'Online presence setup',
    short: 'Google Business Profile, social profiles and WhatsApp Business, set up so people can find and reach you.',
    lede: 'If someone searches for you and finds nothing, they find your competitor instead. We set up the profiles that make you look open for business.',
    includes: [
      ['Google Business Profile', 'Claimed, verified and filled in, so you show up when people nearby search.'],
      ['Social profiles', 'Instagram, Facebook and LinkedIn that say in seconds what you do and how to get in touch.'],
      ['WhatsApp Business', 'Catalogue, quick replies and labels, so no enquiry slips through.'],
      ['Consistent details everywhere', 'The same name, address and contact details on every listing, which search engines and AI tools reward.'],
    ],
    picks: ['google-business-profile-setup', 'social-profiles-that-convert', 'whatsapp-business-setup', 'brand-signals-ai-search'],
  },
  // Grow
  'google-ads': {
    name: 'Google Ads',
    short: 'Spend on the searches that convert, not the ones that just click.',
    lede: 'Google is where people go when they are ready to buy. We make sure your budget goes on those people, not on everyone else.',
    includes: [
      ['Campaign structure', 'Search or Performance Max, set up around what you sell and where you sell it.'],
      ['Negative keywords', 'Regular pruning of the searches that waste your budget.'],
      ['Landing pages', 'Pages that turn the click you paid for into an enquiry.'],
      ['Conversion tracking', 'Calls, forms and WhatsApp clicks tracked, so you know what every lead costs.'],
    ],
    topics: ['google-ads'],
  },
  'meta-ads': {
    name: 'Meta Ads',
    short: 'Facebook and Instagram ads that reach people who will actually buy.',
    lede: 'Instagram and Facebook can fill your pipeline or burn your budget. The difference is the objective, the audience and the creative.',
    includes: [
      ['The right objective', 'Campaigns built for what you actually want: leads, sales or messages.'],
      ['Creative testing', 'Offer, opening image, format and copy, tested in the right order on a sensible budget.'],
      ['Audiences', 'People who look like your best customers, not anyone with a thumb.'],
      ['Pixel and Conversions API', 'Tracking that counts each action once and keeps sensitive data out.'],
    ],
    topics: ['meta-ads'],
  },
  seo: {
    name: 'SEO',
    short: 'Get found by the people already looking for you.',
    lede: 'Your best customers are already searching for what you do. SEO puts you in front of them, month after month, without paying for every click.',
    includes: [
      ['Keyword research', 'The words your customers actually type, sorted by what they want.'],
      ['Technical SEO', 'A site Google can find, crawl and index without tripping over.'],
      ['Local SEO', 'Google Business Profile, listings, reviews and local links for searches near you.'],
      ['Content that ranks', 'Pages that answer what people search, written for people first.'],
    ],
    topics: ['seo'],
  },
  'ai-search-optimisation': {
    name: 'AI search (AEO / GEO)',
    short: 'When someone asks an AI who to call, your name should come up.',
    lede: 'More people are asking ChatGPT and Google’s AI who to hire. If your business is not in the answer, you are not in the running.',
    includes: [
      ['Content AI can quote', 'Clear answers to real questions, with first-hand detail.'],
      ['Structured data', 'Markup that actually helps, added accurately and without the hype.'],
      ['Reviews and mentions', 'The signals AI tools use to decide who to recommend.'],
      ['An honest starting point', 'What AI tools say about you today, and what to fix first.'],
    ],
    topics: ['ai-search-optimisation'],
  },
  smo: {
    name: 'SMO',
    short: 'Profiles that sell you in seconds, and a posting rhythm you can keep up.',
    lede: 'Your profiles are often the first thing a customer checks. Make them count, then post on a rhythm you can actually keep.',
    includes: [
      ['Profile set-up', 'Instagram, Facebook, WhatsApp Business and LinkedIn that explain you in seconds.'],
      ['A posting plan', 'A weekly routine with content themes and batching, built for busy teams.'],
      ['LinkedIn for B2B', 'A company page that works for buyers, hires and partners.'],
      ['A monthly look at the numbers', 'Insights each month, so you post more of what earns attention.'],
    ],
    topics: ['smo'],
  },
  'lead-generation': {
    name: 'Lead generation',
    short: 'A steady flow of qualified leads, not a pile of browsers.',
    lede: 'Leads are easy. Good leads are the job. We build the offers, forms and follow-up that bring in buyers, not browsers.',
    includes: [
      ['Channel choice', 'Google, Meta, SEO, WhatsApp or referrals, picked for your business, not out of habit.'],
      ['Landing pages and forms', 'Built section by section to turn visits into calls, messages and form fills.'],
      ['Lead magnets', 'Offers worth giving an email for, delivered without losing trust.'],
      ['Qualifying', 'Clear criteria, better form questions and fast follow-up that separate buyers from browsers.'],
    ],
    topics: ['lead-generation'],
  },
  // Beyond growth
  cro: {
    name: 'CRO',
    short: 'Get more customers from the traffic you already have.',
    lede: 'Doubling your traffic is expensive. Fixing the leaks in your website is not. CRO gets more customers out of the visitors you already pay for.',
    includes: [
      ['Drop-off analysis', 'Where people leave, and why, from your analytics and session recordings.'],
      ['A test plan', 'Changes ranked by likely impact, not by whoever shouts loudest.'],
      ['Landing page fixes', 'Message, layout, forms and trust signals that lift enquiries.'],
      ['Honest results', 'Tests run long enough to mean something before anyone calls a winner.'],
    ],
    topics: ['cro'],
  },
  'crm-implementation': {
    name: 'CRM implementation',
    short: 'A CRM that means no lead is lost and every conversation has context.',
    lede: 'If your leads live in WhatsApp chats, spreadsheets and someone’s memory, you are losing sales you already paid for.',
    includes: [
      ['Choosing a CRM', 'The right tool for your size and budget, not the one with the biggest ad spend.'],
      ['Pipeline set-up', 'Stages, fields and owners that match how you actually sell.'],
      ['Lead capture', 'Every form, call and message lands in one place on its own.'],
      ['Team adoption', 'Training and habits, so the CRM gets used instead of abandoned.'],
    ],
    topics: ['crm'],
  },
  'marketing-automation': {
    name: 'Marketing automation',
    short: 'Follow-ups, nurture emails and handovers that go out on time, every time.',
    lede: 'Most leads go cold because nobody followed up. Automation makes sure someone always does, even at 2am on a Sunday.',
    includes: [
      ['Instant follow-up', 'A reply within minutes of every enquiry.'],
      ['Nurture sequences', 'Emails and messages that keep you in mind until they are ready to buy.'],
      ['Sales handovers', 'Warm leads passed to the right person, with the context they need.'],
      ['The right channels', 'Automation on the channels your customers actually use.'],
    ],
    topics: ['marketing-automation'],
  },
  'analytics-and-attribution': {
    name: 'Analytics and attribution',
    short: 'Tracking and reports you can actually make decisions with.',
    lede: 'If you cannot say which channel brought in your last ten customers, you are guessing with your budget. Let’s stop guessing.',
    includes: [
      ['Conversion tracking', 'Calls, forms, WhatsApp clicks and sales, counted properly.'],
      ['Clean analytics', 'GA4 and tags set up so nothing is double-counted or missed.'],
      ['Attribution', 'A model that fits how your customers actually buy.'],
      ['Reports in plain language', 'What happened, what it cost and what to change next.'],
    ],
    topics: ['analytics-and-attribution'],
  },
  'remarketing-and-retention': {
    name: 'Remarketing and retention',
    short: 'Bring back the people who nearly bought, and keep the ones who did.',
    lede: 'Winning a new customer is harder than keeping one. We bring back the visitors who nearly bought and keep the customers who did.',
    includes: [
      ['Remarketing', 'Ads that follow up with the people who already showed interest.'],
      ['Onboarding', 'A first experience that turns one purchase into a habit.'],
      ['Repeat purchase', 'Reminders and offers timed to when customers actually reorder.'],
      ['Churn signals', 'The signs someone is about to leave, spotted before they do.'],
    ],
    topics: ['retention'],
  },
  'ai-powered-marketing': {
    name: 'AI-powered marketing',
    short: 'AI where it helps, people where it matters, and your voice throughout.',
    lede: 'AI will not replace your marketing team. A marketing team that uses AI well might replace your competitor’s.',
    includes: [
      ['Where AI fits', 'An honest look at what to automate and what to keep human.'],
      ['Content workflows', 'Faster research, drafts and variations, edited by people.'],
      ['AI in your ad and data tools', 'The AI features in Google, Meta and analytics, used with care.'],
      ['Your voice, kept', 'Guidelines so anything AI touches still sounds like you.'],
    ],
    topics: ['ai-powered-marketing'],
  },
};

// what an audit of each service is called, for its buttons and forms
const AUDITS = {
  'website-development': 'website audit',
  'ecommerce-website-development': 'store audit',
  'online-presence-setup': 'presence audit',
  'google-ads': 'Google Ads audit',
  'meta-ads': 'Meta Ads audit',
  seo: 'SEO audit',
  'ai-search-optimisation': 'AI search audit',
  smo: 'social profile audit',
  'lead-generation': 'lead generation audit',
  cro: 'conversion audit',
  'crm-implementation': 'CRM audit',
  'marketing-automation': 'automation audit',
  'analytics-and-attribution': 'tracking audit',
  'remarketing-and-retention': 'retention audit',
  'ai-powered-marketing': 'AI readiness audit',
};

// fill in each service's slug, stage and guides
for (const key of stageOrder) {
  for (const slug of stagePages[key].services) {
    const s = servicePages[slug];
    s.slug = slug;
    s.audit = AUDITS[slug];
    s.stage = key;
    s.path = `services/${slug}/`;
    if (s.picks) {
      s.guides = s.picks.map((p) => articles.find((a) => a.href.includes(`/blog/${p}`))).filter(Boolean);
    } else {
      // two topics: alternate between them; one topic: its four guides
      const lists = s.topics.map((t) => articles.filter((a) => a.topic === t));
      s.guides = [];
      for (let i = 0; s.guides.length < 4 && i < 4; i++) lists.forEach((l) => l[i] && s.guides.length < 4 && s.guides.push(l[i]));
    }
    s.topicUrl = `${BLOG}topic/${(s.topics || ['website-development'])[0]}/`;
  }
}

// a stage page shows one guide from each of its first four services
export const stageGuides = (key) =>
  stagePages[key].services.flatMap((slug) => servicePages[slug].guides.slice(0, key === 'ignite' ? 2 : 1)).slice(0, 4);

// ---------- insights: every guide, grouped by stage ----------
export const topicStage = {
  'website-development': 'ignite', 'wordpress-development': 'ignite', 'e-commerce': 'ignite', 'shopify-development': 'ignite',
  'google-ads': 'grow', 'meta-ads': 'grow', seo: 'grow', 'ai-search-optimisation': 'grow', smo: 'grow', 'lead-generation': 'grow',
  cro: 'beyond', crm: 'beyond', 'marketing-automation': 'beyond', 'analytics-and-attribution': 'beyond', retention: 'beyond', 'ai-powered-marketing': 'beyond',
};
export { articles };

// ---------- case studies ----------
// DUMMY CONTENT: clients, results and details are placeholders until the
// Scaleo team supplies real case studies
export const caseStudies = cases.map((c, i) => ({
  ...c,
  ...[
    { stage: 'grow', services: ['Google Ads', 'Lead generation'], industry: 'Real estate', summary: 'A developer with good projects and thin enquiries. We rebuilt the campaigns around buyers ready to visit a site, not just browse.' },
    { stage: 'grow', services: ['Google Ads', 'Landing pages'], industry: 'Healthcare', summary: 'A dental clinic paying for clicks that never booked. Tighter keywords and a booking-first landing page changed what the budget bought.' },
    { stage: 'grow', services: ['Meta Ads', 'CRM implementation'], industry: 'Real estate', summary: 'Leads were coming in and going nowhere. New Meta creative brought better leads, and a CRM made sure every one got a call back.' },
    { stage: 'ignite', services: ['E-commerce websites', 'CRO'], industry: 'Beauty and skincare', summary: 'A skincare brand outgrowing its first shop. A faster Shopify store with clearer product pages made buying the easy part.' },
    { stage: 'grow', services: ['SEO', 'AI search'], industry: 'Professional services', summary: 'A consultancy invisible for the searches that mattered. Technical fixes and pages written for real questions got it on page one.' },
  ][i],
}));

// ---------- about ----------
// From scaleo.digital (careers page and article reviewer notes)
export const about = {
  people: [
    {
      name: 'Mujib Shaikh',
      role: 'Founder and Director',
      bio: '10+ years in performance marketing and ₹100 crore+ in managed ad spend. Reviews the guides Scaleo publishes.',
      photo: 'assets/founder-mujib.png',
      linkedin: 'https://www.linkedin.com/in/iammujibshaikh/',
    },
    {
      name: 'Azhar Shaikh',
      role: 'COO',
      bio: 'Runs how Scaleo works day to day: delivery, timelines and making sure every project has an owner.',
      photo: 'assets/founder-azhar.png',
      linkedin: 'https://www.linkedin.com/in/mazharshaikh91/',
    },
  ],
  roles: [
    { title: 'SEO Specialist', meta: 'Full-time · In office (Mira Road) · 3+ years', href: 'https://scaleo.digital/careers/seo-specialist-mira-road/' },
    { title: 'Business Development Executive', meta: 'Full-time · In office (Mira Road) · 1–3 years', href: 'https://scaleo.digital/careers/business-development-executive-mira-road/' },
    { title: 'Digital Marketing Executive', meta: 'Full-time · In office (Mira Road) · 2 years', href: 'https://scaleo.digital/careers/digital-marketing-executive-mira-road/' },
  ],
};
