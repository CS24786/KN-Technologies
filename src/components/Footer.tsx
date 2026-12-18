import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '../data/companyData';
import { BrandLogo } from './Navbar';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="bg-[#051226] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <BrandLogo light />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              {CONTACT_INFO.tagline} Practical custom software engineering and business solutions based in {CONTACT_INFO.location}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Projects</a></li>
              <li><a href="#leadership" className="hover:text-white transition-colors">Leadership</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Founder Direct Contact
            </h3>
            <p className="text-sm text-white font-medium">
              {CONTACT_INFO.founderName} — Founder &amp; CEO
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl('Hello Hamza Nawaz, I visited KN Technologies.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#168BFF] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                  <span>WhatsApp: {CONTACT_INFO.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phoneNumber}`}
                  className="inline-flex items-center gap-2 hover:text-[#168BFF] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                  <span>Phone: {CONTACT_INFO.phoneNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#168BFF] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>&copy; {CURRENT_YEAR} {CONTACT_INFO.companyName}. All rights reserved.</p>
          <p>Software &amp; Business Solutions &bull; {CONTACT_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}
