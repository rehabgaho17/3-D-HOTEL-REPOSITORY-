import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { media } from '../data/content';

export default function Reserve() {
  const sectionRef = useRef(null);
  const imgRef = useRef(null);
  const [dates, setDates] = useState({ arrive: '', depart: '', guests: '2' });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        }
      );

      gsap.fromTo(
        '.reserve-fade',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="location" ref={sectionRef} className="relative w-full py-28 md:py-36 px-6 md:px-16 overflow-hidden">
      <div className="mx-auto max-w-[1500px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-[4/5] overflow-hidden order-2 lg:order-1">
          <img
            ref={imgRef}
            src={media.facadeNight}
            alt="Aurelia at night"
            className="absolute inset-0 h-[130%] -top-[15%] w-full object-cover"
            loading="lazy"
          />
        </div>

        <div id="reserve" className="order-1 lg:order-2">
          <div className="reserve-fade eyebrow text-gold mb-6 opacity-0">V. Return</div>
          <h2 className="reserve-fade font-display font-light text-5xl md:text-6xl text-ivory leading-[1.05] mb-6 opacity-0">
            Reserve your
            <br />
            <span className="italic text-gold-soft">chapter.</span>
          </h2>
          <p className="reserve-fade text-ivory-dim font-light leading-relaxed max-w-md mb-10 opacity-0">
            Punta Aurelia, Southern Aegean. Reached by private launch from the mainland jetty, forty
            minutes, champagne included. Seven suites means seven parties at most — reserve well ahead.
          </p>

          <form
            className="reserve-fade opacity-0 grid grid-cols-1 sm:grid-cols-3 gap-px bg-line border border-line"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="bg-obsidian p-5 flex flex-col gap-2">
              <span className="eyebrow text-ivory-dim/70">Arrive</span>
              <input
                type="date"
                value={dates.arrive}
                onChange={(e) => setDates((d) => ({ ...d, arrive: e.target.value }))}
                className="bg-transparent text-ivory font-body outline-none [color-scheme:dark]"
              />
            </label>
            <label className="bg-obsidian p-5 flex flex-col gap-2">
              <span className="eyebrow text-ivory-dim/70">Depart</span>
              <input
                type="date"
                value={dates.depart}
                onChange={(e) => setDates((d) => ({ ...d, depart: e.target.value }))}
                className="bg-transparent text-ivory font-body outline-none [color-scheme:dark]"
              />
            </label>
            <label className="bg-obsidian p-5 flex flex-col gap-2">
              <span className="eyebrow text-ivory-dim/70">Guests</span>
              <select
                value={dates.guests}
                onChange={(e) => setDates((d) => ({ ...d, guests: e.target.value }))}
                className="bg-transparent text-ivory font-body outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option className="bg-obsidian" key={n} value={n}>
                    {n} guest{n > 1 ? 's' : ''}
                  </option>
                ))}
              </select>
            </label>
          </form>

          <motion.button
            whileHover={{ backgroundColor: 'var(--color-gold)', color: 'var(--color-obsidian)' }}
            transition={{ duration: 0.4 }}
            className="reserve-fade opacity-0 mt-6 eyebrow border border-gold text-gold px-10 py-4 w-full sm:w-auto"
          >
            Check Availability
          </motion.button>
        </div>
      </div>
    </section>
  );
}
