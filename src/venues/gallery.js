import { digger } from 'madness-engine/venue/dig';
import { Venue } from '../venue.js';
import { across, backTile, barred, branch, flat, wallTile, wash } from 'madness-engine/venue/helpers';

/**
 * Night 7: The Gallery Opening. A show of crystal sculpture on an island in
 * the river: in by the door at the top of the old tower, down past the
 * close, along the river on the gondola past the neon triangles; into the
 * ballroom where the main piece is, a geode as big as a car; through the
 * back rooms and the cloister; and out to the sculpture garden on the
 * point, where the Wizard of the Tower, the artist, is waiting to hear what
 * you thought of it. The show is in the white room after.
 */

/** A white cube: gallery white, a cold teal, a magenta, a pale gold. */
const WHITE = ['#f4f0ff', '#5ae0c8', '#ff3ec8', '#ffe08a'];

export const GALLERY = {
  name: 'The Gallery Opening', act: 7, tempo: 108,
  intro: 'Night seven. A crystal show on the island. Free wine. Rock is the closing performance. The artist has opinions.',
  palette: {
    tiles: ['#c8c4d0', '#bcb8c4', '#ff3ec8', '#d4d0dc'],
    walls: ['#e8e4f0', '#dcd8e4', '#5ae0c8', '#d0ccd8'],
    ambient: [1.0, 0.98, 1.02], lamp: '#f8f4ff', trap: '#1a1a24', lift: '#2a2430', exit: '#ff3ec8', ice: '#d8d0ff', zapHue: 0.5, vary: 0.04,
  },
  look: {
    country: 'Free Wine', poster: '#5ae0c8', grade: 'flash', voice: 'ironic', theme: 'gallery',
    floor: 'marble', wall: 'stucco', lamp: 'bulb', crusher: 'crystal', lift: 'gondola', pyro: 'fog', gate: 'velvet',
    crystal: '#5ae0ff', glitter: ['#f4f0ff', '#5ae0c8', '#ff3ec8'],
    hemi: ['#e8e4f4', '#2a2834', 1.05], key: '#ffffff', keyK: 1.05, lantern: '#f0ecff',
    skyColors: ['#03040e', '#0a0c24', '#181a3a', '#2a2a4e', '#3e3a5e'], stars: true, skyline: '#0c0a14', horizon: 'city',
    reflect: WHITE, ceiling: '#e8e4f0',
    rig: { colors: WHITE.slice(0, 2), program: 'static', every: 4 },
  },
};

export function gallery() {
  const g = new Venue({ ...GALLERY, cols: 136, rows: 140 });
  const lantern = (p, along) => g.light('bulb', ...wallTile(p, along), { color: '#ffc070' });
  const sign = (p, along, text, color = WHITE[3], size = 0.5, height = 1.6) => g.light('neon', ...wallTile(p, along), { text, color, height, size });
  const WALK = { floor: 'cobble', wall: 'stucco' };

  // The top of the tower, the bells hanging over it, the city under the glitter below.
  g.room(2, 4, 5, 5, 90, { lamps: 3, floor: 'planks', wall: 'fence' });
  g.start = { x: 4, z: 6 };
  const d = digger(g, { x: 7, z: 6, h: 90, heading: '+x' });
  const loft = d.hall(5, { floor: 'planks', wall: 'fence' });
  g.pick(...loft.tile(1, 0), 5).pick(...loft.tile(3, 0), 5);
  // Down the tower's ramp: a long way, the pigeons going round.
  const tower = d.stairs(10, 5, { floor: 'marble', wall: 'fence' });
  g.foe('pigeon', ...tower.tile(5, 0), { path: [tower.tile(1, 0), tower.tile(9, 0)] });
  g.pick(...tower.tile(3, 0), 5).pick(...tower.tile(6, 0), 5).pick(...tower.tile(9, 0), 10);
  d.hall(2, WALK);
  d.turn('+z', WALK);
  d.hall(2, WALK);

  // The gallery close: the market stalls, a policeman, the film crew's glitter cannons going off across it.
  const close = d.room(13, 11, { floor: 'cobble', wall: 'stucco' });
  g.pillar(...close.tile(3, 0), 1.2, { prop: 'fountain' });
  for (const k of [2, 6, 10]) g.pillar(...backTile(close, k), 1.4, { prop: 'stall' });
  g.pyro(...across(close, 7, { beats: 4 }));
  g.foe('cop', ...close.tile(5, 2), { range: 5 }).foe('influencer', ...close.tile(10, -2), { range: 4 });
  g.pick(...close.tile(1, -3), 10).pick(...close.tile(5, -4), 10).pick(...close.tile(11, 3), 10);
  g.tape(...close.tile(11, -4));
  for (const k of [4, 9]) lantern(close, k);
  sign(close, 6.5, 'OPENING TONIGHT', WHITE[3], 0.45, 1.7);
  d.hall(2, WALK);
  d.turn('+x', WALK);
  d.hall(2, WALK);

  // The river walk, black: the bells coming down, lanterns to bounce off, the skaters, a grandmother on her way to the concert.
  const river = d.hall(22, { width: 7, ...WALK });
  g.ice(...river.rect(9, 4, river.lo + 2, 3));
  for (const k of [2, 6, 14, 18]) g.pillar(...backTile(river, k), 1.2, { prop: 'neontri' });
  g.drop(...across(river, 8, { beats: 4 }));
  g.drop(...across(river, 15, { beats: 4, offset: 0.5 }));
  for (const [a, b] of [[4, 1], [12, -1], [19, 2]]) g.bumper(...river.tile(a, b), { radius: 0.42, look: 'shard' });
  g.foe('skater', ...river.tile(5, -1), { range: 4 }).foe('poet', ...river.tile(17, 0), { range: 3 });
  g.foe('pigeon', ...river.tile(11, 0), { path: [river.tile(3, 2), river.tile(20, 2)] });
  g.pick(...river.tile(2, 0), 10).pick(...river.tile(10, 1), 5).pick(...river.tile(13, -2), 5).pick(...river.tile(21, 0), 10);
  g.vinyl(...river.tile(21, -2), 50);
  for (const k of [4, 12, 20]) lantern(river, k);
  g.light('festoon', ...river.tile(1, -3), { to: [20 * river.dir[0] + 6 * river.across[0], 20 * river.dir[1] + 6 * river.across[1]], colors: [WHITE[0], WHITE[2]], height: 2.6 });
  // Off the walk, along a jetty out over the ice: the first crystal ball, at the very end.
  const jettyRoot = branch(d, river, 6, 'front', 4);
  const jetty = jettyRoot.bridge(8, { floor: 'planks' });
  g.foe('pigeon', ...jetty.tile(4, 0), { path: [jetty.tile(1, 0), jetty.tile(6, 0)] });
  const end = jettyRoot.room(3, 3, { floor: 'planks', wall: 'fence' });
  g.globe(...end.tile(1, 0));
  d.hall(2, WALK);
  d.turn('+z', WALK);
  // Down the steps into the town hall.
  d.stairs(4, 2, { wall: 'stucco' });
  d.hall(2, { floor: 'marble', wall: 'crystal' });

  // The town hall's party dance: candelabra, the crystals, the mayor's guests, and a grandmother who has had enough of the lot of them.
  const ball = d.room(17, 13, { floor: 'marble', wall: 'crystal' });
  for (const [a, b] of [[2, -5], [2, 5], [7, -5], [12, 5], [15, -5]]) g.pillar(...ball.tile(a, b), 0.8, { prop: 'candelabra' });
  g.block(...ball.rect(9, 2, ball.back * 5 - (ball.back > 0 ? 1 : 0), 2), 2.2, { prop: 'geode', sturdy: true, lights: 'warm' });
  g.foe('influencer', ...ball.tile(5, 1), { range: 5 }).foe('fan', ...ball.tile(12, -2), { range: 5 }).foe('poet', ...ball.tile(14, 3), { range: 4 });
  g.pick(...ball.tile(3, 0), 10).pick(...ball.tile(9, 3), 10).pick(...ball.tile(14, 0), 10);
  g.lighter(...ball.tile(16, 4));
  wash(g, ball, [WHITE[2], WHITE[3]], { cans: 2, program: 'static' });
  for (const [a, b] of [[5, 0], [11, 0]]) g.light('chandelier', ...ball.tile(a, b), { height: 3.0, radius: 3 });
  // The cloakroom, off the dance: the backstage pass, left in a coat.
  const aft = branch(d, ball, 4, 'front', 7);
  aft.hall(3, { floor: 'marble', wall: 'crystal' });
  const coats = aft.room(7, 7, { floor: 'carpet', wall: 'wallpaper' });
  g.pass(...coats.tile(4, 0));
  g.block(...coats.rect(5, 1, 2, 2), 0.8, { prop: 'desk' });
  g.foe('paparazzo', ...coats.tile(2, -2), { range: 3 });
  g.tape(...coats.tile(6, -2));
  // Behind a stained-glass pane at the back of the hall: the second crystal ball.
  const chapel = branch(d, ball, 13, 'back', 7);
  const pane = chapel.hall(5, { floor: 'marble', wall: 'stucco' });
  flat(g, pane, 3, { look: 'glass' });
  const vestry = chapel.room(5, 5, { floor: 'marble', wall: 'stucco' });
  g.globe(...vestry.tile(3, 0));
  g.pillar(...vestry.tile(3, 2), 1.0, { prop: 'crates' });
  g.vinyl(...vestry.tile(1, -1), 60);
  const water = d.hall(4, { floor: 'marble', wall: 'stucco' });
  barred(g, water, 2, 'bars');
  d.turn('+x', { floor: 'planks', wall: 'fence' });

  // The landing, and a gondola across the river to the island.
  const landing = d.hall(4, { floor: 'planks', wall: 'fence' });
  g.foe('skater', ...landing.tile(2, 0), { range: 3 });
  d.ferry(12, { size: 3, period: 7 });

  // The island, the gallery's yard: mimes to bounce off, the crowd's mothers, and the last crystal ball in the crypt behind a fall of stone.
  const isle = d.room(15, 13, { floor: 'marble', wall: 'stucco' });
  for (const [a, b] of [[3, -4], [11, 4], [12, -4]]) g.bumper(...isle.tile(a, b), { radius: 0.45, look: 'shard' });
  g.foe('emo', ...isle.tile(6, 2), { range: 5 }).foe('goth', ...isle.tile(9, -2), { range: 5 });
  g.foe('pigeon', ...isle.tile(8, 0), { path: [isle.tile(3, -3), isle.tile(13, -3), isle.tile(13, 3), isle.tile(3, 3)] });
  g.pick(...isle.tile(2, 0), 10).pick(...isle.tile(8, -4), 10).pick(...isle.tile(14, 2), 10);
  wash(g, isle, [WHITE[1], WHITE[0]], { cans: 2, program: 'static' });
  sign(isle, 4, 'FREE WINE', WHITE[3], 0.5, 1.7);
  const crypt = branch(d, isle, 9, 'back', 7);
  const fall = crypt.hall(5, { floor: 'marble', wall: 'crystal' });
  flat(g, fall, 3, { look: 'stone' });
  const hoard = crypt.room(5, 5, { floor: 'marble', wall: 'crystal' });
  g.globe(...hoard.tile(3, 0));
  g.pillar(...hoard.tile(3, 2), 1.0, { prop: 'candelabra' });
  d.hall(3, { floor: 'marble', wall: 'crystal' });
  d.exit(3);
  return g;
}
