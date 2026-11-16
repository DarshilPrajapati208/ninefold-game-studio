import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isNavbarSolid,
  clampPortraitPosition,
  getNextGameIndex,
  validateQuestionForm,
  validateRoleApplication,
  containsAnyDash,
} from './studioLogic';

test('isNavbarSolid transitions strictly after 80px of scroll', () => {
  assert.equal(isNavbarSolid(0), false);
  assert.equal(isNavbarSolid(80), false);
  assert.equal(isNavbarSolid(81), true);
  assert.equal(isNavbarSolid(420), true);
});

test('clampPortraitPosition flips or clamps near viewport edges', () => {
  const center = clampPortraitPosition(400, 400, 1440, 900);
  assert.equal(center.x, 424);
  assert.ok(center.y >= 16);

  const rightEdge = clampPortraitPosition(1380, 400, 1440, 900, 160, 212, 24);
  assert.ok(rightEdge.x + 160 <= 1440 - 16);

  const bottomEdge = clampPortraitPosition(400, 880, 1440, 900, 160, 212, 24);
  assert.ok(bottomEdge.y + 212 <= 900 - 16);
});

test('getNextGameIndex handles arrow, home, and end keys', () => {
  assert.equal(getNextGameIndex(0, 'ArrowDown', 3), 1);
  assert.equal(getNextGameIndex(2, 'ArrowDown', 3), 0);
  assert.equal(getNextGameIndex(0, 'ArrowUp', 3), 2);
  assert.equal(getNextGameIndex(1, 'Home', 3), 0);
  assert.equal(getNextGameIndex(0, 'End', 3), 2);
});

test('validateQuestionForm enforces required fields and email format', () => {
  const empty = validateQuestionForm({ name: '', email: 'bad', message: 'hi' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const ok = validateQuestionForm({
    name: 'Sam',
    email: 'sam@example.com',
    message: 'Do you accept speculative portfolios for summer?',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('validateRoleApplication validates name, email, optional url, and note', () => {
  const badUrl = validateRoleApplication({
    name: 'Alex',
    email: 'alex@example.com',
    portfolioUrl: 'not-a-url',
    note: 'I worked on physics systems for six years.',
  });
  assert.equal(badUrl.valid, false);
  assert.ok(badUrl.errors.portfolioUrl);

  const valid = validateRoleApplication({
    name: 'Alex',
    email: 'alex@example.com',
    portfolioUrl: 'https://alex.example.com',
    note: 'I worked on physics systems for six years.',
  });
  assert.equal(valid.valid, true);
});

test('containsAnyDash detects hyphens, en dashes, and em dashes', () => {
  assert.equal(containsAnyDash('Thirty five hour weeks, tracked.'), false);
  assert.equal(containsAnyDash('Part-time'), true);
  assert.equal(containsAnyDash('2024–2025'), true);
  assert.equal(containsAnyDash('Wait — what'), true);
});
