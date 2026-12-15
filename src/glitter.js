/**
 * Glitter, coming down from the rafters of the crystal castles: each speck one
 * of four cuts (a triangle, a four-pointed sparkle, a gem cut on six facets,
 * a diamond), painted once on a canvas and drawn as little cards that always
 * face the camera, each in one of the stop's colors. Each turns about the way
 * the camera looks, flashes as it tips into the light (narrowing as it goes
 * edge-on), wanders left and right on the way down round Rock, and starts
 * again up above him where it lands.
 *
 * It is the weather at the stops whose weather is `glitter`; `effects.js`
 * runs it.
 */

/** How many specks, how far round Rock they fall and from how high, how big (and how near the camera they start to shrink, and are gone), and how they move. */
export const GLITTER = Object.freeze({
  flakes: 520, reach: 11, height: 9,
  size: [0.035, 0.085], near: [2.5, 6], fall: 0.55, drift: [0.12, 0.05], wander: 0.35, spin: 1.1, flutter: 2.6,
  colors: ['#ff6ad5', '#c774e8', '#94d0ff', '#8affd8', '#fff3a0'], opacity: 0.95,
});

const KINDS = 4;

/** One speck, `r` out from (cx, cy), of cut `k`, on a 2D context: white, so it takes its color from the card. */
function speck(ctx, cx, cy, r, k) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#ffffff';
  ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
  ctx.shadowBlur = r * 0.18;
  const poly = (points, fill, w = 0) => {
    ctx.beginPath();
    points.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y));
    ctx.closePath();
    if (fill) ctx.fill();
    else { ctx.lineWidth = w; ctx.stroke(); }
  };
  const ring = (n, rad, turn = 0) => Array.from({ length: n }, (_, i) => {
    const a = turn + (i / n) * Math.PI * 2;
    return [Math.cos(a) * rad, Math.sin(a) * rad];
  });
  if (k === 0) {
    // A triangle: filled pale, the edge bright, a smaller one inside it the other way up.
    const tri = ring(3, r * 0.92, -Math.PI / 2);
    ctx.globalAlpha = 0.55;
    poly(tri, true);
    ctx.globalAlpha = 1;
    poly(tri, false, r * 0.12);
    poly(ring(3, r * 0.4, Math.PI / 2), false, r * 0.07);
  } else if (k === 1) {
    // A sparkle: four long points and four short, a bright heart.
    const star = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rad = i % 4 === 0 ? r : i % 2 === 0 ? r * 0.42 : r * 0.14;
      star.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    poly(star, true);
  } else if (k === 2) {
    // A gem from above: a hexagon, its table, and the facets out to the girdle.
    const out = ring(6, r * 0.9), table = ring(6, r * 0.45, Math.PI / 6);
    ctx.globalAlpha = 0.45;
    poly(out, true);
    ctx.globalAlpha = 1;
    poly(out, false, r * 0.1);
    poly(table, false, r * 0.07);
    ctx.lineWidth = r * 0.05;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(...table[i]);
      ctx.lineTo(...out[i]);
      ctx.lineTo(...table[(i + 5) % 6]);
      ctx.stroke();
    }
  } else {
    // A diamond: a long rhombus, a line down the middle where it is cut.
    const d = [[0, -r], [r * 0.58, 0], [0, r], [-r * 0.58, 0]];
    ctx.globalAlpha = 0.6;
    poly(d, true);
    ctx.globalAlpha = 1;
    poly(d, false, r * 0.1);
    ctx.lineWidth = r * 0.06;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(0, r);
    ctx.stroke();
  }
  ctx.restore();
}

/** The four cuts side by side, two by two, on a canvas (null under node, where there is none). */
function atlas(GFX) {
  if (typeof document === 'undefined') return null;
  const cell = 128;
  const c = document.createElement('canvas');
  c.width = c.height = cell * 2;
  const ctx = c.getContext('2d');
  for (let k = 0; k < KINDS; k++) speck(ctx, (k % 2 + 0.5) * cell, (Math.floor(k / 2) + 0.5) * cell, cell * 0.42, k);
  const t = new GFX.CanvasTexture(c);
  t.colorSpace = GFX.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const linear = (hex) => [1, 3, 5].map((i) => {
  const v = parseInt(hex.slice(i, i + 2), 16) / 255;
  return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
});

/** The glitter, in `scene`, its cards turned to `camera`. `start(venue, colors)` it at a stop, `stop()` it, and `update` it once a frame round Rock. */
export function createGlitter(GFX, scene, camera) {
  const n = GLITTER.flakes;
  const positions = new Float32Array(n * 18);
  const uvs = new Float32Array(n * 12);
  const colors = new Float32Array(n * 18);
  const list = Array.from({ length: n }, (_, i) => {
    const kind = i % KINDS;
    const u0 = (kind % 2) * 0.5, v0 = Math.floor(kind / 2) * 0.5;
    // The canvas's top row is the texture's top (v = 1): the cell's corners in the order the card's are put.
    const [ua, ub, va, vb] = [u0, u0 + 0.5, 1 - v0 - 0.5, 1 - v0];
    const corners = [[ua, va], [ub, va], [ub, vb], [ua, va], [ub, vb], [ua, vb]];
    corners.forEach(([u, v], c) => { uvs[i * 12 + c * 2] = u; uvs[i * 12 + c * 2 + 1] = v; });
    return {
      x: 0, y: 0, z: 0, p: Math.random() * 100,
      size: GLITTER.size[0] + Math.random() * (GLITTER.size[1] - GLITTER.size[0]),
      spin: (Math.random() < 0.5 ? -1 : 1) * GLITTER.spin * (0.5 + Math.random()),
      fall: GLITTER.fall * (0.7 + Math.random() * 0.6),
    };
  });
  const geometry = new GFX.BufferGeometry();
  const attribute = new GFX.BufferAttribute(positions, 3);
  const tint = new GFX.BufferAttribute(colors, 3);
  geometry.setAttribute('position', attribute);
  geometry.setAttribute('uv', new GFX.BufferAttribute(uvs, 2));
  geometry.setAttribute('color', tint);
  const material = new GFX.MeshBasicMaterial({
    name: 'glitter', vertexColors: true, map: atlas(GFX), transparent: true, opacity: GLITTER.opacity,
    side: GFX.DoubleSide, depthWrite: false, toneMapped: false, blending: GFX.AdditiveBlending,
  });
  const mesh = new GFX.Mesh(geometry, material);
  mesh.frustumCulled = false;
  mesh.visible = false;
  scene.add(mesh);

  let ground = null, seeded = false, time = 0;
  const heightAt = (x, z) => ground?.heightAt?.(x, z) ?? null;

  /** Each speck a color from `palette`, as it was dealt. */
  const paint = (palette) => {
    const lin = palette.map(linear);
    for (let i = 0; i < n; i++) {
      const c = lin[(i * 7 + (i >> 2)) % lin.length];
      for (let v = 0; v < 6; v++) colors.set(c, i * 18 + v * 3);
    }
    tint.needsUpdate = true;
  };
  paint(GLITTER.colors);

  /** A speck somewhere round (x, z), `up` of the way up its fall. */
  const reseed = (f, x, y, z, up = Math.random()) => {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * GLITTER.reach;
    f.x = x + Math.cos(a) * r;
    f.z = z + Math.sin(a) * r;
    f.y = y + up * GLITTER.height;
  };

  return {
    mesh,
    /** Glitter at `venue` (anything with `heightAt(x, z)`), from the top, in `palette` (hex colors) or the house colors. */
    start(venue, palette = null) {
      ground = venue;
      seeded = false;
      paint(palette?.length ? palette : GLITTER.colors);
      mesh.visible = true;
    },
    stop() {
      mesh.visible = false;
    },
    get falling() { return mesh.visible; },

    /** The specks on down round (x, y, z), each card square to the camera. */
    update(dt, x, y, z) {
      if (!mesh.visible) return;
      time += dt;
      if (!seeded) {
        for (const f of list) reseed(f, x, y - 2, z);
        seeded = true;
      }
      // The camera's right and up, from the last frame drawn: the way every card lies.
      const e = camera.matrixWorld.elements;
      const rx = e[0], ry = e[1], rz = e[2], ux = e[4], uy = e[5], uz = e[6];
      const cx = e[12], cy = e[13], cz = e[14];
      const [dx, dz] = GLITTER.drift;
      for (let i = 0; i < n; i++) {
        const f = list[i];
        f.x += (dx + Math.sin(time * 0.9 + f.p) * GLITTER.wander) * dt;
        f.y -= f.fall * dt;
        f.z += (dz + Math.cos(time * 0.7 + f.p * 1.3) * GLITTER.wander) * dt;
        if (f.y < (heightAt(f.x, f.z) ?? y - 8)) reseed(f, x, y - 2, z, 1);
        if (Math.abs(f.x - x) > GLITTER.reach || Math.abs(f.z - z) > GLITTER.reach) reseed(f, x, y - 2, z);
        // Turned about the view, narrowed as it tips over and back, and a flash as it catches the light face on.
        const a = f.p + time * f.spin;
        const turn = Math.abs(Math.cos(f.p * 0.7 + time * GLITTER.flutter));
        const tip = 0.3 + 0.7 * turn;
        const flash = 1 + 0.6 * Math.pow(turn, 12);
        // One drifting right past the lens would fill the screen: it shrinks away to nothing as it comes near.
        const near = Math.hypot(f.x - cx, f.y - cy, f.z - cz);
        const size = f.size * flash * Math.min(1, Math.max(0, (near - GLITTER.near[0]) / (GLITTER.near[1] - GLITTER.near[0])));
        const c = Math.cos(a) * size, s = Math.sin(a) * size;
        const ax = (rx * c + ux * s) * tip, ay = (ry * c + uy * s) * tip, az = (rz * c + uz * s) * tip;
        const bx = ux * c - rx * s, by = uy * c - ry * s, bz = uz * c - rz * s;
        const k = i * 18;
        const put = (o, sa, sb) => {
          positions[k + o] = f.x + ax * sa + bx * sb;
          positions[k + o + 1] = f.y + ay * sa + by * sb;
          positions[k + o + 2] = f.z + az * sa + bz * sb;
        };
        put(0, -1, -1); put(3, 1, -1); put(6, 1, 1);
        put(9, -1, -1); put(12, 1, 1); put(15, -1, 1);
      }
      attribute.needsUpdate = true;
    },
  };
}
