import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { gallery } from '../data/content';

export default function HorizontalGallery() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      );

      const track = trackRef.current;
      const getDistance = () => track.scrollWidth - window.innerWidth;

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight * 0.4}`,
          scrub: 1,
          pin: true,
          invalidateOnRefresh: true,
        },
      });

      return () => tween.kill();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="relative w-full h-[100svh] bg-obsidian overflow-hidden">
      <div className="absolute top-14 md:top-16 left-6 md:left-16 z-20 opacity-0" ref={headingRef}>
        <div className="eyebrow text-gold mb-3">The Reel — 01–05</div>
        <h2 className="font-display font-light text-4xl md:text-6xl text-ivory">
          Five rooms,<br /> one house.
        </h2>
      </div>

      <div ref={trackRef} className="flex h-full items-center will-change-transform pl-[8vw] pr-[10vw] gap-6 md:gap-10">
        {gallery.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2 z-20">
        {gallery.map((item) => (
          <span key={item.id} className="h-px w-8 bg-line" />
        ))}
      </div>
    </section>
  );
}

function GalleryCard({ item }) {
  return (
    <motion.div
      className="relative shrink-0 w-[78vw] sm:w-[52vw] md:w-[38vw] lg:w-[30vw] aspect-[3/4] overflow-hidden group cursor-pointer"
      whileHover="hover"
      initial="rest"
    >
      <motion.img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 h-full w-full object-cover"
        variants={{
          rest: { scale: 1, filter: 'blur(0px) brightness(0.82)' },
          hover: { scale: 1.06, filter: 'blur(0px) brightness(0.6)' },
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/10 to-transparent" />

      <div className="absolute top-5 left-5 flex items-center gap-3">
        <span className="font-display italic text-gold-soft text-sm">{item.index}</span>
        <span className="h-px w-8 bg-gold/50" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">
        <h3 className="font-display font-light text-2xl md:text-3xl text-ivory mb-2">{item.title}</h3>
        <motion.p
          className="text-ivory-dim text-sm font-light leading-relaxed max-w-xs"
          variants={{ rest: { opacity: 0, y: 8 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.5 }}
        >
          {item.caption}
        </motion.p>
      </div>

      <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-colors duration-700 pointer-events-none" />
    </motion.div>
  );
}
