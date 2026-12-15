import { digger } from 'madness-engine/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, branch, flat, toBack, wallTile, wash } from 'madness-engine/venue/helpers';

/**
 * Night 2: The Record Shop. A store the size of a department store, given
 * over to records: in at the doors past the listening booths, across the
 * shop floor where everyone is flicking through the same crate, up to the
 * glow-in-the-dark room, through the cassette aisle and the tape decks,
 * along the stockroom and the loading dock, and the in-store show at the
 * back on a stage made of crates. The crystal walls are the shop's: it
 * sold one crystal ball and built the rest into the walls.
 */

/** Record sleeves: the yellow of a 7" label, magenta, cyan, white, a green price sticker. */
const SLEEVES = ['#ffe04a', '#ff3ec8', '#5ae0ff', '#f4f0ff', '#4aff9a'];

export const RECORDS = {
  name: 'The Record Shop', act: 2, tempo: 124,
  intro: 'Night two. An in-store set at the biggest record shop in the city. Saturday. Everyone is here, and none of them is buying.',
  palette: {
    tiles: ['#3a3444', '#322c3a', '#c82a9a', '#443e4e'],
    walls: ['#2a2234', '#241e2c', '#ff3ec8', '#342c40'],
    ambient: [1.02, 1.0, 1.04], lamp: '#fff0f8', trap: '#16101e', lift: '#c8c8d8', exit: '#40f0ff', zap: '#f8e8ff', zapHue: 0.8, vary: 0.05,
  },
  look: {
    country: 'Used Bins, Second Floor', poster: '#ffe04a', grade: 'warm', voice: 'ironic', theme: 'vinyl',
    floor: 'checker', wall: 'posters', lamp: 'bulb', crusher: 'discoball', lift: 'flatcar', pyro: 'fog', gate: 'velvet',
    crystal: '#ff5ad0', glitter: ['#ffe04a', '#ff3ec8', '#5ae0ff'],
    hemi: ['#f0e4f4', '#3a2a40', 1.1], key: '#fff0f8', keyK: 1.05, lantern: '#ffe8f4',
    skyColors: ['#0a0818', '#16122e', '#2a2048', '#40305e', '#5a4478'], stars: false, skyline: '#0a0812', horizon: 'city',
    reflect: SLEEVES, ceiling: '#1e1824',
    rig: { colors: SLEEVES.slice(0, 2), program: 'chase', every: 2 },
  },
};

export function records() {
  const g = new Venue({ ...RECORDS, cols: 146, rows: 138 });
  const sign = (p, along, text, color = SLEEVES[0], size = 0.6, height = 1.7) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const STREET = { floor: 'asphalt', wall: 'crystal' };
  const FLOOR = { floor: 'checker', wall: 'posters' };
  const GROTTO = { floor: 'carpet', wall: 'plywood' };

  // The pavement outside, the revolving doors, a scene kid already at a run.
  g.room(16, 4, 5, 5, 82, { lamps: 3, ...STREET });
  g.start = { x: 18, z: 6 };
  const d = digger(g, { x: 21, z: 6, h: 82, heading: '+x' });
  const doors = d.hall(6, FLOOR);
  g.foe('hipster', ...doors.tile(4, 0), { range: 4 });
  g.pick(...doors.tile(1, 0), 5).pick(...doors.tile(3, 0), 5).pick(...doors.tile(5, 0), 5);
  sign(doors, 3, 'OPEN LATE', SLEEVES[1], 0.6, 1.8);
  d.turn('+z', FLOOR);
  d.stairs(3, 1.5, { wall: 'posters' });

  // The ground floor: new releases and box sets, a heap of display record crates, the fake glitter blowing, everybody buying.
  const ground = d.room(24, 11, FLOOR);
  for (const k of [3, 11, 23]) g.light('streetlamp', ...ground.tile(k, -ground.back * 4), { height: 2.6 });
  g.block(...ground.rect(18, 3, -ground.back * 4 - (ground.back > 0 ? 1 : 0), 2), 0.9, { prop: 'crates' });
  g.pyro(...across(ground, 7, { beats: 4 }));
  g.pyro(...across(ground, 16, { beats: 4, offset: 0.5 }));
  g.bumper(...ground.tile(4, 3), { radius: 0.4, look: 'shard' });
  g.bumper(...ground.tile(21, -3), { radius: 0.4, look: 'shard' });
  for (const k of [1, 22]) g.pillar(...backTile(ground, k), 1.5, { prop: 'neontri', lights: 'warm' });
  // The window display's light string, down in a puddle from somebody's umbrella, fizzing.
  g.zap(...ground.rect(10, 2, -ground.back * 5, 1), d.h);
  g.foe('hipster', ...ground.tile(4, -2), { range: 3 }).foe('influencer', ...ground.tile(12, 2), { range: 3 });
  g.foe('zinekid', ...ground.tile(20, 0), { range: 5 });
  g.pick(...ground.tile(2, 0), 10).pick(...ground.tile(10, -2), 10).pick(...ground.tile(13, 0), 10).pick(...ground.tile(22, 2), 10);
  sign(ground, 5, 'USED', SLEEVES[1], 0.6);
  sign(ground, 13, 'VINYL', SLEEVES[0], 0.7);
  sign(ground, 21, '7 INCH', SLEEVES[2], 0.55);
  // A display's light sweeping the floor.
  g.light('spot', ...wallTile(ground, 17), { colors: [SLEEVES[3], SLEEVES[0]], radius: 3, aim: toBack(ground).map((v) => -5 * v), height: 1.3, angle: 0.24 });

  // the glow room, up the stairs off the ground floor: a ride to sit in for the photo, the mirror ball, a hipster.
  const up = branch(d, ground, 9, 'back', 6);
  up.hall(3, { floor: 'planks', wall: 'posters' });
  const wonder = up.room(9, 9, GROTTO);
  g.block(...wonder.rect(5, 2, 1, 1), 0.8, { prop: 'decks' });
  for (const k of [1, 2]) g.pillar(...backTile(wonder, k), 1.5, { prop: 'neontri', lights: 'multi' });
  g.foe('tapetrader', ...wonder.tile(3, 2), { range: 4 });
  g.pick(...wonder.tile(7, 3), 10);
  g.tape(...wonder.tile(7, -3));
  g.light('ball', ...wonder.tile(4, 0), { colors: SLEEVES, height: 2.4 });
  sign(wonder, 7.5, 'GLOW ROOM', SLEEVES[2], 0.4, 1.6);
  // The changing room, behind its frosted glass: the first crystal ball.
  const inner = branch(up, wonder, 6, 'front', 5);
  const door = inner.hall(5, FLOOR);
  flat(g, door, 3, { look: 'glass', breakAt: 6 });
  const booth = inner.room(5, 5, { floor: 'carpet', wall: 'crystal' });
  g.globe(...booth.tile(3, 0));
  g.vinyl(...booth.tile(1, 1), 60);
  d.hall(2, FLOOR);
  d.turn('+x', FLOOR);

  // The toy aisle: the counters down one side, the display disco balls coming down off the ceiling, shop security at the end.
  const aisle = d.hall(16, { width: 5, floor: 'checker', wall: 'posters' });
  g.drop(...across(aisle, 5, { beats: 4 }));
  g.drop(...across(aisle, 11, { beats: 4, offset: 0.5 }));
  for (const k of [2, 8, 14]) g.pillar(...backTile(aisle, k), 0.9, { prop: 'stall' });
  g.foe('security', ...aisle.tile(14, 1), { range: 2 });
  g.pick(...aisle.tile(3, 0), 5).pick(...aisle.tile(8, 1), 5).pick(...aisle.tile(15, 0), 10);
  g.tape(...aisle.tile(15, -1));
  g.light('festoon', ...aisle.tile(0, -2), { to: [15 * aisle.dir[0] + 4 * aisle.across[0], 15 * aisle.dir[1] + 4 * aisle.across[1]], colors: [SLEEVES[1], SLEEVES[4]], height: 2.3 });
  d.turn('+z', { floor: 'checker', wall: 'posters' });
  d.stairs(4, 2, { wall: 'posters' });
  d.hall(2, FLOOR);

  // The tape room: the counter, the gift-wrap desk, tables, a tin robot demonstrating itself, the promoter on his break, a kid loose.
  const food = d.room(17, 13, { floor: 'checker', wall: 'crystal' });
  g.block(...food.rect(3, 9, food.back * 6, 1), 0.9, { prop: 'bar' });
  g.block(...food.rect(13, 2, -food.back * 5, 1), 0.8, { prop: 'crates' });
  for (const [a, b] of [[4, 2], [8, -2], [8, 3], [12, 0]]) g.pillar(...food.tile(a, b), 0.62, { prop: 'table' });
  g.foe('tinbot', ...food.tile(14, 2), { range: 5 }).foe('critic', ...food.tile(6, -2), { range: 5 });
  g.foe('emo', ...food.tile(2, 3), { range: 3 });
  g.pick(...food.tile(2, -2), 10).pick(...food.tile(10, 5), 10).pick(...food.tile(15, -3), 10);
  g.lighter(...food.tile(16, -5));
  // The backstage pass, left on a table by somebody from the band who came down for a mince pie.
  g.pass(...food.tile(11, -3));
  sign(food, 8, 'TAPES', SLEEVES[2], 0.6, 1.9);
  g.light('laser', ...wallTile(food, 4), { colors: [SLEEVES[1], SLEEVES[4]], height: 2.2 });
  wash(g, food, [SLEEVES[0], SLEEVES[1]], { cans: 2, program: 'chase', every: 2 });
  // Through the stockroom's screen at the back of the kitchen: the second crystal ball.
  const back = branch(d, food, 14, 'back', 7);
  const screen = back.hall(5, { floor: 'planks', wall: 'crystal' });
  flat(g, screen, 3, { look: 'wood' });
  const stock = back.room(5, 5, { floor: 'concrete', wall: 'crystal' });
  g.globe(...stock.tile(3, 0));
  g.pillar(...stock.tile(3, 2), 0.62, { prop: 'table' });
  const rope = d.hall(4, { floor: 'carpet', wall: 'crystal' });
  barred(g, rope, 2);
  d.turn('+x', { floor: 'plate', wall: 'crystal' });

  // The loading dock: along the edge, the trolleys coming and going, and one of them out to the van.
  const dock = d.ledge(18, { width: 4, floor: 'plate', wallTex: 'block' });
  g.drop(...across(dock, 6, { beats: 4 }));
  g.foe('bikeman', ...dock.tile(10, 0), { range: 3 });
  g.pick(...dock.tile(3, dock.back), 5).pick(...dock.tile(9, dock.back), 10).pick(...dock.tile(16, dock.back), 5);
  g.light('streetlamp', ...dock.tile(12, dock.back), { height: 2.4 });
  sign(dock, 3, 'DELIVERIES', SLEEVES[3], 0.4);
  // A trolley out to the delivery van, and the last crystal ball in the back of it.
  const line = branch(d, dock, 13, 'front', 2);
  line.ferry(9, { size: 3, period: 7 });
  const van = line.room(5, 5, { floor: 'plate', wall: 'fence' });
  g.globe(...van.tile(2, 0));
  g.pick(...van.tile(3, -1), 10).pick(...van.tile(3, 1), 10);
  d.turn('+z', { floor: 'carpet', wall: 'posters' });
  d.hall(3, { floor: 'carpet', wall: 'posters' });
  d.turn('+x', { floor: 'carpet', wall: 'posters' });
  d.hall(2, GROTTO);

  // the promoter's Stage: fake glitter, the DJ decks, the record crates round it, the queue, and the stage where the promoter's chair was.
  const grotto = d.room(21, 15, GROTTO);
  for (const [a, b] of [[4, -6], [4, 6], [18, -6], [18, 6]]) g.pillar(...grotto.tile(a, b), 0.7, { prop: 'crates' });
  g.block(...grotto.rect(9, 3, -7, 1), 1.2, { prop: 'decks' });
  g.block(...grotto.rect(14, 2, 5, 2), 2.6, { prop: 'neontri', sturdy: true, lights: 'multi' });
  g.foe('motherstroller', ...grotto.tile(10, 0), { range: 6 }).foe('critic', ...grotto.tile(15, -3), { range: 5 }).foe('tapetrader', ...grotto.tile(7, 3), { range: 5 });
  g.foe('raver', ...grotto.tile(12, -4), { range: 3 }).foe('goth', ...grotto.tile(16, 2), { range: 3 });
  g.pick(...grotto.tile(2, 0), 10).pick(...grotto.tile(7, -4), 10).pick(...grotto.tile(7, 4), 10).pick(...grotto.tile(12, -5), 10);
  g.tape(...grotto.tile(2, -5)).tape(...grotto.tile(2, 5));
  g.light('blinds', ...wallTile(grotto, 9), { aim: toBack(grotto).map((v) => -4 * v), height: 2.2, width: 3, depth: 3.4, program: 'pulse' });
  sign(grotto, 15, 'IN-STORE', SLEEVES[0], 0.5, 1.8);
  d.hall(3, GROTTO);
  d.exit(3);
  return g;
}
