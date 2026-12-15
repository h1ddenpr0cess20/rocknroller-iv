import assert from 'node:assert/strict';
import { test } from 'node:test';

import { JEWELS } from 'madness-engine/heroes/rock-jewel';
import { FIRST, found, isOpen, jewelOf, newlyOpen, nextJewel, PER_JEWEL, UNLOCKS, unlocked } from '../src/jewels.js';
import { createStorage } from '../src/storage.js';
import { VENUES } from '../src/venues/index.js';

function memory(initial = null) {
  const data = new Map(initial === null ? [] : [['rocknroller4.v1', initial]]);
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v), data };
}

test('every jewel is a color the jewel rock can take, and finding every crystal ball on the tour cuts the last one loose', () => {
  assert.equal(new Set(UNLOCKS.map((j) => j.id)).size, UNLOCKS.length);
  for (const j of UNLOCKS) assert.match(j.hex, /^#[0-9a-f]{6}$/i, `${j.id} has a color`);
  for (const j of UNLOCKS.filter((u) => u.id !== 'krystal')) assert.equal(j.hex, JEWELS[j.id], `${j.id} is the engine's`);
  assert.equal(UNLOCKS[0].need, 0);
  assert.equal(UNLOCKS.at(-1).need, VENUES.length * 3, 'the last jewel wants every ball there is');
  UNLOCKS.forEach((j, i) => assert.equal(j.need, i * PER_JEWEL));
});

test('the jewels come loose three balls at a time, and only once each', () => {
  assert.deepEqual(unlocked(0).map((j) => j.id), [FIRST]);
  assert.deepEqual(unlocked(2).map((j) => j.id), [FIRST]);
  assert.deepEqual(unlocked(3).map((j) => j.id), [FIRST, 'sapphire']);
  assert.equal(unlocked(30).length, UNLOCKS.length);
  assert.ok(isOpen('ruby', 6) && !isOpen('ruby', 5));
  assert.equal(nextJewel(4).id, 'ruby');
  assert.equal(nextJewel(30), null);
  assert.deepEqual(newlyOpen(2, 7).map((j) => j.id), ['sapphire', 'ruby']);
  assert.deepEqual(newlyOpen(7, 7), []);
  assert.equal(jewelOf('nonsense').id, FIRST);
  assert.equal(found({ 0: { globes: 3 }, 1: { globes: 2 } }), 5);
});

test('storage: Rock starts in amethyst, can be cut from a jewel only once it is loose, and a ball found twice counts once', () => {
  const store = memory();
  const s = createStorage(store);
  assert.equal(s.load().jewel, FIRST);
  assert.equal(s.setJewel('sapphire'), false);
  s.cleared(0, { hype: 1, time: 1, globes: 3, smashed: 0, stars: 1 });
  s.cleared(0, { hype: 1, time: 1, globes: 3, smashed: 0, stars: 1 });
  assert.equal(s.found(), 3);
  assert.equal(s.setJewel('ruby'), false);
  assert.equal(s.setJewel('sapphire'), true);
  assert.equal(createStorage(store).load().jewel, 'sapphire');
  // A save that claims a jewel it hasn't found is cut from the first.
  const cheat = createStorage(memory(JSON.stringify({ venues: {}, jewel: 'krystal' })));
  assert.equal(cheat.load().jewel, FIRST);
});
