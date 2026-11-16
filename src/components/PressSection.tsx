import { PRESS_ITEMS } from '../data/studio';

export function PressSection() {
  return (
    <section
      id="press"
      aria-labelledby="press-heading"
      className="bg-[var(--ink)] pb-20 pt-8 md:pb-[120px] md:pt-10"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <h2
          id="press-heading"
          className="font-mono-meta mb-10 md:mb-12 text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
        >
          004/ Press
        </h2>

        <ul className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {PRESS_ITEMS.map((item) => (
            <li
              key={`${item.publication}-${item.text}`}
              className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-baseline md:gap-8 md:py-6"
            >
              <span className="md:col-span-4 font-display text-[18px] md:text-[20px] font-bold tracking-[-0.01em] text-[var(--paper)]">
                {item.publication}
              </span>
              <span className="md:col-span-6 font-sans-body text-[16px] font-light leading-[1.5] text-[var(--paper)]/85">
                {item.text}
              </span>
              <span className="md:col-span-2 font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] md:text-right">
                {item.year}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
