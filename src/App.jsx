import { useCallback, useEffect, useRef } from 'react';
import { initScroll, lockScroll, ScrollTrigger } from './lib/scroll.js';
import { handoff } from './lib/motion.js';
import Splash from './components/Splash.jsx';
import Cover from './components/Cover.jsx';
import Modals from './components/Modals.jsx';
import { arrivedUnderCover } from './lib/cover.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Statement from './components/Statement.jsx';
import Lime from './components/Lime.jsx';
import Stages from './components/Stages.jsx';
import Cases from './components/Cases.jsx';
import Process from './components/Process.jsx';
import Faq from './components/Faq.jsx';
import { Cta, Footer } from './components/Closing.jsx';

export default function App() {
  const canvas = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    initScroll();
    lockScroll(true);
    // Three.js arrives in its own chunk once the splash has painted; the
    // splash covers the ~3s it takes, and the field reads `progress` live,
    // so it picks up wherever the story already is when it lands.
    let field;
    let gone = false;
    const noWebgl = () => document.documentElement.classList.add('no-webgl');
    import('./field/ArrowField.js')
      .then(({ ArrowField }) => {
        if (gone) return;
        try {
          field = new ArrowField(canvas.current);
          canvas.current.classList.add('is-ready');
        } catch (e) {
          // no WebGL: the page still works on flat colour grounds
          noWebgl();
        }
      })
      .catch(noWebgl);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(onLoad);
    return () => {
      gone = true;
      window.removeEventListener('load', onLoad);
      field?.destroy();
    };
  }, []);

  // Where a section meets one of a different colour, the outgoing section is
  // washed into the next one's colour as it arrives, so the seams never cut.
  useEffect(() => {
    const seams = [
      ['.stages', '.cases'],
      ['.cta', '.faq'],
    ];
    const undo = seams.map(([from, to]) => {
      const next = document.querySelector(to);
      return next && handoff(document.querySelector(from), getComputedStyle(next).backgroundColor);
    });
    ScrollTrigger.refresh();
    return () => undo.forEach((u) => u && u());
  }, []);

  const onSplashDone = useCallback(() => {
    lockScroll(false);
    ScrollTrigger.refresh();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <canvas className="field" ref={canvas} aria-hidden="true" />
      <Splash onDone={onSplashDone} skip={arrivedUnderCover} />
      <Header />
      <main id="main">
        <Hero />
        <Statement />
        <Lime />
        <Stages />
        <Cases />
        <Process />
        <Cta />
        <Faq />
      </main>
      <Footer />
      <Cover />
      <Modals />
    </>
  );
}
