import { useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Check,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Megaphone,
  MonitorCog,
  ScanBarcode,
  ShoppingBag,
  Workflow,
  Wrench,
} from 'lucide-react';
import { SERVICES, type ServiceItem, buildWhatsAppUrl } from '../data/companyData';
import { gsap, usePrefersReducedMotion } from '../lib/motion';
import { TiltCard } from './motion/TiltCard';

const ICON_MAP: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  MonitorCog,
  LayoutDashboard,
  ScanBarcode,
  GraduationCap,
  Globe,
  ShoppingBag,
  Workflow,
  Megaphone,
  Wrench,
};

interface ServicesSectionProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card-item', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section ref={sectionRef} id="services" className="py-16 sm:py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1455C0]">
              Company Services
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#071A36] tracking-tight">
              End-to-End Software &amp; Digital Business Solutions
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Every system is planned around your actual workflow, built for reliability, and supported directly by KN Technologies.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hello Hamza Nawaz, I would like to inquire about KN Technologies services.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1455C0] hover:text-[#168BFF] transition-colors shrink-0"
          >
            <span>Request a Service Consultation</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 services-grid">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <TiltCard key={service.id} maxTilt={3.5} className="service-card-item h-full">
                <article className="group h-full flex flex-col justify-between rounded-2xl bg-[#F5F7FB] hover:bg-white border border-slate-200/90 hover:border-[#168BFF]/50 p-6 transition-all duration-200 hover:shadow-lg hover:shadow-[#071A36]/5">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#071A36] group-hover:bg-[#1455C0] text-white flex items-center justify-center transition-all duration-200 group-hover:scale-105 mb-4">
                      <Icon className="w-5 h-5 transition-transform duration-200 group-hover:rotate-3" aria-hidden="true" />
                    </div>
                  <h3 className="text-lg font-bold text-[#071A36] mb-2">{service.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5 mb-6">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#168BFF] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(service.title)}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white group-hover:bg-[#071A36] text-[#071A36] group-hover:text-white border border-slate-200 group-hover:border-[#071A36] text-sm font-semibold transition-colors"
                  >
                    <span>Inquire About This Service</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </article>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
