import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground.jsx';
import HeroSection2026 from './components/HeroSection2026.jsx';
import CardStudio from './components/CardStudio.jsx';
import EidiRequest from './components/EidiRequest.jsx';
import CelebrationEvents from './components/CelebrationEvents.jsx';
import Traditions from './components/Traditions.jsx';
import EidGuide from './components/EidGuide.jsx';
import Footer from './components/Footer.jsx';
import {
  traditions,
  celebrations,
  islamicPatterns,
} from './data/data.js';

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const loadTimeout = setTimeout(() => setLoading(false), 1800);

    return () => {
      clearInterval(timer);
      clearTimeout(loadTimeout);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#022c22] text-white selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
      {/* Loading screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-[#022c22] flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 border-[3px] border-amber-500/15 border-t-amber-500 rounded-full mb-6"
            />
            <h1 className="text-xl font-bold gold-gradient">Eid Mubarak 2026</h1>
            <p className="text-emerald-600 text-xs mt-2 tracking-[0.2em] uppercase">
              Loading celebration...
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatedBackground />

      <main className="relative z-10">
        <HeroSection2026 currentTime={currentTime} />

        <section id="studio" className="py-16">
          <CardStudio />
        </section>
        <section id="eidi" className="py-16 bg-black/20">
          <EidiRequest />
        </section>
        <section id="traditions" className="py-16 bg-black/20">
          <Traditions traditions={traditions} />
        </section>

        <section id="guide" className="py-16">
          <EidGuide />
        </section>



        <section id="events" className="py-16 bg-emerald-950/30">
          <CelebrationEvents celebrations={celebrations} />
        </section>
      </main>

      <Footer islamicPatterns={islamicPatterns} />
    </div>
  );
}

export default App;