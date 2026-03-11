import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

function CelebrationEvents({ celebrations = [] }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="w-14 h-14 text-amber-500 mx-auto mb-6" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold gold-gradient mb-4">Eid Global Festivities</h2>
          <p className="text-emerald-100/60 max-w-2xl mx-auto font-light">
            Celebrate the joyous occasion with these special moments shared by millions worldwide.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {celebrations.map((celebration, index) => {
            const Icon = LucideIcons[celebration.icon] || Sparkles;

            return (
              <motion.div
                key={celebration.title}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="glass-morphism rounded-3xl p-6 md:p-8 h-full border border-emerald-500/10 hover:border-amber-500/30 transition-all duration-300 group">
                  <div className="flex items-start justify-between mb-6">
                    <div className="bg-emerald-950/50 p-4 rounded-2xl shadow-inner group-hover:bg-amber-500/10 transition-colors">
                      <Icon className="w-6 h-6 text-amber-500" />
                    </div>
                    <span className="text-3xl filter drop-shadow-md">
                      {celebration.emoji}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {celebration.title}
                  </h3>
                  <p className="text-emerald-100/60 text-sm leading-relaxed font-light">
                    {celebration.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default CelebrationEvents;

