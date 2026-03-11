import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

function Traditions({ traditions = [] }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}>
            <Star className="w-12 h-12 text-amber-500 mx-auto mb-4" fill="currentColor" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold gold-gradient mb-6 leading-tight">Sacred Fitr Traditions</h2>
          <p className="text-xl text-emerald-100/70 max-w-3xl mx-auto font-light">
            Embracing the timeless customs that mark the end of Ramadan and reflect the mercy and wisdom of Allah.
          </p>
        </motion.div>

        {traditions?.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {traditions.map((tradition, index) => {
              const Icon = LucideIcons[tradition.icon] || Star;

              return (
                <motion.div
                  key={tradition.title}
                  className="transform"
                  variants={itemVariants}
                >
                  <div className="glass-morphism rounded-[2rem] p-8 hover:bg-emerald-900/40 transition-all duration-500 border border-emerald-500/10 hover:border-amber-500/30 group">
                    <div className="flex items-center mb-6">
                      <motion.div
                        className={`bg-gradient-to-r ${tradition.color} text-white p-4 rounded-2xl shadow-lg mr-6`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Icon className="w-8 h-8" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white group-hover:text-amber-400 transition-colors">{tradition.title}</h3>
                    </div>
                    <p className="text-emerald-100/60 leading-relaxed mb-6 font-light">{tradition.description}</p>
                    <div className="bg-emerald-950/50 p-5 rounded-2xl border border-emerald-500/10">
                      <p className="text-sm text-emerald-400 italic">
                         ✨ {tradition.details}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <p className="text-center text-emerald-500 mt-8">No traditions available at the moment.</p>
        )}
      </div>
    </section>
  );
}

export default Traditions;