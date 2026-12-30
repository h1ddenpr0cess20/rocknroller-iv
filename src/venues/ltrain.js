import { digger } from 'madness-classics/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, branch, flat, wallTile, wash } from 'madness-classics/venue/helpers';

/**
 * Night 9: The Last L Train. The last train out of the city to the far end
 * of the line, where tomorrow's show is: along the platform under the
 * station's crystal roof, onto the train and down the cars, a party in the
 * dining car; up onto the roof of the train in the tunnel; and off at the
 * far end, into the station with Krystal's geode in the hall, to a crowd
 * who waited up. Everybody on the last train has been out.
 */

/** The line: a platform amber, a signal green, a signal red, the cold white of a carriage. */
const LINE = ['#ffc870', '#4aff9a', '#ff3a5a', '#c8d8ff'];

export const LTRAIN = {
  name: 'The Last L Train', act: 9, tempo: 140,
  intro: 'Night nine. The last train out to the end of the line, where tomorrow\'s show is. Everyone on it has been out. Everyone on it is still out.',
  palette: {
    tiles: ['#4a4a54', '#3e3e48', '#ff3a5a', '#565660'],
    walls: ['#3a3a48', '#32323e', '#4aff9a', '#444452'],
    ambient: [0.96, 0.96, 1.04], lamp: '#ffe0c8', trap: '#14141a', lift: '#4aff9a', exit: '#ff3ec8', ice: '#d8d0ff', zap: '#c8e8ff', zapHue: 0.6, vary: 0.05,
  },
  look: {
    country: 'End of the Line', poster: '#ff3a5a', grade: 'steel', weather: 'glitter', voice: null, theme: 'ltrain',
    floor: 'concrete', wall: 'block', lamp: 'bulb', crusher: 'crystal', lift: 'subway', pyro: 'steam', gate: 'bars',
    crystal: '#ff5a9a', glitter: ['#ffc870', '#ff3a5a', '#c8d8ff'],
    hemi: ['#c8c8e0', '#1e1e2a', 1.0], key: '#e8e8ff', keyK: 1.05, lantern: '#ffe0c8',
    skyColors: ['#02030a', '#060a1a', '#0e1630', '#1a2444', '#2a3458'], stars: true, skyline: '#0a0c14', horizon: 'city',
    reflect: LINE, ceiling: '#1e1e28',
    rig: { colors: LINE.slice(0, 2), program: 'static', every: 4 },
  },
};

export function ltrain() {
  const g = new Venue({ ...LTRAIN, cols: 150, rows: 140 });
  const sign = (p, along, text, color = LINE[0], size = 0.5, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const PLATFORM = { floor: 'concrete', wall: 'block' };
  const COACH = { floor: 'carpet', wall: 'posters' };
  const GANGWAY = { floor: 'plate', wall: 'corrugated' };

  // The footbridge over the tracks, the glitter on its roof, the train waiting below.
  g.room(2, 4, 5, 5, 60, { lamps: 3, floor: 'plate', wall: 'fence' });
  g.start = { x: 4, z: 6 };
  const d = digger(g, { x: 7, z: 6, h: 60, heading: '+x' });
  const bridge = d.hall(6, { floor: 'plate', wall: 'fence' });
  g.pick(...bridge.tile(1, 0), 5).pick(...bridge.tile(3, 0), 5).pick(...bridge.tile(5, 0), 5);
  // Down the steps to the platform.
  const steps = d.stairs(6, 3, { floor: 'concrete', wall: 'block' });
  g.pick(...steps.tile(3, 0), 10);
  d.hall(2, PLATFORM);
  d.turn('+z', PLATFORM);
  d.hall(2, PLATFORM);

  // The platform: a spill on it, the engine's steam going across it on the beat, everyone going to the end of the line with everything they own.
  const platform = d.hall(20, { width: 7, ...PLATFORM });
  g.ice(...platform.rect(3, 4, platform.lo + 1, 5));
  g.pyro(...across(platform, 10, { beats: 4 }));
  g.pyro(...across(platform, 15, { beats: 4, offset: 0.5 }));
  for (const k of [2, 8, 13, 18]) g.pillar(...backTile(platform, k), 0.8, { prop: 'bench' });
  g.pillar(...backTile(platform, 6), 1.5, { prop: 'vending' });
  g.foe('zinekid', ...platform.tile(8, 1), { range: 4 }).foe('scenekid', ...platform.tile(13, -1), { range: 4 }).foe('skater', ...platform.tile(18, 1), { range: 3 });
  g.foe('pigeon', ...platform.tile(12, 0), { path: [platform.tile(4, 2), platform.tile(19, 2)] });
  g.pick(...platform.tile(2, 0), 10).pick(...platform.tile(7, -2), 5).pick(...platform.tile(12, 2), 5).pick(...platform.tile(17, -2), 10);
  g.vinyl(...platform.tile(19, -2), 50);
  for (const k of [3, 11, 19]) g.light('streetlamp', ...wallTile(platform, k), { height: 2.4 });
  sign(platform, 9, 'PLATFORM L', LINE[0], 0.45, 1.8);
  // Left luggage, behind its shutter: the first crystal ball.
  const luggage = branch(d, platform, 5, 'front', 4);
  const shutter = luggage.hall(5, PLATFORM);
  flat(g, shutter, 3, { look: 'wood' });
  const lockers = luggage.room(5, 5, { floor: 'concrete', wall: 'block' });
  g.globe(...lockers.tile(3, 0));
  g.block(...lockers.rect(1, 1, -2, 2), 1.2, { prop: 'lockers' });
  d.hall(2, PLATFORM);
  d.turn('+x', GANGWAY);

  // Aboard: the first coach, the seats down both sides, the aisle between them.
  const coach = d.hall(12, { width: 5, ...COACH });
  for (const k of [1, 4, 7, 10]) {
    g.pillar(...coach.tile(k, -2), 0.8, { prop: 'seat' });
    g.pillar(...coach.tile(k, 2), 0.8, { prop: 'seat' });
  }
  g.foe('critic', ...coach.tile(6, 0), { range: 3 }).foe('emo', ...coach.tile(10, 0), { range: 3 });
  g.pick(...coach.tile(2, 0), 5).pick(...coach.tile(5, 0), 5).pick(...coach.tile(8, 0), 5).pick(...coach.tile(11, 0), 10);
  d.hall(2, GANGWAY);

  // The dining car: the tables laid, the promoter off duty, a girl who wants to know if he's real.
  const diner = d.room(15, 9, { floor: 'carpet', wall: 'posters' });
  for (const [a, b] of [[2, -3], [2, 3], [6, -3], [6, 3], [10, -3], [10, 3]]) g.pillar(...diner.tile(a, b), 0.8, { prop: 'table' });
  g.foe('clubber', ...diner.tile(8, 0), { range: 5 }).foe('goth', ...diner.tile(12, 1), { range: 4 });
  g.pick(...diner.tile(4, 0), 10).pick(...diner.tile(9, -2), 10).pick(...diner.tile(13, 0), 10);
  g.tape(...diner.tile(14, 3));
  for (const k of [4, 11]) g.light('chandelier', ...diner.tile(k, 0), { height: 2.8, radius: 2.5 });
  wash(g, diner, [LINE[0], LINE[2]], { cans: 2, program: 'static' });
  // A sleeping compartment, its door shut: the second crystal ball.
  const sleeper = branch(d, diner, 11, 'back', 5);
  const door = sleeper.hall(4, COACH);
  flat(g, door, 2, { look: 'wood' });
  const berth = sleeper.room(5, 5, COACH);
  g.globe(...berth.tile(3, 0));
  g.pillar(...berth.tile(1, 1), 1.0, { prop: 'crates' });
  d.hall(2, GANGWAY);

  // The baggage car: the crates sliding off the racks on the beat, a bouncer travelling as luggage.
  const baggage = d.hall(16, { width: 5, floor: 'planks', wall: 'corrugated' });
  g.drop(...across(baggage, 4, { beats: 4 }));
  g.drop(...across(baggage, 9, { beats: 4, offset: 0.5 }));
  for (const k of [2, 7, 12]) g.pillar(...backTile(baggage, k), 1.0, { prop: 'crate' });
  g.foe('bouncer', ...baggage.tile(11, 0), { range: 3 }).foe('bikeman', ...baggage.tile(14, 1), { range: 3 });
  g.pick(...baggage.tile(2, 0), 5).pick(...baggage.tile(6, 1), 10).pick(...baggage.tile(11, -1), 10);
  g.lighter(...baggage.tile(15, -2));
  // The guard's van, off the side: the backstage pass, on the guard's desk.
  const guard = branch(d, baggage, 13, 'front', 3);
  guard.hall(3, { floor: 'planks', wall: 'corrugated' });
  const van = guard.room(7, 7, { floor: 'planks', wall: 'corrugated' });
  g.pass(...van.tile(4, 0));
  g.block(...van.rect(5, 1, 2, 2), 0.8, { prop: 'desk' });
  g.foe('security', ...van.tile(2, -2), { range: 3 });
  g.tape(...van.tile(6, -2));
  const front = d.hall(4, GANGWAY);
  barred(g, front, 2);
  d.turn('+z', GANGWAY);

  // Up through the hatch onto the roof: the overhead wires down along both edges, and live.
  const roof = d.hall(16, { width: 5, floor: 'plate', wall: 'corrugated' });
  g.zap(...roof.rect(2, 12, roof.lo, 1), d.h);
  g.zap(...roof.rect(2, 12, roof.lo + 4, 1), d.h);
  g.foe('drone', ...roof.tile(8, 0), { path: [roof.tile(3, 0), roof.tile(13, 0)] });
  g.pick(...roof.tile(3, 0), 5).pick(...roof.tile(6, 0), 5).pick(...roof.tile(9, 0), 5).pick(...roof.tile(12, 0), 5).pick(...roof.tile(15, 0), 10);
  g.light('par', ...wallTile(roof, 8), { colors: [LINE[3], '#ffffff'], program: 'pulse', every: 4, glow: 0.8, reach: 8, height: 1.4 });
  d.hall(2, { floor: 'plate', wall: 'corrugated' });

  // Across the viaduct on a car of its own.
  d.ferry(14, { size: 3, period: 7 });
  d.hall(3, { floor: 'concrete', wall: 'fence' });
  d.turn('+x', { floor: 'concrete', wall: 'fence' });
  d.hall(2, { floor: 'cobble', wall: 'crystal' });

  // The station at the end of the line: the crystals, the crowd waiting, a goth down from the tunnels, and the last crystal ball in the ticket office behind the glass.
  const home = d.room(17, 13, { floor: 'cobble', wall: 'crystal' });
  g.block(...home.rect(13, 2, home.back * 5 - (home.back > 0 ? 1 : 0), 2), 2.4, { prop: 'geode', sturdy: true, lights: 'multi' });
  for (const k of [3, 8]) g.pillar(...backTile(home, k), 0.8, { prop: 'bench' });
  g.foe('motherstroller', ...home.tile(6, 2), { range: 6 }).foe('goth', ...home.tile(11, -3), { range: 5 }).foe('raver', ...home.tile(14, 3), { range: 4 });
  g.pick(...home.tile(2, 0), 10).pick(...home.tile(8, -4), 10).pick(...home.tile(15, 0), 10);
  wash(g, home, [LINE[0], LINE[1]], { cans: 2, program: 'static' });
  sign(home, 5, 'END OF THE LINE', LINE[0], 0.45, 1.8);
  const ticket = branch(d, home, 5, 'front', 7);
  const glass = ticket.hall(5, { floor: 'cobble', wall: 'crystal' });
  flat(g, glass, 3, { look: 'glass' });
  const office = ticket.room(5, 5, { floor: 'planks', wall: 'crystal' });
  g.globe(...office.tile(3, 0));
  g.vinyl(...office.tile(1, 1), 60);
  d.hall(3, { floor: 'cobble', wall: 'crystal' });
  d.exit(3);
  return g;
}
