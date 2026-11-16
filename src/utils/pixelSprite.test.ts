import test from 'node:test';
import assert from 'node:assert/strict';
import { WALK_FRAMES, REST_FRAME, parseSpriteGrid } from './pixelSprite';

test('walk frames are strictly 16x16 grids with valid tokens', () => {
  assert.equal(WALK_FRAMES.length, 4);
  for (const frame of WALK_FRAMES) {
    assert.equal(frame.length, 16);
    for (const row of frame) {
      assert.equal(row.length, 16);
    }
    const tokens = parseSpriteGrid(frame);
    assert.equal(tokens.length, 256);
    assert.ok(tokens.includes('B'), 'frame should include bone pixels');
    assert.ok(tokens.includes('G'), 'frame should include green pixels');
  }
});

test('resting frame is a 16x16 grid with bone and green pixels', () => {
  assert.equal(REST_FRAME.length, 16);
  for (const row of REST_FRAME) {
    assert.equal(row.length, 16);
  }
  const tokens = parseSpriteGrid(REST_FRAME);
  assert.equal(tokens.length, 256);
  assert.ok(tokens.includes('B'));
  assert.ok(tokens.includes('G'));
});
