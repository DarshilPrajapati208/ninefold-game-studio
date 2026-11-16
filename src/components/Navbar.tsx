import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/studio';
import { isNavbarSolid } from '../utils/studioLogic';

interface NavbarProps {
  onOpenPressKit: () => void;
}

export function Navbar({ onOpenPressKit }: NavbarProps) {
  const [solid, setSolid] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setSolid(isNavbarSolid(window.scrollY));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        solid || mobileOpen
          ? 'bg-[#131417] border-b border-[var(--line)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[70px] max-w-[1280px] items-center justify-between gap-8 px-5 md:px-10">
        <a
          href="#top"
          className="font-display text-[20px] font-black uppercase tracking-[-0.04em] text-[var(--paper)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          NINEFOLD
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--paper)]/85 hover:text-[var(--accent)] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenPressKit}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent)] pl-4 pr-1.5 py-1.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--on-accent)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--paper)]"
            >
              <span>Press kit</span>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--paper)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-[8px] border border-[var(--line)] text-[var(--paper)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="md:hidden border-t border-[var(--line)] bg-[#131417] px-5 py-4"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between font-mono-meta text-[12px] uppercase tracking-[0.06em] text-[var(--paper)] hover:text-[var(--accent)]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
