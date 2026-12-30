import { LOOKAHEAD, distortion, room } from 'madness-classics/music/theory';
export { LOOKAHEAD };

/**
 * Krystal Kastles' music: dance-punk out of a blog's top ten in 2010, played
 * on machines that were cheap the first time round. A kick on every beat
 * that ducks everything else, handclaps on two and four, an open hat on the
 * off-beat, a cowbell somebody would not put down; a bass that is either a
 * fuzzed-out saw or a games console's square; a scratchy guitar chopping
 * sixteenths; pads that pump; an arpeggio of the chord at sixteenths through
 * a bitcrusher; and the hook on a chip lead, a fuzz saw, a glass bell or a
 * chopped-up shout, with the sound of a cartridge being blown on between the
 * sections. It is all made on the spot with Web Audio, no samples.
 *
 * Every hook here is this game's own. Each theme is the hook (`tune`, a run
 * of notes, in semitones over the key, and how many sixteenths each lasts; a
 * null note is a rest) over a chord a bar (`prog`). The song (`form`) goes:
 *
 *   intro    the arpeggio on its own, the hats coming in, then the kick and
 *            the bass, a snare roll and a riser into the band.
 *   verse    the band, the guitar chopping, the hook down an octave on short
 *            chip blips.
 *   chorus   the hook on the lead, the pads up, the cowbell going, a crash
 *            every phrase, a glitch at the end of it.
 *   break    the drums out: the pads and the arpeggio, a zap, then the
 *            build back, a roll and a riser, into the drop.
 *   solo     the lead off on its own over the chords, stuttering.
 *   chorus   the hook again, doubled an octave under.
 *
 * Then round again. The score keeps time for the game: `beatAt(now)` is how
 * many beats (quarter notes) from the downbeat the music is, and the drops
 * and the light show are keyed to it.
 */

const NOTE = (n) => 440 * Math.pow(2, (n - 69) / 12);

/** The notes of a key, semitones over its tonic: for harmonizing the lead and voicing the chords. */
const MODES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
};

/**
 * Drum patterns, by the sixteen steps of a bar: kick, snare, clap, closed
 * hats (`hat`), the open hat (`open`, in a chorus), a rim tick (`rim`) and
 * the cowbell (`cow`, in a chorus).
 */
const DRUMS = {
  // Dance-punk: four on the floor, the snare and a clap on the backbeat, the hat open on every off-beat.
  punk: { kick: [0, 4, 8, 12], snare: [4, 12], clap: [4, 12], hat: [0, 2, 4, 6, 8, 10, 12, 14], open: [2, 6, 10, 14], cow: [0, 3, 6, 10, 12] },
  // Disco, by way of a laptop: sixteenths on the closed hat, the open one on the off-beat, a cowbell on the eighths.
  disco: { kick: [0, 4, 8, 12], snare: [], clap: [4, 12], hat: [0, 1, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15], open: [2, 6, 10, 14], cow: [2, 6, 10, 14] },
  // The machine: a drum machine left running, a rim ticking over on the last sixteenth of each beat.
  machine: { kick: [0, 4, 8, 12], snare: [4, 12], clap: [], hat: [0, 2, 4, 6, 8, 10, 12, 14], open: [6, 14], rim: [3, 7, 11, 15], cow: [] },
  // Half time, slow and heavy: the kick and the snare a long way apart, the hats doing the moving.
  half: { kick: [0, 3, 10], snare: [8], clap: [8], hat: [0, 2, 4, 6, 8, 10, 12, 14, 15], open: [14], rim: [6], cow: [] },
};

/** How the guitar chops: 0 nothing, 1 a muted scratch, 2 a stab of the chord. By the step. */
const STRUMS = {
  chicka: [2, 1, 1, 1, 0, 1, 2, 1, 0, 1, 1, 1, 2, 1, 0, 1],
  stabs: [0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0],
  scratch: [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0],
  none: new Array(16).fill(0),
};

/**
 * The themes, by name (a stop's `look.theme`). `key` is the MIDI note of
 * the tonic, low (the bass plays an octave over it, the lead two). `mode`
 * major or minor; `prog` a chord a bar (semitones over the key; a string
 * with `M` or `m` after it a major or minor chord where the key would have
 * the other, `d` a dominant seventh); `tune` the hook; `drums`; `strum`, how
 * the guitar chops; `bass`, the line ('octave', 'pulse', 'riff' or
 * 'drone') and `tone` ('fuzz', 'chip' or 'sub'); the lead's voice ('chip',
 * 'pulse', 'saw', 'glass' or 'vox'), and `double`, a second voice on the
 * hook an octave down.
 */
export const THEMES = {
  // The title: the castle on the hill, in crystal; the chip lead, a fuzz bass going in octaves.
  kastle: {
    key: 45, mode: 'minor', drums: 'disco', strum: 'stabs', bass: 'octave', tone: 'fuzz', lead: 'chip', double: 'saw',
    prog: [0, 8, 3, 10, 0, 8, 5, 0],
    tune: [
      [12, 2], [null, 2], [12, 2], [15, 2], [14, 2], [12, 2], [10, 2], [7, 2],
      [8, 6], [7, 2], [3, 4], [5, 4],
      [3, 2], [null, 2], [3, 2], [7, 2], [10, 2], [8, 2], [7, 2], [3, 2],
      [2, 8], [null, 4], [7, 2], [10, 2],
      [12, 2], [null, 2], [12, 2], [15, 2], [14, 2], [12, 2], [10, 2], [7, 2],
      [8, 6], [10, 2], [12, 4], [15, 4],
      [17, 2], [15, 2], [14, 2], [12, 2], [10, 4], [7, 4],
      [12, 12], [null, 4],
    ],
  },
  // The loft party: a cowbell, a fuzz lead, a bass going up and down the octave like it owes somebody money.
  loft: {
    key: 40, mode: 'minor', drums: 'punk', strum: 'chicka', bass: 'octave', tone: 'fuzz', lead: 'saw',
    prog: [0, 0, 8, 10, 0, 0, 8, 10],
    tune: [
      [7, 2], [7, 2], [null, 2], [7, 2], [10, 2], [7, 2], [5, 2], [3, 2],
      [7, 4], [3, 2], [0, 6], [null, 2], [3, 2],
      [8, 2], [8, 2], [null, 2], [8, 2], [12, 2], [10, 2], [8, 2], [7, 2],
      [10, 6], [14, 2], [17, 4], [14, 4],
      [7, 2], [7, 2], [null, 2], [7, 2], [10, 2], [7, 2], [5, 2], [3, 2],
      [7, 4], [3, 2], [0, 4], [3, 2], [7, 2], [10, 2],
      [12, 4], [15, 2], [12, 2], [8, 4], [12, 4],
      [14, 8], [null, 8],
    ],
  },
  // The record shop: a jangle in a major key, a disco beat, the chip lead bright as a sticker on a sleeve.
  vinyl: {
    key: 38, mode: 'major', drums: 'disco', strum: 'chicka', bass: 'riff', tone: 'chip', lead: 'chip',
    prog: [0, 9, 5, 7, 0, 9, 5, 7],
    tune: [
      [4, 2], [7, 2], [12, 2], [11, 2], [12, 4], [7, 4],
      [9, 2], [12, 2], [16, 4], [14, 2], [12, 2], [9, 4],
      [5, 2], [9, 2], [12, 2], [14, 2], [12, 4], [9, 2], [5, 2],
      [7, 4], [11, 4], [14, 6], [null, 2],
      [4, 2], [7, 2], [12, 2], [11, 2], [12, 4], [7, 4],
      [16, 4], [14, 2], [12, 2], [9, 4], [12, 4],
      [14, 2], [12, 2], [9, 2], [5, 2], [9, 4], [12, 4],
      [11, 4], [7, 4], [14, 8],
    ],
  },
  // The crystal caves: slow and haunted, a glass bell over a drone, the drums half as fast as everything else.
  kaves: {
    key: 42, mode: 'minor', drums: 'half', strum: 'none', bass: 'drone', tone: 'sub', lead: 'glass', double: 'vox',
    prog: [0, 0, 8, 8, 5, 5, '7M', '7M'],
    tune: [
      [12, 6], [15, 2], [14, 4], [12, 4],
      [7, 8], [null, 4], [10, 2], [12, 2],
      [15, 6], [17, 2], [15, 4], [12, 4],
      [8, 8], [null, 8],
      [17, 6], [15, 2], [12, 4], [8, 4],
      [10, 8], [12, 4], [8, 4],
      [11, 6], [14, 2], [19, 4], [14, 4],
      [11, 8], [null, 8],
    ],
  },
  // The synth factory: a drum machine, a pulse bass on every sixteenth, a pulse lead that sounds like a robot being polite.
  synths: {
    key: 36, mode: 'minor', drums: 'machine', strum: 'scratch', bass: 'pulse', tone: 'chip', lead: 'pulse',
    prog: [0, 10, 8, '7M', 0, 10, 8, '7M'],
    tune: [
      [12, 1], [null, 1], [12, 1], [null, 1], [15, 2], [12, 2], [19, 2], [15, 2], [12, 2], [10, 2],
      [10, 3], [14, 3], [17, 2], [14, 4], [10, 4],
      [12, 1], [null, 1], [12, 1], [null, 1], [15, 2], [12, 2], [20, 2], [15, 2], [12, 2], [8, 2],
      [11, 3], [14, 3], [19, 2], [17, 4], [14, 4],
      [12, 1], [null, 1], [12, 1], [null, 1], [15, 2], [12, 2], [19, 2], [15, 2], [12, 2], [10, 2],
      [10, 3], [14, 3], [17, 2], [14, 4], [10, 4],
      [12, 1], [null, 1], [12, 1], [null, 1], [15, 2], [12, 2], [20, 2], [15, 2], [12, 2], [8, 2],
      [19, 2], [17, 2], [14, 2], [11, 2], [7, 8],
    ],
  },
  // The thrift warehouse: nu-disco, the cowbell, a shout chopped into a hook.
  thrift: {
    key: 43, mode: 'major', drums: 'disco', strum: 'chicka', bass: 'octave', tone: 'sub', lead: 'vox', double: 'chip',
    prog: [0, 4, 5, 7, 0, 4, 5, 7],
    tune: [
      [7, 3], [7, 3], [9, 2], [11, 3], [7, 3], [4, 2],
      [11, 4], [7, 2], [4, 2], [null, 4], [4, 2], [7, 2],
      [12, 3], [12, 3], [11, 2], [9, 3], [5, 3], [9, 2],
      [11, 4], [14, 4], [11, 4], [7, 4],
      [7, 3], [7, 3], [9, 2], [11, 3], [7, 3], [4, 2],
      [11, 4], [7, 2], [4, 2], [null, 4], [4, 2], [7, 2],
      [12, 2], [14, 2], [16, 4], [14, 2], [12, 2], [9, 4],
      [11, 6], [9, 2], [7, 8],
    ],
  },
  // The rooftop party: blog house, a fuzz saw, a riff on the bass with its teeth out.
  rooftop: {
    key: 35, mode: 'minor', drums: 'punk', strum: 'stabs', bass: 'riff', tone: 'fuzz', lead: 'saw', double: 'chip',
    prog: [0, 0, 5, 5, 8, 8, 10, 10],
    tune: [
      [12, 2], [12, 1], [12, 1], [15, 2], [12, 2], [19, 4], [17, 2], [15, 2],
      [12, 4], [10, 2], [7, 2], [null, 4], [7, 2], [10, 2],
      [17, 2], [17, 1], [17, 1], [20, 2], [17, 2], [24, 4], [22, 2], [20, 2],
      [17, 4], [15, 2], [12, 2], [null, 4], [12, 2], [15, 2],
      [20, 4], [19, 2], [15, 2], [12, 4], [15, 4],
      [20, 2], [19, 2], [20, 2], [24, 2], [20, 8],
      [22, 4], [19, 2], [17, 2], [14, 4], [17, 4],
      [22, 2], [19, 2], [17, 2], [14, 2], [12, 8],
    ],
  },
  // The gallery opening: chillwave, everything a little out of focus, a glass bell on a major seventh.
  gallery: {
    key: 39, mode: 'major', drums: 'half', strum: 'none', bass: 'drone', tone: 'sub', lead: 'glass',
    prog: [0, 0, 5, 5, 9, 9, 7, 7],
    tune: [
      [7, 4], [4, 4], [11, 4], [12, 4],
      [14, 8], [12, 4], [11, 4],
      [9, 4], [12, 4], [16, 4], [14, 4],
      [12, 12], [null, 4],
      [16, 4], [14, 4], [12, 4], [9, 4],
      [14, 8], [12, 4], [16, 4],
      [14, 4], [11, 4], [7, 4], [9, 4],
      [11, 12], [null, 4],
    ],
  },
  // Critical mass: flat out down the avenue, a chip lead up and down the chord, the cowbell, the octave bass.
  mass: {
    key: 33, mode: 'minor', drums: 'punk', strum: 'chicka', bass: 'octave', tone: 'fuzz', lead: 'chip', double: 'saw',
    prog: [0, 3, 10, 5, 0, 3, 10, '7M'],
    tune: [
      [12, 2], [15, 2], [19, 2], [15, 2], [12, 2], [15, 2], [19, 2], [24, 2],
      [22, 4], [19, 2], [15, 2], [19, 4], [15, 4],
      [17, 2], [14, 2], [10, 2], [14, 2], [17, 2], [22, 2], [19, 2], [17, 2],
      [17, 4], [15, 4], [12, 6], [null, 2],
      [12, 2], [15, 2], [19, 2], [15, 2], [12, 2], [15, 2], [19, 2], [24, 2],
      [22, 4], [19, 2], [15, 2], [19, 4], [15, 4],
      [17, 2], [14, 2], [10, 2], [14, 2], [17, 2], [22, 2], [19, 2], [17, 2],
      [11, 2], [14, 2], [19, 2], [23, 2], [19, 8],
    ],
  },
  // The last train: a drum machine and a pulse bass, the riff jumping the octave like the train jumps the points.
  ltrain: {
    key: 38, mode: 'minor', drums: 'machine', strum: 'scratch', bass: 'pulse', tone: 'chip', lead: 'pulse', double: 'vox',
    prog: [0, 5, 0, 5, 10, 8, 10, '7M'],
    tune: [
      [0, 2], [12, 2], [0, 2], [12, 2], [10, 2], [12, 2], [15, 2], [12, 2],
      [17, 4], [15, 2], [12, 2], [8, 4], [12, 4],
      [0, 2], [12, 2], [0, 2], [12, 2], [10, 2], [12, 2], [15, 2], [12, 2],
      [17, 4], [20, 2], [17, 2], [15, 4], [12, 4],
      [22, 2], [17, 2], [14, 2], [10, 2], [14, 4], [17, 4],
      [20, 4], [15, 4], [12, 4], [15, 4],
      [22, 2], [24, 2], [22, 2], [17, 2], [14, 8],
      [11, 4], [14, 4], [19, 8],
    ],
  },
  // Krystal's own castle: the finale, everything on, the fuzz saw and the chip lead together.
  crown: {
    key: 40, mode: 'minor', drums: 'disco', strum: 'chicka', bass: 'octave', tone: 'fuzz', lead: 'saw', double: 'chip',
    prog: [0, 8, 3, 10, 5, 8, '7M', '7M'],
    tune: [
      [7, 2], [12, 2], [15, 2], [19, 6], [17, 2], [15, 2],
      [15, 4], [12, 2], [8, 2], [12, 8],
      [7, 2], [10, 2], [15, 2], [19, 6], [17, 2], [15, 2],
      [14, 4], [17, 4], [22, 8],
      [24, 4], [20, 2], [17, 2], [20, 4], [17, 4],
      [20, 4], [15, 2], [12, 2], [15, 4], [20, 4],
      [19, 4], [23, 4], [26, 4], [23, 4],
      [19, 8], [23, 8],
    ],
  },
};

export const stepsOf = () => 16;

/**
 * `theme`'s hook, cut into bars: for each bar, its notes as [step, semitones, sixteenths].
 * A note held over a barline is cut at it (the hooks here don't).
 */
export function barsOf(theme) {
  if (theme._bars) return theme._bars;
  const steps = stepsOf(theme);
  const bars = [];
  let t = 0;
  for (const [n, len] of theme.tune) {
    const bar = Math.floor(t / steps);
    while (bars.length <= bar) bars.push([]);
    if (n !== null) bars[bar].push([t - bar * steps, n, Math.min(len, steps - (t - bar * steps))]);
    t += len;
  }
  while (bars.length * steps < t) bars.push([]);
  Object.defineProperty(theme, '_bars', { value: bars, enumerable: false });
  return bars;
}

/** How long the hook is, in bars, and so how long a verse and a chorus are. */
export const lengthOf = (theme) => Math.ceil(theme.tune.reduce((n, [, len]) => n + len, 0) / stepsOf(theme));

/** The song: its sections and how many bars each is. */
export function formOf(theme) {
  const n = lengthOf(theme);
  return [['intro', 4], ['verse', n], ['chorus', n], ['break', 4], ['solo', Math.min(8, n)], ['chorus', n]];
}

/** A chord in the prog: its root (semitones over the key) and its notes over that root. */
export function chordOf(theme, entry) {
  const mode = MODES[theme.mode] ?? MODES.major;
  let root = entry, quality = null;
  if (typeof entry === 'string') {
    root = parseInt(entry, 10);
    quality = entry.replace(/^-?\d+/, '');
  }
  const has = (n) => mode.includes((((root + n) % 12) + 12) % 12);
  const third = quality === 'M' || quality === 'd' ? 4 : quality === 'm' ? 3 : has(4) ? 4 : 3;
  const notes = [0, third, 7];
  if (quality === 'd') notes.push(10);
  return { root: (((root % 12) + 12) % 12), notes };
}

/** The chord of bar `of` of the hook. */
export const chordAt = (theme, of) => chordOf(theme, theme.prog[of % theme.prog.length]);

/** The note a third over `n` in the key: two steps up the mode, or a minor third off it. */
export function thirdOver(theme, n) {
  const mode = MODES[theme.mode] ?? MODES.major;
  const pc = ((n % 12) + 12) % 12;
  const i = mode.indexOf(pc);
  if (i < 0) return n + 3;
  const up = mode[(i + 2) % 7] - pc;
  return n + ((up + 12) % 12);
}

/** A staircase for a wave shaper: the signal cut to `levels` steps a side, the sound of eight bits. */
export function crushCurve(levels = 10) {
  const n = 1024;
  const c = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i / (n - 1)) * 2 - 1;
    c[i] = Math.round(x * levels) / levels;
  }
  return c;
}

export function createBand(ctx, out, noise) {
  // The bus: everything through a compressor, a little of it through the room.
  const bus = ctx.createGain();
  bus.gain.value = 0.85;
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -16;
  glue.knee.value = 10;
  glue.ratio.value = 4;
  glue.attack.value = 0.004;
  glue.release.value = 0.16;
  const verb = ctx.createConvolver();
  verb.buffer = room(ctx, 1.4, 2.6);
  const wet = ctx.createGain();
  wet.gain.value = 0.14;
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -4;
  limiter.knee.value = 0;
  limiter.ratio.value = 20;
  limiter.attack.value = 0.001;
  limiter.release.value = 0.08;
  const air = ctx.createBiquadFilter();
  air.type = 'highshelf'; air.frequency.value = 4200; air.gain.value = -6;
  const roof = ctx.createBiquadFilter();
  roof.type = 'lowpass'; roof.frequency.value = 8500; roof.Q.value = 0.5;
  // A broad dip through the presence range: square waves and fuzz are bright enough on their own.
  const presence = ctx.createBiquadFilter();
  presence.type = 'peaking'; presence.frequency.value = 3000; presence.Q.value = 0.8; presence.gain.value = -5;
  bus.connect(presence).connect(air).connect(roof).connect(glue);
  bus.connect(verb).connect(wet).connect(glue);
  glue.connect(limiter).connect(out);

  const fuzzCurve = distortion(60);
  const leadCurve = distortion(26);
  const crush = crushCurve(9);

  /** Narrow pulse waves, the console's lead, if the context can make them; a square stands in where it can't. */
  const pulseWave = (duty) => {
    if (typeof ctx.createPeriodicWave !== 'function') return null;
    const n = 40;
    const re = new Float32Array(n), im = new Float32Array(n);
    for (let k = 1; k < n; k++) re[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty);
    return ctx.createPeriodicWave(re, im);
  };
  const WAVES = { pulse12: pulseWave(0.125), pulse25: pulseWave(0.25) };

  let target = bus;
  /** Everything that ducks under the kick: the bass and the pads. */
  let pump = bus;
  const env = (g, when, peak, attack, hold, release) => {
    g.gain.setValueAtTime(0.0001, when);
    g.gain.linearRampToValueAtTime(peak, when + attack);
    g.gain.setValueAtTime(peak, when + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, when + attack + hold + release);
    return when + attack + hold + release + 0.04;
  };
  const osc = (type, freq, when, end, dest, detune = 0) => {
    const o = ctx.createOscillator();
    const wave = WAVES[type];
    if (wave && typeof o.setPeriodicWave === 'function') o.setPeriodicWave(wave);
    else o.type = type in WAVES ? 'square' : type;
    o.frequency.setValueAtTime(freq, when);
    o.detune.value = detune;
    o.connect(dest);
    o.start(when);
    o.stop(end);
    return o;
  };
  const voice = (level = 1, to = target) => {
    const g = ctx.createGain();
    g.gain.value = level;
    g.connect(to);
    return g;
  };
  /** The filters the kit shares, made once a song: a hit only adds its source and its envelope. */
  let filters = new Map();
  const shared = (type, freq, q) => {
    const key = `${type} ${freq} ${q}`;
    if (!filters.has(key)) {
      const f = ctx.createBiquadFilter();
      f.type = type; f.frequency.value = freq; f.Q.value = q;
      f.connect(target);
      filters.set(key, f);
    }
    return filters.get(key);
  };
  const noiseHit = (when, { freq = 1000, type = 'bandpass', q = 1, level = 0.3, length = 0.1, to = null, rise = false }) => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    const g = ctx.createGain();
    if (rise) {
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(level, when + length);
      g.gain.linearRampToValueAtTime(0.0001, when + length + 0.03);
    } else {
      g.gain.setValueAtTime(level, when);
      g.gain.exponentialRampToValueAtTime(0.0001, when + length);
    }
    if (to) {
      const f = ctx.createBiquadFilter();
      f.type = type;
      f.frequency.setValueAtTime(freq, when);
      f.frequency.exponentialRampToValueAtTime(to, when + length);
      f.Q.value = q;
      f.connect(target);
      g.connect(f);
    } else g.connect(shared(type, freq, q));
    s.connect(g);
    s.start(when, Math.random() * 0.4);
    s.stop(when + length + 0.08);
  };

  // ——— the kit.
  /** The kick: a sine that drops, a click on top, and everything that pumps ducking out of its way. */
  function kick(when, level = 1) {
    const g = voice();
    const end = env(g, when, 1.05 * level, 0.002, 0.04, 0.26);
    const o = osc('sine', 160, when, end, g);
    o.frequency.exponentialRampToValueAtTime(46, when + 0.08);
    noiseHit(when, { freq: 3500, type: 'highpass', q: 0.7, level: 0.14 * level, length: 0.01 });
    if (pump !== bus) {
      pump.gain.setValueAtTime(0.3, when);
      pump.gain.setTargetAtTime(1, when + 0.03, 0.07);
    }
  }
  function snare(when, level = 1) {
    noiseHit(when, { freq: 2000, type: 'bandpass', q: 0.8, level: 0.45 * level, length: 0.14 });
    const g = voice();
    const end = env(g, when, 0.32 * level, 0.001, 0.01, 0.09);
    const o = osc('triangle', 240, when, end, g);
    o.frequency.exponentialRampToValueAtTime(160, when + 0.07);
  }
  /** A handclap: three slaps a hair apart, and the room's tail on the last. */
  function clap(when, level = 1) {
    for (let k = 0; k < 3; k++) noiseHit(when + k * 0.011, { freq: 1300, type: 'bandpass', q: 1.4, level: 0.36 * level, length: k === 2 ? 0.16 : 0.02 });
  }
  function hat(when, level = 1, open = false) {
    noiseHit(when, { freq: 7000, type: 'highpass', q: 0.7, level: 0.18 * level, length: open ? 0.2 : 0.035 });
  }
  function rim(when, level = 1) {
    noiseHit(when, { freq: 3400, type: 'bandpass', q: 9, level: 0.5 * level, length: 0.03 });
  }
  /** The cowbell: two squares a sixth apart through a band, struck. */
  function cowbell(when, level = 1) {
    const g = voice(1, shared('bandpass', 820, 2.2));
    const end = env(g, when, 0.16 * level, 0.001, 0.008, 0.2);
    osc('square', 545, when, end, g);
    osc('square', 815, when, end, g);
  }
  function crash(when, level = 1) {
    noiseHit(when, { freq: 4500, type: 'highpass', q: 0.5, level: 0.22 * level, length: 1.4 });
    noiseHit(when, { freq: 7500, type: 'bandpass', q: 0.8, level: 0.1 * level, length: 0.8 });
  }
  /** A riser: noise swept up a bar, louder all the way, into the drop. */
  function riser(when, length, level = 1) {
    noiseHit(when, { freq: 300, to: 9000, type: 'bandpass', q: 2.5, level: 0.3 * level, length, rise: true });
  }
  /** A laser: a square falling three octaves in a blink, through the crusher. */
  function zap(when, level = 1) {
    const g = voice(1, chip.input);
    const end = env(g, when, 0.5 * level, 0.002, 0.02, 0.18);
    const o = osc('square', 2400, when, end, g);
    o.frequency.exponentialRampToValueAtTime(140, when + 0.2);
  }

  // ——— the machines.
  /**
   * The rigs, built once a song: the fuzz (a hard clip into a low pass), the
   * chip (the bitcrusher into a low pass and an echo on the dotted eighth)
   * and the guitar's (a mild clip, the bottom and the top cut away).
   */
  let fuzz = null, chip = null, axe = null, padBus = null;
  const makeRigs = (tempo) => {
    // The fuzz, for the bass and the saw lead: everything it plays ducks under the kick.
    const fIn = ctx.createGain();
    const fShape = ctx.createWaveShaper();
    fShape.curve = fuzzCurve;
    fShape.oversample = '2x';
    const fLp = ctx.createBiquadFilter();
    fLp.type = 'lowpass'; fLp.frequency.value = 2400; fLp.Q.value = 0.7;
    const fOut = ctx.createGain();
    fOut.gain.value = 0.22;
    fIn.connect(fShape).connect(fLp).connect(fOut).connect(pump);
    // The chip: the crusher, then a low pass to take the worst of the fizz off, and an echo synced to the song.
    const cIn = ctx.createGain();
    const cShape = ctx.createWaveShaper();
    cShape.curve = crush;
    const cLp = ctx.createBiquadFilter();
    cLp.type = 'lowpass'; cLp.frequency.value = 3600; cLp.Q.value = 0.5;
    const cOut = ctx.createGain();
    cOut.gain.value = 0.2;
    cIn.connect(cShape).connect(cLp).connect(cOut).connect(target);
    const echo = ctx.createDelay(2);
    echo.delayTime.value = Math.min(1.5, (60 / tempo) * 0.75);
    const fb = ctx.createGain();
    fb.gain.value = 0.32;
    const send = ctx.createGain();
    send.gain.value = 0.3;
    const pan = ctx.createStereoPanner();
    pan.pan.value = 0.35;
    cLp.connect(send).connect(echo);
    echo.connect(fb).connect(echo);
    echo.connect(pan).connect(cOut);
    // The lead's own clip, milder, for the saw and the shout.
    const lIn = ctx.createGain();
    const lShape = ctx.createWaveShaper();
    lShape.curve = leadCurve;
    const lLp = ctx.createBiquadFilter();
    lLp.type = 'lowpass'; lLp.frequency.value = 2600;
    lIn.connect(lShape).connect(lLp).connect(cOut);
    lLp.connect(send);
    // The guitar: a little dirt, no bottom, a bite in the upper mids.
    const aIn = ctx.createGain();
    const aShape = ctx.createWaveShaper();
    aShape.curve = leadCurve;
    const aHp = ctx.createBiquadFilter();
    aHp.type = 'highpass'; aHp.frequency.value = 380;
    const aPeak = ctx.createBiquadFilter();
    aPeak.type = 'peaking'; aPeak.frequency.value = 1800; aPeak.gain.value = 6; aPeak.Q.value = 1;
    const aLp = ctx.createBiquadFilter();
    aLp.type = 'lowpass'; aLp.frequency.value = 3400;
    const aPan = ctx.createStereoPanner();
    aPan.pan.value = -0.45;
    const aOut = ctx.createGain();
    aOut.gain.value = 0.16;
    aIn.connect(aShape).connect(aHp).connect(aPeak).connect(aLp).connect(aPan).connect(aOut).connect(target);
    // The pads: one soft low pass for all of them, pumping with the bass.
    const pLp = ctx.createBiquadFilter();
    pLp.type = 'lowpass'; pLp.frequency.value = 1500; pLp.Q.value = 0.6;
    pLp.connect(pump);
    fuzz = { input: fIn };
    chip = { input: cIn, lead: lIn, lp: cLp };
    axe = { input: aIn };
    padBus = pLp;
  };

  /** The bass: a fuzzed saw with a filter that snaps shut, a console's square over a triangle, or a round sub. */
  function bass(when, note, length, level = 1, tone = 'fuzz') {
    if (tone === 'sub') {
      const g = voice(0.9 * level, pump);
      const end = env(g, when, 1, 0.006, Math.max(0.02, length * 0.6), 0.1);
      osc('sine', NOTE(note - 12), when, end, g);
      const body = voice(0.3, g);
      osc('triangle', NOTE(note), when, end, body);
      return;
    }
    if (tone === 'chip') {
      const g = voice(0.55 * level, pump);
      const end = env(g, when, 1, 0.003, Math.max(0.02, length * 0.6), 0.05);
      osc('triangle', NOTE(note - 12), when, end, g);
      const top = voice(0.25, g);
      osc('pulse25', NOTE(note), when, end, top);
      return;
    }
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.Q.value = 6;
    f.frequency.setValueAtTime(2200, when);
    f.frequency.exponentialRampToValueAtTime(240, when + 0.14);
    f.connect(fuzz.input);
    const g = ctx.createGain();
    g.connect(f);
    const end = env(g, when, 1.4 * level, 0.004, Math.max(0.02, length * 0.55), 0.06);
    osc('sawtooth', NOTE(note), when, end, g, -8);
    osc('sawtooth', NOTE(note), when, end, g, 8);
    const sub = voice(0.55 * level, pump);
    const subEnd = env(sub, when, 1, 0.004, Math.max(0.02, length * 0.55), 0.06);
    osc('sine', NOTE(note - 12), when, subEnd, sub);
  }

  /** A pad: detuned saws, a slow swell, through the shared low pass, pumping. */
  function pad(when, notes, length, level = 1) {
    const g = ctx.createGain();
    g.connect(padBus);
    const end = env(g, when, 0.07 * level, Math.min(0.3, length * 0.25), Math.max(0.05, length * 0.6), 0.35);
    for (const n of notes) for (const d of [-12, 12]) osc('sawtooth', NOTE(n), when, end, g, d);
  }

  /** An arpeggio note: a thin pulse, short, through the crusher. */
  function arp(when, note, length, level = 1) {
    const g = ctx.createGain();
    g.connect(chip.input);
    const end = env(g, when, 0.55 * level, 0.002, Math.max(0.01, length * 0.35), 0.05);
    osc('pulse12', NOTE(note), when, end, g);
  }

  /** The guitar: a stab of the chord (root, fifth, octave, the third on top), or a muted scratch. */
  function guitar(when, notes, length, hit, level = 1) {
    const g = ctx.createGain();
    g.connect(axe.input);
    if (hit === 1) {
      const end = env(g, when, 0.5 * level, 0.002, 0.008, 0.03);
      for (const n of notes.slice(0, 2)) osc('sawtooth', NOTE(n), when, end, g, 6);
      noiseHit(when, { freq: 2600, type: 'bandpass', q: 1.5, level: 0.05 * level, length: 0.02 });
      return;
    }
    const end = env(g, when, 0.9 * level, 0.003, Math.min(0.12, length * 0.5), 0.07);
    notes.forEach((n, i) => osc('sawtooth', NOTE(n), when, end, g, i % 2 ? 7 : -7));
  }

  /**
   * The lead, in its voice: 'chip' (a square through the crusher, a blip up
   * into each note, a quick vibrato), 'pulse' (a thin pulse, dead straight),
   * 'saw' (two saws through the fuzz), 'glass' (a struck crystal: a bell and
   * its ringing partials) or 'vox' (a shout: saws through the two formants of
   * "ah", scooping up into the note, chopped).
   */
  function lead(when, note, length, kind = 'chip', level = 1) {
    const vibrato = (oscs, rate, cents, delay, end) => {
      const vib = ctx.createOscillator();
      vib.frequency.value = rate;
      const depth = ctx.createGain();
      depth.gain.setValueAtTime(0, when);
      depth.gain.linearRampToValueAtTime(cents, when + delay);
      vib.connect(depth);
      for (const o of oscs) depth.connect(o.detune);
      vib.start(when);
      vib.stop(end);
    };
    const g = ctx.createGain();
    if (kind === 'chip' || kind === 'pulse') {
      g.connect(chip.input);
      const end = env(g, when, 0.75 * level, 0.002, Math.max(0.03, length * 0.8), 0.06);
      const o = osc(kind === 'chip' ? 'pulse25' : 'pulse12', NOTE(note), when, end, g);
      if (kind === 'chip') {
        o.detune.setValueAtTime(1200, when);
        o.detune.setValueAtTime(0, when + 0.03);
        if (length > 0.2) vibrato([o], 7, 22, 0.12, end);
      }
      return;
    }
    if (kind === 'saw') {
      g.connect(chip.lead);
      const end = env(g, when, 0.8 * level, 0.006, Math.max(0.04, length * 0.8), 0.1);
      const a = osc('sawtooth', NOTE(note), when, end, g, -9);
      const b = osc('sawtooth', NOTE(note), when, end, g, 9);
      if (length > 0.25) vibrato([a, b], 5.5, 16, 0.2, end);
      return;
    }
    if (kind === 'glass') {
      g.connect(chip.lp);
      const end = env(g, when, 1.4 * level, 0.002, 0.03, Math.min(2.2, 0.5 + length * 1.4));
      osc('sine', NOTE(note), when, end, g);
      for (const [k, a] of [[2.76, 0.35], [5.4, 0.18], [8.93, 0.08]]) {
        const p = voice(a, g);
        osc('sine', NOTE(note) * k, when, Math.min(end, when + 0.6), p);
      }
      return;
    }
    // The shout.
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass'; f1.frequency.value = 780; f1.Q.value = 5;
    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass'; f2.frequency.value = 1220; f2.Q.value = 6;
    f1.connect(chip.lead); f2.connect(chip.lead);
    g.connect(f1); g.connect(f2);
    const end = env(g, when, 2.6 * level, 0.01, Math.max(0.03, Math.min(length * 0.7, 0.3)), 0.06);
    for (const d of [-10, 10]) {
      const o = osc('sawtooth', NOTE(note), when, end, g, d);
      o.detune.setValueAtTime(d - 120, when);
      o.detune.linearRampToValueAtTime(d, when + 0.05);
    }
  }

  /** A glitch: the note stuttered on thirty-seconds through the crusher, quieter each time. */
  function stutter(when, note, length, level = 1) {
    const n = Math.max(2, Math.round(length / 0.045));
    const d = length / n;
    for (let k = 0; k < n; k++) lead(when + k * d, note + (k % 4 === 3 ? 12 : 0), d * 0.6, 'pulse', level * (1 - k / (n + 2)));
  }

  /** A song's own output and rigs: what it plays goes through these, so when it stops and fades, all of it fades. */
  const fresh = (tempo) => {
    target = ctx.createGain();
    target.connect(bus);
    pump = ctx.createGain();
    pump.connect(target);
    filters = new Map();
    makeRigs(tempo);
    return target;
  };

  let playing = null;

  /** Where bar `bar` falls in `theme`'s song: its section, how far into it, and which time round that section is. */
  function placeOf(theme, bar) {
    const form = formOf(theme);
    const total = form.reduce((n, [, l]) => n + l, 0);
    let at = bar % total;
    const seen = {};
    for (const [name, length] of form) {
      if (at < length) return { name, of: at, length, time: (seen[name] ?? 0) + Math.floor(bar / total) };
      seen[name] = (seen[name] ?? 0) + 1;
      at -= length;
    }
    return { name: 'verse', of: 0, length: 8, time: 0 };
  }

  /** Bar `bar` of `theme` from time `when`, at `tempo`: what each of the machines plays, by where it is in the song. */
  function playBar(theme, tempo, bar, when) {
    const beat = 60 / tempo;
    const step = beat / 4;
    const steps = 16;
    const at = (i) => when + step * i;
    const { name, of, length, time } = placeOf(theme, bar);
    const last = of === length - 1;
    const loud = name === 'chorus' || name === 'solo';
    const drums = DRUMS[theme.drums] ?? DRUMS.punk;
    const hookBar = of % lengthOf(theme);
    const level = theme.gain ?? 1;
    const notesOf = barsOf(theme)[hookBar] ?? [];
    const c = chordAt(theme, hookBar);
    const next = chordAt(theme, (hookBar + 1) % lengthOf(theme));
    const bed = theme.key + 12;
    const chordNotes = c.notes.map((n) => bed + 12 + c.root + n);

    // ——— drums.
    if (name === 'intro') {
      // The hats first, then the kick, then a roll up into the band.
      for (let i = 0; i < steps; i++) {
        if (of >= 1 && drums.hat.includes(i)) hat(at(i), 0.5 + of * 0.12);
        if (of >= 2 && drums.kick.includes(i) && !(last && i >= 8)) kick(at(i), 0.9);
      }
      if (last) {
        for (let i = 8; i < steps; i++) snare(at(i), 0.3 + ((i - 8) / 8) * 0.8);
        riser(when, beat * 4, 0.8);
      }
    } else if (name === 'break') {
      // The drums out: a crash and a zap on the drop into it, the build in the last two bars.
      if (of === 0) { crash(when, 0.9); zap(when, 1); }
      if (of === length - 2) for (let i = 0; i < steps; i += 4) snare(at(i), 0.5);
      if (last) {
        for (let i = 0; i < steps; i += i < 8 ? 2 : 1) snare(at(i), 0.4 + (i / steps) * 0.9);
        riser(when, beat * 4, 1);
      }
    } else {
      for (let i = 0; i < steps; i++) {
        const t = at(i);
        if (last && i >= 12) {
          // The fill: a roll on the snare, sixteenths, into the next section.
          snare(t, 0.6 + (i - 12) * 0.15);
          if (i === 12) kick(t, 1);
          continue;
        }
        if (drums.kick.includes(i)) kick(t, i === 0 ? 1 : 0.9);
        if (drums.snare.includes(i)) snare(t, loud ? 1 : 0.85);
        if (drums.clap.includes(i)) clap(t, loud ? 1 : 0.85);
        if (drums.rim?.includes(i)) rim(t, 0.6);
        if (loud && drums.open.includes(i)) hat(t, 0.8, true);
        else if (drums.hat.includes(i)) hat(t, i % 4 === 0 ? 0.8 : 0.55);
        if (name === 'chorus' && drums.cow.includes(i)) cowbell(t, i % 4 === 0 ? 1 : 0.75);
      }
      if (of % 4 === 0) crash(when, loud ? 0.9 : 0.6);
      if (name === 'verse' && last) riser(when, beat * 4, 0.6);
    }

    // ——— bass.
    const root = bed + c.root;
    if (name === 'intro') {
      if (of >= 2) for (let i = 0; i < steps; i += 4) bass(at(i), root, step * 3, 0.8, theme.tone);
    } else if (name === 'break') {
      if (of < length - 1) bass(when, root, beat * 3.5, 0.7, theme.tone === 'fuzz' ? 'sub' : theme.tone);
    } else if (theme.bass === 'octave') {
      // Disco-punk: the root and its octave, on the eighths.
      for (let i = 0; i < steps; i += 2) {
        if (last && i >= 12) break;
        bass(at(i), root + (i % 4 === 2 ? 12 : 0), step * 1.5, i % 4 === 0 ? 1 : 0.85, theme.tone);
      }
    } else if (theme.bass === 'pulse') {
      // Every sixteenth, a machine that never gets tired.
      for (let i = 0; i < steps; i++) {
        if (last && i >= 12) break;
        bass(at(i), root + (i === 14 && next.root !== c.root ? 12 : 0), step * 0.8, i % 4 === 0 ? 1 : 0.7, theme.tone);
      }
    } else if (theme.bass === 'riff') {
      // A riff with its teeth out: off the beat, up to the fifth and the octave, a walk into the next chord.
      const riff = [[0, 0, 3], [3, 0, 1], [6, 12, 2], [8, 0, 2], [10, 7, 2], [12, 0, 1], [14, 10, 2]];
      for (const [i, up, len] of riff) {
        if (last && i >= 12) break;
        const into = i === 14 && next.root !== c.root ? next.root - c.root - 1 - up : 0;
        bass(at(i), root + up + into, step * len, i === 0 ? 1 : 0.85, theme.tone);
      }
    } else {
      // A drone: the root held under the bar, the kick breathing through it.
      bass(when, root, beat * 3.6, 0.9, theme.tone);
    }

    // ——— guitar, pads, the arpeggio.
    if (name === 'verse' || name === 'chorus' || name === 'solo') {
      const strum = STRUMS[theme.strum] ?? STRUMS.chicka;
      const stab = [bed + c.root, bed + c.root + 7, bed + c.root + 12, bed + c.root + 12 + c.notes[1]];
      for (let i = 0; i < steps; i++) {
        const hit = strum[i];
        if (!hit || (last && i >= 12)) continue;
        guitar(at(i), stab, step * (hit === 2 ? 1.5 : 0.5), hit, level * (loud ? 1 : 0.85));
      }
    }
    if (name === 'chorus' || name === 'break' || (name === 'verse' && theme.drums === 'half')) {
      pad(when, chordNotes, beat * 4 * 0.95, name === 'break' ? 1.2 : 1);
    }
    if (name !== 'verse' || theme.drums === 'half') {
      // Up the chord and round again, two octaves, on the sixteenths; quieter in the intro, building.
      const tones = [...c.notes, ...c.notes.map((n) => n + 12)];
      const arpLevel = name === 'intro' ? 0.35 + of * 0.12 : name === 'break' ? 0.7 : 0.5;
      for (let i = 0; i < steps; i++) {
        if (name === 'break' && last && i % 2) continue;
        arp(at(i), bed + 24 + c.root + tones[i % tones.length], step, arpLevel * level);
      }
    }

    // ——— the hook.
    if (name === 'verse') {
      // The hook down an octave, on short blips: the shape of it, before the chorus says it out loud.
      for (const [s, n, len] of notesOf) lead(at(s), theme.key + 12 + n, Math.min(step * len, step * 1.5), 'chip', level * 0.55);
    } else if (name === 'chorus') {
      const lastNote = notesOf[notesOf.length - 1];
      for (const [s, n, len] of notesOf) {
        const note = theme.key + 24 + n;
        const cut = last && lastNote && s === lastNote[0] && len > 4;
        const hold = cut ? step * 4 : step * len;
        lead(at(s), note, hold, theme.lead, level);
        if (theme.double) lead(at(s) + 0.004, note - 12, hold, theme.double, level * 0.5);
        else lead(at(s) + 0.004, theme.key + 24 + thirdOver(theme, n) - 12, hold, theme.lead, level * 0.35);
        if (time >= 1 && theme.lead !== 'glass') lead(at(s) + 0.008, note + 12, hold, 'pulse', level * 0.25);
        // The end of the chorus: what's left of the last note glitched.
        if (cut) stutter(at(s + 4), note, step * (len - 4), level * 0.7);
      }
    } else if (name === 'solo') {
      // A solo: up and down the mode, a different shape every bar, the long notes on the chord, a stutter now and then.
      const mode = MODES[theme.mode] ?? MODES.major;
      const scale = [...mode, ...mode.map((n) => n + 12), 24];
      let seed = (bar * 7919 + theme.key * 31) % 233280;
      const rand = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      let degree = 6 + Math.floor(rand() * 4);
      for (let i = 0; i < steps;) {
        const len = last && i >= 12 ? steps - i : rand() < 0.2 ? 4 : rand() < 0.6 ? 2 : 1;
        degree = Math.max(0, Math.min(scale.length - 1, degree + (rand() < 0.5 ? -1 : 1) * (rand() < 0.3 ? 2 : 1)));
        const n = len >= 4 ? c.root + c.notes[Math.floor(rand() * c.notes.length)] + 12 : scale[degree];
        const note = theme.key + 24 + n;
        if (len >= 4 && rand() < 0.35) stutter(at(i), note, step * len, level * 0.85);
        else lead(at(i), note, step * len, theme.lead === 'glass' ? 'glass' : 'chip', level * 0.95);
        i += len;
      }
    }
  }

  return {
    /**
     * Plays `theme` at `tempo` from now, until stopped, with the downbeat
     * `beat0` beats ago (so it can come back in step with a clock that kept
     * running). The first bar it plays is the next one that starts.
     */
    start(theme, tempo, beat0 = 0) {
      this.stop();
      fresh(tempo);
      const beat = 60 / tempo, barLength = beat * 4;
      const t0 = beat0 > 0 ? ctx.currentTime - beat0 * beat : ctx.currentTime + 0.12;
      const firstBar = beat0 > 0 ? Math.max(0, Math.ceil((beat0 * beat + 0.12) / barLength)) : 0;
      const state = { theme, tempo, t0, bar: firstBar, out: target };
      // Bars are scheduled well ahead of the clock, so the page can stall for seconds and the score
      // plays on regardless. A bar whose start has already gone is skipped, not crammed in late.
      const fill = () => {
        const now = ctx.currentTime;
        const behind = Math.floor((now - t0) / barLength) + 1;
        if (state.bar < behind) state.bar = behind;
        while (t0 + state.bar * barLength < now + LOOKAHEAD) {
          try { playBar(theme, tempo, state.bar, t0 + state.bar * barLength); } catch (e) { console.warn('music: bar', state.bar, e); }
          state.bar++;
        }
      };
      fill();
      state.timer = setInterval(fill, 250);
      playing = state;
    },

    stop() {
      if (!playing) return;
      clearInterval(playing.timer);
      const gain = playing.out;
      gain.gain.setTargetAtTime(0, ctx.currentTime, 0.08);
      setTimeout(() => gain.disconnect(), 1500);
      playing = null;
    },

    get playing() { return Boolean(playing); },

    /** Which theme is playing, if any. */
    get theme() { return playing?.theme ?? null; },

    /** How many beats from the downbeat the score is, at the audio clock's `now`; null if it isn't playing. */
    beatAt(now = ctx.currentTime) {
      return playing ? ((now - playing.t0) * playing.tempo) / 60 : null;
    },

    /** `bars` bars of `theme` scheduled at once from now: for rendering offline (an OfflineAudioContext). */
    sketch(theme, tempo, bars, from = 0) {
      fresh(tempo);
      const bar = (60 / tempo) * 4;
      for (let i = 0; i < bars; i++) playBar(theme, tempo, from + i, ctx.currentTime + 0.05 + i * bar);
    },
  };
}
