import { PRINCIPLES } from '../data/studio';

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="bg-[var(--ink)] py-20 md:py-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <h2
          id="principles-heading"
          className="font-mono-meta mb-10 md:mb-12 text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
        >
          003/ Principles
        </h2>

        <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {PRINCIPLES.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9"
            >
              <div className="md:col-span-2">
                <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                  {item.number}
                </span>
              </div>

              <div className="md:col-span-5">
                <h3 className="font-display text-[20px] md:text-[24px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--paper)]">
                  {item.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="font-sans-body text-[16px] font-light leading-[1.6] text-[var(--muted)]">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
