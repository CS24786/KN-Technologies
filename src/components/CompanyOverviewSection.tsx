import { useEffect, useRef } from 'react';
import { Compass, Eye, Shield } from 'lucide-react';
import { ABOUT_COMPANY } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';

export function CompanyOverviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.overview-card', {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.overview-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="about" className="py-16 sm:py-20 bg-[#F5F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1455C0]">
            About KN Technologies
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#071A36] tracking-tight">
            Practical Digital Systems Built for Real Business Operations
          </h2>
          <div className="space-y-3 text-slate-700 text-base sm:text-lg leading-relaxed">
            {ABOUT_COMPANY.description.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overview-grid">
          {/* Mission */}
          <div className="overview-card rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-11 h-11 rounded-xl bg-[#071A36] text-white flex items-center justify-center mb-4">
              <Compass className="w-5 h-5 text-[#168BFF]" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#071A36] mb-2">Our Mission</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {ABOUT_COMPANY.mission}
            </p>
          </div>

          {/* Vision */}
          <div className="overview-card rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-11 h-11 rounded-xl bg-[#1455C0] text-white flex items-center justify-center mb-4">
              <Eye className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-[#071A36] mb-2">Our Vision</h3>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {ABOUT_COMPANY.vision}
            </p>
          </div>

          {/* Core Values */}
          <div className="overview-card rounded-2xl bg-[#071A36] text-white p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-11 h-11 rounded-xl bg-[#168BFF]/20 text-[#168BFF] flex items-center justify-center mb-4">
              <Shield className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Core Values</h3>
            <ul className="space-y-2">
              {ABOUT_COMPANY.coreValues.map((value) => (
                <li key={value} className="flex items-center gap-2.5 text-sm text-slate-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF] shrink-0" aria-hidden="true" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
