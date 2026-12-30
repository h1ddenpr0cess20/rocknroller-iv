import { digger } from 'madness-classics/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, branch, center, flat, loop, toBack, wallTile, wash } from 'madness-classics/venue/helpers';

/**
 * Night 4: The Synth Factory. An old mill where they build synthesizers by
 * hand: through the soldering floor, a robot at every bench, the patch
 * cables strung over it all; the vault where the rare ones are kept, behind
 * bars; down to the loading stage, and across the yard on the flatbed; up
 * through the test rooms, where the oscillators zap the floor, the glue
 * room, and the sound-proofed chamber at the back, where the show is, in
 * front of a wall of crystal they say makes the bass sound better.
 */

/** Patch cables: amber, green, red, a cold blue. */
const PATCH = ['#ffb84a', '#4aff9a', '#ff3a6a', '#7ac8ff'];

export const SYNTHS = {
  name: 'The Synth Factory', act: 4, tempo: 128,
  intro: 'Night four. They build synthesizers by hand in the old mill. The show is in the test chamber. Everything in there is plugged in.',
  palette: {
    tiles: ['#4a4a52', '#3e3e46', '#ff3a6a', '#56565e'],
    walls: ['#2a2a34', '#24242e', '#4aff9a', '#34343e'],
    ambient: [1.0, 1.0, 1.04], lamp: '#d8f0ff', trap: '#14141a', lift: '#3a3a44', exit: '#ffb84a', sticky: '#e8e0d0', zapHue: 0.4, vary: 0.07,
  },
  look: {
    country: 'The Old Mill', poster: '#4aff9a', grade: 'neon', voice: null, theme: 'synths',
    floor: 'plate', wall: 'foam', lamp: 'bulb', crusher: 'anvil', lift: 'flatcar', pyro: 'sparks', gate: 'bars',
    crystal: '#4affc8', glitter: ['#4aff9a', '#7ac8ff', '#ffb84a'],
    hemi: ['#d8e8f0', '#1a2028', 1.05], key: '#e8f4ff', keyK: 1.05, lantern: '#c8e8ff',
    skyColors: ['#020408', '#061018', '#0a2028', '#0e3a3a', '#1a5a4a'], stars: true, skyline: '#06080e', horizon: 'city',
    reflect: PATCH, ceiling: '#18181e',
    rig: { colors: PATCH, program: 'static', every: 4 },
  },
};

export function synths() {
  const g = new Venue({ ...SYNTHS, cols: 120, rows: 130 });
  const sign = (p, along, text, color = PATCH[2], size = 0.55, height = 1.6) => g.light('marquee', ...wallTile(p, along), { text, color, height, size });
  const torch = (p, along) => g.light('bulb', ...wallTile(p, along), { color: '#ffb070' });
  const TOMB = { floor: 'plate', wall: 'crystal' };
  const FLOOR = { floor: 'plate', wall: 'foam' };

  // The path up from the landing strip, into the soldering floor.
  g.room(2, 4, 5, 5, 84, { lamps: 3, ...FLOOR });
  g.start = { x: 4, z: 6 };
  const d = digger(g, { x: 7, z: 6, h: 84, heading: '+x' });
  const lane = d.hall(6, FLOOR);
  g.pick(...lane.tile(1, 0), 5).pick(...lane.tile(3, 0), 5).pick(...lane.tile(5, 0), 5);
  d.turn('+z', FLOOR);
  d.hall(2, { floor: 'plate', wall: 'foam' });

  // The soldering floor: benches in rows, a hipster at every one, lights strung over it all, and the poser that got in loose underfoot.
  const bazaar = d.room(17, 13, { floor: 'plate', wall: 'foam' });
  for (const [a, b] of [[3, -4], [3, -1], [3, 2], [8, -3], [8, 1], [8, 4], [13, -4], [13, 0], [13, 3]]) g.pillar(...bazaar.tile(a, b), 0.9, { prop: 'rack' });
  g.foe('dj', ...bazaar.tile(5, 2), { range: 6 }).foe('dj', ...bazaar.tile(10, -2), { range: 6 }).foe('dj', ...bazaar.tile(15, 4), { range: 5 });
  g.foe('robot', ...bazaar.tile(9, 0), { path: loop(bazaar, 1) });
  g.pick(...bazaar.tile(1, 0), 10).pick(...bazaar.tile(6, -5), 10).pick(...bazaar.tile(11, 5), 10).pick(...bazaar.tile(16, -2), 10);
  g.light('festoon', ...bazaar.tile(0, -6), { to: [16 * bazaar.dir[0] + 12 * bazaar.across[0], 16 * bazaar.dir[1] + 12 * bazaar.across[1]], colors: PATCH, height: 2.6 });
  g.light('par', ...wallTile(bazaar, 8), { colors: [PATCH[0]], program: 'static', glow: 0.6, reach: 7, aim: toBack(bazaar).map((v) => -4 * v), height: 1.4 });
  sign(bazaar, 4, 'SOLDER!', PATCH[2], 0.5);
  // The back office, off the side of the soldering floor, behind a curtain, the parts list on the wall: the first crystal ball.
  const jeweller = branch(d, bazaar, 10, 'front', 7);
  const cloth = jeweller.hall(5, { floor: 'carpet', wall: 'crystal' });
  flat(g, cloth, 3, { look: 'curtain' });
  const vault = jeweller.room(5, 5, { floor: 'carpet', wall: 'crystal' });
  g.globe(...vault.tile(3, 0));
  g.pillar(...vault.tile(3, 2), 0.7, { prop: 'crates' });
  g.pick(...vault.tile(1, -1), 10);
  d.hall(2, { floor: 'plate', wall: 'foam' });
  d.stairs(3, 1.5, { wall: 'foam' });

  // The loading stage: the loading stage, shards, a ride across the yard to the factory.
  const bank = d.room(9, 13, { floor: 'plate', wall: 'fence' });
  for (const k of [2, 6]) torch(bank, k);
  g.bumper(...bank.tile(3, 3), { radius: 0.45, look: 'shard' });
  g.foe('tinbot', ...bank.tile(4, -2), { range: 5 });
  g.pick(...bank.tile(2, -3), 10).pick(...bank.tile(6, 4), 10);
  g.light('chandelier', ...center(bank), { height: 3.2, radius: 4, color: '#ffc890' });
  d.hall(4, { floor: 'plate', wall: 'fence' });
  d.ferry(10, { size: 3, period: 8 });
  d.hall(3, { floor: 'plate', wall: 'crystal' });
  d.turn('+x', { floor: 'plate', wall: 'crystal' });

  // The factory floor: the line down the middle of it, and the stamping presses coming down on the beat.
  const quarry = d.hall(18, { width: 7, floor: 'plate', wall: 'crystal' });
  for (const [along, offset] of [[5, 0], [10, 0.33], [15, 0.66]]) {
    const [x, z, w, dd] = quarry.rect(along, 2, quarry.back > 0 ? quarry.lo : quarry.lo + 1, quarry.width - 1);
    g.drop(x, z, { w, d: dd, beats: 4, offset });
  }
  g.block(...quarry.rect(3, 12, quarry.back * 3, 1), 0.8, { prop: 'crates' });
  g.foe('tinbot', ...quarry.tile(12, -1), { range: 4 });
  g.pick(...quarry.tile(2, 0), 5).pick(...quarry.tile(8, -2), 5).pick(...quarry.tile(13, 2), 10);
  g.tape(...quarry.tile(17, -2));
  for (const k of [3, 8, 13]) torch(quarry, k);
  d.turn('+z', { floor: 'plate', wall: 'foam' });
  d.hall(2, { floor: 'plate', wall: 'foam' });

  // The foreman's office: crates of finished synths, the backstage pass on the desk, and a wall of crates with something behind it.
  const tent = d.room(13, 11, { floor: 'carpet', wall: 'foam' });
  for (const k of [1, 2, 3, 9, 10, 11]) g.pillar(...backTile(tent, k), 0.9, { prop: 'crate' });
  g.block(...tent.rect(6, 2, 2, 1), 0.8, { prop: 'desk' });
  g.pass(...tent.tile(8, 3));
  g.foe('clubber', ...tent.tile(5, -2), { range: 5 }).foe('dj', ...tent.tile(10, 3), { range: 4 });
  g.pick(...tent.tile(2, 2), 10).pick(...tent.tile(11, -3), 10);
  torch(tent, 6);
  // Behind the crates: the returns pile, and the second crystal ball.
  const dig = branch(d, tent, 6, 'back', 6);
  const crates = dig.hall(5, { floor: 'plate', wall: 'foam' });
  flat(g, crates, 3, { look: 'wood' });
  const trench = dig.room(5, 5, { floor: 'plate', wall: 'foam' });
  g.globe(...trench.tile(3, 0));
  g.vinyl(...trench.tile(1, 1), 60);
  d.hall(2, { floor: 'plate', wall: 'foam' });

  // The paint shop: somebody has spilled the glue (Rock sticks), and a wind-up robot has got loose.
  const dunes = d.hall(12, { width: 5, floor: 'concrete', wall: 'crystal' });
  g.sticky(...dunes.rect(3, 7, -2, 5));
  g.foe('tinbot', ...dunes.tile(6, 0), { range: 4 });
  g.pick(...dunes.tile(1, 0), 5).pick(...dunes.tile(11, 0), 10);
  g.lighter(...dunes.tile(11, 1));
  sign(dunes, 6, 'PATCH BAY', PATCH[3], 0.5);
  const gate = d.hall(4, TOMB);
  barred(g, gate, 2, 'bars');
  d.stairs(5, 2.5, { wall: 'crystal' });
  d.turn('+x', TOMB);
  d.hall(2, TOMB);

  // The testing hall: synths piled along the walls, the welders' sparks across the way, a robot and the hipsters testing everything on Rock.
  const chamber = d.room(17, 13, TOMB);
  for (const k of [2, 8, 14]) g.pillar(...backTile(chamber, k), 0.6, { prop: 'crates' });
  g.pyro(...across(chamber, 5, { beats: 4 }));
  g.pyro(...across(chamber, 11, { beats: 4, offset: 0.5 }));
  g.foe('dj', ...chamber.tile(3, 3), { path: [chamber.tile(1, 4), chamber.tile(4, 4), chamber.tile(4, 2), chamber.tile(1, 2)] });
  g.foe('tinbot', ...chamber.tile(8, -2), { range: 4 });
  g.foe('clubber', ...chamber.tile(14, 2), { range: 4 });
  g.pick(...chamber.tile(2, 0), 10).pick(...chamber.tile(8, 0), 10).pick(...chamber.tile(14, -3), 10);
  g.tape(...chamber.tile(9, 5));
  wash(g, chamber, [PATCH[2], PATCH[3]], { cans: 2, program: 'static' });
  // Across the light-testing pit on a plank, the live strings under it, the stockroom: the last crystal ball.
  const pit = branch(d, chamber, 8, 'front', 7);
  const plank = pit.bridge(7, { floor: 'plate' });
  g.zap(...plank.rect(0, 7, plank.lo - 2, 5), pit.h - 1.8, { fill: true });
  g.foe('dj', ...plank.tile(3, 0), { path: [plank.tile(1, 0), plank.tile(5, 0)] });
  const treasury = pit.room(5, 5, TOMB);
  g.globe(...treasury.tile(2, 0));
  g.light('chandelier', ...center(treasury), { height: 2.8, radius: 2.5, color: '#ffd890' });
  d.hall(3, TOMB);
  d.exit(3);
  return g;
}
