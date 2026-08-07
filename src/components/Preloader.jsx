import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onDone }) {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 1400;
    let raf;
    const step = (t) => {
      const p = Math.min(1, (t - start) / duration);
      setCount(Math.floor(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setTimeout(() => setVisible(false), 250);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-obsidian flex flex-col items-center justify-center"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 1, letterSpacing: '0.22em' }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="font-display text-2xl md:text-3xl text-ivory mb-8"
          >
            AUR<span className="text-gold">E</span>LIA
          </motion.div>
          <div className="w-48 h-px bg-line relative overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gold"
              style={{ width: `${count}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
          <span className="mt-4 eyebrow text-ivory-dim tabular-nums">{String(count).padStart(3, '0')}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
