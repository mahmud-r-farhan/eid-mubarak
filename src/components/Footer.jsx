import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Star, HandHeart, Sparkles, Heart } from 'lucide-react';

function Footer({ islamicPatterns }) {
  return (
    <footer className="bg-[#011a12] text-white py-20 px-4 relative overflow-hidden border-t border-emerald-500/10">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex justify-center items-center gap-6 mb-8">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
              <Moon className="w-12 h-12 text-amber-500" fill="currentColor" />
            </motion.div>
            <h3 className="text-5xl font-bold gold-gradient">عيد الفطر</h3>
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity }}>
              <Star className="w-12 h-12 text-amber-500" fill="currentColor" />
            </motion.div>
          </div>
          <p className="text-3xl font-bold text-white mb-6">Eid-ul-Fitr 2026</p>
          <p className="text-lg text-emerald-100/60 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            May the blessings of this Holy Month remain in our hearts and guide our paths throughout the year.
            Enjoy every moment of this Meethi Eid with your loved ones.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 px-4">
          <motion.div
            className="text-center group"
            whileHover={{ y: -10 }}
          >
            <div className="w-16 h-16 bg-emerald-950/50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500/10 transition-colors">
              <HandHeart className="w-8 h-8 text-amber-500" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-white">Generosity</h4>
            <p className="text-sm text-emerald-100/50 font-light">Sharing the sweetness of life with everyone around us.</p>
          </motion.div>

          <motion.div
            className="text-center group"
            whileHover={{ y: -10 }}
          >
            <div className="w-16 h-16 bg-emerald-950/50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500/10 transition-colors">
              <Sparkles className="w-8 h-8 text-amber-500" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-white">Renewal</h4>
            <p className="text-sm text-emerald-100/50 font-light">Starting a fresh chapter with a purified heart and soul.</p>
          </motion.div>

          <motion.div
            className="text-center group"
            whileHover={{ y: -10 }}
          >
            <div className="w-16 h-16 bg-emerald-950/50 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-amber-500/10 transition-colors">
              <Heart className="w-8 h-8 text-amber-500" />
            </div>
            <h4 className="text-xl font-bold mb-3 text-white">Infinite Peace</h4>
            <p className="text-sm text-emerald-100/50 font-light">Praying for global harmony and endless blessings for humanity.</p>
          </motion.div>
        </div>

        <motion.div
          className="text-center border-t border-emerald-500/10 pt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-emerald-500/40 text-xs font-mono tracking-widest uppercase">
            Designed with love for the Ummah
          </p>
          <p className="text-emerald-500/35 pt-1 text-xs font-mono tracking-widest uppercase">
            by <a href="https://gravatar.com/floawd" target="_blank" rel="noopener noreferrer" className='underline decoration-wavy hover:decoration-solid'>Mahmud rahman</a>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

export default Footer;
