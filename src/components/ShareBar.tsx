import { useState } from 'react';
import { Check, Link2, ExternalLink } from 'lucide-react';

interface ShareBarProps {
  title: string;
  urlPath: string;
  imagePath?: string;
  description?: string;
  layout?: 'rail' | 'inline';
}

export function ShareBar({
  title,
  urlPath,
  imagePath,
  description,
  layout = 'rail',
}: ShareBarProps) {
  const [copied, setCopied] = useState(false);

  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-pre-n3pwfsxf2hkg72nrnfte3s-862840931453.europe-west2.run.app';
  const shareUrl = `${origin}${urlPath}`;
  const mediaUrl = imagePath
    ? imagePath.startsWith('http')
      ? imagePath
      : `${origin}${imagePath}`
    : '';

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);
  const encodedDescription = encodeURIComponent(description ?? title);
  const encodedMedia = encodeURIComponent(mediaUrl);

  const shareLinks = [
    {
      label: 'X / Twitter',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      label: 'Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      label: 'Pinterest',
      href: `https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedMedia}&description=${encodedDescription}`,
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (layout === 'inline') {
    return (
      <div className="pt-8 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-label text-[11px] uppercase tracking-[0.9px] font-medium text-light-primary">
          Share This Essay
        </span>
        <div className="flex flex-wrap items-center gap-4">
          {shareLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-[12px] uppercase tracking-[0.6px] text-charcoal hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
            >
              <span>{item.label}</span>
              <ExternalLink className="w-3 h-3 opacity-60" strokeWidth={1.6} aria-hidden="true" />
            </a>
          ))}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 font-label text-[12px] uppercase tracking-[0.6px] text-charcoal hover:text-light-primary transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-light-primary" strokeWidth={1.9} aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-6 border-b border-light-outline-variant flex flex-col gap-3">
      <span className="font-label text-[11px] uppercase tracking-[0.9px] font-medium text-light-primary">
        Share Essay
      </span>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {shareLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-body text-[13px] text-light-on-surface-variant hover:text-charcoal transition-colors whitespace-nowrap"
          >
            <span>{item.label}</span>
            <ExternalLink className="w-3 h-3 opacity-60" strokeWidth={1.6} aria-hidden="true" />
          </a>
        ))}
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="mt-1 inline-flex items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.8px] font-medium text-charcoal hover:text-light-primary transition-colors w-fit"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-light-primary" strokeWidth={1.9} aria-hidden="true" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
            <span>Copy Shareable Link</span>
          </>
        )}
      </button>
    </div>
  );
}
