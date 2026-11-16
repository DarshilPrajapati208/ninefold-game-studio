import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { GAMES } from '../data/studio';
import { getNextGameIndex } from '../utils/studioLogic';

export function GamesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const activeGame = GAMES[activeIndex];

  return (
    <section
      id="games"
      aria-labelledby="games-heading"
      className="bg-[var(--ink)] py-20 md:py-[120px]"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <h2
          id="games-heading"
          className="font-mono-meta mb-10 md:mb-12 text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]"
        >
          000/ Games
        </h2>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start md:gap-12">
          {/* Left list: three game titles */}
          <div className="md:col-span-6 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {GAMES.map((game, index) => {
              const isActive = index === activeIndex;
              const isBroken = Boolean(brokenImages[game.id]);

              return (
                <div
                  key={game.id}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="py-7 md:py-8 transition-colors duration-150"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onKeyDown={(e) => {
                      const next = getNextGameIndex(index, e.key, GAMES.length);
                      if (next !== index) {
                        e.preventDefault();
                        setActiveIndex(next);
                      }
                    }}
                    aria-pressed={isActive}
                    className="group w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`font-display text-[36px] md:text-[clamp(44px,4.5vw,64px)] font-black uppercase leading-[0.92] tracking-[-0.04em] transition-colors duration-150 ${
                          isActive
                            ? 'text-[var(--paper)]'
                            : 'text-[var(--paper)]/45 group-hover:text-[var(--paper)]/85'
                        }`}
                      >
                        {game.title}
                      </span>
                      <span
                        className={`font-mono-meta text-[11px] uppercase tracking-[0.06em] shrink-0 transition-colors duration-150 ${
                          isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    <p
                      className={`font-sans-body mt-3 text-[16px] font-light leading-[1.55] transition-colors duration-150 ${
                        isActive ? 'text-[var(--paper)]/90' : 'text-[var(--muted)]'
                      }`}
                    >
                      {game.description}
                    </p>
                  </button>

                  {/* Mobile thumbnail + meta (<768px) */}
                  <div className="mt-4 flex items-center gap-4 md:hidden">
                    <div className="h-20 w-28 shrink-0 overflow-hidden rounded-[8px] bg-[var(--surface)] border border-[var(--line)]">
                      {!isBroken ? (
                        <img
                          src={game.image}
                          alt={game.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [game.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center px-2 text-center font-mono-meta text-[10px] uppercase text-[var(--muted)]">
                          {game.title}
                        </div>
                      )}
                    </div>
                    <p className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                      {game.meta}
                    </p>
                  </div>

                  {/* Store links */}
                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {game.stores.map((store) => (
                      <a
                        key={store.label}
                        href={store.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] hover:text-[var(--accent)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <span>{store.label}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right showcase: key art + mono platform line (desktop & tablet >=768px) */}
          <div className="hidden md:block md:col-span-6 md:sticky md:top-[104px]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] bg-[var(--surface)] border border-[var(--line)]">
              {GAMES.map((game, index) => {
                const isCurrent = index === activeIndex;
                const isBroken = Boolean(brokenImages[game.id]);

                return (
                  <motion.div
                    key={game.id}
                    initial={false}
                    animate={{ opacity: isCurrent ? 1 : 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                    aria-hidden={!isCurrent}
                    className="absolute inset-0"
                  >
                    {!isBroken ? (
                      <img
                        src={game.image}
                        alt={game.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [game.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--surface)] px-6 text-center">
                        <span className="font-display text-[28px] font-black uppercase tracking-[-0.03em] text-[var(--paper)]">
                          {game.title}
                        </span>
                        <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                          {game.meta}
                        </span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
              <p
                data-testid="active-game-meta"
                className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--paper)]"
              >
                {activeGame.meta}
              </p>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[var(--accent)]">
                {activeGame.title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
