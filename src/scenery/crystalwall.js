import { WALLS } from 'madness-classics/textures/venue';
import { DETAIL, pair, pixels, random } from 'madness-engine/textures/painters';
import { CRYSTAL } from './kastle.js';

/**
 * Crystal walls: what the castles are built of. The wall is faceted like a
 * cut stone, every facet catching the light its own way, a bright line of a
 * glint where two meet (`WALLS.crystal`, painted once and tiled seamlessly,
 * its relief the facets' planes and ridges); it is glassy, a thin film of
 * rainbow over it, lit from inside in the stop's crystal color and shimmering
 * (`crystalWallMaterial`); and along the tops of the walls, here and there,
 * clusters of points grow up out of it like the battlements of a castle that
 * grew instead of being built (`createSpires`).
 *
 * A room asks for it with `wall: 'crystal'`, as for any other wall; its tint
 * is the room's wall color from the palette, as any other's is.
 */

/** Facets across a tile, each way. */
const FACETS = 4;

/**
 * The facets: a cellular pattern that wraps at the tile's edges, each cell a
 * plane at its own angle. `paint(relief)` paints the color (or the relief)
 * at `size` pixels.
 */
export function crystalFacets(seed = 4242) {
  const rnd = random(seed);
  const sites = Array.from({ length: FACETS * FACETS }, () => ({
    ox: 0.15 + rnd() * 0.7, oy: 0.15 + rnd() * 0.7, shade: rnd(), a: rnd() * Math.PI * 2, k: 0.4 + rnd() * 0.8,
  }));
  const wrap = (i) => ((i % FACETS) + FACETS) % FACETS;
  /** The nearest site to (u, v), the next nearest's distance, and how far along the facet's tilt the point is. */
  const near = (u, v) => {
    const x = u * FACETS, y = v * FACETS;
    const ci = Math.floor(x), cj = Math.floor(y);
    let f1 = 9, f2 = 9, best = null, bx = 0, by = 0;
    for (let dj = -1; dj <= 1; dj++) {
      for (let di = -1; di <= 1; di++) {
        const s = sites[wrap(cj + dj) * FACETS + wrap(ci + di)];
        const sx = ci + di + s.ox, sy = cj + dj + s.oy;
        const d = Math.hypot(x - sx, y - sy);
        if (d < f1) { f2 = f1; f1 = d; best = s; bx = sx; by = sy; } else if (d < f2) f2 = d;
      }
    }
    const tilt = ((x - bx) * Math.cos(best.a) + (y - by) * Math.sin(best.a)) * best.k;
    return { site: best, edge: f2 - f1, tilt };
  };
  const paint = (relief) => (size) => pixels(size, (u, v) => {
    const { site, edge, tilt } = near(u, v);
    let k;
    if (relief) {
      // The facet a plane, high in the middle of the cell, a ridge where two meet.
      k = 0.5 + tilt * 0.3 + (edge < 0.05 ? 0.4 : 0);
    } else {
      // Each facet its own brightness, a sweep of light across it; a glint along the ridge and a dark rim inside it.
      k = 0.42 + site.shade * 0.34 + tilt * 0.22;
      if (edge < 0.035) k = 1;
      else if (edge < 0.08) k *= 0.82;
    }
    const g = Math.round(255 * Math.max(0, Math.min(1, k)));
    return [g, g, g];
  });
  return { near, paint };
}

/** The crystal wall's texture: the facets, color and relief, painted once. */
export function crystalWall(GFX, size = DETAIL) {
  const { paint } = crystalFacets();
  return pair(GFX, size, paint(false), paint(true));
}

WALLS.crystal ??= (GFX) => crystalWall(GFX);

/** The crystal itself: the wall's own material swapped for glass lit from within, `glow` its light's color. */
export function crystalWallMaterial(GFX, plain, glow = '#7a4aff') {
  return new GFX.MeshPhysicalMaterial({
    name: 'wall-crystal', vertexColors: true, map: plain.map, bumpMap: plain.bumpMap, bumpScale: 2.4,
    roughness: 0.14, metalness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05,
    iridescence: 0.75, iridescenceIOR: 1.5,
    emissive: new GFX.Color(glow), emissiveMap: plain.map, emissiveIntensity: 0.32,
  });
}

/** Six-sided points with tips, several leaning together, poured into one geometry: the cluster the spires are copies of. */
function clusterGeometry(GFX) {
  const pos = [], nor = [];
  const face = (a, b, c) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    for (const p of [a, b, c]) { pos.push(...p); nor.push(nx, ny, nz); }
  };
  // One point: a hexagonal prism `r` across, `h` to its tip, leaning by `lean` toward `dir`, standing at (x, z).
  const point = (x, z, r, h, lean, dir) => {
    const tip = Math.min(h * 0.45, r * 2.6);
    const ax = Math.sin(lean) * Math.cos(dir), ay = Math.cos(lean), az = Math.sin(lean) * Math.sin(dir);
    // A frame across the axis.
    let px = -az, pz = ax, py = 0;
    const pl = Math.hypot(px, py, pz) || 1;
    if (pl < 1e-6) { px = 1; pz = 0; } else { px /= pl; pz /= pl; }
    const qx = ay * pz - az * py, qy = az * px - ax * pz, qz = ax * py - ay * px;
    const ring = (t, rr) => Array.from({ length: 6 }, (_, i) => {
      const a = (i / 6) * Math.PI * 2;
      const c = Math.cos(a) * rr, s = Math.sin(a) * rr;
      return [x + ax * t + px * c + qx * s, -0.05 + ay * t + py * c + qy * s, z + az * t + pz * c + qz * s];
    });
    const foot = ring(0, r * 1.08), shoulder = ring(h - tip, r);
    const apex = [x + ax * h, -0.05 + ay * h, z + az * h];
    for (let i = 0; i < 6; i++) {
      const j = (i + 1) % 6;
      face(foot[i], shoulder[i], shoulder[j]);
      face(foot[i], shoulder[j], foot[j]);
      face(shoulder[i], apex, shoulder[j]);
    }
  };
  const rnd = random(77);
  point(0, 0, 0.11, 0.85, 0.05, 0);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + rnd() * 0.6;
    const r = 0.12 + rnd() * 0.12;
    point(Math.cos(a) * r, Math.sin(a) * r, 0.06 + rnd() * 0.04, 0.3 + rnd() * 0.35, 0.25 + rnd() * 0.3, a);
  }
  const g = new GFX.BufferGeometry();
  g.setAttribute('position', new GFX.BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new GFX.BufferAttribute(new Float32Array(nor), 3));
  g.computeBoundingSphere();
  return g;
}

/**
 * The tops of the crystal walls in `parts` (a built venue's wall geometry):
 * one place a tile, at the height of the top, where a wall's top is level.
 */
export function wallTops(parts) {
  const { position: p, normal: n } = parts;
  const tops = new Map();
  for (let t = 0; t < p.length; t += 9) {
    if (n[t + 1] < 0.9) continue;
    const cx = (p[t] + p[t + 3] + p[t + 6]) / 3, cz = (p[t + 2] + p[t + 5] + p[t + 8]) / 3;
    const y = Math.max(p[t + 1], p[t + 4], p[t + 7]);
    const key = `${Math.floor(cx)},${Math.floor(cz)}`;
    const was = tops.get(key);
    if (!was || y > was.y) tops.set(key, { x: Math.floor(cx) + 0.5, z: Math.floor(cz) + 0.5, y });
  }
  return [...tops.values()];
}

/** How many of the tops of the walls grow a cluster. */
const SPIRE_SHARE = 0.3;

/**
 * Clusters of crystal growing up out of the tops of the crystal walls of
 * `built` (a venue built by the engine), in `colors`: one InstancedMesh, or
 * null where there are no crystal walls. A seeded choice of the tops, so the
 * castle is the same every time.
 */
export function createSpires(GFX, built, venue, colors = CRYSTAL) {
  const look = venue.look ?? {};
  const places = [];
  for (const [key, parts] of Object.entries(built.walls)) {
    const name = key === 'wall' ? (look.wall ?? 'brick') : key;
    if (name !== 'crystal' || !parts.position.length) continue;
    places.push(...wallTops(parts));
  }
  if (!places.length) return null;
  const rnd = random(1 + (venue.act ?? 0) * 7919);
  const material = new GFX.MeshPhysicalMaterial({
    name: 'spires', color: new GFX.Color('#ffffff'), roughness: 0.08, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04,
    iridescence: 0.8, iridescenceIOR: 1.6, emissive: new GFX.Color(look.crystal ?? colors[0]), emissiveIntensity: 0.4, flatShading: true,
  });
  const mesh = new GFX.InstancedMesh(clusterGeometry(GFX), material, places.length);
  const lin = (hex) => [1, 3, 5].map((i) => Math.pow(parseInt(hex.slice(i, i + 2), 16) / 255, 2.2));
  const tints = colors.map(lin);
  for (const t of places) {
    if (rnd() > SPIRE_SHARE) continue;
    mesh.add(t.x + (rnd() - 0.5) * 0.3, t.y, t.z + (rnd() - 0.5) * 0.3, rnd() * Math.PI * 2, 0.6 + rnd() * 0.7, tints[Math.floor(rnd() * tints.length)]);
  }
  mesh.update();
  mesh.name = 'spires';
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  mesh.frustumCulled = false;
  return mesh;
}
