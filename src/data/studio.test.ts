import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STUDIO_META,
  NAV_LINKS,
  HERO_COPY,
  GAMES,
  IN_DEVELOPMENT,
  TEAM_MEMBERS,
  PRINCIPLES,
  PRESS_ITEMS,
  FEATURED_QUOTE,
  WORK_WITH_US,
  ROLE_OPENINGS,
  FOOTER_COPY,
} from './studio';
import { containsAnyDash } from '../utils/studioLogic';

test('studio counts match specification', () => {
  assert.equal(NAV_LINKS.length, 4);
  assert.equal(GAMES.length, 3);
  assert.equal(TEAM_MEMBERS.length, 11);
  assert.equal(PRINCIPLES.length, 4);
  assert.equal(PRESS_ITEMS.length, 6);
  assert.equal(ROLE_OPENINGS.length, 2);
});

test('no dashes of any kind appear in visible studio copy', () => {
  const strings: string[] = [
    STUDIO_META,
    HERO_COPY.topLine,
    HERO_COPY.wordmark,
    IN_DEVELOPMENT.label,
    IN_DEVELOPMENT.statement,
    IN_DEVELOPMENT.meta,
    FEATURED_QUOTE.text,
    FEATURED_QUOTE.signature,
    WORK_WITH_US.line,
    WORK_WITH_US.primaryAction,
    WORK_WITH_US.secondaryAction,
    WORK_WITH_US.monoNote,
    FOOTER_COPY.wordmark,
    FOOTER_COPY.address,
    FOOTER_COPY.email,
    ...NAV_LINKS.map((l) => l.label),
    ...GAMES.flatMap((g) => [g.title, g.description, g.meta, g.imageAlt, ...g.stores.map((s) => s.label)]),
    ...TEAM_MEMBERS.flatMap((m) => [m.name, m.role]),
    ...PRINCIPLES.flatMap((p) => [p.number, p.title, p.body]),
    ...PRESS_ITEMS.flatMap((p) => [p.publication, p.text, p.year]),
    ...ROLE_OPENINGS.flatMap((r) => [r.title, r.schedule, r.compensation, r.summary, ...r.details]),
  ];

  for (const text of strings) {
    assert.equal(containsAnyDash(text), false, `Found dash in copy: "${text}"`);
  }
});
