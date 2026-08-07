import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { media } from '../data/content';

export default function FullBleedScene() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.15 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        textRef.current.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="table" ref={sectionRef} className="relative h-[100svh] w-full overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <video className="h-full w-full object-cover" autoPlay muted loop playsInline poster={media.pool}>
          <source src={media.poolVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-obsidian/55" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div ref={textRef} className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div className="eyebrow text-gold mb-6 opacity-0">IV. Water</div>
        <h2 className="font-display font-light text-[11vw] md:text-7xl lg:text-8xl text-ivory leading-[0.95] opacity-0">
          Sixty metres,
          <br />
          <span className="italic text-gold-soft">edge to sky.</span>
        </h2>
        <p className="mt-8 max-w-lg text-ivory-dim font-light leading-relaxed opacity-0">
          The infinity pool runs the length of the cliff and appears, from certain chairs, to have no far
          wall at all — only water, then air, then the strait beyond.
        </p>
      </div>
    </section>
  );
}
