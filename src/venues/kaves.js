import { digger } from 'madness-classics/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, branch, flat, loop, toBack, wallTile, wash } from 'madness-classics/venue/helpers';

/**
 * Night 3: Krystal Kaves. Under the city, the caves the crystals grow in:
 * down from the old mine head at the top, along the ridge of quartz, down
 * the long slide, past the hut where the cavers keep their kit, into the
 * cable car across the chasm, through the cut in the crystal and the
 * rockfall, and on to the underground lake, where the show is on a stage
 * built out over the black water. The Cave Troll lives under it and
 * charges a toll. Everything glows; it's the minerals, or the black light.
 */

/** A geode cracked open: violet, a cold cyan, a hot pink vein, a pale gold. */
const GEODE = ['#c8a0ff', '#40e0ff', '#ff4ac8', '#ffe0a0'];

export const KAVES = {
  name: 'Krystal Kaves', act: 3, tempo: 104,
  intro: 'Night three. The show is on the underground lake, a long way down through the crystal caves. There is a troll. There is always a troll.',
  palette: {
    tiles: ['#3a3450', '#2e2a44', '#5a3a8a', '#443e5e'],
    walls: ['#4a3a6a', '#3e325c', '#2a2040', '#5a4a7a'],
    ambient: [0.92, 0.9, 1.1], lamp: '#e8d8ff', trap: '#100c1e', lift: '#8a3aff', exit: '#40f0ff', ice: '#b8a8ff', zapHue: 0.75, vary: 0.05,
  },
  look: {
    country: 'Under the City', poster: '#8a5aff', grade: 'blacklight', weather: 'glitter', voice: 'glowing', theme: 'kaves',
    floor: 'scree', wall: 'crystal', lamp: 'bulb', crusher: 'crystal', lift: 'cablecar', pyro: 'fog', gate: 'velvet',
    crystal: '#8a5aff', glitter: ['#c8a0ff', '#40e0ff', '#ff6ad5', '#ffffff'],
    hemi: ['#a898e8', '#1a1430', 0.95], key: '#d8c8ff', keyK: 1.05, lantern: '#c8a8ff',
    skyColors: ['#020108', '#06041a', '#0e0a2a', '#1a1240', '#2a1a58'], stars: true, skyline: '#140e28', horizon: 'peaks',
    reflect: GEODE, ceiling: '#2a1e48',
    rig: { colors: GEODE.slice(0, 2), program: 'static', every: 4 },
  },
};

export function kaves() {
  const g = new Venue({ ...KAVES, cols: 150, rows: 150 });
  const sign = (p, along, text, color = GEODE[2], size = 0.5, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const CAVE = { floor: 'scree', wall: 'crystal' };

  // The lookout: a little geode somebody has decorated up here, the whole lake below, and the only way is down.
  g.room(2, 4, 5, 5, 150, { lamps: 0, floor: 'scree', wall: 'crystal' });
  g.start = { x: 4, z: 6 };
  g.pillar(3, 5, 1.6, { prop: 'geode', lights: 'warm' });
  const d = digger(g, { x: 7, z: 6, h: 150, heading: '+x' });
  // Along the quartz ridge: a knife-edge with nothing either side, a bat who lives up here and minds.
  const ridge = d.bridge(9, { width: 2, floor: 'scree', color: 0 });
  g.foe('goth', ...ridge.tile(6, 0), { range: 3 });
  g.pick(...ridge.tile(2, 0), 5).pick(...ridge.tile(4, 0), 5);
  d.hall(3, { ...CAVE, lamps: 0 });
  // Off the shoulder and onto the slide.
  d.ramp(8, 5, { width: 3, ...CAVE });
  d.turn('+z', CAVE);

  // The slide: wide, long and steep, skaters and bikers all over it, mimes to bounce off, the glitter cannons going.
  const piste = d.ramp(18, 9, { width: 9, floor: 'scree', wall: 'crystal' });
  g.foe('goth', ...piste.tile(5, -2), { range: 6 }).foe('emo', ...piste.tile(9, 2), { range: 6 }).foe('goth', ...piste.tile(14, -1), { range: 5 });
  for (const [a, b] of [[4, 3], [8, -3], [12, 3], [16, -3]]) g.bumper(...piste.tile(a, b), { radius: 0.45, look: 'shard' });
  g.pick(...piste.tile(2, 0), 10).pick(...piste.tile(6, 1), 5).pick(...piste.tile(10, -1), 5).pick(...piste.tile(15, 0), 10);
  g.foe('drone', ...piste.tile(9, 0), { path: [piste.tile(3, 0), piste.tile(16, 0)] });
  // A run-out at the foot of it, and the glitter cannons across it on the beat.
  const runout = d.hall(10, { width: 7, ...CAVE });
  for (const [along, offset] of [[3, 0], [7, 0.5]]) g.pyro(...across(runout, along, { beats: 8, offset }));
  g.pick(...runout.tile(1, 0), 10).pick(...runout.tile(5, 2), 5).pick(...runout.tile(9, -2), 10);
  g.tape(...runout.tile(9, 2));
  sign(runout, 5, 'TO THE LAKE', GEODE[2], 0.5);
  d.turn('+x', CAVE);

  // The gully: crystals the size of cars coming down off the slide, on the beat.
  const gully = d.hall(16, { width: 5, ...CAVE });
  g.drop(...across(gully, 4, { beats: 8 }));
  g.drop(...across(gully, 10, { beats: 8, offset: 0.5 }));
  g.foe('emo', ...gully.tile(7, 1), { range: 3 }).foe('emo', ...gully.tile(13, -1), { range: 3 });
  g.pick(...gully.tile(2, 0), 5).pick(...gully.tile(7, -1), 5).pick(...gully.tile(14, 1), 10);
  sign(gully, 7, 'AVALANCHE', '#ff7a1a', 0.45);
  // Off the gully, out along a ledge on a ladder bridge: a crystal ball in the cavers' camp.
  const corniceRoot = branch(d, gully, 7, 'front', 3);
  const cornice = corniceRoot.bridge(7, { floor: 'planks', color: 2 });
  g.foe('bat', ...cornice.tile(3, 0), { path: [cornice.tile(1, 0), cornice.tile(5, 0)] });
  const bivouac = corniceRoot.room(5, 5, { floor: 'scree', wall: 'crystal' });
  g.globe(...bivouac.tile(2, 0));
  g.pick(...bivouac.tile(3, -1), 10).pick(...bivouac.tile(3, 1), 10);
  d.hall(3, CAVE);
  d.turn('+z', { floor: 'planks', wall: 'plywood' });
  d.hall(2, { floor: 'planks', wall: 'plywood' });

  // The hut: log walls, the stove, benches, a bouncer by the fire, a skater who brought the wrong board.
  const hut = d.room(15, 11, { floor: 'planks', wall: 'plywood' });
  for (const k of [2, 6, 10]) g.pillar(...backTile(hut, k), 0.8, { prop: 'bench' });
  g.pillar(...hut.tile(12, -3), 1.2, { prop: 'stove' });
  g.foe('robot', ...hut.tile(5, 2), { range: 5 }).foe('skater', ...hut.tile(10, -2), { range: 5 });
  g.pick(...hut.tile(1, -3), 10).pick(...hut.tile(6, -3), 10).pick(...hut.tile(13, 3), 10);
  g.pass(...hut.tile(8, 3));
  g.vinyl(...hut.tile(3, 3), 50);
  wash(g, hut, [GEODE[3], '#ff9a5a'], { cans: 2, program: 'static' });
  sign(hut, 4, 'KIT', GEODE[3], 0.5);
  d.hall(3, { floor: 'planks', wall: 'plywood' });
  d.turn('+x', CAVE);
  d.hall(3, CAVE);

  // The cable car, across the gorge: a long way down, and the cabin the only way over.
  const station = d.hall(4, { floor: 'plate', wall: 'crystal' });
  g.pick(...station.tile(1, 0), 5).pick(...station.tile(2, 0), 5);
  sign(station, 2, 'CABLE CAR', GEODE[2], 0.45);
  d.ferry(16, { size: 3, period: 9 });
  d.hall(3, { floor: 'plate', wall: 'crystal' });
  d.turn('+z', { floor: 'scree', wall: 'crystal' });
  d.hall(3, { floor: 'scree', wall: 'crystal' });

  // The crystal cave: blue walls, a floor of glass, and Rock slides. The way to steer is not to.
  const cave = d.hall(14, { width: 5, floor: 'scree', wall: 'crystal' });
  g.ice(...cave.rect(2, 10, cave.lo, cave.width));
  g.foe('goth', ...cave.tile(8, 0), { range: 3 });
  g.pick(...cave.tile(4, 0), 5).pick(...cave.tile(7, 0), 5).pick(...cave.tile(10, 0), 5);
  g.light('par', ...wallTile(cave, 7), { colors: ['#7ad0ff', '#c8f0ff'], program: 'chase', every: 4, glow: 0.8, reach: 8, aim: toBack(cave).map((v) => -3 * v), height: 1.4 });
  // Its walls: blocks of crystal cut from the lake, stacked two high along both sides.
  for (const along of [0, 3, 11, 13]) for (const side of [-2, 2]) g.block(...cave.tile(along, side), 1, 1, 2, { prop: 'geode', sturdy: true });
  // The black lake, off the cave, through a wall of crystal blocks: crystal all over, and a crystal ball out in the middle of it.
  const lakeRoot = branch(d, cave, 7, 'back', 3);
  const cut = lakeRoot.hall(3, { floor: 'scree', wall: 'crystal' });
  flat(g, cut, 1, { look: 'ice', breakAt: 5.5 });
  const lake = lakeRoot.room(9, 9, { floor: 'scree', wall: 'crystal' });
  g.ice(...lake.rect(1, 7, lake.lo + 1, lake.width - 2));
  g.globe(...lake.tile(4, 0));
  g.foe('emo', ...lake.tile(6, 2), { range: 3 });
  d.hall(3, CAVE);
  d.turn('+x', CAVE);

  // The crystal shelf: the cracks bridged with ladders, robots out looking for somebody, and a kit store buried in the rockfall.
  const glacier = d.hall(4, { width: 7, ...CAVE });
  g.pick(...glacier.tile(1, 0), 10);
  const ladder = d.bridge(6, { width: 3, floor: 'planks', color: 2 });
  g.foe('robot', ...ladder.tile(3, 0), { range: 2 });
  const shelf = d.hall(8, { width: 7, ...CAVE });
  g.foe('goth', ...shelf.tile(5, 2), { range: 4 });
  g.pick(...shelf.tile(2, -2), 10).pick(...shelf.tile(6, 0), 10);
  g.tape(...shelf.tile(7, -2));
  g.lighter(...shelf.tile(7, 2));
  // Behind the rockfall at the side of the shelf: the kit store, and the last crystal ball.
  const buried = branch(d, shelf, 4, 'back', 4);
  const debris = buried.hall(6, { floor: 'scree', wall: 'crystal' });
  flat(g, debris, 1, { look: 'stone', breakAt: 6.5 });
  const shed = buried.room(5, 5, { floor: 'planks', wall: 'plywood' });
  g.globe(...shed.tile(3, 0));
  g.vinyl(...shed.tile(1, 1), 70);
  const ladder2 = d.bridge(5, { width: 3, floor: 'planks', color: 2 });
  void ladder2;
  d.hall(3, CAVE);
  d.turn('+z', CAVE);

  // The chute: down a banked channel of crystal, fast, to the shore.
  d.hall(2, { floor: 'scree', wall: 'crystal' });
  d.chute(14, 7, { width: 3, floor: 'scree' });
  d.hall(4, { floor: 'scree', wall: 'crystal' });
  const lift = d.hall(4, { floor: 'cobble', wall: 'plywood' });
  barred(g, lift, 2);
  sign(lift, 0.5, 'GUEST LIST', GEODE[2], 0.4, 1.6);
  d.hall(2, { floor: 'cobble', wall: 'plywood' });
  d.turn('+x', { floor: 'cobble', wall: 'plywood' });
  d.hall(4, { floor: 'cobble', wall: 'plywood' });

  // The shore: the stage built out on the crystal for tonight, record crates stacked by it, and the Cave Troll in the middle of it.
  const village = d.room(19, 15, { floor: 'scree', wall: 'plywood' });
  for (const [a, b] of [[4, -5], [4, 5], [14, -5], [14, 5]]) g.pillar(...village.tile(a, b), 1.0, { prop: 'geode' });
  g.foe('troll', ...village.tile(11, 0), { range: 6 });
  g.foe('robot', ...village.tile(16, 4), { path: loop(village, 2, 14, 19) });
  g.pick(...village.tile(2, 0), 10).pick(...village.tile(7, -4), 10).pick(...village.tile(7, 4), 10).pick(...village.tile(12, -5), 10);
  g.tape(...village.tile(2, -5)).tape(...village.tile(2, 5));
  wash(g, village, [GEODE[3], GEODE[0]], { cans: 3, program: 'static' });
  sign(village, 4, 'KRYSTAL KAVES', GEODE[3], 0.45, 1.8);
  d.hall(3, { floor: 'scree', wall: 'plywood' });
  d.exit(3);
  return g;
}
