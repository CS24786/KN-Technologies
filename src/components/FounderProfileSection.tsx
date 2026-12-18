import { useEffect, useRef } from 'react';
import { Briefcase, CheckCircle2, Handshake } from 'lucide-react';
import {
  BUSINESS_DEV_CAPABILITIES,
  EXPERIENCE_TIMELINE,
  FOUNDER_INTRO_PARAGRAPHS,
} from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';

export function FounderProfileSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.founder-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="founder-profile"
      className="py-16 sm:py-20 bg-white border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Executive Introduction & Business Development */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5 founder-reveal">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#1455C0]">
                Founder &amp; Executive Leadership
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-[#071A36] tracking-tight">
                Hamza Nawaz — Software Engineering Meets Business Strategy
              </h2>
              <p className="mt-2 text-sm font-medium text-slate-500">
                Founder &amp; CEO &bull; Software Engineer &bull; Full-Stack Software Developer &bull; Business Development &amp; Solution Consulting
              </p>
            </div>

            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              {FOUNDER_INTRO_PARAGRAPHS.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Business Development Capabilities Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#F5F7FB] border border-slate-200 p-6 sm:p-7 founder-reveal">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#1455C0] text-white flex items-center justify-center shrink-0">
                <Handshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#071A36]">
                  Business Development &amp; Consulting
                </h3>
                <p className="text-xs text-slate-500">Direct founder-led client engagement</p>
              </div>
            </div>

            <ul className="space-y-2.5">
              {BUSINESS_DEV_CAPABILITIES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Professional Experience Timeline */}
        <div className="space-y-6 founder-reveal">
          <div className="flex items-center gap-2.5">
            <Briefcase className="w-5 h-5 text-[#1455C0]" aria-hidden="true" />
            <h3 className="text-xl sm:text-2xl font-bold text-[#071A36]">
              Professional Experience Timeline
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE_TIMELINE.map((entry) => {
              const isPrimary = entry.type === 'primary';
              return (
                <article
                  key={entry.id}
                  className={`rounded-2xl p-6 border ${
                    isPrimary
                      ? 'bg-[#071A36] text-white border-[#071A36]'
                      : 'bg-[#F5F7FB] text-[#071A36] border-slate-200 shadow-sm'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        isPrimary
                          ? 'bg-[#168BFF]/20 text-[#8EC5FF] border border-[#168BFF]/40'
                          : 'bg-[#1455C0]/10 text-[#1455C0] border border-[#1455C0]/20'
                      }`}
                    >
                      {entry.period}
                    </span>
                    <span className={`text-xs font-semibold ${isPrimary ? 'text-slate-300' : 'text-slate-600'}`}>
                      {entry.organization}
                    </span>
                  </div>

                  <h4 className={`text-lg font-bold ${isPrimary ? 'text-white' : 'text-[#071A36]'}`}>
                    {entry.role}
                  </h4>
                  <p className={`mt-2 text-sm leading-relaxed ${isPrimary ? 'text-slate-300' : 'text-slate-600'}`}>
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className={`flex items-start gap-2 text-sm ${
                          isPrimary ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isPrimary ? 'text-[#168BFF]' : 'text-[#1455C0]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
