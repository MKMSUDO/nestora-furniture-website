import { useState, useEffect, useMemo, type FormEvent } from 'react';
import { ArrowRight, Check, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type AppRoute, type SavedEnquiry } from '../data/catalogue';
import { BRAND_PROFILE, SOCIAL_PROFILES } from '../data/brand';
import { CONTACT_FAQS } from '../data/faqs';
import { ResilientImage } from './ResilientImage';
import { AppLink } from './AppLink';
import { FaqSection } from './FaqSection';

interface ContactViewProps {
  prefillSubject?: string;
  prefillNotes?: string;
  enquiries: SavedEnquiry[];
  onSubmitEnquiry: (entry: Omit<SavedEnquiry, 'id' | 'submittedAt'>) => void;
  onNavigate?: (route: AppRoute) => void;
}

const GENERAL_OPTION = 'General Question';
const SHOWROOM_IMAGE = '/src/assets/images/home_story_atelier_1797947115327.webp';

function matchProductOption(prefill?: string): string {
  if (!prefill) return GENERAL_OPTION;
  const lower = prefill.toLowerCase();
  const matched = PRODUCTS.find(
    (p) => lower.includes(p.id) || lower.includes(p.refId.toLowerCase()) || lower.includes(p.name.toLowerCase())
  );
  if (matched) return `${matched.name} (${matched.refId})`;
  return GENERAL_OPTION;
}

export function ContactView({
  prefillSubject,
  prefillNotes,
  enquiries,
  onSubmitEnquiry,
  onNavigate,
}: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [productOfInterest, setProductOfInterest] = useState(() =>
    matchProductOption(prefillSubject)
  );
  const [message, setMessage] = useState(prefillNotes ?? '');
  const [error, setError] = useState<string | null>(null);
  const [submittedDetails, setSubmittedDetails] = useState<{
    name: string;
    topic: string;
  } | null>(null);

  const groupedProducts = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        items: PRODUCTS.filter((p) => p.category === category),
      })),
    []
  );

  useEffect(() => {
    if (prefillSubject) {
      setProductOfInterest(matchProductOption(prefillSubject));
      setSubmittedDetails(null);
    }
    if (prefillNotes) {
      setMessage(prefillNotes);
      setSubmittedDetails(null);
    }
  }, [prefillSubject, prefillNotes]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name so we know how to address our reply.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!trimmedMessage) {
      setError('Please share a short message about how we can help.');
      return;
    }

    const isProductEnquiry = productOfInterest !== GENERAL_OPTION;
    const enquiryType = isProductEnquiry
      ? 'Product Enquiry'
      : prefillSubject && prefillSubject !== GENERAL_OPTION
        ? prefillSubject
        : 'General Question';

    const subject = isProductEnquiry
      ? productOfInterest
      : prefillSubject?.trim() || 'General Question';

    setError(null);
    onSubmitEnquiry({
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      enquiryType,
      subject,
      message: trimmedMessage,
    });

    setSubmittedDetails({ name: trimmedName, topic: subject });
    setName('');
    setEmail('');
    setPhone('');
    setProductOfInterest(GENERAL_OPTION);
    setMessage('');
  };

  return (
    <div className="flex flex-col bg-light-surface">
      {/* 1. Welcoming Editorial Introduction */}
      <section className="bg-light-surface border-b border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-10 pb-10 md:pt-16 md:pb-14">
          <div className="pb-6 mb-8 border-b border-charcoal/12 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.55px] text-light-on-surface-variant">
            <span>NESTORA Studio</span>
            <span>Enquiries &amp; Showrooms</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col gap-3">
              <span className="font-label text-[11.5px] leading-4 font-medium uppercase tracking-[1px] text-light-primary">
                Get in Touch
              </span>
              <h1 className="font-display text-[38px] leading-[46px] sm:text-[50px] sm:leading-[58px] lg:text-[62px] lg:leading-[70px] tracking-[-0.6px] font-normal text-charcoal text-balance">
                Contact Us
              </h1>
            </div>

            <div className="lg:col-span-5 lg:pb-1.5">
              <p className="font-body text-[15.5px] md:text-[16.5px] leading-[27px] text-light-on-surface-variant max-w-[46ch] text-pretty">
                Whether you have a question about a specific piece, would like to explore finish samples, or simply want advice on fitting furniture into your home, we would love to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Contact & Enquiry Split */}
      <section className="bg-light-surface-container-low py-14 md:py-20 lg:py-24 border-b border-charcoal/12">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Organised Contact Information + Studio Photo */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container">
              <ResilientImage
                src={SHOWROOM_IMAGE}
                alt="NESTORA studio table with walnut timber blocks, travertine stone samples, and linen fabric swatches"
                fallbackLabel="NESTORA Studio"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                  Studio Details
                </span>
                <h2 className="font-display text-[26px] leading-[34px] md:text-[30px] md:leading-[38px] font-normal text-charcoal">
                  Showroom &amp; Contact Information
                </h2>
              </div>

              <dl className="divide-y divide-charcoal/12 border-y border-charcoal/12 text-[14.5px] leading-[23px]">
                <div className="py-4 flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-light-primary mt-1 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-[0.85px] text-light-on-surface-variant mb-0.5">
                      Showroom Address
                    </dt>
                    <dd className="text-charcoal">{BRAND_PROFILE.address.formatted}</dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-4 h-4 text-light-primary mt-1 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-[0.85px] text-light-on-surface-variant mb-0.5">
                      Email
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${BRAND_PROFILE.email}`}
                        className="text-charcoal hover:text-light-primary transition-colors underline underline-offset-4 decoration-charcoal/25 hover:decoration-light-primary"
                      >
                        {BRAND_PROFILE.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-light-primary mt-1 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-[0.85px] text-light-on-surface-variant mb-0.5">
                      Telephone
                    </dt>
                    <dd className="text-charcoal tabular-nums">
                      <a
                        href={`tel:${BRAND_PROFILE.phoneSchema}`}
                        className="hover:text-light-primary transition-colors"
                      >
                        {BRAND_PROFILE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-light-primary mt-1 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-[0.85px] text-light-on-surface-variant mb-0.5">
                      Viewing Hours
                    </dt>
                    <dd className="text-charcoal">{BRAND_PROFILE.hours}</dd>
                    <dd className="text-light-on-surface-variant text-[13px] mt-0.5">
                      {BRAND_PROFILE.hoursNote}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Social Links */}
              <div className="flex flex-col gap-3">
                <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                  Follow {BRAND_PROFILE.name}
                </span>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {SOCIAL_PROFILES.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        profile.isPlaceholder
                          ? `${profile.label} placeholder URL — replace with live ${BRAND_PROFILE.name} account`
                          : `${BRAND_PROFILE.name} on ${profile.label}`
                      }
                      aria-label={
                        profile.isPlaceholder
                          ? `${BRAND_PROFILE.name} on ${profile.label} (placeholder profile)`
                          : `${BRAND_PROFILE.name} on ${profile.label}`
                      }
                      className="font-label text-[11.5px] uppercase tracking-[0.75px] text-charcoal hover:text-light-primary transition-colors whitespace-nowrap shrink-0 pb-0.5 border-b border-transparent hover:border-light-primary"
                    >
                      {profile.label}
                    </a>
                  ))}
                </div>
                {BRAND_PROFILE.contactIsPlaceholder && (
                  <p className="font-body text-[12px] leading-[18px] text-light-on-surface-variant/80">
                    Placeholder showroom address, phone number, email, and social links — replace with verified live details before launch.
                  </p>
                )}
              </div>
            </div>

            {enquiries.length > 0 && (
              <div className="pt-6 border-t border-charcoal/12 flex flex-col gap-4">
                <h3 className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                  Your Recent Enquiries ({enquiries.length})
                </h3>
                <ul className="divide-y divide-charcoal/12 border-y border-charcoal/12">
                  {enquiries.slice(0, 3).map((item) => (
                    <li key={item.id} className="py-3.5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-body text-[14px] font-medium text-charcoal truncate">
                          {item.subject}
                        </span>
                        <span className="font-mono text-[11px] text-light-on-surface-variant shrink-0 tabular-nums">
                          {new Date(item.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <span className="font-body text-[12px] text-light-on-surface-variant">
                        {item.enquiryType}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Simple, Welcoming Enquiry Form */}
          <div className="lg:col-span-7 bg-light-surface border border-charcoal/12 p-7 sm:p-10 md:p-12">
            {submittedDetails ? (
              <div className="py-12 md:py-16 flex flex-col items-start gap-5">
                <div className="w-11 h-11 rounded-full bg-charcoal text-off-white flex items-center justify-center">
                  <Check className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2 max-w-lg">
                  <span className="font-label text-[11px] uppercase tracking-[0.95px] text-light-primary font-medium">
                    Message Sent
                  </span>
                  <h2 className="font-display text-[30px] leading-[38px] font-normal text-charcoal">
                    Thank you, {submittedDetails.name}
                  </h2>
                  <p className="font-body text-[15px] leading-[25px] text-light-on-surface-variant">
                    We have recorded your enquiry regarding{' '}
                    <span className="text-charcoal font-medium">{submittedDetails.topic}</span>. Our team aims to respond within one business day with helpful details on finishes, dimensions, or availability.
                  </p>
                </div>
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setSubmittedDetails(null)}
                    className="px-6 py-3.5 rounded-[2px] bg-charcoal text-off-white font-label text-[12px] uppercase tracking-[0.85px] font-medium hover:bg-light-primary transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                  {onNavigate && (
                    <AppLink
                      route={{ page: 'collection', initialCategory: 'all' }}
                      onNavigate={onNavigate}
                      className="inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.85px] font-medium text-charcoal hover:text-light-primary transition-colors"
                    >
                      <span>Explore Collection</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </AppLink>
                  )}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-7" noValidate>
                <div className="flex flex-col gap-2 pb-6 border-b border-charcoal/12">
                  <span className="font-label text-[11px] uppercase tracking-[0.95px] font-medium text-light-primary">
                    Enquiry Form
                  </span>
                  <h2 className="font-display text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] font-normal text-charcoal">
                    Send Us a Message
                  </h2>
                  <p className="font-body text-[14.5px] leading-[23px] text-light-on-surface-variant">
                    Use the form below to ask about a furniture piece, request swatches, or send a general question. Fields marked with * are required.
                  </p>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[13.5px] leading-[20px] text-light-error bg-light-error/5 border border-light-error/30 px-4 py-3 rounded-[2px]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.85px] font-medium text-charcoal">
                      Name *
                    </span>
                    <input
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full py-2.5 bg-transparent border-0 border-b border-charcoal/25 font-body text-[15px] text-charcoal placeholder:text-light-on-surface-variant/55 focus:border-charcoal focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.85px] font-medium text-charcoal">
                      Email *
                    </span>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full py-2.5 bg-transparent border-0 border-b border-charcoal/25 font-body text-[15px] text-charcoal placeholder:text-light-on-surface-variant/55 focus:border-charcoal focus:outline-none transition-colors"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.85px] font-medium text-charcoal">
                      Phone Number
                      <span className="ml-1.5 font-normal normal-case tracking-normal text-light-on-surface-variant/75">
                        (optional)
                      </span>
                    </span>
                    <input
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (212) 555-0100"
                      className="w-full py-2.5 bg-transparent border-0 border-b border-charcoal/25 font-body text-[15px] text-charcoal placeholder:text-light-on-surface-variant/55 focus:border-charcoal focus:outline-none transition-colors"
                    />
                  </label>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-[11px] uppercase tracking-[0.85px] font-medium text-charcoal">
                      Product of Interest
                    </span>
                    <select
                      value={productOfInterest}
                      onChange={(e) => setProductOfInterest(e.target.value)}
                      className="w-full py-2.5 pr-8 bg-transparent border-0 border-b border-charcoal/25 font-body text-[15px] text-charcoal focus:border-charcoal focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value={GENERAL_OPTION}>General Question / No Specific Piece</option>
                      {groupedProducts.map((group) => (
                        <optgroup key={group.category} label={group.category}>
                          {group.items.map((product) => {
                            const label = `${product.name} (${product.refId})`;
                            return (
                              <option key={product.id} value={label}>
                                {label}
                              </option>
                            );
                          })}
                        </optgroup>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-2">
                  <span className="font-label text-[11px] uppercase tracking-[0.85px] font-medium text-charcoal">
                    Message *
                  </span>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the piece you are considering, any finish or dimension questions, or how we can help..."
                    className="w-full py-3 bg-transparent border-0 border-b border-charcoal/25 font-body text-[15px] leading-[24px] text-charcoal placeholder:text-light-on-surface-variant/55 focus:border-charcoal focus:outline-none transition-colors resize-y"
                  />
                </label>

                <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-body text-[12.5px] text-light-on-surface-variant">
                    We typically reply within one business day.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[2px] bg-charcoal text-off-white font-label text-[12px] leading-5 font-medium uppercase tracking-[0.9px] hover:bg-light-primary transition-colors whitespace-nowrap"
                  >
                    <span>Send Enquiry</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {onNavigate && <FaqSection items={CONTACT_FAQS} onNavigate={onNavigate} surface="light" />}
    </div>
  );
}
