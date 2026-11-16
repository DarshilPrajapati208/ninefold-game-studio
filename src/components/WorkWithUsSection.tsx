import { ArrowUpRight } from 'lucide-react';
import { WORK_WITH_US } from '../data/studio';

interface WorkWithUsSectionProps {
  onOpenRoles: () => void;
  onOpenQuestion: () => void;
}

export function WorkWithUsSection({
  onOpenRoles,
  onOpenQuestion,
}: WorkWithUsSectionProps) {
  return (
    <section
      id="jobs"
      aria-labelledby="jobs-heading"
      className="bg-[var(--ink)] px-4 py-6"
    >
      <div className="rounded-[24px] bg-[var(--accent)] text-[var(--on-accent)]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-[104px]">
          <h2 id="jobs-heading" className="sr-only">
            Work with us
          </h2>

          <p className="font-display max-w-[26ch] text-[28px] md:text-[44px] font-bold leading-[1.06] tracking-[-0.03em] text-[var(--on-accent)] text-balance">
            {WORK_WITH_US.line}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:gap-4">
            <button
              type="button"
              onClick={onOpenRoles}
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[var(--ink)] px-6 py-2.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--paper)] transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              <span>{WORK_WITH_US.primaryAction}</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onOpenQuestion}
              className="inline-flex min-h-[44px] items-center rounded-full border border-[#131417]/35 px-6 py-2.5 font-mono-meta text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--on-accent)] transition-colors duration-150 hover:bg-[#131417]/10 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink)]"
            >
              {WORK_WITH_US.secondaryAction}
            </button>
          </div>

          <p className="font-mono-meta mt-8 text-[11px] uppercase tracking-[0.06em] text-[#131417]/80">
            {WORK_WITH_US.monoNote}
          </p>
        </div>
      </div>
    </section>
  );
}
