export type PixelToken = '.' | 'B' | 'G';

export type SpriteFrame = readonly string[];

/**
 * 16x16 pixel climber explorer sprite.
 * '.' = transparent, 'B' = bone (#ECE8E1), 'G' = signal green (#79C043)
 */
export const WALK_FRAMES: readonly SpriteFrame[] = [
  // Frame 0: left leg forward, right leg back, green pack & scarf tail
  [
    '................',
    '................',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BBGGGB.....',
    '.....BBBBBB.....',
    '......BBBB......',
    '....GGBBBB......',
    '...GG.BBBBBB....',
    '...G..BBBB..B...',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BB..BB.....',
    '....BB....BB....',
    '...BB......BB...',
    '...BBB......BB..',
  ],
  // Frame 1: passing stride
  [
    '................',
    '................',
    '................',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BBGGGB.....',
    '.....BBBBBB.....',
    '......BBBB......',
    '....GGBBBB......',
    '...GG.BBBBB.....',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BB.BB......',
    '.....BB.BB......',
    '.....BB.BB......',
    '.....BBB.BB.....',
  ],
  // Frame 2: right leg forward, left leg back
  [
    '................',
    '................',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BBGGGB.....',
    '.....BBBBBB.....',
    '......BBBB......',
    '....GGBBBB......',
    '...GG.BBBBB.....',
    '......BBBBB.....',
    '.....BBBBBB.....',
    '.....BB..BB.....',
    '....BB...BB.....',
    '....BB....BB....',
    '...BB.....BB....',
    '...BB......BBB..',
  ],
  // Frame 3: passing stride return
  [
    '................',
    '................',
    '................',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BBGGGB.....',
    '.....BBBBBB.....',
    '......BBBB......',
    '....GGBBBB......',
    '...GG.BBBBBB....',
    '......BBBB......',
    '.....BBBBBB.....',
    '.....BB.BB......',
    '.....BB.BB......',
    '.....BB.BB......',
    '.....BB.BBB.....',
  ],
];

export const REST_FRAME: SpriteFrame = [
  '................',
  '................',
  '......BBBB......',
  '.....BBBBBB.....',
  '.....BBGGGB.....',
  '.....BBBBBB.....',
  '......BBBB......',
  '....GGBBBB......',
  '...GG.BBBBBB....',
  '...G..BBBBBB....',
  '......BBBB......',
  '.....BBBBBB.....',
  '.....BB..BB.....',
  '.....BB..BB.....',
  '.....BB..BB.....',
  '.....BBB.BBB....',
];

export function parseSpriteGrid(frame: SpriteFrame): PixelToken[] {
  const cells: PixelToken[] = [];
  for (const row of frame) {
    for (const ch of row) {
      if (ch === 'B' || ch === 'G' || ch === '.') {
        cells.push(ch);
      } else {
        cells.push('.');
      }
    }
  }
  return cells;
}
