import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '../lib/scroll';
import { awards, testimonial } from '../data/content';

export default function AwardsAndTestimonial() {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.award-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
        }
      );

      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: { trigger: quoteRef.current, start: 'top 78%' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full px-6 md:px-16 py-28 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="hairline mb-16" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-28 md:mb-36">
          {awards.map((a) => (
            <div key={a.label} className="award-item text-center opacity-0">
              <p className="font-display italic text-lg md:text-xl text-ivory mb-2">{a.label}</p>
              <p className="eyebrow text-ivory-dim/70">{a.detail}</p>
            </div>
          ))}
        </div>

        <blockquote ref={quoteRef} className="max-w-3xl mx-auto text-center opacity-0">
          <p className="font-display font-light italic text-2xl md:text-4xl leading-snug text-ivory">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <cite className="mt-8 block eyebrow text-gold not-italic">{testimonial.attribution}</cite>
        </blockquote>

        <div className="hairline mt-16" />
      </div>
    </section>
  );
}
