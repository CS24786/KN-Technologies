import { useRef, useState } from 'react';
import { ExternalLink, Mail, MessageCircle, Phone, Send, User } from 'lucide-react';
import { CONTACT_INFO, SERVICES, buildWhatsAppUrl } from '../data/companyData';

interface ContactSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

interface FormState {
  clientName: string;
  businessName: string;
  phone: string;
  description: string;
}

type FieldName = keyof FormState | 'service';

export function ContactSection({ selectedService, onServiceChange }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    clientName: '',
    businessName: '',
    phone: '',
    description: '',
  });

  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [generatedUrl, setGeneratedUrl] = useState<string | null>(null);

  const clientNameRef = useRef<HTMLInputElement>(null);
  const businessNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const getFieldValue = (name: FieldName): string =>
    name === 'service' ? selectedService : form[name];

  const validateField = (name: FieldName, value: string): string => {
    const trimmed = value.trim();
    switch (name) {
      case 'clientName':
        return trimmed.length < 2 ? 'Please enter your name (at least 2 characters).' : '';
      case 'businessName':
        return trimmed.length < 2 ? 'Please enter your business or organization name.' : '';
      case 'phone': {
        const digits = trimmed.replace(/\D/g, '');
        return digits.length < 10 ? 'Please enter a valid phone or WhatsApp number.' : '';
      }
      case 'service':
        return !trimmed ? 'Please select a required service.' : '';
      case 'description':
        return trimmed.length < 10
          ? 'Please briefly describe your project or business requirement (at least 10 characters).'
          : '';
      default:
        return '';
    }
  };

  const handleChange = (name: Exclude<FieldName, 'service'>, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const msg = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
    }
  };

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const msg = validateField(name, getFieldValue(name));
    setErrors((prev) => ({ ...prev, [name]: msg || undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const fieldOrder: FieldName[] = [
      'clientName',
      'businessName',
      'phone',
      'service',
      'description',
    ];
    const newErrors: Partial<Record<FieldName, string>> = {};
    let firstInvalid: FieldName | null = null;

    for (const field of fieldOrder) {
      const err = validateField(field, getFieldValue(field));
      if (err) {
        newErrors[field] = err;
        if (!firstInvalid) firstInvalid = field;
      }
    }

    setErrors(newErrors);
    setTouched({
      clientName: true,
      businessName: true,
      phone: true,
      service: true,
      description: true,
    });

    if (firstInvalid) {
      const refMap: Record<FieldName, React.RefObject<HTMLElement | null>> = {
        clientName: clientNameRef,
        businessName: businessNameRef,
        phone: phoneRef,
        service: serviceRef,
        description: descriptionRef,
      };
      refMap[firstInvalid].current?.focus();
      return;
    }

    const formattedMessage = [
      `*New Project Inquiry — KN Technologies*`,
      `*Client Name:* ${form.clientName.trim()}`,
      `*Business Name:* ${form.businessName.trim()}`,
      `*Phone Number:* ${form.phone.trim()}`,
      `*Required Service:* ${selectedService.trim()}`,
      `*Project Description:* ${form.description.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(formattedMessage);
    setGeneratedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Hello Hamza Nawaz, I would like to discuss a software solution for my business.'
  );

  return (
    <section id="contact" className="py-16 sm:py-22 bg-[#071A36] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Direct Founder Contact */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8EC5FF]">
                Contact &amp; Project Inquiry
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                {CONTACT_INFO.tagline}
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                All project discussions, software demonstrations, and business inquiries are handled directly by our Founder &amp; CEO.
              </p>
            </div>

            {/* Founder Direct Card */}
            <div className="rounded-2xl bg-[#0E2952] border border-white/15 p-5 space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <div className="w-11 h-11 rounded-xl bg-[#168BFF]/20 text-[#168BFF] flex items-center justify-center shrink-0">
                  <User className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold text-white text-base">{CONTACT_INFO.founderName}</p>
                  <p className="text-xs text-[#8EC5FF]">{CONTACT_INFO.founderTitle}</p>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between w-full px-4 py-3.5 rounded-xl bg-[#168BFF] hover:bg-[#1455C0] text-white font-semibold text-sm transition-colors min-h-[48px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    <span>WhatsApp: {CONTACT_INFO.whatsappNumber}</span>
                  </span>
                  <ExternalLink className="w-4 h-4 opacity-80" aria-hidden="true" />
                </a>

                <a
                  href={`tel:${CONTACT_INFO.phoneNumber}`}
                  className="flex items-center justify-between w-full px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors min-h-[48px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                    <span>Call: {CONTACT_INFO.phoneNumber}</span>
                  </span>
                </a>

                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent('Project Inquiry — KN Technologies')}`}
                  className="flex items-center justify-between w-full px-4 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors min-h-[48px]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-[#168BFF]" aria-hidden="true" />
                    <span className="break-all">{CONTACT_INFO.email}</span>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: WhatsApp-Routed Project Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl bg-white text-[#071A36] p-6 sm:p-8 shadow-2xl">
            <div className="mb-6">
              <h3 className="text-xl sm:text-2xl font-bold text-[#071A36]">
                Start a Project Inquiry
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Complete the details below to generate a pre-formatted WhatsApp inquiry directly to {CONTACT_INFO.founderName}.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Client Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="clientName" className="text-sm font-semibold text-[#071A36]">
                    Client Name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={clientNameRef}
                    id="clientName"
                    name="clientName"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={form.clientName}
                    onChange={(e) => handleChange('clientName', e.target.value)}
                    onBlur={() => handleBlur('clientName')}
                    aria-invalid={Boolean(touched.clientName && errors.clientName)}
                    aria-describedby={errors.clientName ? 'clientName-error' : undefined}
                    placeholder="e.g. Muhammad Ali"
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-[#071A36] placeholder:text-slate-400 focus:outline-none focus:border-[#1455C0] focus:ring-2 focus:ring-[#168BFF]/25"
                  />
                  {touched.clientName && errors.clientName && (
                    <p id="clientName-error" className="text-xs font-medium text-red-600">
                      {errors.clientName}
                    </p>
                  )}
                </div>

                {/* Business Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="businessName" className="text-sm font-semibold text-[#071A36]">
                    Business Name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={businessNameRef}
                    id="businessName"
                    name="businessName"
                    type="text"
                    required
                    autoComplete="organization"
                    enterKeyHint="next"
                    value={form.businessName}
                    onChange={(e) => handleChange('businessName', e.target.value)}
                    onBlur={() => handleBlur('businessName')}
                    aria-invalid={Boolean(touched.businessName && errors.businessName)}
                    aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                    placeholder="e.g. Al-Noor Traders"
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-[#071A36] placeholder:text-slate-400 focus:outline-none focus:border-[#1455C0] focus:ring-2 focus:ring-[#168BFF]/25"
                  />
                  {touched.businessName && errors.businessName && (
                    <p id="businessName-error" className="text-xs font-medium text-red-600">
                      {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Phone Number */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="phone" className="text-sm font-semibold text-[#071A36]">
                    Phone / WhatsApp Number <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={phoneRef}
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    enterKeyHint="next"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    aria-invalid={Boolean(touched.phone && errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    placeholder="e.g. 03XX-XXXXXXX"
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-[#071A36] placeholder:text-slate-400 focus:outline-none focus:border-[#1455C0] focus:ring-2 focus:ring-[#168BFF]/25"
                  />
                  {touched.phone && errors.phone && (
                    <p id="phone-error" className="text-xs font-medium text-red-600">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Required Service */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="service" className="text-sm font-semibold text-[#071A36]">
                    Required Service <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={serviceRef}
                    id="service"
                    name="service"
                    required
                    value={selectedService}
                    onChange={(e) => onServiceChange(e.target.value)}
                    onBlur={() => handleBlur('service')}
                    aria-invalid={Boolean(touched.service && errors.service)}
                    aria-describedby={errors.service ? 'service-error' : undefined}
                    className="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-[#071A36] focus:outline-none focus:border-[#1455C0] focus:ring-2 focus:ring-[#168BFF]/25"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                  {touched.service && errors.service && (
                    <p id="service-error" className="text-xs font-medium text-red-600">
                      {errors.service}
                    </p>
                  )}
                </div>
              </div>

              {/* Project Description */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="description" className="text-sm font-semibold text-[#071A36]">
                  Project Description <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={descriptionRef}
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  onBlur={() => handleBlur('description')}
                  aria-invalid={Boolean(touched.description && errors.description)}
                  aria-describedby={errors.description ? 'description-error' : undefined}
                  placeholder="Briefly describe your current workflow, challenges, and what you want the software to handle..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base text-[#071A36] placeholder:text-slate-400 focus:outline-none focus:border-[#1455C0] focus:ring-2 focus:ring-[#168BFF]/25"
                />
                {touched.description && errors.description && (
                  <p id="description-error" className="text-xs font-medium text-red-600">
                    {errors.description}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#1455C0] hover:bg-[#071A36] text-white font-semibold text-base transition-colors shadow-md cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Inquiry via WhatsApp</span>
              </button>

              {generatedUrl && (
                <div
                  role="status"
                  className="rounded-xl bg-[#F5F7FB] border border-[#168BFF]/40 p-4 text-sm text-[#071A36] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <span>
                    WhatsApp inquiry prepared for <strong>{CONTACT_INFO.founderName}</strong>. If WhatsApp did not open automatically, click the link:
                  </span>
                  <a
                    href={generatedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-[#1455C0] hover:underline shrink-0"
                  >
                    <span>Open WhatsApp</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
