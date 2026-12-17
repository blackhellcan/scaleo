import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// The story always starts with the splash at the top. Without this the browser
// restores the old scroll position on reload, the scroll scenes measure that
// position, and then the splash takes the page back to the top, leaving them
// out of step (for example the lime arrow stuck in its landed state).
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

createRoot(document.getElementById('root')).render(<App />);
