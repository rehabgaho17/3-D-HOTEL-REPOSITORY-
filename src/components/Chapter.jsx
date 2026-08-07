import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/scroll';

export default function Chapter({ chapter, index }) {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);
  const numeralRef = useRef(null);
  const titleRef = useRef(null);
  const bodyRef = useRef(null);
  const lineRef = useRef(null);

  const isRight = chapter.align === 'right';

  useEffect(() => {
    const ctx = gsap.context(() => {
      // clip-path mask reveal for the image, tied to scroll into view
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          duration: 1.6,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'top 30%',
            scrub: false,
            toggleActions: 'play none none reverse',
          },
        }
      );

      // slow parallax drift on the image itself while in view
      gsap.fromTo(
        imageRef.current,
        { yPercent: -14 },
        {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
          },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        [numeralRef.current, titleRef.current, bodyRef.current],
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.14,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 md:py-40 px-6 md:px-16"
    >
      <div
        className="mx-auto max-w-[1500px] grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-4 items-center"
      >
        <div
          className={`relative aspect-[4/5] md:aspect-[4/5] overflow-hidden ${
            isRight ? 'lg:order-2' : 'lg:order-1'
          }`}
          ref={imageWrapRef}
        >
          <img
            ref={imageRef}
            src={chapter.image}
            alt={chapter.title.replace('\n', ' ')}
            className="absolute inset-0 h-[130%] -top-[15%] w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 border border-gold/10 pointer-events-none" />
        </div>

        <div className={`${isRight ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'}`}>
          <div ref={numeralRef} className="flex items-center gap-4 mb-8 opacity-0">
            <span className="font-display italic text-3xl text-gold/70">{chapter.numeral}.</span>
            <span ref={lineRef} className="h-px w-16 bg-gold origin-left" />
            <span className="eyebrow text-ivory-dim">{chapter.label}</span>
          </div>

          <h2
            ref={titleRef}
            className="font-display font-light text-[9vw] sm:text-5xl lg:text-6xl leading-[1.05] text-ivory whitespace-pre-line opacity-0"
          >
            {chapter.title}
          </h2>

          <p ref={bodyRef} className="mt-8 max-w-md text-ivory-dim font-light leading-relaxed opacity-0">
            {chapter.body}
          </p>
        </div>
      </div>
    </section>
  );
}
