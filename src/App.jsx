import { useEffect, useState } from 'react';
import { useSmoothScroll, ScrollTrigger } from './lib/scroll';
import Preloader from './components/Preloader';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Chapter from './components/Chapter';
import HorizontalGallery from './components/HorizontalGallery';
import FullBleedScene from './components/FullBleedScene';
import AwardsAndTestimonial from './components/AwardsAndTestimonial';
import Reserve from './components/Reserve';
import Footer from './components/Footer';
import { chapters } from './data/content';

export default function App() {
  useSmoothScroll();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => ScrollTrigger.refresh(), 100);
      return () => clearTimeout(t);
    }
  }, [loaded]);

  return (
    <>
      <Preloader onDone={() => setLoaded(true)} />
      <Nav />
      <main>
        <Hero />

        <div id="arrival">
          <Chapter chapter={chapters[0]} index={0} />
        </div>
        <div id="suites">
          <Chapter chapter={chapters[1]} index={1} />
        </div>
        <Chapter chapter={chapters[2]} index={2} />

        <HorizontalGallery />
        <FullBleedScene />
        <AwardsAndTestimonial />
        <Reserve />
      </main>
      <Footer />
    </>
  );
}
