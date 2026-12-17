import { createRoot } from 'react-dom/client';
import StagePage from './pages/StagePage.jsx';
import ServicePage from './pages/ServicePage.jsx';
import CasesPage from './pages/CasesPage.jsx';
import InsightsPage from './pages/InsightsPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import './styles.css';

// every inner page loads this entry; its HTML says which template to render
const { page, key } = document.documentElement.dataset;
const PAGES = { stage: StagePage, service: ServicePage, cases: CasesPage, insights: InsightsPage, about: AboutPage };
const Page = PAGES[page];

createRoot(document.getElementById('root')).render(<Page pageKey={key} />);
