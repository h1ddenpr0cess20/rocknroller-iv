import { digger } from 'madness-engine/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, flat, loop, pick, wallTile } from 'madness-engine/venue/helpers';

/**
 * Night 1: The Loft Party. Off the tour van at a warehouse by the river,
 * along the loading bay, where somebody is selling cold brew out of a cart;
 * into the yard with Krystal's first crystal geode glowing in the middle of
 * it and the scene already out; up the stairs into the arcade of studios,
 * where crates of records come down from the mezzanine on the beat; out
 * across the roof garden, past the neon-striped rope and the door person
 * who wants to see a backstage pass; and on into the loft on the fifth floor
 * where the first show is, under a downstairs neighbor with a broom.
 * Everything is taught here: rolling over picks, running at somebody to
 * smash them, something that comes down on the beat, a rope and the pass
 * for it, a stud wall that someone ought to run at with a crystal ball
 * behind it, and the crystal walls, which are only for looking at.
 */

/** The loft at night: magenta string lights, a violet wash, cyan neon, and the bare bulb in the stairwell. */
const NEON = ['#ff4ad8', '#9a5cff', '#40f0ff', '#ffe6a0'];

export const LOFT = {
  name: 'The Loft Party', act: 1, tempo: 128,
  intro: 'Night one. A loft on the fifth floor, no elevator, two hundred people and one bathroom. The band is in the corner by the window. Rock is the band.',
  palette: {
    tiles: ['#4a4450', '#3e3846', '#9a2a8a', '#56505e'],
    walls: ['#6a3a3a', '#5a3232', '#8a4aff', '#7a4444'],
    ambient: [1.0, 0.94, 1.04], lamp: '#ffc8f0', trap: '#16101e', lift: '#8a2a9a', exit: '#40f0ff', sticky: '#3a1a3a', vary: 0.07,
  },
  look: {
    country: 'Fifth Floor, No Elevator', poster: '#ff4ad8', grade: 'flash', weather: 'glitter', voice: 'ironic', theme: 'loft',
    floor: 'concrete', wall: 'brick', lamp: 'bulb', crusher: 'crystal', lift: 'van', pyro: 'fog', gate: 'velvet',
    crystal: '#b070ff', glitter: ['#ff6ad5', '#c774e8', '#94d0ff', '#fff3a0'],
    hemi: ['#d8c8e8', '#2a2034', 1.05], key: '#ffe0f4', keyK: 1.0, lantern: '#ffc8f0',
    skyColors: ['#04030c', '#0c0820', '#1a1034', '#2e1a48', '#4a2458'], stars: true, skyline: '#06040c', horizon: 'city',
    reflect: NEON, ceiling: '#1a1020',
    rig: { colors: NEON.slice(0, 2), program: 'static', every: 4 },
  },
};

export function loft() {
  const g = new Venue({ ...LOFT, cols: 96, rows: 96 });
  const sign = (p, along, text, color = NEON[0], size = 0.55, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const lamppost = (p, along) => g.light('streetlamp', ...wallTile(p, along), { height: 2.4 });
  const LANE = { wall: 'brick', floor: 'concrete' };

  // The bus, at the gate of the warehouse.
  g.room(2, 4, 5, 5, 40, { lamps: 3, ...LANE });
  g.start = { x: 4, z: 6 };
  const d = digger(g, { x: 7, z: 6, h: 40, heading: '+x' });
  // The lane of carts: picks somebody dropped to follow, a zine kid with a mug of cold brew.
  const lane = d.hall(9, LANE);
  for (const a of [1, 2, 3]) g.pick(...lane.tile(a, 0), 5);
  g.pick(...lane.tile(6, 1), 5);
  g.foe('barista', ...lane.tile(4, 1), { range: 4 });
  g.pillar(...backTile(lane, 7), 1.6, { prop: 'stall' });
  lamppost(lane, 2);
  sign(lane, 5, 'COLD BREW', NEON[1], 0.5);
  d.turn('+z', LANE);
  d.hall(4, LANE);
  d.stairs(4, 2, { floor: 'concrete' });

  // The square: the town's geode lit in the middle, carts round it, the scene kids out, the promoter in his hut, the pigeons.
  const square = d.room(15, 11, { floor: 'concrete', wall: 'brick' });
  for (const k of [1, 2]) g.pillar(...backTile(square, k), 0.9, { prop: 'bench' });
  g.pillar(...backTile(square, 6), 1.6, { prop: 'stall' });
  g.block(...square.rect(11, 2, square.back * 5 - (square.back > 0 ? 1 : 0), 2), 2.4, { prop: 'geode', sturdy: true, lights: 'multi' });
  g.foe('hipster', ...square.tile(5, -2), { range: 6 }).foe('barista', ...square.tile(8, 2), { range: 6 });
  g.foe('neighbor', ...square.tile(10, -1), { range: 5, path: [square.tile(4, -1), square.tile(12, -1)] });
  g.foe('pigeon', ...square.tile(7, 0), { path: loop(square, 2) });
  g.pick(...square.tile(3, 3), 10).pick(...square.tile(12, -3), 10).pick(...square.tile(6, 0), 5);
  g.vinyl(...square.tile(13, -4), 50);
  sign(square, 6.5, 'LOFT PARTY ▲', NEON[3], 0.4, 1.7);
  lamppost(square, 3);
  lamppost(square, 12);
  // Off the front of the square, behind a hoarding (the installation is being put up): the first crystal ball. Run at it.
  const site = d.fork().jump(pick(square.tile(7, -square.back * 6), square.back > 0 ? '+x' : '-x'));
  const siteHall = site.hall(3, { width: 3, wall: 'brick' });
  flat(g, siteHall, 1, { look: 'flat' });
  const yard = site.room(5, 5, { wall: 'brick', floor: 'grass' });
  g.globe(...yard.tile(3, 0));
  g.pick(...yard.tile(1, -1), 10).pick(...yard.tile(1, 1), 10);
  d.hall(5, LANE);
  d.turn('+x', { wall: 'crystal', floor: 'checker' });

  // The studios under the old town hall: the carts' stock stacked up, a hipster on his break.
  const arcade = d.hall(11, { wall: 'crystal', floor: 'checker' });
  g.foe('hipster', ...arcade.tile(5, 0), { range: 5, path: [arcade.tile(2, 0), arcade.tile(9, 0)] });
  g.pick(...arcade.tile(9, 1), 10).pick(...arcade.tile(3, -1), 5);
  sign(arcade, 6, 'MIND THE CRATES', '#ffd23a', 0.42, 1.5);
  // The loft hatch: record crates coming down from the store on the beat.
  const loft = d.hall(11, { wall: 'crystal', floor: 'planks' });
  g.drop(...across(loft, 4, { beats: 4 }));
  g.pick(...loft.tile(5, 0), 5).pick(...loft.tile(5, 1), 5).pick(...loft.tile(5, -1), 5);
  g.drop(...across(loft, 8, { beats: 4, offset: 0.5 }));
  g.pick(...loft.tile(9, 0), 10);
  // Past the second hatch, the first roll of tape: for whatever the record crates took off him.
  g.tape(...loft.tile(10, 0));
  d.turn('+z', { wall: 'crystal' });
  d.hall(3, { wall: 'crystal' });
  d.stairs(5, 2.5, { wall: 'crystal' });

  // The roof garden: the roof garden shut, benches, mimes and shards on the lawns, a mother with a stroller, and the barrier.
  const park = d.room(13, 13, { floor: 'grass', wall: 'crystal' });
  for (const [a, b] of [[2, 3], [2, -3]]) g.pillar(...park.tile(a, b), 1.0, { prop: 'bench' });
  g.block(...park.rect(8, 2, -5, 2), 0.7, { prop: 'crates' });
  for (const [a, b] of [[4, 4], [9, 4]]) g.bumper(...park.tile(a, b), { radius: 0.4, look: 'shard' });
  g.foe('motherstroller', ...park.tile(5, 0), { range: 6 }).foe('hipster', ...park.tile(9, 3), { range: 6 });
  g.foe('mime', ...park.tile(7, -2), { path: loop(park, 2) });
  g.vinyl(...park.tile(11, 5), 60).pick(...park.tile(1, -5), 10).pick(...park.tile(6, 5), 10);
  g.lighter(...park.tile(11, -5));
  // On the way out, once the stroller has had a go at him, a roll of tape.
  g.tape(...park.tile(12, 1));
  sign(park, 3, 'ROOF GARDEN', '#f4f0e8', 0.4, 1.7);
  // The warehouse office off the roof garden: the backstage pass, left at lost property.
  const lodge = d.fork().jump(pick(park.tile(6, -7), '+x'));
  lodge.hall(3, { wall: 'brick' });
  const office = lodge.room(6, 7, { wall: 'brick', floor: 'planks' });
  g.pass(...office.tile(3, 0));
  g.pillar(...office.tile(5, 3), 1.1, { prop: 'decks' });
  g.foe('neighbor', ...office.tile(2, 2), { range: 4 });
  g.pick(...office.tile(4, -2), 10);
  // And out over the black millstream on a plank, a second crystal ball.
  const pier = d.fork().jump(pick(park.tile(10, park.back * 7), park.back > 0 ? '-x' : '+x'));
  pier.hall(2, { wall: 'crystal' });
  const plank = pier.bridge(7, { floor: 'planks' });
  g.foe('pigeon', ...plank.tile(3, 0), { path: [plank.tile(1, 0), plank.tile(5, 0)] });
  const jetty = pier.room(5, 5, { wall: 'fence', floor: 'planks' });
  g.globe(...jetty.tile(2, 0));
  d.hall(4, { wall: 'crystal' });
  const gate = d.hall(6, { wall: 'brick' });
  barred(g, gate, 3);
  sign(gate, 5, 'GUEST LIST', '#ff4a3a', 0.4, 1.7);
  d.turn('+x', LANE);
  d.ramp(7, 3, LANE);

  // The last of the warehouse: spilled cold brew on the cobbles, a sugared kid; a zines cart's store behind its wall.
  const end = d.hall(9, LANE);
  g.sticky(...end.rect(1, 2, -1, 3));
  const lockup = d.fork().jump(pick(end.tile(4, -2), '-z'));
  const luHall = lockup.hall(7, { wall: 'brick' });
  flat(g, luHall, 6, { breakAt: 6.5, look: 'drywall' });
  const store = lockup.room(5, 5, { wall: 'brick', floor: 'planks' });
  g.globe(...store.tile(3, 0));
  g.vinyl(...store.tile(1, -1), 70).tape(...store.tile(1, 1));
  g.foe('scenekid', ...end.tile(6, 1), { range: 5 });
  g.drop(...across(end, 8, { beats: 4 }));
  // The loft: the stage door at the back of it.
  const hall = d.room(9, 9, { wall: 'posters', floor: 'planks' });
  g.foe('fan', ...hall.tile(3, -2), { range: 5 }).foe('fan', ...hall.tile(4, 2), { range: 5 });
  g.pick(...hall.tile(6, 0), 10);
  sign(hall, 4.5, '5TH FLOOR', NEON[0], 0.55, 1.8);
  d.hall(3, { wall: 'posters' });
  d.stairs(3, 1.5, { wall: 'posters' });
  d.hall(2, { wall: 'posters' });
  d.exit(3);
  return g;
}
