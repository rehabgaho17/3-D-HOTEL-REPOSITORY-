import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LINKS = [
  { href: '#arrival', label: 'Arrival' },
  { href: '#suites', label: 'Suites' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#table', label: 'Table' },
  { href: '#location', label: 'Location' },
];

function useTimecode() {
  const [tc, setTc] = useState('00:00:00');
  useEffect(() => {
    let raf;
    const tick = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      const totalSeconds = Math.floor(p * 3599); // pretend "reel" length 00:59:59
      const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      const s = String(Math.floor(totalSeconds % 60)).padStart(2, '0');
      setTc(`${h}:${m}:${s}`);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return tc;
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const timecode = useTimecode();

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        solid
          ? 'bg-obsidian/80 backdrop-blur-xl border-b border-line/60'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 h-20 md:h-24 flex items-center justify-between">
        <a href="#top" className="font-display text-xl md:text-2xl tracking-[0.18em] text-ivory">
          AUR<span className="text-gold">E</span>LIA
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="eyebrow text-ivory-dim hover:text-gold transition-colors duration-500"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <span className="eyebrow text-gold/70 tabular-nums">{timecode}</span>
          <a
            href="#reserve"
            className="eyebrow border border-gold/50 text-ivory px-5 py-3 hover:bg-gold hover:text-obsidian hover:border-gold transition-all duration-500"
          >
            Reserve
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden flex flex-col gap-1.5 w-8 items-end"
          aria-label="Toggle menu"
        >
          <span className={`h-px bg-ivory transition-all duration-300 ${open ? 'w-6 rotate-45 translate-y-[3px]' : 'w-6'}`} />
          <span className={`h-px bg-ivory transition-all duration-300 ${open ? 'opacity-0' : 'w-4'}`} />
          <span className={`h-px bg-ivory transition-all duration-300 ${open ? 'w-6 -rotate-45 -translate-y-[3px]' : 'w-6'}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
            className="lg:hidden bg-obsidian/95 backdrop-blur-xl overflow-hidden border-b border-line/60"
          >
            <div className="flex flex-col px-6 py-8 gap-6">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl text-ivory"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#reserve"
                onClick={() => setOpen(false)}
                className="eyebrow border border-gold/50 text-ivory px-5 py-4 text-center mt-2"
              >
                Reserve
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
