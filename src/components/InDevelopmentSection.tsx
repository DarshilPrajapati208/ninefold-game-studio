import { IN_DEVELOPMENT } from '../data/studio';

export function InDevelopmentSection() {
  return (
    <section
      id="in-development"
      aria-labelledby="indev-heading"
      className="bg-[var(--surface)] py-20 md:py-[120px] border-t border-b border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <h2
              id="indev-heading"
              className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
            >
              {IN_DEVELOPMENT.label}
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="font-sans-body text-[20px] md:text-[24px] font-light leading-[1.45] text-[var(--paper)] max-w-[56ch]">
              {IN_DEVELOPMENT.statement}
            </p>
            <p className="font-mono-meta mt-8 text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
              {IN_DEVELOPMENT.meta}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
