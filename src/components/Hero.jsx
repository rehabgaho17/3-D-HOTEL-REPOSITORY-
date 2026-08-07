import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { media } from '../data/content';

export default function Hero() {
  const sectionRef = useRef(null);
  const videoWrapRef = useRef(null);
  const titleLine1 = useRef(null);
  const titleLine2 = useRef(null);
  const subRef = useRef(null);
  const eyebrowRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance: staggered reveal on load
      const tl = gsap.timeline({ delay: 0.3 });
      tl.fromTo(eyebrowRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' })
        .fromTo(
          titleLine1.current,
          { yPercent: 120 },
          { yPercent: 0, duration: 1.4, ease: 'power4.out' },
          '-=0.6'
        )
        .fromTo(
          titleLine2.current,
          { yPercent: 120 },
          { yPercent: 0, duration: 1.4, ease: 'power4.out' },
          '-=1.15'
        )
        .fromTo(subRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, '-=0.7')
        .fromTo(scrollCueRef.current, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.4');

      // Pinned cinematic slow zoom on scroll
      gsap.to(videoWrapRef.current, {
        scale: 1.22,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      // Content drifts up + fades as the hero is pinned and scrolled past
      gsap.to('.hero-content', {
        yPercent: -35,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={sectionRef} className="relative h-[100svh] w-full overflow-hidden bg-obsidian">
      <div ref={videoWrapRef} className="absolute inset-0 will-change-transform">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={media.facadeDusk}
        >
          <source src={media.heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/25 to-obsidian/50" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div className="hero-content relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <div ref={eyebrowRef} className="eyebrow text-gold mb-6 opacity-0">
          A Private House on the Bay
        </div>

        <h1 className="font-display font-light text-ivory leading-[0.95]">
          <span className="block overflow-hidden">
            <span ref={titleLine1} className="block text-[15vw] md:text-[9vw] lg:text-[7.5vw]">
              Aurelia
            </span>
          </span>
          <span className="block overflow-hidden mt-1 md:mt-2">
            <span
              ref={titleLine2}
              className="block text-[6vw] md:text-[3vw] lg:text-[2.4vw] italic font-normal text-gold-soft"
            >
              where the tide keeps time
            </span>
          </span>
        </h1>

        <p ref={subRef} className="mt-8 max-w-md font-body font-light text-ivory-dim text-sm md:text-base leading-relaxed opacity-0">
          Seven suites. One shoreline. No two days arranged the same way twice.
        </p>
      </div>

      <div
        ref={scrollCueRef}
        className="hero-content absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 opacity-0"
      >
        <span className="eyebrow text-ivory-dim">Scroll</span>
        <span className="w-px h-14 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
