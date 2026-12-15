import { digger } from 'madness-engine/venue/dig';
import { Venue } from '../venue.js';
import { barred, branch, facingRot, flat, toBack, wallTile, wash } from 'madness-engine/venue/helpers';

/**
 * Night 10: The Krystal Kastle. The last show of the tour, in Krystal's own
 * kastle, its walls all crystal: along the avenue to it, past the marquee
 * that says SOLD OUT; through the concourse and the guest list at the box
 * office; down the stands, the disco balls coming down over the aisles on
 * the beat; across the crowd on the flying carpet, the light strings down
 * and live under it; and onto the stage, where Krystal's crystal ball is
 * lit up on its table in the corner, the biggest there is, and the Red
 * Dragon that has slept under the kastle since before it was a kastle has
 * been woken by the bass.
 */

/** The kastle's lights: cyan, white, magenta, a violet. */
const KASTLE_LIGHTS = ['#40f0ff', '#f4f0ff', '#ff3ec8', '#9a5cff'];

export const KASTLE = {
  name: 'Krystal Kastle', act: 10, tempo: 136,
  intro: 'The last night of the tour, in Krystal\'s kastle. Sold out. Rock is not on the list. There is a dragon.',
  palette: {
    tiles: ['#3a3450', '#322c46', '#ff3ec8', '#443e5a'],
    walls: ['#4a3a6a', '#40325e', '#40f0ff', '#54447a'],
    ambient: [0.98, 0.96, 1.08], lamp: '#e8e0ff', trap: '#100c1a', lift: '#9a5cff', exit: '#40f0ff', zapHue: 1.2, vary: 0.05,
  },
  look: {
    country: 'Sold Out', poster: '#9a5cff', grade: 'strobe', weather: 'glitter', voice: 'starstruck', theme: 'crown',
    floor: 'marble', wall: 'crystal', lamp: 'bulb', crusher: 'discoball', lift: 'carpet', pyro: 'fireworks', gate: 'velvet',
    crystal: '#9a5cff', glitter: ['#ff6ad5', '#c774e8', '#94d0ff', '#8affd8', '#fff3a0'],
    hemi: ['#c8c0f0', '#1a1430', 1.0], key: '#e8e0ff', keyK: 1.05, lantern: '#d8c8ff',
    skyColors: ['#020108', '#060420', '#120a34', '#22104a', '#3a1660'], stars: true, skyline: '#06040e', horizon: 'city',
    reflect: KASTLE_LIGHTS, ceiling: '#1a1028',
    rig: { colors: KASTLE_LIGHTS.slice(0, 2), program: 'chase', every: 4 },
  },
};

export function kastle() {
  const g = new Venue({ ...KASTLE, cols: 140, rows: 146 });
  const billboard = (p, along, text, color = KASTLE_LIGHTS[0], size = 0.55, height = 1.6) => g.light('marquee', ...wallTile(p, along), { text, color, height, size });
  const neon = (p, along, text, color = KASTLE_LIGHTS[3], size = 0.5, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const AVENUE = { floor: 'marble', wall: 'brick' };
  const rope = (p, along, across = 0) => g.bumper(...p.tile(along, across), { radius: 0.4, look: 'rope' });

  // The subway exit, onto the avenue.
  g.room(2, 4, 5, 5, 84, { lamps: 3, ...AVENUE });
  g.start = { x: 4, z: 6 };
  g.light('klieg', 3, 8, { yaw: 0.5, sweep: 0.9, shift: 0 });
  const d = digger(g, { x: 7, z: 6, h: 84, heading: '+x' });
  // The avenue: the shop windows lit, the fans already here in their sweaters, a scene kid with too many bags, the searchlights.
  const times = d.hall(14, { width: 5, ...AVENUE });
  g.foe('fan', ...times.tile(5, 1), { range: 4 }).foe('influencer', ...times.tile(10, -1), { range: 4 });
  g.pick(...times.tile(1, 0), 5).pick(...times.tile(4, -1), 5).pick(...times.tile(8, 1), 5).pick(...times.tile(12, 0), 10);
  g.light('klieg', ...times.tile(7, -2), { yaw: 1.1, sweep: 0.8, shift: 1.5 });
  for (const k of [3, 11]) g.light('streetlamp', ...times.tile(k, 2), { height: 2.4 });
  neon(times, 6, 'KRYSTAL KASTLE', KASTLE_LIGHTS[3], 0.55);
  d.turn('+z', AVENUE);
  d.hall(2, { floor: 'carpet', wall: 'brick' });

  // The queue for the crystal ball: the velvet ropes, the paparazzi and the influencers, a cop on the beat, the marquees.
  const broadway = d.room(24, 9, { floor: 'carpet', wall: 'damask' });
  for (const a of [3, 7, 11, 15, 19]) { rope(broadway, a, -2); rope(broadway, a, 2); }
  g.foe('paparazzo', ...broadway.tile(5, 3), { range: 4 }).foe('paparazzo', ...broadway.tile(13, -3), { range: 4 });
  g.foe('influencer', ...broadway.tile(9, 0), { range: 5 }).foe('paparazzo', ...broadway.tile(17, 3), { range: 4 }).foe('cop', ...broadway.tile(21, -2), { range: 4 });
  g.pick(...broadway.tile(2, 0), 10).pick(...broadway.tile(8, -3), 10).pick(...broadway.tile(14, 3), 10).pick(...broadway.tile(20, 0), 10);
  billboard(broadway, 11.5, 'SOLD OUT', KASTLE_LIGHTS[0], 0.9, 1.6);
  billboard(broadway, 3.5, 'TONIGHT', KASTLE_LIGHTS[1], 0.45);
  billboard(broadway, 20.5, 'LIVE!', KASTLE_LIGHTS[2], 0.45);
  wash(g, broadway, [KASTLE_LIGHTS[1], KASTLE_LIGHTS[0]], { cans: 3, program: 'static' });
  d.hall(5, { floor: 'checker', wall: 'brick' });
  d.turn('+x', { floor: 'checker', wall: 'crystal' });
  d.hall(2, { floor: 'checker', wall: 'crystal' });

  // The hall on the square: the cold brew stand down the back, a scene kid lost, security everywhere, the box office with the backstage pass.
  const concourse = d.room(15, 13, { floor: 'checker', wall: 'crystal' });
  g.block(...concourse.rect(3, 9, concourse.back * 6, 1), 0.9, { prop: 'bar' });
  g.vinyl(...concourse.tile(5, concourse.back * 5), 60).vinyl(...concourse.tile(10, concourse.back * 5), 60);
  g.foe('influencer', ...concourse.tile(6, 3), { range: 5 }).foe('security', ...concourse.tile(10, -1), { range: 5 }).foe('bouncer', ...concourse.tile(13, 3), { range: 3 });
  g.pass(...concourse.tile(4, 4));
  g.pick(...concourse.tile(2, 0), 10).pick(...concourse.tile(8, 2), 10);
  g.tape(...concourse.tile(14, -3));
  wash(g, concourse, [KASTLE_LIGHTS[0], KASTLE_LIGHTS[1]], { cans: 2, program: 'static' });
  neon(concourse, 7.5, 'MERCH', KASTLE_LIGHTS[2], 0.5, 2.0);
  // The coat check, behind its curtain: the first crystal ball, in somebody's coat.
  const coats = branch(d, concourse, 7, 'front', 7);
  const curtain = coats.hall(5, { floor: 'carpet', wall: 'damask' });
  flat(g, curtain, 3, { look: 'curtain', breakAt: 6 });
  const check = coats.room(5, 5, { floor: 'carpet', wall: 'damask' });
  g.globe(...check.tile(3, 0));
  g.pillar(...check.tile(3, 2), 1.1, { prop: 'rail' });
  const doors = d.hall(4, { floor: 'carpet', wall: 'crystal' });
  barred(g, doors, 2);
  d.turn('+z', { floor: 'carpet', wall: 'crystal' });
  d.hall(5, { floor: 'carpet', wall: 'crystal' });

  // The stands: raked down to the square, rows of seats with an aisle in each, the giant record crates coming down over the aisles.
  const stands = d.stairs(18, 3, { width: 13, floor: 'carpet', wall: 'crystal', color: 0 });
  g.enclose(stands.x, stands.z, stands.w, stands.d, { sides: 'z0', wall: 'crystal' });
  const rows = [[3, -4], [6, 3], [9, -1], [12, 4], [15, -3]];
  for (const [along, aisle] of rows) {
    const lo = stands.lo, hi = lo + stands.width;
    const left = aisle - 1, right = aisle + 2;
    if (left > lo) g.block(...stands.rect(along, 1, lo, left - lo), 0.7, { prop: 'seat', rot: facingRot(stands.dir) });
    if (hi > right) g.block(...stands.rect(along, 1, right, hi - right), 0.7, { prop: 'seat', rot: facingRot(stands.dir) });
  }
  for (const [i, [along, aisle]] of [[0, rows[1]], [1, rows[3]]]) g.drop(...stands.tile(along + 1, aisle), { w: 2, d: 2, beats: 8, offset: i * 0.5 });
  g.foe('cop', ...stands.tile(4, 0), { range: 4 }).foe('fan', ...stands.tile(10, 2), { range: 4 }).foe('fan', ...stands.tile(14, -2), { range: 4 });
  for (const [along, aisle] of rows) g.pick(...stands.tile(along - 1, aisle), 10);
  g.lighter(...stands.tile(16, 5));
  wash(g, stands, [KASTLE_LIGHTS[0], KASTLE_LIGHTS[2]], { cans: 3, program: 'chase', every: 4 });

  // The crowd: across it on the flying carpet, the light strings down and live under it.
  d.hall(1, { width: 13, floor: 'planks', wall: 'crystal' });
  const pit = d.ferry(11, { size: 3, period: 8 });
  g.zap(...pit.rect(0, 11, pit.lo - 2, 7), d.h - 1.6, { fill: true });
  g.light('strobe', ...pit.tile(5, -3), { colors: ['#ffffff'], reach: 9, height: 2.8 });
  // Into the wings, and round onto the stage.
  d.hall(2, { floor: 'planks', wall: 'curtain' });
  d.turn('+x', { floor: 'planks', wall: 'curtain' });
  d.hall(5, { floor: 'planks', wall: 'curtain' });

  // The stage, under the crystal ball: the backline, the crowd barrier along the front, the lights, and the Dragon.
  const stage = d.room(19, 15, { floor: 'planks', wall: 'curtain' });
  g.block(...stage.rect(7, 5, stage.back * 6 - (stage.back > 0 ? 1 : 0), 2), 1.6, { prop: 'amp' });
  g.block(...stage.rect(3, 2, stage.back * 5 - (stage.back > 0 ? 1 : 0), 2), 1.0, { prop: 'drums' });
  // The crystal ball: lit up in the far corner of the stage, the stand under it, the record crates under it, where the
  // camera sees the whole of it over the fight rather than through it.
  g.block(...stage.rect(1, 4, stage.back < 0 ? 3 : -6, 4), 7, { prop: 'krystalball', sturdy: true, height: 7.6, lights: 'multi' });
  g.block(...stage.rect(9, 3, -stage.back * 7, 1), 1.0, { prop: 'barrier', sturdy: true });
  for (const [a, b] of [[1, -6], [17, -6]]) g.pillar(...stage.tile(a, b), 1.2, { prop: 'lamp' });
  g.foe('dragon', ...stage.tile(11, 0), { range: 6 });
  g.pick(...stage.tile(2, 0), 10).pick(...stage.tile(6, -3), 10).pick(...stage.tile(7, 5), 10).pick(...stage.tile(12, -5), 10);
  g.tape(...stage.tile(2, -5)).tape(...stage.tile(7, 3));
  g.light('spot', ...wallTile(stage, 5), { colors: ['#fff4e0'], radius: 3, aim: toBack(stage).map((v) => -5 * v), height: 2.6 });
  g.light('spot', ...wallTile(stage, 14), { colors: ['#fff4e0'], radius: 3, aim: toBack(stage).map((v) => -5 * v), height: 2.6, shift: 2 });
  billboard(stage, 9.5, 'KRYSTAL ▲', KASTLE_LIGHTS[0], 0.6, 2.0);
  // Through the trap under the stage: the second crystal ball.
  const trap = branch(d, stage, 5, 'front', 8);
  const under = trap.hall(5, { floor: 'planks', wall: 'crystal' });
  flat(g, under, 3, { look: 'wood', breakAt: 6.5 });
  const cellar = trap.room(5, 5, { floor: 'planks', wall: 'crystal' });
  g.globe(...cellar.tile(3, 0));
  g.vinyl(...cellar.tile(1, 1), 60);
  // Up along the lighting catwalk to the sound desk: the third.
  const desk = branch(d, stage, 15, 'front', 8);
  const walk = desk.bridge(7, { floor: 'plate' });
  g.foe('drone', ...walk.tile(3, 0), { path: [walk.tile(1, 0), walk.tile(5, 0)] });
  const booth = desk.room(5, 5, { floor: 'concrete', wall: 'crystal' });
  g.globe(...booth.tile(2, 0));
  g.block(...booth.rect(3, 1, -1, 1), 0.85, { prop: 'console' });
  d.hall(3, { floor: 'planks', wall: 'curtain' });
  d.exit(3);
  return g;
}
