import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  CONTACT_SERVICE_OPTIONS,
  formatContactWhatsAppMessage,
  type ContactSubmissionData,
} from '../data/siteData';
import { LUXURY_EASE, MaskedReveal } from '../components/MotionPrimitives';

interface ContactPageProps {
  initialService?: string;
}

type FieldErrors = Partial<Record<keyof ContactSubmissionData, string>>;

export function ContactPage({ initialService }: ContactPageProps) {
  const [formData, setFormData] = useState<ContactSubmissionData>({
    fullName: '',
    businessName: '',
    phone: '',
    email: '',
    service: initialService && CONTACT_SERVICE_OPTIONS.includes(initialService as (typeof CONTACT_SERVICE_OPTIONS)[number])
      ? initialService
      : CONTACT_SERVICE_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (
      initialService &&
      CONTACT_SERVICE_OPTIONS.includes(
        initialService as (typeof CONTACT_SERVICE_OPTIONS)[number]
      )
    ) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validate = (): FieldErrors => {
    const nextErrors: FieldErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters.';
    }

    if (!formData.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }

    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    } else if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Enter a valid phone number (10 to 15 digits).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Enter a valid email address (for example: name@business.com).';
    }

    if (!formData.service) {
      nextErrors.service = 'Please select a service.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Please share a brief message about what you need.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please include at least a short sentence (10+ characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (
    field: keyof ContactSubmissionData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      return;
    }

    setErrors({});
    const readableMessage = formatContactWhatsAppMessage(formData);
    const waUrl = buildWhatsAppUrl(readableMessage);
    setSubmittedText(readableMessage);
    setSubmittedUrl(waUrl);
    setCopied(false);

    // Open WhatsApp click-to-chat via anchor navigation to avoid window.open restrictions
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setSubmittedText('');
    setCopied(false);
    setFormData({
      fullName: '',
      businessName: '',
      phone: '',
      email: '',
      service: CONTACT_SERVICE_OPTIONS[0],
      message: '',
    });
    setErrors({});
  };

  const inputBase = (hasError: boolean) =>
    `w-full rounded-lg border bg-[#0E0E0E] px-4 py-3 text-sm text-white placeholder:text-[#A3A3A3]/60 transition-colors focus:outline-none focus:border-[#FF6B00] ${
      hasError ? 'border-[#FF6B00]' : 'border-white/15 hover:border-white/30'
    }`;

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#FF6B00] uppercase">
                Start a Conversation
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] font-bold tracking-[-0.03em] leading-[1.05] text-white">
                <MaskedReveal delay={0.08}>
                  <span>CONTACT US</span>
                </MaskedReveal>
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: LUXURY_EASE }}
                className="text-base leading-relaxed text-[#A3A3A3]"
              >
                Tell us about your business and the NFC product or agency service
                you need. Submitting the form prepares your structured enquiry and
                opens WhatsApp directly so you can send it immediately.
              </motion.p>
            </div>

            <div className="space-y-6 border-t border-white/10 pt-8">
              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
                  Direct WhatsApp
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Hello THE HUSTLE MEDIA, I would like to connect regarding your services.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 font-display text-xl font-semibold text-white transition-colors hover:text-[#FF6B00] tabular-nums"
                >
                  <MessageCircle className="h-5 w-5 text-[#FF6B00]" aria-hidden="true" />
                  {BRAND.whatsappDisplay}
                  <ArrowUpRight
                    className="h-4 w-4 text-[#A3A3A3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF6B00]"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
                  Location
                </p>
                <p className="flex items-center gap-2 text-base text-white">
                  <MapPin className="h-4 w-4 text-[#FF6B00] shrink-0" aria-hidden="true" />
                  {BRAND.location}
                </p>
              </div>
            </div>

            <div className="border border-white/10 bg-[#0B0B0B] p-6 space-y-2">
              <p className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                How Submissions Work
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#A3A3A3]">
                We do not store your details in a background database. Your form
                automatically formats a clear WhatsApp click-to-chat message to{' '}
                <span className="text-white tabular-nums">{BRAND.whatsappDisplay}</span>{' '}
                so your enquiry goes straight to us.
              </p>
            </div>
          </div>

          {/* Right Column: Validated WhatsApp Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/10 bg-[#0B0B0B] p-6 sm:p-10">
              {submittedUrl ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#FF6B00]"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl font-bold text-white">
                        Ready to Send on WhatsApp
                      </h2>
                      <p className="text-sm leading-relaxed text-[#A3A3A3]">
                        Your enquiry has been formatted into a WhatsApp message. It
                        has not been saved to a database — please press Send inside
                        WhatsApp to reach us directly.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#050505] p-5">
                    <p className="mb-2 text-xs font-medium tracking-[0.14em] text-[#A3A3A3] uppercase">
                      Prepared Message Preview
                    </p>
                    <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-white/90">
                      {submittedText}
                    </pre>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-6 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Open WhatsApp Message
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FF6B00] hover:text-[#FF6B00] cursor-pointer whitespace-nowrap"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#FF6B00]" aria-hidden="true" />
                          Message Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Message
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-4 py-3.5 text-sm font-medium text-[#A3A3A3] transition-colors hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#FF6B00]/60 bg-[#FF6B00]/10 px-4 py-3 text-sm text-white"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B00]"
                        aria-hidden="true"
                      />
                      <span>
                        Please review the highlighted fields before continuing to WhatsApp.
                      </span>
                    </div>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-fullName"
                        className="block text-xs font-semibold tracking-[0.1em] text-white uppercase"
                      >
                        Full Name <span className="text-[#FF6B00]">*</span>
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                        className={inputBase(Boolean(errors.fullName))}
                      />
                      {errors.fullName && (
                        <p id="err-fullName" className="flex items-center gap-1.5 text-xs text-[#FF6B00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-businessName"
                        className="block text-xs font-semibold tracking-[0.1em] text-white uppercase"
                      >
                        Business Name <span className="text-[#FF6B00]">*</span>
                      </label>
                      <input
                        id="contact-businessName"
                        type="text"
                        autoComplete="organization"
                        value={formData.businessName}
                        onChange={(e) => handleFieldChange('businessName', e.target.value)}
                        placeholder="Your company or brand"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'err-businessName' : undefined}
                        className={inputBase(Boolean(errors.businessName))}
                      />
                      {errors.businessName && (
                        <p id="err-businessName" className="flex items-center gap-1.5 text-xs text-[#FF6B00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.businessName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold tracking-[0.1em] text-white uppercase"
                      >
                        Phone Number <span className="text-[#FF6B00]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+91 00000 00000"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-phone' : undefined}
                        className={inputBase(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="flex items-center gap-1.5 text-xs text-[#FF6B00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold tracking-[0.1em] text-white uppercase"
                      >
                        Email Address <span className="text-[#FF6B00]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@business.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        className={inputBase(Boolean(errors.email))}
                      />
                      {errors.email && (
                        <p id="err-email" className="flex items-center gap-1.5 text-xs text-[#FF6B00]">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold tracking-[0.1em] text-white uppercase"
                    >
                      Service Interested In <span className="text-[#FF6B00]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      value={formData.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'err-service' : undefined}
                      className={inputBase(Boolean(errors.service))}
                    >
                      {CONTACT_SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option} className="bg-[#0E0E0E] text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="err-service" className="flex items-center gap-1.5 text-xs text-[#FF6B00]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold tracking-[0.1em] text-white uppercase"
                    >
                      Message <span className="text-[#FF6B00]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      placeholder="Share your requirements, quantity (for NFC products), or project goals..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'err-message' : undefined}
                      className={`${inputBase(Boolean(errors.message))} resize-y`}
                    />
                    {errors.message && (
                      <p id="err-message" className="flex items-center gap-1.5 text-xs text-[#FF6B00]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#FF6B00] px-7 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-[#FF7E24] focus-visible:outline-2 focus-visible:outline-white cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send Enquiry via WhatsApp
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="text-xs text-[#A3A3A3]">
                      Opens WhatsApp with your details pre-filled
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
