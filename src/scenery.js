import { createExit as exit, createVenueMeshes as venueMeshes } from 'madness-classics/venue/scenery';
import { bill } from 'madness-classics/textures/venue';
import { createSpires, crystalWallMaterial } from './scenery/crystalwall.js';

/**
 * The floors, laid square. The engine turns and flips every floor tile its
 * own way so the floor doesn't repeat, but its floors are painted to carry
 * on from one tile to the next (the boards, the rows of setts and clay
 * tiles, and the noise under snow, dirt and concrete all wrap at the
 * tile's edge), and turned, every tile shows a seam where it meets the
 * next: boards crosswise, setts cut in half, drifts that stop dead. Laid
 * square, a floor is all one piece.
 *
 * Every floor tile in `parts` laid square: u along x and v back along z,
 * each tile's texture meeting the next.
 */
export function laySquare(parts) {
  const { position: p, uv } = parts;
  for (let t = 0; t < p.length; t += 9) {
    // The tile a triangle is on, from its middle (a triangle never crosses a tile).
    const tx = Math.floor((p[t] + p[t + 3] + p[t + 6]) / 3);
    const tz = Math.floor((p[t + 2] + p[t + 5] + p[t + 8]) / 3);
    for (let k = 0; k < 3; k++) {
      const i = t + k * 3, j = (t / 3 + k) * 2;
      uv[j] = p[i] - tx;
      uv[j + 1] = 1 - (p[i + 2] - tz);
    }
  }
  return parts;
}

/**
 * The meshes of a stop, the engine's, with every floor laid square; its
 * crystal walls made of crystal, lit from inside and shimmering, and grown
 * over at the top with points of it (`scenery/crystalwall.js`).
 */
export function createVenueMeshes(GFX, built, venue) {
  for (const parts of Object.values(built.floors)) laySquare(parts);
  for (const key of ['sticky', 'ice']) if (built[key]) laySquare(built[key]);
  const made = venueMeshes(GFX, built, venue);
  const glow = venue.look?.crystal ?? '#7a4aff';
  const crystal = [];
  made.group.traverse((m) => {
    if (m.isMesh && m.material?.name === 'wall-crystal') {
      m.material = crystalWallMaterial(GFX, m.material, glow);
      crystal.push(m.material);
    }
  });
  const spires = createSpires(GFX, built, venue);
  if (spires) made.group.add(spires);
  const update = made.update?.bind(made);
  return {
    ...made,
    update(time, ...rest) {
      update?.(time, ...rest);
      for (const c of crystal) c.emissiveIntensity = 0.28 + 0.07 * Math.sin(time * 1.3);
      if (spires) spires.material.emissiveIntensity = 0.36 + 0.1 * Math.sin(time * 1.7 + 1);
    },
  };
}

// The tour's posters: the Krystal Kastles tour, and the bands on the bill with it (all made up).
bill({
  bands: ['KRYSTAL KASTLES', 'TRIANGLE FACE', 'GLITTER WOLVES', 'VHS MOUNTAIN', 'PRISM KIDS', 'CASSETTE HEARTS', 'SHARD SHARD SHARD', 'POLAROID SEASON', 'GEODE', 'WITCH HOUSE PARTY', 'BEARDED LASERS', 'FIXED GEAR'],
  headline: 'ROCK · LIVE IN THE KASTLE',
  badge: '2010',
});

/** The way out of a stop: the engine's frame with a lit sign, with this tour's words on it. */
export const createExit = (GFX, venue, options = {}) => exit(GFX, venue, { signs: { exit: 'STAGE', last: 'KASTLE' }, ...options });
