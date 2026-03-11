import React, { useMemo } from "react";
import { motion } from "framer-motion";

const AnimatedBackground = () => {

  const stars = useMemo(() =>
    Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: `${(i * 3.3 + (i * 7) % 97) % 100}%`,
      y: `${(i * 5.1 + (i * 13) % 89) % 100}%`,
      size: i % 4 === 0 ? "star" : "dot",
      delay: (i * 0.7) % 4,
      duration: 2 + (i % 3),
    }))
    , []);

  const lanterns = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      delay: i * 0.3,
      swingDuration: 3.5 + (i % 3) * 0.5,
    }))
    , []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">

      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#011a12] via-[#053f2e] to-[#022c22]" />

      {/* Stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{ left: star.x, top: star.y }}
          animate={{ opacity: [0.15, 0.7, 0.15] }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        >
          {star.size === "star" ? (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#fde68a" opacity="0.6">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ) : (
            <div className="w-1 h-1 bg-yellow-100/50 rounded-full" />
          )}
        </motion.div>
      ))}

      {/* Lanterns */}
      <div className="absolute top-0 left-0 right-0 flex justify-around px-20">
        {lanterns.map((lantern) => (
          <motion.div
            key={lantern.id}
            className="flex flex-col items-center"
            initial={{ y: -120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: lantern.delay, duration: 1.2, ease: "easeOut" }}
          >
            {/* Rope */}
            <div
              className="w-px bg-gradient-to-b from-transparent via-amber-600/40 to-amber-500/60"
              style={{ height: lantern.id % 2 === 0 ? 80 : 110 }}
            />

            {/* Lantern */}
            <motion.div
              animate={{ rotate: [-4, 4, -4] }}
              transition={{
                duration: lantern.swingDuration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "top center" }}
            >
              <div className="relative">
                <div className="w-7 h-2 bg-amber-700 rounded-t-lg mx-auto" />
                <div className="w-9 h-14 bg-gradient-to-b from-amber-400 to-amber-600 rounded-lg mx-auto shadow-[0_0_20px_rgba(245,158,11,0.5)] flex items-center justify-center">
                  <div className="w-4 h-9 bg-amber-200/30 rounded-sm" />
                </div>
                <div className="w-5 h-1.5 bg-amber-700 rounded-b-lg mx-auto" />
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Crescent Moon */}
      <motion.div
        className="absolute top-16 right-24 w-32 h-32"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="w-full h-full rounded-full opacity-70"
          style={{
            boxShadow: "inset -18px 0 0 0 #FEF3C7",
            filter: "drop-shadow(0 0 25px rgba(253,224,71,0.3))",
          }}
        />
      </motion.div>

    </div>
  );
};

export default AnimatedBackground;