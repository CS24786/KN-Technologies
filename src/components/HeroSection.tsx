import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight, Building2, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';
import { HeroCanvas3D } from './motion/HeroCanvas3D';
import { MagneticWrap } from './motion/MagneticButton';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Hamza Nawaz, I scanned your KN Technologies card / visited your website and would like to discuss a software project.'
  );

  const headlineWords = CONTACT_INFO.heroHeadline.split(' ');

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !portraitRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(portraitRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || !orbRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    orbRef.current.style.transform = `translate3d(${x * 36}px, ${y * 28}px, 0)`;
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={handlePointerMove}
      className="relative overflow-hidden bg-[#071A36] text-white pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Subtle architectural grid + card-inspired circuit traces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 240"
        fill="none"
        className="pointer-events-none absolute top-0 right-0 w-[420px] sm:w-[560px] opacity-20"
      >
        <path d="M120 0L180 60H340L390 110H540" stroke="#168BFF" strokeWidth="1.2" />
        <path d="M220 0L265 45H430L480 95H600" stroke="#8EC5FF" strokeWidth="1" />
        <circle cx="340" cy="60" r="3" fill="#168BFF" />
        <circle cx="390" cy="110" r="3" fill="#8EC5FF" />
        <circle cx="480" cy="95" r="2.5" fill="#168BFF" />
      </svg>

      {/* Interactive 3D Geometric & Particle Background */}
      <HeroCanvas3D />

      {/* Pointer-responsive electric blue ambient glow */}
      <div
        ref={orbRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[28rem] h-[28rem] rounded-full bg-[#168BFF]/20 blur-3xl transition-transform duration-300 ease-out"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 w-80 h-80 rounded-full bg-[#1455C0]/25 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Corporate Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1455C0]/30 border border-[#168BFF]/40 text-xs sm:text-sm font-medium text-[#8EC5FF]"
            >
              <Building2 className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
              <span>{CONTACT_INFO.companyName} &bull; {CONTACT_INFO.category}</span>
            </motion.div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-white">
                {headlineWords.map((word, idx) => (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.42,
                      delay: reducedMotion ? 0 : 0.08 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block mr-[0.26em]"
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>
              <motion.p
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.32 }}
                className="text-base sm:text-lg font-semibold text-slate-200"
              >
                Let&apos;s Build A Smarter Business{' '}
                <span className="text-[#168BFF] underline decoration-[#168BFF]/60 underline-offset-4">
                  Together!
                </span>
              </motion.p>
            </div>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.4 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              Custom desktop applications, business management systems, and digital solutions engineered in Pakistan to
              simplify daily operations, replace manual registers, and give business owners clear operational control.
            </motion.p>

            {/* Primary Mobile-First Conversion CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: reducedMotion ? 0 : 0.48 }}
              className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1"
            >
              <MagneticWrap>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#168BFF] hover:bg-[#1455C0] text-white font-semibold text-base transition-colors shadow-lg shadow-[#168BFF]/25 min-h-[48px]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Discuss Your Project on WhatsApp</span>
                </a>
              </MagneticWrap>

              <MagneticWrap>
                <a
                  href="#projects"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base transition-colors min-h-[48px]"
                >
                  <span>View Client Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </MagneticWrap>

              <a
                href={`tel:${CONTACT_INFO.phoneNumber}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/15 hover:border-[#168BFF]/60 text-slate-200 hover:text-white font-medium text-sm sm:text-base transition-colors min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneNumber}</span>
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.58 }}
              className="pt-3 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-300"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#168BFF] shrink-0" aria-hidden="true" />
                <span>4 Delivered Commercial Systems</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#168BFF] shrink-0" aria-hidden="true" />
                <span>Direct Founder Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#168BFF] shrink-0" aria-hidden="true" />
                <span>Custom Desktop &amp; Web Engineering</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Executive Founder Portrait Card with smooth reveal & subtle scroll parallax */}
          <motion.div
            ref={portraitRef}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl bg-[#0E2952] border border-white/15 p-3 shadow-2xl group">
              <div className="relative overflow-hidden rounded-xl aspect-[4/4.3] bg-[#071A36]">
                <img
                  src={CONTACT_INFO.founderPhoto}
                  alt="Hamza Nawaz — Founder & CEO of KN Technologies"
                  fetchPriority="high"
                  width={900}
                  height={968}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071A36] via-[#071A36]/75 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-white font-bold text-lg sm:text-xl leading-tight">
                      {CONTACT_INFO.founderName}
                    </p>
                    <p className="text-[#8EC5FF] text-xs sm:text-sm font-medium mt-0.5">
                      {CONTACT_INFO.founderTitle}
                    </p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-md bg-[#1455C0] text-white text-[11px] font-semibold tracking-wide uppercase">
                    KN Technologies
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          className="hidden sm:flex justify-center mt-10"
        >
          <a
            href="#founder-profile"
            aria-label="Scroll to Founder Profile"
            className="inline-flex flex-col items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
