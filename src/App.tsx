import { useEffect, useState } from 'react';

import Preloader from './components/Preloader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import GoldDivider from './components/GoldDivider';
import FloatingWidgets from './components/FloatingWidgets';

import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Portfolio from './sections/Portfolio';
import Process from './sections/Process';
import Materials from './sections/Materials';
import Testimonials from './sections/Testimonials';
import Commission from './sections/Commission';
import Awards from './sections/Awards';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Preloader isLoading={loading} />
      <Cursor />

      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <GoldDivider />
            <About />
            <GoldDivider />
            <Skills />
            <GoldDivider />
            <Portfolio />
            <GoldDivider />
            <Process />
            <GoldDivider />
            <Materials />
            <GoldDivider />
            <Testimonials />
            <GoldDivider />
            <Commission />
            <GoldDivider />
            <Awards />
            <GoldDivider />
            <Contact />
          </main>
          <Footer />
          <FloatingWidgets />
        </>
      )}
    </>
  );
}
