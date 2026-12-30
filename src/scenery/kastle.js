import { createBall, createTable, FOOT, RADIUS } from 'madness-engine/heroes/krystal/model';
import { gloss, glow, kit, metal, seeded, std } from 'madness-classics/scenery/gear/dressing';
import { hangers, mat, row, shadow } from 'madness-classics/scenery/gear/common';

/**
 * Krystal Kastles' set dressing. Krystal herself, the crystal ball on her
 * brass stand on a velvet-covered table, the visions turning in the glass, as
 * big as a bandstand at the last stop and the size of a fist where she is
 * hidden about the others (`crystalBall`); clusters of crystal growing up
 * through the floor (`geode`); a DJ's decks on a trestle, two records going
 * round; a crate stack of vinyl; fixed-gear bicycles in a rack; a neon
 * triangle as tall as a person (PROPS); a crystal the size of a car and a
 * mirror ball, coming down on the beat (DROPS); and a shard of crystal to
 * bounce off (BUMPERS).
 *
 * Each prop is built facing +z on its footprint, `w` by `d` tiles, its origin
 * in the middle of the footprint on the floor.
 */

/** The crystal's colors: amethyst, aqua, rose, a pale ice blue, a mint. */
export const CRYSTAL = ['#a070ff', '#5ae0ff', '#ff7ad8', '#c8e8ff', '#7affc8'];

/** Crystal: glassy, a thin film of rainbow over it, a light inside it that the beat can turn up. */
export function crystalMaterial(GFX, hex, { glowK = 0.45 } = {}) {
  return new GFX.MeshPhysicalMaterial({
    name: 'crystal', color: new GFX.Color(hex), roughness: 0.08, metalness: 0.05,
    clearcoat: 1, clearcoatRoughness: 0.04, iridescence: 0.8, iridescenceIOR: 1.6,
    emissive: new GFX.Color(hex), emissiveIntensity: glowK, flatShading: true,
  });
}

/** One crystal: a six-sided prism with a point on it, `r` across and `h` to the tip, standing on its foot. */
export function spike(GFX, r, h, material) {
  const group = new GFX.Group();
  const tip = Math.min(h * 0.45, r * 2.6);
  const body = new GFX.Mesh(new GFX.CylinderGeometry(r, r * 1.08, h - tip, 6), material);
  body.position.y = (h - tip) / 2;
  const point = new GFX.Mesh(new GFX.ConeGeometry(r, tip, 6), material);
  point.position.y = h - tip / 2;
  group.add(shadow(body), shadow(point));
  return group;
}

/** How strongly the beat lands: one on it, falling away to nothing before the next. */
const pulse = (beat) => (beat === null || beat === undefined ? 0 : Math.pow(1 - (beat % 1), 3));

/**
 * Krystal's ball, on her stand, `size` tiles across the glass, its visions
 * turning: `{ group, update(time) }`. With `table`, on her velvet-covered
 * table, the whole of it `size` across the cloth instead. `hue` is where on
 * her palette the visions sit (0 rose, 0.15 gold, 0.45 teal, 0.6 blue, 0.75
 * violet, 0.9 magenta).
 */
export function crystalBall(GFX, { size = 0.3, table = false, hue = 0.74, glowK = 1, seed = 0 } = {}) {
  const R = RADIUS;
  const { ball, vision, visionMaterial } = createBall(GFX);
  const group = new GFX.Group();
  const holder = new GFX.Group();
  group.add(holder);
  holder.add(ball);
  let scale, lift;
  if (table) {
    const t = createTable(GFX);
    holder.add(t);
    // The cloth spreads 3.45 radii from the middle at its hem; the pedestal's foot is 4 radii under the cloth.
    scale = size / (R * 6.9);
    lift = (FOOT + 4) * R;
  } else {
    scale = size / (R * 2);
    lift = FOOT * R;
  }
  holder.scale.setScalar(scale);
  holder.position.y = lift * scale;
  const u = visionMaterial.uniforms;
  u.uHue.value = hue;
  u.uGlow.value = 0.9 * glowK;
  u.uCore.value = 0.35;
  vision.castShadow = false;
  vision.receiveShadow = false;
  ball.traverse((m) => { if (m.isMesh && m !== vision) { m.castShadow = true; m.receiveShadow = true; } });
  return {
    group,
    /** The height of the top of the glass over the floor. */
    top: (lift + R) * scale,
    update(time, beat) {
      const k = pulse(beat);
      u.uFlow.value = seed + time * 0.22;
      u.uSwirl.value = 2.2 + k * 1.2;
      u.uGlow.value = (0.85 + k * 0.35) * glowK;
      u.uHue.value = (hue + Math.sin(time * 0.05 + seed) * 0.06 + 1) % 1;
      vision.updateWorldMatrix?.(true, false);
      u.uCenter.value.setFromMatrixPosition(vision.matrixWorld);
      if (!u.uLocal?.value) u.uShape.value.setFromMatrixScale(vision.matrixWorld);
    },
  };
}

// ———————————————————————————————————————————————— props

/** Krystal, the showpiece: her ball on its stand on the velvet table, filling the footprint. */
function krystalball(GFX, { w = 3, d = 3, hue = 0.74 }) {
  const made = crystalBall(GFX, { size: Math.min(w, d) * 0.9, table: true, hue, glowK: 1.15 });
  // A halo of light on the floor round the table, the color of the visions.
  const halo = new GFX.Mesh(new GFX.CircleGeometry(Math.min(w, d) * 0.5, 48), new GFX.MeshBasicMaterial({ color: new GFX.Color('#8a5aff'), transparent: true, opacity: 0.18, depthWrite: false, toneMapped: false }));
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.01;
  made.group.add(halo);
  return {
    group: made.group,
    update(time, beat) {
      made.update(time, beat);
      halo.material.opacity = 0.14 + pulse(beat) * 0.12;
    },
  };
}

/** A cluster of crystals up through the floor: a rubble of dark rock, and the points leaning out of it, glowing. */
function geode(GFX, spec) {
  const { w = 1, d = 1, rise = 1 } = spec;
  const group = new GFX.Group();
  const rnd = seeded(spec);
  const hex = spec.color ?? CRYSTAL[Math.floor(rnd() * 3)];
  const crystal = crystalMaterial(GFX, hex);
  const pale = crystalMaterial(GFX, '#e8e0ff', { glowK: 0.25 });
  const rock = std(GFX, '#2a2236', { roughness: 0.9, flatShading: true });
  const k = kit(GFX, group);
  // The rock it grows out of: a few lumps.
  for (let i = 0; i < 3 + Math.round(w * d); i++) {
    const m = k.put(new GFX.IcosahedronGeometry(0.18 + rnd() * 0.14, 0), rock, [(rnd() - 0.5) * w * 0.7, 0.06, (rnd() - 0.5) * d * 0.7]);
    m.scale.y = 0.55;
  }
  // The points: tallest in the middle, leaning out from it.
  const n = Math.max(4, Math.round(w * d * 6));
  const tall = Math.max(0.6, rise);
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.36;
    const x = Math.cos(a) * r * w, z = Math.sin(a) * r * d;
    const h = tall * (1 - r * 1.3) * (0.55 + rnd() * 0.45);
    const s = spike(GFX, 0.05 + rnd() * 0.07 * Math.min(w, d), Math.max(0.2, h), rnd() < 0.2 ? pale : crystal);
    s.position.set(x, 0, z);
    s.rotation.set(Math.sin(a) * r * 1.4, rnd() * Math.PI, -Math.cos(a) * r * 1.4);
    group.add(s);
  }
  // Drawn in, if a tall point leans out past the footprint.
  group.updateMatrixWorld(true);
  const box = new GFX.Box3().setFromObject(group);
  const inX = Math.min(1, (w * 0.48) / Math.max(1e-3, -box.min.x, box.max.x));
  const inZ = Math.min(1, (d * 0.48) / Math.max(1e-3, -box.min.z, box.max.z));
  group.scale.set(inX, 1, inZ);
  // And up, so the foot of a leaning point doesn't go through the floor (the lumps hide where it stands).
  const lift = Math.max(0, -box.min.y - 0.03);
  for (const c of group.children) c.position.y += lift;
  const light = glow(GFX, hex);
  light.transparent = true;
  light.opacity = 0.25;
  const pool = new GFX.Mesh(new GFX.CircleGeometry(Math.min(w, d) * 0.55, 24), light);
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.012;
  pool.scale.set(1 / inX, 1 / inZ, 1);
  group.add(pool);
  return {
    group,
    update(time, beat) {
      const k2 = pulse(beat);
      crystal.emissiveIntensity = 0.35 + k2 * 0.45;
      light.opacity = 0.18 + k2 * 0.2;
    },
  };
}

/** A DJ's decks on a trestle: two turntables going round, a mixer between them, a laptop with a sticker on it, a lit front. */
function decks(GFX, { w = 2, d = 1 }) {
  const group = new GFX.Group();
  const k = kit(GFX, group);
  const black = std(GFX, '#16161c', { roughness: 0.5 });
  const silver = metal(GFX, '#b8bcc8', 0.3);
  const vinylMat = gloss(GFX, '#0c0c10');
  const W = w * 0.92, D = Math.min(0.8, d * 0.8), top = 0.92;
  // The trestle and its skirt, lit along the front in triangles.
  k.box([W, 0.06, D], black, [0, top - 0.03, 0]);
  for (const s of [-1, 1]) k.box([0.06, top - 0.06, D * 0.8], black, [s * (W / 2 - 0.08), (top - 0.06) / 2, 0]);
  const front = k.box([W, top * 0.7, 0.02], std(GFX, '#101018'), [0, top * 0.55, D / 2]);
  void front;
  const tris = [];
  const n = Math.max(3, Math.round(W * 3));
  for (let i = 0; i < n; i++) {
    const m = k.put(new GFX.CircleGeometry(0.11, 3), glow(GFX, ['#ff6ad5', '#5ae0ff', '#c774e8'][i % 3]), [-W / 2 + (i + 0.5) * (W / n), top * 0.55, D / 2 + 0.012], { rot: [0, 0, i % 2 ? Math.PI : 0], shadow: false });
    tris.push(m);
  }
  // The decks, and a record on each.
  const platters = [];
  for (const s of [-1, 1]) {
    k.box([0.46, 0.08, 0.36], silver, [s * W * 0.3, top + 0.04, 0]);
    const rec = k.cyl(0.15, 0.15, 0.012, vinylMat, [s * W * 0.3 - 0.03, top + 0.088, 0], { seg: 24 });
    const label = k.cyl(0.05, 0.05, 0.014, std(GFX, s < 0 ? '#ff6ad5' : '#5ae0ff'), [0, 0.001, 0], { into: rec, seg: 12 });
    label.position.set(0.03, 0.001, 0);
    platters.push(rec);
    k.box([0.02, 0.02, 0.2], silver, [s * W * 0.3 + 0.17, top + 0.11, -0.02], { rot: [0, s * 0.3, 0] });
  }
  // The mixer, its faders, and the laptop behind, open, the screen lit.
  k.box([0.22, 0.07, 0.3], black, [0, top + 0.035, 0]);
  for (const x of [-0.05, 0.05]) k.box([0.02, 0.02, 0.04], glow(GFX, '#8affd8'), [x, top + 0.08, 0.04]);
  k.box([0.32, 0.015, 0.22], silver, [0, top + 0.01, -D * 0.32]);
  const lid = k.box([0.32, 0.22, 0.012], silver, [0, top + 0.12, -D * 0.43], { rot: [-0.2, 0, 0] });
  const screen = k.box([0.29, 0.19, 0.004], glow(GFX, '#3a2a6a'), [0, 0, 0.008], { into: lid, shadow: false });
  void screen;
  k.put(new GFX.CircleGeometry(0.035, 3), glow(GFX, '#fff3a0'), [0, 0, -0.008], { into: lid, rot: [0, Math.PI, 0], shadow: false });
  return {
    group,
    update(time, beat) {
      for (const p of platters) p.rotation.y = -time * 3.5;
      const on = Math.floor((beat ?? time * 2) % tris.length);
      tris.forEach((t, i) => { t.visible = (i + on) % 3 !== 0; });
    },
  };
}

/** Records in crates, the crates stacked two high, sleeves in every color standing in them. */
function crates(GFX, spec) {
  const { w = 1, d = 1 } = spec;
  const group = new GFX.Group();
  const k = kit(GFX, group);
  const rnd = seeded(spec);
  const wood = std(GFX, '#b8925a', { roughness: 0.8 });
  const sleeves = ['#ff6ad5', '#5ae0ff', '#fff3a0', '#20202a', '#f4f0e8', '#c774e8', '#ff7a3a', '#8affd8'].map((c) => std(GFX, c, { roughness: 0.6 }));
  const nx = Math.max(1, Math.round(w * 1.6)), nz = Math.max(1, Math.round(d * 1.6));
  const cw = (w * 0.9) / nx, cd = (d * 0.9) / nz;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const x = (i - (nx - 1) / 2) * cw, z = (j - (nz - 1) / 2) * cd;
      const levels = rnd() < 0.6 ? 2 : 1;
      for (let l = 0; l < levels; l++) {
        const y = l * 0.36;
        const sw = cw * 0.9, sd = cd * 0.9;
        k.box([sw, 0.03, sd], wood, [x, y + 0.015, z]);
        for (const s of [-1, 1]) {
          k.box([sw, 0.32, 0.03], wood, [x, y + 0.16, z + s * (sd / 2 - 0.015)]);
          k.box([0.03, 0.32, sd], wood, [x + s * (sw / 2 - 0.015), y + 0.16, z]);
        }
        // The sleeves, face on, leaning back a little.
        const count = Math.max(3, Math.round(sd / 0.05));
        for (let r = 0; r < count; r++) {
          const m = k.box([sw * 0.86, 0.3, 0.01], sleeves[Math.floor(rnd() * sleeves.length)], [x, y + 0.18, z - sd / 2 + 0.05 + (r * (sd - 0.1)) / count], { rot: [-0.15, 0, 0] });
          m.castShadow = false;
        }
      }
    }
  }
  return { group };
}

/** Fixed-gear bicycles in a rack: deep rims in bright colors, pastel frames, bullhorn bars. */
function fixies(GFX, spec) {
  const { w = 2, d = 1 } = spec;
  const group = new GFX.Group();
  const k = kit(GFX, group);
  const rnd = seeded(spec);
  const steel = metal(GFX, '#9aa0aa', 0.35);
  const tire = std(GFX, '#16161a', { roughness: 0.9 });
  const long = w >= d, L = long ? w : d;
  const n = Math.max(1, Math.round(L / 0.55));
  // The rack: a steel bar on two legs, along the long side.
  k.box([long ? L * 0.95 : 0.04, 0.04, long ? 0.04 : L * 0.95], steel, [0, 0.42, 0]);
  for (const e of [-1, 1]) k.box([0.04, 0.42, 0.04], steel, [long ? e * L * 0.45 : 0, 0.21, long ? 0 : e * L * 0.45]);
  const frames = ['#ff9ad8', '#8ae8ff', '#fff3a0', '#b8ff9a', '#d8b8ff', '#ffffff'];
  const rims = ['#ff3a8a', '#2ad0ff', '#ffd23a', '#3ae88a', '#8a4be8', '#ff7a1a'];
  for (let i = 0; i < n; i++) {
    const bike = new GFX.Group();
    const a = -L / 2 + (i + 0.5) * (L / n);
    bike.position.set(long ? a : 0, 0, long ? 0 : a);
    // Across the rack, front wheel in, the way bikes are locked up.
    bike.rotation.y = (long ? 0 : Math.PI / 2) + (rnd() - 0.5) * 0.2;
    group.add(bike);
    const b = kit(GFX, bike);
    const frame = gloss(GFX, frames[Math.floor(rnd() * frames.length)]);
    const rim = gloss(GFX, rims[Math.floor(rnd() * rims.length)]);
    const R = 0.3;
    for (const z of [-0.5, 0.5]) {
      b.ring(R, 0.025, tire, [0, R + 0.02, z * 0.9], { rot: [0, Math.PI / 2, 0], seg: 28 });
      b.ring(R - 0.04, 0.03, rim, [0, R + 0.02, z * 0.9], { rot: [0, Math.PI / 2, 0], seg: 28 });
    }
    // The frame: a diamond of tubes between the wheels.
    const tube = (p, q) => {
      const dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2];
      const len = Math.hypot(dx, dy, dz);
      const m = b.cyl(0.022, 0.022, len, frame, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2], { seg: 8 });
      m.quaternion.setFromUnitVectors(new GFX.Vector3(0, 1, 0), new GFX.Vector3(dx / len, dy / len, dz / len));
      return m;
    };
    const rear = [0, R + 0.02, -0.45], front = [0, R + 0.02, 0.45], crank = [0, R - 0.02, -0.02];
    const seat = [0, R * 2.05, -0.18], head = [0, R * 2.0, 0.32];
    tube(rear, crank); tube(crank, seat); tube(seat, rear); tube(seat, head); tube(crank, head); tube(head, front);
    b.box([0.07, 0.03, 0.2], std(GFX, '#16161a'), [0, seat[1] + 0.05, seat[2] - 0.02]);
    // Bullhorns.
    b.box([0.36, 0.025, 0.025], steel, [0, head[1] + 0.06, head[2] + 0.02]);
    for (const s of [-1, 1]) b.box([0.025, 0.025, 0.14], steel, [s * 0.17, head[1] + 0.06, head[2] + 0.09]);
  }
  // A short rack: the bikes as long as the footprint is deep, no longer.
  group.updateMatrixWorld(true);
  const box = new GFX.Box3().setFromObject(group);
  group.scale.setScalar(Math.min(1, (w * 0.5) / Math.max(-box.min.x, box.max.x), (d * 0.5) / Math.max(-box.min.z, box.max.z)));
  return { group };
}

/** A neon triangle on a little stand, as tall as a person, another inside it the other way up, lit on the beat. */
function neontri(GFX, { w = 1, d = 1, color = '#ff6ad5', inner = '#5ae0ff' }) {
  const group = new GFX.Group();
  const k = kit(GFX, group);
  const s = Math.min(1.9, Math.max(w, d) * 0.95);
  const outer = glow(GFX, color), core = glow(GFX, inner);
  const frame = (r, material, flip) => {
    const pts = [0, 1, 2].map((i) => {
      const a = (flip ? Math.PI / 2 : -Math.PI / 2) + (i / 3) * Math.PI * 2;
      return [Math.cos(a) * r, -Math.sin(a) * r];
    });
    const tubes = [];
    for (let i = 0; i < 3; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % 3];
      const len = Math.hypot(x1 - x0, y1 - y0);
      const m = k.cyl(0.03, 0.03, len, material, [(x0 + x1) / 2, s * 0.62 + (y0 + y1) / 2, 0], { seg: 8, shadow: false });
      m.rotation.z = Math.atan2(y1 - y0, x1 - x0) - Math.PI / 2;
      tubes.push(m);
    }
    return tubes;
  };
  frame(s * 0.5, outer, false);
  frame(s * 0.24, core, true);
  k.box([s * 0.5, 0.05, 0.3], std(GFX, '#16161c'), [0, 0.025, 0]);
  k.cyl(0.02, 0.02, s * 0.37, metal(GFX, '#9aa0aa'), [0, s * 0.18, 0], { seg: 8 });
  // Its light on the floor in front of it.
  const wash = new GFX.MeshBasicMaterial({ color: new GFX.Color(color), transparent: true, opacity: 0.2, depthWrite: false, toneMapped: false });
  k.put(new GFX.CircleGeometry(s * 0.5, 3), wash, [0, 0.012, s * 0.2], { rot: [-Math.PI / 2, 0, Math.PI / 2], shadow: false });
  return {
    group,
    update(time, beat) {
      const k2 = pulse(beat);
      wash.opacity = 0.14 + k2 * 0.22;
      core.color.set(k2 > 0.5 ? '#ffffff' : inner);
    },
  };
}

export const PROPS = { krystalball, geode, decks, crates, fixies, neontri };
export const FACING = ['decks'];

// ———————————————————————————————————————————————— drops

/** A crystal the size of a car, point down on its chains, coming down on the beat; it glows as it comes. */
function crystal(GFX, { w, d, height }) {
  const material = crystalMaterial(GFX, CRYSTAL[0], { glowK: 0.5 });
  const out = row(GFX, { w, d }, (g, s, i) => {
    const m = i % 2 ? crystalMaterial(GFX, CRYSTAL[1], { glowK: 0.5 }) : material;
    const r = Math.min(s, height) * 0.36;
    const body = spike(GFX, r, height * 0.95, m);
    body.rotation.x = Math.PI;
    body.position.y = height * 0.475;
    g.add(body);
  }, 1.1);
  hangers(GFX, out.group, { w, d, height }, '#c8c8d8', 0.02);
  return { group: out.group, update(up, time) { out.group.children.forEach((c, i) => { c.rotation.y = time * 0.4 + i; }); } };
}

/** A mirror ball as big as the drop, going round, coming down. */
function discoball(GFX, { w, d, height }) {
  const mirror = new GFX.MeshStandardMaterial({ color: new GFX.Color('#e8eaf4'), metalness: 1, roughness: 0.12, flatShading: true });
  const out = row(GFX, { w, d }, (g, s) => {
    const r = Math.min(s, height) * 0.46;
    const ball = new GFX.Mesh(new GFX.IcosahedronGeometry(r, 3), mirror);
    g.add(shadow(ball));
    const cap = new GFX.Mesh(new GFX.CylinderGeometry(r * 0.12, r * 0.16, r * 0.2, 10), mat(GFX, '#8a8a94', { metalness: 1, roughness: 0.3 }));
    cap.position.y = r * 1.02;
    g.add(cap);
  }, 1.2);
  hangers(GFX, out.group, { w, d, height }, '#2a2a30', 0.015);
  return { group: out.group, update(up, time) { out.group.children.forEach((c, i) => { c.rotation.y = time * 1.2 + i; }); } };
}

export const DROPS = { crystal, discoball };

// ———————————————————————————————————————————————— bumpers

const ring = (GFX, ringMat, radius) => {
  const r = new GFX.Mesh(new GFX.TorusGeometry(radius * 0.92, 0.03, 6, 24), ringMat);
  r.rotation.x = Math.PI / 2;
  r.position.y = 0.03;
  return r;
};

export const BUMPERS = {
  /** A shard of crystal stood up out of the floor, a smaller one beside it, glowing; it rings when the ball hits it. */
  shard(GFX, { radius, ringMat }) {
    const big = spike(GFX, radius * 0.42, 1.05, crystalMaterial(GFX, CRYSTAL[0], { glowK: 0.6 }));
    const small = spike(GFX, radius * 0.26, 0.6, crystalMaterial(GFX, CRYSTAL[1], { glowK: 0.6 }));
    big.rotation.z = 0.08;
    small.position.set(radius * 0.45, 0, radius * 0.2);
    small.rotation.z = -0.35;
    return { objects: [big, small, ring(GFX, ringMat, radius)], parts: [big, small], rest: [0.63, 0.44, 1], flash: [1, 1, 1] };
  },
};
