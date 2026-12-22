import { useState } from 'react';
import { X, Check } from 'lucide-react';
import type { SavedEnquiry } from '../data/catalogue';

interface EnquiryModalProps {
  open: boolean;
  subject: string;
  initialMessage: string;
  onClose: () => void;
  onSubmitEnquiry: (entry: Omit<SavedEnquiry, 'id' | 'submittedAt'>) => void;
}

export function EnquiryModal({
  open,
  subject,
  initialMessage,
  onClose,
  onSubmitEnquiry,
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(initialMessage);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    onSubmitEnquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      enquiryType: 'Product Quote & Lead Time',
      subject,
      message: message.trim() || `Quote request for ${subject}.`,
    });
    setDone(true);
  };

  const handleClose = () => {
    setDone(false);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request quote"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={handleClose}
        className="absolute inset-0 bg-charcoal/55 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-lg bg-light-surface border border-light-outline-variant p-6 md:p-8 animate-modal-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-light-outline-variant">
          <div>
            <span className="font-label text-[11px] uppercase tracking-[0.8px] text-light-primary font-medium">
              Atelier Quote Request
            </span>
            <h2 className="font-display text-[24px] leading-[32px] text-light-on-surface mt-0.5">
              {subject}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-[2px] flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low transition-colors shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.6} />
          </button>
        </div>

        {done ? (
          <div className="py-10 flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={1.8} />
            </div>
            <h3 className="font-headline text-[24px] leading-[32px] text-light-on-surface">
              Quote Request Sent
            </h3>
            <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-sm">
              We have recorded your request for {subject}. Our New York studio will follow up within one business day with finish availability and lead times.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-2 px-6 py-3 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] uppercase tracking-[0.8px] font-medium hover:bg-charcoal transition-colors"
            >
              Return to Catalogue
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-5 flex flex-col gap-4" noValidate>
            {error && (
              <p role="alert" className="text-[13px] text-light-error bg-light-error/5 border border-light-error/30 px-3.5 py-2.5 rounded-[2px]">
                {error}
              </p>
            )}

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] uppercase tracking-[0.6px] text-light-on-surface">
                Full Name *
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="David Miller"
                className="w-full px-3.5 py-2.5 bg-light-surface border border-light-outline-variant rounded-[2px] font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] uppercase tracking-[0.6px] text-light-on-surface">
                  Email *
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="david@studio.com"
                  className="w-full px-3.5 py-2.5 bg-light-surface border border-light-outline-variant rounded-[2px] font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-[12px] uppercase tracking-[0.6px] text-light-on-surface">
                  Phone
                </span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (212) 555-0100"
                  className="w-full px-3.5 py-2.5 bg-light-surface border border-light-outline-variant rounded-[2px] font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-[12px] uppercase tracking-[0.6px] text-light-on-surface">
                Notes &amp; Delivery Location
              </span>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-light-surface border border-light-outline-variant rounded-[2px] font-body text-[14px] text-light-on-surface focus:border-light-primary focus:outline-none resize-y"
              />
            </label>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="px-5 py-2.5 rounded-[2px] border border-light-outline-variant font-label text-[12px] uppercase tracking-[0.8px] text-light-on-surface hover:border-light-primary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-[2px] bg-light-primary text-light-on-primary font-label text-[12px] uppercase tracking-[0.8px] font-medium hover:bg-charcoal transition-colors"
              >
                Send Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
