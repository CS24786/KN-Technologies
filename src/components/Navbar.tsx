import { useEffect, useRef, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/companyData';
import { MagneticWrap } from './motion/MagneticButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact', href: '#contact' },
];

export function BrandLogo({ light = true }: { light?: boolean }) {
  return (
    <a href="#home" className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-lg">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 56"
        fill="none"
        className="w-9 h-8 sm:w-11 sm:h-9 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="navKnGrad" x1="6" y1="44" x2="54" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={light ? '#168BFF' : '#071A36'} />
            <stop offset="55%" stopColor={light ? '#4DA6FF' : '#1455C0'} />
            <stop offset="100%" stopColor="#168BFF" />
          </linearGradient>
        </defs>
        {/* Top & bottom orbital swoosh matching business card */}
        <path
          d="M15 14C27 5 43 6 49 14"
          stroke="#168BFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M13 43C23 49 38 48 45 43"
          stroke={light ? '#8EC5FF' : '#1455C0'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Slanted K */}
        <path
          d="M10 41L15 17H21L18.5 28L28 17H34.5L23.5 28.5L30.5 41H24L18 30L15.8 41H10Z"
          fill="url(#navKnGrad)"
        />
        {/* Slanted N */}
        <path
          d="M29.5 41L34.5 17H40L44 31L47 17H52L47 41H41.5L37.5 27L34.5 41H29.5Z"
          fill="url(#navKnGrad)"
        />
        {/* Digital pixel squares */}
        <rect x="49" y="7" width="3.5" height="3.5" rx="0.6" fill="#168BFF" />
        <rect x="54" y="9.5" width="3.5" height="3.5" rx="0.6" fill={light ? '#FFFFFF' : '#071A36'} />
        <rect x="51.5" y="14.5" width="3" height="3" rx="0.5" fill="#168BFF" />
      </svg>
      <div className="flex flex-col leading-none min-w-0">
        <span className={`font-extrabold tracking-tight text-sm sm:text-lg whitespace-nowrap ${light ? 'text-white' : 'text-[#071A36]'}`}>
          <span className="text-[#168BFF]">KN</span> TECHNOLOGIES
        </span>
        <span className={`text-[8.5px] sm:text-[9.5px] uppercase tracking-wider sm:tracking-widest font-semibold mt-0.5 whitespace-nowrap ${light ? 'text-slate-300' : 'text-slate-600'}`}>
          Software &amp; Business Solutions
        </span>
      </div>
    </a>
  );
}

export function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setIsDrawerOpen(true);
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsDrawerOpen(false);
  };

  const whatsappQuickUrl = buildWhatsAppUrl(
    'Hello Hamza Nawaz, I visited the KN Technologies website and would like to discuss a software solution for my business.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#071A36]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-[#071A36]/15'
          : 'bg-[#071A36] border-b border-white/10'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1455C0] via-[#168BFF] to-[#8EC5FF] origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2.5 flex items-center justify-between gap-3">
        <BrandLogo light />

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-slate-200 hover:text-white transition-colors py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded after:content-[''] after:absolute after:left-0 after:bottom-1 after:h-[2px] after:w-full after:bg-[#168BFF] after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:inline-flex">
            <MagneticWrap>
              <a
                href={whatsappQuickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#168BFF] hover:bg-[#1455C0] text-white text-sm font-semibold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Founder</span>
              </a>
            </MagneticWrap>
          </div>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open navigation menu"
            aria-expanded={isDrawerOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer using native modal <dialog> */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile Navigation"
        onClose={() => setIsDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(21rem,85vw)] bg-[#071A36] text-white p-0 border-l border-white/10 shadow-2xl"
      >
        <div className="flex flex-col h-full p-5">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <BrandLogo light />
            <button
              type="button"
              onClick={closeDrawer}
              autoFocus
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 bg-white/5 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Links" className="flex flex-col gap-1 py-6 flex-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeDrawer}
                className="px-3 py-3.5 rounded-lg text-base font-medium text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-white/10 space-y-3">
            <p className="text-xs text-slate-400">
              Direct line to {CONTACT_INFO.founderName} ({CONTACT_INFO.founderTitle})
            </p>
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#168BFF] hover:bg-[#1455C0] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
            <a
              href={`tel:${CONTACT_INFO.phoneNumber}`}
              onClick={closeDrawer}
              className="w-full inline-flex items-center justify-center px-4 py-3 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/5 transition-colors"
            >
              Call {CONTACT_INFO.phoneNumber}
            </a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
