import { FEATURED_QUOTE } from '../data/studio';

export function QuoteSection() {
  return (
    <section
      aria-label="Featured review quote"
      className="border-t border-[var(--line)] bg-[var(--ink)] py-20 md:py-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <figure className="mx-auto max-w-[38ch] text-center">
          <blockquote className="font-display text-[22px] md:text-[26px] font-medium leading-[1.35] tracking-[-0.02em] text-[var(--paper)] text-balance">
            {FEATURED_QUOTE.text}
          </blockquote>
          <figcaption className="font-mono-meta mt-6 text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
            {FEATURED_QUOTE.signature}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
