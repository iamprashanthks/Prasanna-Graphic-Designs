import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';

export type InquiryServiceOption =
  | 'Brochure'
  | 'Poster'
  | 'Visiting Card'
  | 'Template Support'
  | 'Custom Project';

export interface InquiryPrefill {
  service: InquiryServiceOption;
  message: string;
  nonce: number;
}

interface ContactSectionProps {
  prefill: InquiryPrefill | null;
  onInquirySubmitted: (summary: string) => void;
}

const serviceOptions: InquiryServiceOption[] = [
  'Brochure',
  'Poster',
  'Visiting Card',
  'Template Support',
  'Custom Project',
];

export function ContactSection({ prefill, onInquirySubmitted }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [service, setService] = useState<InquiryServiceOption>('Brochure');
  const [message, setMessage] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setService(prefill.service);
    setMessage(prefill.message);
  }, [prefill]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !contactInfo.trim() || !message.trim()) return;

    onInquirySubmitted(
      `Thanks ${name.trim()} — your ${service.toLowerCase()} inquiry has been received. Prashanth will get back to you shortly.`
    );
    setSubmittedNote(true);
    setName('');
    setContactInfo('');
    setMessage('');
    window.setTimeout(() => setSubmittedNote(false), 5000);
  };

  return (
    <section id="contact" className="bg-white py-16 lg:py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Studio details & direct contact cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-blue-600 mb-2">Contact &amp; Inquiries</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Let’s design something clear and lasting.
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                <strong className="font-semibold text-slate-900">
                  Prasanna Graphic Designs
                </strong>{' '}
                (Established 2020) is an independent design studio run by Prashanth and named
                in honour of his mother, Prasanna. Reach out directly for print collateral,
                brand visuals, custom web tools, or template support.
              </p>
            </div>

            {/* Direct click-to-call studio cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <a
                href="tel:+910000000000"
                className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-blue-600 group-hover:border-blue-200 shrink-0 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">
                      Prashanth · Creative &amp; Digital
                    </p>
                    <p className="text-sm font-semibold font-mono text-slate-900 tabular-nums mt-0.5">
                      +91 99621 39116
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-600 whitespace-nowrap shrink-0">
                  Call
                </span>
              </a>

              <a
                href="tel:+910000000001"
                className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs transition-all"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-blue-600 group-hover:border-blue-200 shrink-0 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">
                      Prasanna · Studio Desk
                    </p>
                    <p className="text-sm font-semibold font-mono text-slate-900 tabular-nums mt-0.5">
                      +91 94448 25164
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-600 whitespace-nowrap shrink-0">
                  Call
                </span>
              </a>

              <a
                href="mailto:studio@prasannagraphics.in"
                className="group flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 hover:shadow-xs transition-all sm:col-span-2 lg:col-span-1"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-blue-600 group-hover:border-blue-200 shrink-0 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Email Studio</p>
                    <p className="text-sm font-semibold text-slate-900 truncate mt-0.5">
                      prasannagraphicdesign@gmail.com
                    </p>
                  </div>
                </div>
                <span className="text-xs font-medium text-blue-600 whitespace-nowrap shrink-0">
                  Write
                </span>
              </a>
            </div>

            <div>
              <a
                href="https://maps.google.com/?q=Prasanna+Graphic+Designs"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-400 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <MapPin className="w-4 h-4 text-blue-600" />
                Open Studio on Google Maps
                <ArrowUpRight className="w-4 h-4 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Project & Template Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="bg-slate-50/70 rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900">Start a Project or Inquiry</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Share your requirements below—typical studio response time is within 24 hours.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Karthik Nair"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    required
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="you@domain.com or +91 ..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-service"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Service Needed
                </label>
                <select
                  id="inquiry-service"
                  value={service}
                  onChange={(e) => setService(e.target.value as InquiryServiceOption)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-blue-600 focus:outline-none"
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Project Details or Message
                </label>
                <textarea
                  id="inquiry-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your brochure, poster, visiting card, or template requirement..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:border-blue-600 focus:outline-none resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Send Inquiry
                </button>

                {submittedNote && (
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Inquiry recorded successfully.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
