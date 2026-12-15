import { digger } from 'madness-engine/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, branch, flat, loop, wallTile, wash } from 'madness-engine/venue/helpers';

/**
 * Night 6: The Rooftop Party. Over the walk-ups: up the stairs to the roofs,
 * the vents steaming and a DJ up here early to soundcheck; across the gap
 * between the buildings on the cable car over the power lines; along the
 * gutter at the edge, and out to the old water tower; across the roof deck
 * of the hotel, where the vents puff fog across the way on the beat; along
 * the attic, crates coming down through the trapdoors; and down to the
 * party on the last roof, where the crystal garden is.
 */

/** A skyline at night: magenta, a deep blue, a red warning light, a gold window. */
const SKYLINE = ['#ff6ad5', '#4a6aff', '#ff3a4a', '#ffc84a'];

export const ROOFTOP = {
  name: 'The Rooftop Party', act: 6, tempo: 128,
  intro: 'Night six. The streets are jammed. The party is on a roof across the block. Rock goes over the top.',
  palette: {
    tiles: ['#4a4650', '#3e3a46', '#ff6ad5', '#56525e'],
    walls: ['#6a4a4a', '#5a3e3e', '#4a6aff', '#7a5656'],
    ambient: [0.96, 0.96, 1.06], lamp: '#ffd8f0', trap: '#1a1820', lift: '#ff3ec8', exit: '#40f0ff', sticky: '#4a3a6a', zapHue: 0.75, vary: 0.06,
  },
  look: {
    country: 'Top of the Walk-Up', poster: '#4a6aff', grade: 'dusk', weather: 'glitter', voice: 'ironic', theme: 'rooftop',
    floor: 'asphalt', wall: 'brick', lamp: 'bulb', crusher: 'crystal', lift: 'cablecar', pyro: 'fog', gate: 'velvet',
    crystal: '#ff7ad8', glitter: ['#ff6ad5', '#94d0ff', '#fff3a0'],
    hemi: ['#c8c0e8', '#2a2034', 1.0], key: '#e8d8ff', keyK: 1.0, lantern: '#ffd0f0',
    skyColors: ['#03020e', '#0a0824', '#1a1040', '#3a1a58', '#6a2a6a'], stars: true, skyline: '#0a0814', horizon: 'city',
    reflect: SKYLINE, ceiling: '#1a1420',
    rig: { colors: SKYLINE, program: 'static', every: 4 },
  },
};

export function rooftop() {
  const g = new Venue({ ...ROOFTOP, cols: 130, rows: 126 });
  const sign = (p, along, text, color = SKYLINE[3], size = 0.6, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const STREET = { floor: 'asphalt', wall: 'brick' };

  // The water tower: the bells, the whole town below, lit up for party.
  g.room(2, 4, 5, 5, 70, { lamps: 3, floor: 'planks', wall: 'crystal' });
  g.start = { x: 4, z: 6 };
  g.light('klieg', 3, 8, { yaw: 0.9, sweep: 0.8, shift: 0 });
  const d = digger(g, { x: 7, z: 6, h: 70, heading: '+x' });
  const steps = d.hall(10, { floor: 'planks', wall: 'crystal' });
  g.pick(...steps.tile(2, 0), 5).pick(...steps.tile(4, 0), 5).pick(...steps.tile(6, 1), 5);
  g.foe('emo', ...steps.tile(7, -1), { range: 4 });
  sign(steps, 4, 'ROOF ACCESS', SKYLINE[3], 0.45);
  d.turn('+z', { floor: 'planks', wall: 'crystal' });
  d.hall(3, { floor: 'asphalt', wall: 'crystal' });

  // The roofs of the walk-ups: the vents steaming, the lamps lit below, the promoter up here early on a soundcheck, a hipster with the map.
  const street = d.room(20, 9, STREET);
  for (const k of [3, 9, 15]) g.light('streetlamp', ...street.tile(k, -street.back * 3), { height: 2.4 });
  g.bumper(...street.tile(6, -street.back * 3), { radius: 0.4, look: 'beachball' });
  g.bumper(...street.tile(13, -street.back * 3), { radius: 0.4, look: 'beachball' });
  for (const k of [2, 5, 12, 16]) g.pillar(...backTile(street, k), 0.8, { prop: 'vent' });
  g.foe('dj', ...street.tile(4, 0), { range: 6 }).foe('hipster', ...street.tile(10, 1), { range: 6 });
  g.foe('hipster', ...street.tile(14, -1), { range: 6 }).foe('goth', ...street.tile(18, 1), { range: 5 });
  g.foe('pigeon', ...street.tile(8, 0), { path: loop(street, 2, 2, 14) });
  g.pick(...street.tile(2, 2), 10).pick(...street.tile(8, -2), 10).pick(...street.tile(12, 3), 10).pick(...street.tile(16, 0), 10);
  sign(street, 5, 'PARTY ↑', SKYLINE[2], 0.6);
  sign(street, 13, 'HOTEL', '#ff5a3a', 0.55);
  // Through a skylight boarded over for the winter: an attic, and a crystal ball on the sill.
  const fake = branch(d, street, 8, 'back', 5);
  const shop = fake.hall(5, { wall: 'brick', floor: 'planks' });
  flat(g, shop, 1, { look: 'wood' });
  const attic = fake.room(5, 5, { wall: 'posters', floor: 'planks' });
  g.globe(...attic.tile(3, 0));
  g.pick(...attic.tile(1, -1), 10).pick(...attic.tile(1, 1), 10);
  d.turn('+x', STREET);

  // The gap between the buildings: the power lines strung across it, and a ride the only way over.
  const platform = d.hall(5, { floor: 'plate', wall: 'brick' });
  g.pick(...platform.tile(1, 0), 5).pick(...platform.tile(3, 0), 5);
  const flood = d.ferry(12, { size: 3, period: 8 });
  g.zap(...flood.rect(0, 12, flood.lo - 2, 7), d.h - 1.8, { fill: true });
  d.hall(2, { floor: 'plate', wall: 'brick' });
  d.turn('+z', { floor: 'plate', wall: 'brick' });
  d.stairs(3, 1.5, { wall: 'brick' });

  // The gutter: along the edge of the roofs, the vent stacks, and a ride out to the water tower.
  const quay = d.ledge(20, { width: 4, wallTex: 'brick', floor: 'asphalt' });
  g.foe('bikeman', ...quay.tile(5, 0), { range: 4 }).foe('pigeon', ...quay.tile(12, 0), { path: [quay.tile(8, -1), quay.tile(17, -1)] });
  g.pick(...quay.tile(3, quay.back), 5).pick(...quay.tile(9, quay.back), 10).pick(...quay.tile(16, quay.back), 5);
  for (const k of [6, 13]) g.pillar(...backTile(quay, k), 0.9, { prop: 'vent' });
  sign(quay, 4, 'ROOF DECK', '#7ad8ff', 0.5);
  g.light('marquee', ...wallTile(quay, 10.5), { text: 'CABLE CAR', color: '#ffd890', size: 0.45, height: 1.6 });
  const isle = branch(d, quay, 11, 'front', 2);
  isle.ferry(9, { size: 3, period: 7 });
  const island = isle.room(5, 5, { floor: 'planks', wall: 'crystal' });
  g.globe(...island.tile(2, 0));
  g.pick(...island.tile(3, -1), 10).pick(...island.tile(3, 1), 10);
  d.turn('+x', { wall: 'brick' });
  d.hall(3, { wall: 'brick', floor: 'asphalt' });

  // The hotel's roof deck: the seating along the back, the vents puffing fog across the way on the beat.
  const garden = d.room(15, 11, { floor: 'asphalt', wall: 'brick' });
  g.block(...garden.rect(2, 11, garden.back * 5 - (garden.back > 0 ? 1 : 0), 2), 1.4, { prop: 'stands', sturdy: true });
  for (const [along, offset] of [[5, 0], [9, 0.5]]) {
    const [x, z, w, dd] = garden.rect(along, 1, garden.back > 0 ? garden.lo : garden.lo + 2, garden.width - 2);
    g.pyro(x, z, { w, d: dd, beats: 8, offset });
  }
  g.foe('hipster', ...garden.tile(7, -2), { range: 3 });
  g.pick(...garden.tile(3, -2), 10).pick(...garden.tile(7, -3), 5).pick(...garden.tile(11, -2), 10);
  g.tape(...garden.tile(13, -3));
  wash(g, garden, ['#ffd890', '#5a8ad8'], { cans: 2, program: 'pulse', every: 2 });
  d.hall(3, { wall: 'brick', floor: 'planks' });
  d.turn('+z', { wall: 'brick', floor: 'planks' });

  // The attic: the long room under the roof, and the record crates coming down through the trapdoors from the party upstairs over it.
  const gallery = d.hall(18, { width: 5, wall: 'plywood', floor: 'planks' });
  g.drop(...across(gallery, 5, { beats: 8 }));
  g.drop(...across(gallery, 12, { beats: 8, offset: 0.5 }));
  g.block(...gallery.rect(8, 2, gallery.back * 2, 1), 0.8, { prop: 'crates' });
  g.foe('influencer', ...gallery.tile(16, -1), { range: 3 });
  g.pick(...gallery.tile(2, 0), 5).pick(...gallery.tile(7, -1), 5).pick(...gallery.tile(15, 1), 10);
  sign(gallery, 3, 'ATTIC', SKYLINE[3], 0.6, 1.8);
  sign(gallery, 15, 'STAIRS', '#3ae88a', 0.5, 1.8);
  // The flat off the attic: the fire lit, the stockings up, the backstage pass on a table, and the raver still awake.
  const lunch = branch(d, gallery, 9, 'front', 3);
  lunch.hall(3, { wall: 'plywood' });
  const cafe = lunch.room(7, 9, { floor: 'carpet', wall: 'posters' });
  g.pass(...cafe.tile(4, 0));
  g.foe('raver', ...cafe.tile(2, 2), { range: 4 });
  g.block(...cafe.rect(5, 2, -3, 1), 0.85, { prop: 'decks' });
  g.pick(...cafe.tile(5, 3), 10).lighter(...cafe.tile(1, -3));
  g.light('festoon', ...cafe.tile(0, -4), { to: [6 * cafe.dir[0] + 8 * cafe.across[0], 6 * cafe.dir[1] + 8 * cafe.across[1]], colors: ['#ffd890', '#ff9a5a', '#fff4e0'], height: 2.2 });
  const door = d.hall(4, { wall: 'plywood' });
  barred(g, door, 2);
  sign(door, 0.5, 'GUEST LIST', '#ff5a3a', 0.4, 1.6);
  d.turn('+x', { wall: 'curtain' });
  d.hall(3, { wall: 'curtain', floor: 'planks' });

  // The ballroom: the office party at the little tables, the crystals in the corner, the band's gear on stage.
  const cabaret = d.room(15, 13, { floor: 'planks', wall: 'curtain' });
  for (const b of [-4, 2]) g.block(...cabaret.rect(3, 4, b, 2), 0.7, { prop: 'cafe' });
  g.block(...cabaret.rect(9, 3, -4, 2), 1.0, { prop: 'piano' });
  g.foe('fan', ...cabaret.tile(6, 0), { range: 5 }).foe('influencer', ...cabaret.tile(12, 3), { range: 5 });
  g.pick(...cabaret.tile(2, 0), 10).pick(...cabaret.tile(8, 5), 10).pick(...cabaret.tile(13, -1), 10);
  g.vinyl(...cabaret.tile(13, 5), 60);
  g.tape(...cabaret.tile(11, -5));
  wash(g, cabaret, ['#e8303a', '#ffd890'], { cans: 2, program: 'chase' });
  sign(cabaret, 7, 'PARTY!', '#ff3a6a', 0.7, 1.9);
  // Behind the stage's painted backdrop, a winter scene: the last crystal ball.
  const sky = branch(d, cabaret, 11, 'back', 6);
  const skyHall = sky.hall(6, { wall: 'flats' });
  flat(g, skyHall, 1, { breakAt: 6.5, look: 'backdrop' });
  const nook = sky.room(5, 5, { wall: 'flats' });
  g.globe(...nook.tile(3, 0));
  g.vinyl(...nook.tile(1, 1), 70);
  d.hall(3, { wall: 'curtain' });
  d.turn('+z', { wall: 'brick' });
  d.ramp(6, 2.5, { wall: 'brick' });
  const back = d.room(9, 9, STREET);
  g.foe('bikeman', ...back.tile(4, 0), { range: 4 });
  g.light('klieg', ...back.tile(7, back.back * 3), { yaw: 0.6, sweep: 0.9, shift: 2 });
  d.hall(2, STREET);
  d.exit(3);
  return g;
}
