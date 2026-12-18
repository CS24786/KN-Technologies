import { useEffect, useRef } from 'react';
import { CheckCircle2, Megaphone, UserCheck } from 'lucide-react';
import { LEADERSHIP_TEAM } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';

export function LeadershipSection() {
  const { ceo, cmo } = LEADERSHIP_TEAM;
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.leadership-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.leadership-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="leadership" className="py-16 sm:py-20 bg-[#F5F7FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1455C0]">
            Company Leadership
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071A36] tracking-tight">
            Executive &amp; Marketing Leadership
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Focused leadership combining software engineering, business strategy, and digital marketing execution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch leadership-grid">
          {/* Founder & CEO */}
          <article className="leadership-card group lg:col-span-7 rounded-2xl bg-[#071A36] text-white p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start">
            <div className="w-28 h-28 sm:w-36 sm:h-40 rounded-xl overflow-hidden shrink-0 border border-white/15 bg-[#0E2952]">
              <img
                src={ceo.photo}
                alt={`${ceo.name} — ${ceo.role}`}
                loading="lazy"
                width={300}
                height={340}
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>

            <div className="space-y-3 flex-1">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8EC5FF]">
                  <UserCheck className="w-3.5 h-3.5 text-[#168BFF]" aria-hidden="true" />
                  <span>Executive Leadership</span>
                </div>
                <h3 className="text-xl font-bold text-white mt-1">{ceo.name}</h3>
                <p className="text-sm font-medium text-[#168BFF]">{ceo.role}</p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {ceo.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#168BFF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Chief Marketing Officer */}
          <article className="leadership-card lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 flex flex-col justify-between shadow-sm">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1455C0]">
                    <Megaphone className="w-3.5 h-3.5 text-[#168BFF]" aria-hidden="true" />
                    <span>Marketing Leadership</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#071A36] mt-1">{cmo.name}</h3>
                  <p className="text-sm font-medium text-slate-600">{cmo.role}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-[#F5F7FB] border border-slate-200 font-medium text-[#071A36]">
                  {cmo.education}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#F5F7FB] border border-slate-200 font-medium text-[#071A36]">
                  {cmo.experience}
                </span>
              </div>

              <ul className="space-y-2">
                {cmo.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#1455C0] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
