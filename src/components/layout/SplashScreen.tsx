"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from "@/components/ui/Logo";
import business from "@/data/business.json";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 1600),
      setTimeout(() => onComplete(), 2000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white overflow-hidden"
      >
        {/* Soft background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#FFF8FB] to-[#FFD6E7]/20" />

        {/* Sparkles */}
        {phase >= 2 &&
          Array.from({ length: 12 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
              transition={{ duration: 1, delay: i * 0.1, repeat: Infinity, repeatDelay: 1 }}
              className="absolute h-2 w-2 rounded-full bg-[#FF5E9C]/60"
              style={{
                top: `${15 + (i * 7) % 70}%`,
                left: `${10 + (i * 13) % 80}%`,
              }}
            />
          ))}

        {/* Confetti */}
        {phase >= 1 &&
          Array.from({ length: 16 }).map((_, i) => (
            <motion.div
              key={`confetti-${i}`}
              initial={{ y: -20, opacity: 1, rotate: 0 }}
              animate={{ y: "100vh", opacity: 0, rotate: 720 }}
              transition={{ duration: 2, delay: i * 0.06 }}
              className="absolute top-0 h-2.5 w-2.5 rounded-sm"
              style={{
                left: `${(i * 6.25) % 100}%`,
                backgroundColor: ["#FF5E9C", "#F8C8DC", "#FFD6E7", "#fff"][i % 4],
              }}
            />
          ))}

        {/* Logo */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 18, duration: 0.8 }}
          className="relative z-10 flex flex-col items-center gap-6"
        >
          <motion.div
            animate={phase >= 1 ? { scale: [1, 1.04, 1] } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Logo size="xl" animated={false} priority />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-[#2D2D2D]/70 text-base sm:text-lg font-light tracking-wide text-center px-6"
          >
            {business.tagline}
          </motion.p>
        </motion.div>

        {/* Loading bar */}
        <motion.div className="absolute bottom-16 w-48 h-1 rounded-full bg-[#F3D9E6] overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[#FF5E9C] to-[#F8C8DC]"
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
