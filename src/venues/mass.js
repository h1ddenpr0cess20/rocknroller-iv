import { digger } from 'madness-engine/venue/dig';
import { Venue } from '../venue.js';
import { across, barred, branch, flat, frontHeading, wallTile, wash } from 'madness-engine/venue/helpers';

/**
 * Night 8: Critical Mass. The last Friday of the month, and every bike in
 * the city is out on the avenue: down the steps into the street, past the
 * drum line on the corner; along the route, the riders thick on it; into
 * the shed where the art bikes are built, the crates swinging down off the
 * hoists; along the back streets and out to the bandstand in the park
 * where the ride ends and the show begins. Rock is the last float. Rock
 * is not on a bike.
 */

/** Spoke cards: yellow, magenta, green, a sky blue. */
const SPOKES = ['#ffe04a', '#ff3ec8', '#4aff8a', '#4ab0ff'];

export const MASS = {
  name: 'Critical Mass', act: 8, tempo: 132,
  intro: 'Night eight. The last Friday of the month, and every bike in the city is on the avenue. The show is where the ride ends. Rock is not on a bike.',
  palette: {
    tiles: ['#3a3a42', '#32323a', '#ff3ec8', '#44444c'],
    walls: ['#5a4a5e', '#4e4052', '#4aff8a', '#665668'],
    ambient: [1.0, 0.98, 1.02], lamp: '#ffe8f0', trap: '#1a1a20', lift: '#ff3ec8', exit: '#40f0ff', zap: '#fff4a0', zapHue: 1.6, vary: 0.06,
  },
  look: {
    country: 'Last Friday of the Month', poster: '#4aff8a', grade: 'neon', weather: 'glitter', voice: null, theme: 'mass',
    floor: 'asphalt', wall: 'brick', lamp: 'bulb', crusher: 'discoball', lift: 'van', pyro: 'fireworks', gate: 'velvet',
    crystal: '#4affb0', glitter: ['#ffe04a', '#ff3ec8', '#4aff8a', '#4ab0ff'],
    hemi: ['#d8d0e8', '#2a2430', 1.05], key: '#ffe8f4', keyK: 1.05, lantern: '#ffe0f0',
    skyColors: ['#04061a', '#0a1030', '#1a2048', '#2e2e5e', '#4a3a6a'], stars: true, skyline: '#0a0c18', horizon: 'city',
    reflect: SPOKES, ceiling: '#1a1820',
    rig: { colors: SPOKES, program: 'chase', every: 2 },
  },
};

export function mass() {
  const g = new Venue({ ...MASS, cols: 140, rows: 140 });
  const sign = (p, along, text, color = SPOKES[0], size = 0.55, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const STEPS = { floor: 'cobble', wall: 'clapboard' };
  const ROUTE = { floor: 'asphalt', wall: 'crystal' };

  // The top of the hill: the whole town lit up below.
  g.room(2, 4, 5, 5, 80, { lamps: 3, ...STEPS });
  g.start = { x: 4, z: 6 };
  const d = digger(g, { x: 7, z: 6, h: 80, heading: '+x' });
  // The steps down between the houses, the light strings down over them, and live; a hipster late for the ride.
  const steps = d.hall(14, { width: 5, ...STEPS });
  g.zap(...steps.rect(3, 9, steps.lo, 1), d.h);
  g.zap(...steps.rect(3, 9, steps.lo + 4, 1), d.h);
  g.foe('bikeman', ...steps.tile(8, 0), { range: 4, path: [steps.tile(5, 0), steps.tile(11, 0)] });
  g.pick(...steps.tile(1, 0), 5).pick(...steps.tile(4, 0), 5).pick(...steps.tile(7, 1), 5).pick(...steps.tile(13, 0), 10);
  sign(steps, 2, 'RIDE ↓', SPOKES[1], 0.5);
  d.turn('+z', STEPS);
  d.hall(2, STEPS);

  // The band hall: the drum line's drums along the back, the majorettes, the flags.
  const band = d.room(15, 13, { floor: 'panels', wall: 'brick' });
  g.block(...band.rect(3, 9, band.back * 6, 1), 0.85, { prop: 'surdo' });
  g.pillar(...band.tile(8, -1), 0.9, { prop: 'chair' });
  for (const [a, b] of [[4, 3], [11, 3]]) g.block(...band.rect(a, 2, b, 1), 0.85, { prop: 'crates' });
  g.foe('fan', ...band.tile(5, -3), { range: 6 }).foe('influencer', ...band.tile(11, -2), { range: 6 });
  g.foe('bikeman', ...band.tile(13, 4), { range: 5 });
  g.pick(...band.tile(2, 0), 10).pick(...band.tile(7, -4), 10).pick(...band.tile(13, -4), 10);
  g.vinyl(...band.tile(2, 5), 50);
  sign(band, 7.5, 'DRUM LINE', SPOKES[0], 0.45, 1.8);
  for (const k of [3, 12]) g.light('strobe', ...wallTile(band, k), { colors: [SPOKES[1]], reach: 8, height: 1.4, cycle: 16, on: 4, shift: k });
  wash(g, band, [SPOKES[1], SPOKES[2]], { cans: 2, program: 'pulse', every: 2 });
  // The costume store, behind a curtain: the first crystal ball.
  const store = branch(d, band, 11, 'front', 7);
  const curtain = store.hall(5, STEPS);
  flat(g, curtain, 3, { look: 'curtain' });
  const costumes = store.room(5, 5, { floor: 'carpet', wall: 'brick' });
  g.globe(...costumes.tile(3, 0));
  g.pick(...costumes.tile(1, -1), 10).pick(...costumes.tile(1, 1), 10);
  d.hall(2, STEPS);
  d.turn('+x', ROUTE);

  // The ride route: the riders surging out toward the edge of it, the camera drones overhead.
  const route = d.ledge(20, { width: 4, floor: 'asphalt', wallTex: 'block' });
  const edge = frontHeading(route);
  g.belt(...route.rect(4, 3, route.lo, 4), edge);
  g.belt(...route.rect(12, 3, route.lo, 4), edge);
  g.foe('drone', ...route.tile(9, 0), { path: [route.tile(5, -1), route.tile(16, -1)] });
  g.pick(...route.tile(2, route.back), 5).pick(...route.tile(8, route.back), 5).pick(...route.tile(16, route.back), 10);
  sign(route, 9, 'CRITICAL MASS', SPOKES[0], 0.42);
  d.turn('+z', ROUTE);
  d.hall(2, ROUTE);

  // The art bikes' fireworks: going up across the way on the beat.
  const fireworks = d.hall(12, { width: 5, ...ROUTE });
  g.pyro(...across(fireworks, 3, { beats: 4 }));
  g.pyro(...across(fireworks, 7, { beats: 4, offset: 0.5 }));
  g.foe('mime', ...fireworks.tile(10, 0), { range: 3 });
  g.pick(...fireworks.tile(5, 0), 5).pick(...fireworks.tile(5, 1), 5).pick(...fireworks.tile(9, -1), 10);
  g.tape(...fireworks.tile(11, 1));
  d.turn('+x', { floor: 'concrete', wall: 'corrugated' });
  d.hall(2, { floor: 'concrete', wall: 'corrugated' });

  // The shed where the art bikes are built: the record crates swinging down off the hoists, a scene kid, a raver.
  const shed = d.room(17, 13, { floor: 'concrete', wall: 'corrugated' });
  for (const [along, b, offset] of [[4, -4, 0], [8, 2, 0.33], [12, -4, 0.66]]) g.drop(...shed.rect(along, 2, b, 3).slice(0, 2), { w: shed.dir[0] ? 2 : 3, d: shed.dir[0] ? 3 : 2, beats: 4, offset });
  g.block(...shed.rect(7, 3, -6, 2), 1.3, { prop: 'racking' });
  g.pillar(...shed.tile(15, 5), 1.4, { prop: 'fixies' });
  g.foe('bikewoman', ...shed.tile(6, 3), { range: 5 }).foe('raver', ...shed.tile(14, 1), { range: 5 });
  g.pick(...shed.tile(2, 0), 10).pick(...shed.tile(10, 5), 10).pick(...shed.tile(15, -3), 10);
  g.lighter(...shed.tile(16, 3));
  wash(g, shed, [SPOKES[1], SPOKES[0]], { cans: 3, program: 'chase', every: 2 });
  g.light('laser', ...wallTile(shed, 6), { color: SPOKES[2], radius: 4, height: 2.2 });
  // Across the pit on a plank, up on top of a art bike: the second crystal ball.
  const top = branch(d, shed, 15, 'back', 7);
  const plank = top.bridge(7, { floor: 'planks' });
  g.zap(...plank.rect(0, 7, plank.lo - 2, 5), top.h - 1.8, { fill: true });
  g.foe('drone', ...plank.tile(3, 0), { path: [plank.tile(1, 0), plank.tile(5, 0)] });
  const crown = top.room(5, 5, { floor: 'panels', wall: 'fence' });
  g.globe(...crown.tile(2, 0));
  // The first-aid post off the front of the shed: the backstage pass, handed in to lost property.
  const aid = branch(d, shed, 5, 'front', 7);
  aid.hall(3, { floor: 'concrete', wall: 'crystal' });
  const post = aid.room(7, 7, { floor: 'panels', wall: 'crystal' });
  g.pass(...post.tile(4, 0));
  g.pillar(...post.tile(2, 2), 0.8, { prop: 'cooler' });
  g.foe('motherstroller', ...post.tile(5, 2), { range: 4 });
  g.tape(...post.tile(6, -2));
  const lock = d.hall(5, ROUTE);
  barred(g, lock, 2);
  d.turn('+z', ROUTE);
  d.hall(2, ROUTE);

  // On a art bike over the gap in the route.
  const deck = d.hall(4, { width: 5, ...ROUTE });
  g.foe('cop', ...deck.tile(2, 0), { range: 3 });
  d.ferry(12, { size: 3, period: 7 });
  const pad = d.hall(3, ROUTE);
  g.pick(...pad.tile(1, 0), 10);
  // Down in the lift, to the town square.
  d.shaft(4, { size: 3, period: 7, style: 'riser' });
  d.hall(2, { floor: 'asphalt', wall: 'fence' });
  d.turn('+x', { floor: 'cobble', wall: 'fence' });

  // The town square: a drift of glitter in the middle, the zines men and shards to bounce off, the riders, the bandstand at the end.
  const town = d.room(17, 13, { floor: 'cobble', wall: 'fence' });
  g.bowl(...town.rect(3, 5, 1, 5), d.h, 0.5, { tex: 'grass' });
  for (const [a, b] of [[3, -4], [14, -4]]) g.bumper(...town.tile(a, b), { radius: 0.45, look: 'shard' });
  g.bumper(...town.tile(13, 4), { radius: 0.45, look: 'shard' });
  g.foe('mime', ...town.tile(6, -3), { range: 6 }).foe('bikewoman', ...town.tile(12, -2), { range: 6 }).foe('cop', ...town.tile(15, 2), { range: 5 });
  g.pick(...town.tile(5, 3), 10).pick(...town.tile(11, 0), 10).pick(...town.tile(16, -3), 10);
  g.vinyl(...town.tile(16, 5), 70);
  wash(g, town, [SPOKES[3], SPOKES[1]], { cans: 3, program: 'static' });
  sign(town, 4, 'BANDSTAND', SPOKES[0], 0.45, 1.7);
  // Behind the grotto's painted backdrop at the back of the square: the last crystal ball.
  const grotto = branch(d, town, 9, 'back', 7);
  const backdrop = grotto.hall(5, { wall: 'flats' });
  flat(g, backdrop, 3, { look: 'backdrop' });
  const nook = grotto.room(5, 5, { floor: 'asphalt', wall: 'flats' });
  g.globe(...nook.tile(3, 0));
  d.hall(3, { floor: 'cobble', wall: 'fence' });
  d.exit(3);
  return g;
}
