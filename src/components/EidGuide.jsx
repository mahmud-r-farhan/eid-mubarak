import React from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Heart, Users, Gift, HandHeart, Sparkles, Clock } from 'lucide-react';

const steps = [
  {
    time: 'Before Fajr',
    icon: Moon,
    title: 'Wake Up Early & Prepare',
    color: '#6366f1',
    items: [
      'Take a bath (Ghusl) — it is Sunnah to bathe before Eid prayer.',
      'Wear your best or new clothes. Looking presentable is part of the celebration.',
      'Apply attar (perfume) if you have it.',
      'Eat something sweet before heading out — dates or any sweet dish. The Prophet ﷺ would not go out for Eid-ul-Fitr prayer until he had eaten.',
    ],
  },
  {
    time: 'Before Eid Prayer',
    icon: HandHeart,
    title: 'Pay Zakat-ul-Fitr',
    color: '#10b981',
    items: [
      'Zakat-ul-Fitr (Sadaqatul Fitr) must be paid before the Eid prayer.',
      'It is obligatory on every Muslim — adults pay on behalf of children too.',
      'The amount is roughly the price of one meal per person in your household.',
      'It purifies our fasts and ensures the less fortunate can also enjoy Eid.',
    ],
  },
  {
    time: 'Morning',
    icon: Sun,
    title: 'Eid Salah (Prayer)',
    color: '#f59e0b',
    items: [
      'Head to the Eidgah or mosque. Walk if possible — it is Sunnah to take one route going and a different route returning.',
      'Recite the Takbeer on the way: "Allahu Akbar, Allahu Akbar, La ilaha illallah, Wallahu Akbar, Allahu Akbar, Wa lillahil Hamd."',
      'The Eid prayer consists of 2 rakats with 6 extra Takbeers (3 in the first rakat, 3 in the second).',
      'Listen to the Khutbah (sermon) after the prayer — it is Sunnah to stay.',
    ],
  },
  {
    time: 'After Prayer',
    icon: Users,
    title: 'Greet & Embrace Everyone',
    color: '#ec4899',
    items: [
      'Hug your fellow Muslims and say "Eid Mubarak!" or "Taqabbal Allahu minna wa minkum" (May Allah accept from us and from you).',
      'Forgive and let go of grudges — Eid is a day of fresh beginnings.',
      'Visit family, especially elders and parents. Seek their blessings.',
      'Call or message those who are far away. No one should feel alone on Eid.',
    ],
  },
  {
    time: 'Daytime',
    icon: Gift,
    title: 'Share Eidi & Gifts',
    color: '#d946ef',
    items: [
      'Give Eidi (money/gifts) to children — it makes their day magical!',
      'Bring sweets or desserts when visiting someone\'s home.',
      'Share food with neighbors, regardless of their faith — spreading kindness has no boundaries.',
      'If you know someone in need, be generous quietly. Sadaqah on Eid is deeply rewarding.',
    ],
  },
  {
    time: 'All Day',
    icon: Heart,
    title: 'Spread Joy & Gratitude',
    color: '#f43f5e',
    items: [
      'Remember that Eid is a reward from Allah for completing Ramadan — be grateful.',
      'Enjoy halal fun — games, outings, laughter with loved ones.',
      'Take family photos, share memories, and make Eid special for kids.',
      'Make Dua for the Ummah — especially those who cannot celebrate due to hardship or conflict.',
    ],
  },
];

const importantNotes = [
  { emoji: '🚫', text: 'Fasting on Eid day is strictly prohibited in Islam.' },
  { emoji: '🤲', text: 'Continue making Dua — Eid is a blessed day when prayers are accepted.' },
  { emoji: '😊', text: 'Smiling at your brother/sister is charity (Sadaqah). Smile a lot today!' },
  { emoji: '🕌', text: 'If you miss the Eid prayer, you can still pray it at home as 2 rakats.' },
];

const EidGuide = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-16 relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="inline-block mb-4"
        >
          <Sparkles size={40} className="text-amber-400" />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold gold-gradient mb-4">
          How to celebrate Eid
        </h2>
        <p className="text-emerald-100/50 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          A step-by-step guide to celebrating Eid-ul-Fitr the Islamic way,
          from the first moment of the morning to spreading joy all day long.
        </p>
      </motion.div>

      {/* Timeline */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.05 }}
        className="relative"
      >
        {/* Vertical timeline line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/40 via-emerald-500/20 to-transparent" />

        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <motion.div
              key={step.title}
              variants={itemVariants}
              className="relative pl-16 md:pl-20 pb-12 last:pb-0"
            >
              {/* Timeline dot */}
              <div
                className="absolute left-3 md:left-5 w-7 h-7 rounded-full flex items-center justify-center shadow-lg"
                style={{
                  backgroundColor: step.color,
                  boxShadow: `0 0 16px ${step.color}44`,
                }}
              >
                <Icon size={14} className="text-white" />
              </div>

              {/* Time label */}
              <div
                className="inline-block text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full mb-3"
                style={{
                  color: step.color,
                  backgroundColor: `${step.color}15`,
                  border: `1px solid ${step.color}30`,
                }}
              >
                <Clock size={10} className="inline mr-1 -mt-px" />
                {step.time}
              </div>

              {/* Card */}
              <div className="glass-morphism rounded-2xl p-6 md:p-7 hover:bg-white/[0.06] transition-colors duration-300">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <span>{step.title}</span>
                </h3>
                <ul className="space-y-3">
                  {step.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-emerald-100/60 text-sm leading-relaxed">
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: step.color }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Important Notes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <h3 className="text-xl font-bold text-amber-400 mb-6 text-center">
          📋 Important Reminders
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {importantNotes.map((note, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-morphism rounded-xl p-4 flex items-start gap-3"
            >
              <span className="text-xl flex-shrink-0">{note.emoji}</span>
              <p className="text-emerald-100/60 text-sm leading-relaxed">{note.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Closing Dua */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <div className="glass-morphism-dark rounded-2xl p-8 md:p-10 max-w-2xl mx-auto border border-amber-500/10">
          <p className="text-2xl md:text-3xl font-bold gold-gradient mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            تَقَبَّلَ اللهُ مِنَّا وَمِنكُم
          </p>
          <p className="text-emerald-100/50 text-sm italic mb-4">
            "Taqabbal Allahu minna wa minkum"
          </p>
          <p className="text-emerald-100/40 text-xs">
            May Allah accept (good deeds) from us and from you.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default EidGuide;
