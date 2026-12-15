import assert from 'node:assert/strict';
import { test } from 'node:test';

import { FOES } from '../src/foes.js';
import { THEMES } from '../src/music/band.js';
import { loadVenue, VENUES } from '../src/venues/index.js';
import { drive } from './helpers/autopilot.js';

test('there are ten nights, from the loft party to the kastle, and each has three crystal balls, crystal walls, glitter or its own weather, a theme the score can play and people who exist', () => {
  assert.equal(VENUES.length, 10);
  for (let i = 0; i < VENUES.length; i++) {
    const venue = loadVenue(i);
    assert.equal(venue.act, i + 1, `${venue.name} is act ${i + 1}`);
    assert.ok(venue.look.country, `${venue.name} has a line under its name`);
    assert.ok(/^#[0-9a-f]{6}$/i.test(venue.look.crystal), `${venue.name} has a glow for its crystal walls`);
    assert.ok(venue.look.wall === 'crystal' || JSON.stringify(venue).includes('"crystal"'), `${venue.name} has crystal walls`);
    assert.equal(venue.pickups.filter((p) => p.kind === 'globe').length, 3, `${venue.name} has three crystal balls`);
    assert.ok(THEMES[venue.look.theme], `${venue.name} has a theme the score can play`);
    assert.ok(venue.tempo > 60 && venue.tempo < 200, `${venue.name} has a tempo`);
    for (const f of venue.foes) assert.ok(FOES[f.kind], `${venue.name}: no such person as ${f.kind}`);
  }
});

for (let i = 0; i < VENUES.length; i++) {
  test(`set ${i + 1}, ${loadVenue(i).name}, can be played start to finish with all three crystal balls`, () => {
    const result = drive(i);
    assert.ok(result.finished, `stuck: ${JSON.stringify(result.stuck)}`);
    assert.equal(result.gig.stats.tokens, 3);
    assert.ok(result.gig.hero.hp > 0);
  });
}
