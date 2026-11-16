import { memo } from 'react';
import {
  WALK_FRAMES,
  REST_FRAME,
  parseSpriteGrid,
  type SpriteFrame,
} from '../utils/pixelSprite';

interface SpriteGridProps {
  frame: SpriteFrame;
  className?: string;
}

const SpriteGrid = memo(function SpriteGrid({ frame, className = '' }: SpriteGridProps) {
  const cells = parseSpriteGrid(frame);

  return (
    <div
      className={`grid grid-cols-16 grid-rows-16 h-8 w-8 ${className}`}
      aria-hidden="true"
    >
      {cells.map((token, idx) => (
        <div
          key={idx}
          className={
            token === 'B'
              ? 'bg-[var(--paper)]'
              : token === 'G'
                ? 'bg-[var(--accent)]'
                : 'bg-transparent'
          }
        />
      ))}
    </div>
  );
});

interface PixelWalkerLineProps {
  mode: 'walking' | 'resting';
}

export function PixelWalkerLine({ mode }: PixelWalkerLineProps) {
  if (mode === 'resting') {
    return (
      <div
        data-testid="pixel-walker-resting"
        className="relative h-10 w-full border-b border-[var(--line)]"
        aria-hidden="true"
      >
        <div className="absolute right-0 bottom-0 h-8 w-8">
          <SpriteGrid frame={REST_FRAME} />
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="pixel-walker-line"
      className="walker-track relative h-10 w-full overflow-hidden border-b border-[var(--line)] bg-[var(--ink)]"
      aria-hidden="true"
    >
      <div className="walker-travel absolute left-0 bottom-0 h-8 w-8 will-change-transform">
        {WALK_FRAMES.map((frame, index) => (
          <SpriteGrid
            key={index}
            frame={frame}
            className={`absolute inset-0 walker-frame-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
