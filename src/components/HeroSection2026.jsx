import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Star, Calendar, ChevronDown, Sparkles } from 'lucide-react';

const HeroSection2026 = ({ currentTime }) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10"
      >
        {/* Animated Icon Header */}
        <motion.div 
          className="flex justify-center gap-6 mb-8 text-amber-400"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 5, repeat: Infinity }}><Moon size={48} fill="currentColor" /></motion.div>
          <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}><Sparkles size={40} /></motion.div>
          <motion.div animate={{ rotate: [0, -15, 15, 0] }} transition={{ duration: 5, repeat: Infinity }}><Star size={44} fill="currentColor" /></motion.div>
        </motion.div>

        {/* Title */}
        <div className="space-y-2 mb-10">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-6xl md:text-8xl font-black gold-gradient drop-shadow-2xl"
          >
            عيد الفطر مبارك
          </motion.h1>
          <motion.h2 
             initial={{ y: 20, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.7 }}
             className="text-3xl md:text-5xl font-bold text-white tracking-tight"
          >
            Eid-ul-Fitr 2026
          </motion.h2>
        </div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-emerald-100/70 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-12"
        >
          Celebrating the end of a blessed month with joy, gratitude, and unity. 
          May this Eid bring infinite peace and happiness to you and your loved ones.
        </motion.p>

        {/* Date/Time badge */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="glass-morphism rounded-2xl px-8 py-4 inline-flex items-center gap-4 text-emerald-100 border-amber-500/20"
        >
          <div className="flex items-center gap-2">
            <Calendar size={18} className="text-amber-400" />
            <span className="font-medium">March 2026 • Shawwal 1447H</span>
          </div>
          <div className="h-4 w-px bg-emerald-700/50" />
          <div className="font-mono font-bold text-amber-500">
             {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </motion.div>

        {/* Quick nav */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          <a href="#studio" className="glass-morphism rounded-full px-5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/10 border border-amber-500/0 hover:border-amber-500/20">
            🎨 Create Card
          </a>
          <a href="#guide" className="glass-morphism rounded-full px-5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/10 border border-amber-500/0 hover:border-amber-500/20">
            📖 Eid Day Guide
          </a>
          <a href="#eidi" className="glass-morphism rounded-full px-5 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/10 border border-amber-500/0 hover:border-amber-500/20">
            🧧 Request Eidi
          </a>
        </motion.div>
      </motion.div>

      {/* Decorative center light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-emerald-500/60">Explore Festivities</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-amber-500"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection2026;
