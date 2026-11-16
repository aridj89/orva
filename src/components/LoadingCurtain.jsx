import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OrvaLogo from './OrvaLogo';

export default function LoadingCurtain() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1050);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="orva-loader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.98 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setIsVisible(false)}
          className="fixed inset-0 z-[100] bg-orva-espresso text-orva-cream flex flex-col justify-between p-8 md:p-14 cursor-pointer select-none border-b border-orva-caramel/30"
          aria-label="Loading ORVA Experience"
        >
          {/* Top coordinates */}
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.25em] text-orva-caramel/75">
            <span>ORVA OFFICIAL ATELIER</span>
            <span>01 MEDIA • 02 DEV • 03 BABY</span>
          </div>

          {/* Center Emblem & Slogan */}
          <div className="my-auto flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <OrvaLogo variant="light" size="lg" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.45 }}
              className="mt-5 font-mono text-xs md:text-sm uppercase tracking-[0.32em] text-orva-caramel"
            >
              Creative • Digital • Visual Experiences
            </motion.p>

            {/* Progress bar */}
            <div className="mt-8 w-48 md:w-64 h-[1px] bg-orva-chocolate overflow-hidden relative">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="w-full h-full bg-orva-caramel"
              />
            </div>
          </div>

          {/* Bottom status */}
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-orva-caramel/60">
            <span>Ideas Into Experiences</span>
            <span>Edition 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
