import { useState, type MouseEvent } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { TEAM_MEMBERS, type TeamMember } from '../data/studio';
import { clampPortraitPosition } from '../utils/studioLogic';

export function StudioCreditsSection() {
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null);
  const [brokenPortraits, setBrokenPortraits] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const smoothX = useSpring(targetX, { stiffness: 260, damping: 28, mass: 0.55 });
  const smoothY = useSpring(targetY, { stiffness: 260, damping: 28, mass: 0.55 });

  const updateCursorPosition = (clientX: number, clientY: number) => {
    const pos = clampPortraitPosition(
      clientX,
      clientY,
      window.innerWidth,
      window.innerHeight,
      152,
      202,
      24,
    );
    targetX.set(pos.x);
    targetY.set(pos.y);
  };

  const handleListMouseMove = (event: MouseEvent<HTMLUListElement>) => {
    if (window.innerWidth < 768) {
      return;
    }
    updateCursorPosition(event.clientX, event.clientY);
  };

  const handleRowEnter = (member: TeamMember, event: MouseEvent<HTMLLIElement>) => {
    if (window.innerWidth < 768) {
      return;
    }
    updateCursorPosition(event.clientX, event.clientY);
    setHoveredMember(member);
  };

  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="bg-[var(--ink)] px-4 py-6 md:py-10"
    >
      <div className="rounded-[24px] bg-[var(--paper)] text-[var(--ink)]">
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10 md:py-[120px]">
          <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-baseline md:justify-between">
            <h2
              id="studio-heading"
              className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[#131417]/65"
            >
              002/ Eleven people
            </h2>
            <p className="font-mono-meta hidden md:block text-[11px] uppercase tracking-[0.06em] text-[#131417]/55">
              BRISTOL STUDIO CREDITS
            </p>
          </div>

          <ul
            onMouseMove={handleListMouseMove}
            onMouseLeave={() => setHoveredMember(null)}
            className="divide-y divide-[var(--line-dark)] border-t border-b border-[var(--line-dark)]"
          >
            {TEAM_MEMBERS.map((member) => {
              const isHovered = hoveredMember?.id === member.id;
              return (
                <li
                  key={member.id}
                  onMouseEnter={(e) => handleRowEnter(member, e)}
                  className="group flex items-baseline justify-between gap-6 py-4 md:py-5 transition-colors duration-150"
                >
                  <span
                    className={`font-display text-[20px] md:text-[26px] font-bold uppercase tracking-[-0.02em] leading-[1.15] transition-transform duration-150 ${
                      isHovered ? 'translate-x-2 text-[#131417]' : 'text-[#131417]'
                    }`}
                  >
                    {member.name}
                  </span>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.06em] text-[#131417]/70 text-right shrink-0">
                    {member.role}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Cursor-following portrait (desktop >=768px only) */}
      {hoveredMember && (
        <motion.div
          aria-hidden="true"
          data-testid="credits-cursor-portrait"
          style={{
            x: prefersReducedMotion ? targetX : smoothX,
            y: prefersReducedMotion ? targetY : smoothY,
          }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.16 }}
          className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block h-[202px] w-[152px] overflow-hidden rounded-[8px] border border-[#131417]/20 bg-[var(--surface)]"
        >
          {!brokenPortraits[hoveredMember.id] ? (
            <img
              src={hoveredMember.portrait}
              alt={hoveredMember.name}
              referrerPolicy="no-referrer"
              onError={() =>
                setBrokenPortraits((prev) => ({
                  ...prev,
                  [hoveredMember.id]: true,
                }))
              }
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between p-3 text-[var(--paper)]">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.06em] text-[var(--accent)]">
                {hoveredMember.role}
              </span>
              <span className="font-display text-[16px] font-bold uppercase leading-[1.1]">
                {hoveredMember.name}
              </span>
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
}
