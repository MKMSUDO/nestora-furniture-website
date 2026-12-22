import { ArrowRight } from 'lucide-react';
import type { AppRoute } from '../data/catalogue';
import type { FaqItem } from '../data/faqs';
import { AppLink } from './AppLink';

interface FaqSectionProps {
  kicker?: string;
  items: FaqItem[];
  onNavigate: (route: AppRoute) => void;
  surface?: 'light' | 'linen';
}

export function FaqSection({
  kicker = 'Frequently Asked Questions',
  items,
  onNavigate,
  surface = 'light',
}: FaqSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={`py-16 md:py-20 border-t border-light-outline-variant ${
        surface === 'linen' ? 'bg-light-surface-container-low' : 'bg-light-surface'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-2">
          <span className="font-label text-[12px] uppercase tracking-[0.8px] font-medium text-light-primary">
            {kicker}
          </span>
          <p className="font-body text-[14px] leading-[22px] text-light-on-surface-variant max-w-xs">
            Direct guidance on materials, made-to-order lead times, care, and architectural specification.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant border-y border-light-outline-variant">
          {items.map((item) => (
            <div key={item.question} className="py-6 flex flex-col gap-2.5">
              <h2 className="font-headline text-[21px] leading-[29px] md:text-[23px] md:leading-[31px] font-normal text-charcoal text-balance">
                {item.question}
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-light-on-surface-variant max-w-[68ch] text-pretty">
                {item.answer}
              </p>
              {item.link && (
                <AppLink
                  route={item.link.route}
                  onNavigate={onNavigate}
                  className="mt-1 inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.8px] font-medium text-light-primary hover:text-charcoal transition-colors w-fit"
                >
                  <span>{item.link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                </AppLink>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
