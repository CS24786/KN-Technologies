import { useEffect, useRef } from 'react';
import { CheckCircle2, Code2, ShieldCheck } from 'lucide-react';
import { SKILL_CATEGORIES, WHY_CHOOSE_US } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';

export function WhyChooseAndTechSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-item', {
        x: -16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.why-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.tech-card', {
        y: 22,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.tech-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} className="py-16 sm:py-20 bg-[#F5F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Why Choose Us */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1455C0]">
                <ShieldCheck className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                <span>Why Choose KN Technologies?</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071A36] tracking-tight">
                Direct Accountability &amp; Business-First Engineering
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Businesses work with KN Technologies because we take time to understand how your operation actually runs before writing a single line of code.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 why-grid">
              {WHY_CHOOSE_US.map((point) => (
                <div
                  key={point}
                  className="why-item flex items-start gap-3 rounded-xl bg-[#F5F7FB] border border-slate-200/80 p-4 hover:border-[#168BFF]/40 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1455C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm font-medium text-[#071A36]">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Technical Expertise */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1455C0]">
                <Code2 className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                <span>Technical Expertise</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071A36] tracking-tight">
                Technology Stack &amp; Engineering Capabilities
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md">
              We select the right tools for each client&apos;s deployment environment—desktop offline, local database, or full-stack web.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tech-grid">
            {SKILL_CATEGORIES.map((group) => (
              <div
                key={group.category}
                className="tech-card rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#1455C0] mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-[#F5F7FB] border border-slate-200 hover:border-[#168BFF] hover:bg-white text-sm font-medium text-[#071A36] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
