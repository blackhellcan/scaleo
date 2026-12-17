// Every inner page: where it is served, which template renders it and its
// <title> and description. Used by vite.config.js (build entries) and
// scripts/pages.mjs (writes each page's index.html).
const S = (key, slug, name, desc) => ({ path: `services/${slug}/`, page: 'service', key: slug, title: `${name} · Scaleo Digital`, description: desc });

export const routes = [
  { path: 'services/ignite/', page: 'stage', key: 'ignite', title: 'Ignite: websites, online shops and online presence · Scaleo Digital', description: 'Website development, e-commerce websites and online presence setup for small and medium businesses. The foundations every campaign stands on.' },
  { path: 'services/grow/', page: 'stage', key: 'grow', title: 'Grow: Google Ads, Meta Ads, SEO and lead generation · Scaleo Digital', description: 'Google Ads, Meta Ads, SEO, AI search, social and lead generation for small and medium businesses, run for enquiries you can count.' },
  { path: 'services/beyond-growth/', page: 'stage', key: 'beyond', title: 'Beyond growth: CRO, CRM, automation and analytics · Scaleo Digital', description: 'CRO, CRM implementation, marketing automation, analytics, retention and AI-powered marketing: the systems that make growth repeatable.' },
  S('ignite', 'website-development', 'Website development', 'Fast, clear business websites built to turn visits into enquiries.'),
  S('ignite', 'ecommerce-website-development', 'E-commerce websites', 'Shopify stores people can find, trust at checkout and come back to.'),
  S('ignite', 'online-presence-setup', 'Online presence setup', 'Google Business Profile, social profiles and WhatsApp Business, set up so customers can find and reach you.'),
  S('grow', 'google-ads', 'Google Ads', 'Google Ads that spend on the searches that convert, with tracking that tells you what every lead costs.'),
  S('grow', 'meta-ads', 'Meta Ads', 'Facebook and Instagram ads that reach people who will actually buy.'),
  S('grow', 'seo', 'SEO', 'Technical, local and content SEO that gets you found by people already searching for you.'),
  S('grow', 'ai-search-optimisation', 'AI search optimisation (AEO / GEO)', 'Get your business into the answers when people ask AI tools who to hire.'),
  S('grow', 'smo', 'Social media optimisation', 'Social profiles that sell you in seconds, and a posting rhythm you can keep up.'),
  S('grow', 'lead-generation', 'Lead generation', 'Offers, landing pages, forms and follow-up that bring in buyers, not browsers.'),
  S('beyond', 'cro', 'Conversion rate optimisation', 'Find where visitors drop off and get more customers from the traffic you already have.'),
  S('beyond', 'crm-implementation', 'CRM implementation', 'Choose, set up and use a CRM so no lead is lost and every conversation has context.'),
  S('beyond', 'marketing-automation', 'Marketing automation', 'Follow-ups, nurture emails and handovers that go out on time, every time.'),
  S('beyond', 'analytics-and-attribution', 'Analytics and attribution', 'Conversion tracking, attribution and plain-language reports you can make decisions with.'),
  S('beyond', 'remarketing-and-retention', 'Remarketing and retention', 'Bring back visitors who nearly bought and keep the customers who did.'),
  S('beyond', 'ai-powered-marketing', 'AI-powered marketing', 'AI where it helps, people where it matters, and your brand voice throughout.'),
  { path: 'case-studies/', page: 'cases', key: '', title: 'Case studies · Scaleo Digital', description: 'How Scaleo Digital builds presence, wins customers and sets up the systems behind them for small and medium businesses.' },
  { path: 'insights/', page: 'insights', key: '', title: 'Insights: practical growth guides · Scaleo Digital', description: 'Practical guides on websites, search, ads and growth systems, written for Indian startups and growing businesses.' },
  { path: 'about/', page: 'about', key: '', title: 'About Scaleo Digital · Beyond growth.', description: 'Scaleo Digital is a growth marketing agency in Mira Road, Mumbai, building websites, campaigns and growth systems for startups and growing businesses.' },
];
