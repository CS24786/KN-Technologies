import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../lib/motion';

export function BrandLoader() {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !sessionStorage.getItem('kn_intro_seen');
  });

  useEffect(() => {
    if (!visible || reducedMotion) return;
    sessionStorage.setItem('kn_intro_seen', '1');
    const timer = window.setTimeout(() => setVisible(false), 750);
    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#071A36] text-white pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 56"
              fill="none"
              className="w-20 h-16"
            >
              <motion.path
                d="M15 14C27 5 43 6 49 14"
                stroke="#168BFF"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              <motion.path
                d="M13 43C23 49 38 48 45 43"
                stroke="#8EC5FF"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
              />
              <motion.path
                d="M10 41L15 17H21L18.5 28L28 17H34.5L23.5 28.5L30.5 41H24L18 30L15.8 41H10Z"
                fill="#168BFF"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35 }}
              />
              <motion.path
                d="M29.5 41L34.5 17H40L44 31L47 17H52L47 41H41.5L37.5 27L34.5 41H29.5Z"
                fill="#FFFFFF"
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
              />
              <motion.rect
                x="49" y="7" width="3.5" height="3.5" rx="0.6" fill="#168BFF"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}
              />
              <motion.rect
                x="54" y="9.5" width="3.5" height="3.5" rx="0.6" fill="#FFFFFF"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.26 }}
              />
              <motion.rect
                x="51.5" y="14.5" width="3" height="3" rx="0.5" fill="#168BFF"
                initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.32 }}
              />
            </svg>

            <div className="text-center">
              <p className="text-lg font-extrabold tracking-tight">
                <span className="text-[#168BFF]">KN</span> TECHNOLOGIES
              </p>
              <div className="mt-2.5 w-32 h-0.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                  className="h-full bg-gradient-to-r from-[#1455C0] to-[#168BFF]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
