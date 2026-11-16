import { FOOTER_COPY } from '../data/studio';
import { PixelWalkerLine } from './PixelWalkerLine';

interface FooterProps {
  onOpenPressKit: () => void;
}

export function Footer({ onOpenPressKit }: FooterProps) {
  return (
    <footer className="bg-[var(--ink)] pt-20 md:pt-[120px] overflow-hidden">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 space-y-2">
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
              {FOOTER_COPY.meta}
            </p>
            <p className="font-sans-body text-[16px] font-light text-[var(--paper)]">
              {FOOTER_COPY.address}
            </p>
            <p>
              <a
                href={`mailto:${FOOTER_COPY.email}`}
                className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {FOOTER_COPY.email}
              </a>
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="md:col-span-6 flex flex-wrap items-center gap-6 md:justify-end"
          >
            {FOOTER_COPY.links.map((link) =>
              link.href === '#press-kit' ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={onOpenPressKit}
                  className="font-mono-meta min-h-[40px] text-[11px] uppercase tracking-[0.06em] text-[var(--paper)]/85 hover:text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-mono-meta inline-flex min-h-[40px] items-center text-[11px] uppercase tracking-[0.06em] text-[var(--paper)]/85 hover:text-[var(--accent)] hover:underline underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {link.label}
                </a>
              ),
            )}
          </nav>
        </div>

        {/* Pixel walker resting at the end of its line */}
        <PixelWalkerLine mode="resting" />
      </div>

      {/* Giant cropped NINEFOLD wordmark */}
      <div
        aria-hidden="true"
        className="mx-auto max-w-[1280px] overflow-hidden px-5 pt-6 md:px-10 md:pt-8"
      >
        <p className="font-display font-black uppercase text-[var(--paper)] select-none leading-[0.76] tracking-[-0.045em] text-[clamp(56px,15.4vw,224px)] translate-y-[14%]">
          {FOOTER_COPY.wordmark}
        </p>
      </div>
    </footer>
  );
}
