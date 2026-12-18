import { useEffect, useRef } from 'react';
import { PROCESS_STEPS } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.process-step-card', {
        y: 26,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.process-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1455C0]">
            How We Work
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#071A36] tracking-tight">
            Our Five-Step Delivery Process
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            A clear, structured workflow from initial business discovery to staff training and ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 process-grid">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="process-step-card relative rounded-2xl bg-[#F5F7FB] border border-slate-200 hover:border-[#168BFF]/50 p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
            >
              <div>
                <div className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#071A36] text-[#8EC5FF] text-xs font-bold tracking-widest mb-4">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-[#071A36] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
