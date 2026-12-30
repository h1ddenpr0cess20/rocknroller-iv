import { GRADES } from 'madness-classics/moods/grades';
import { paintRoom } from 'madness-classics/textures/rooms/venue';
import { paintSky } from 'madness-classics/textures/skies/skyline';
import { STOPS } from './venues/index.js';

/**
 * Each stop's mood, in the order of the tour (`venues/index.js`): its
 * light, its sky and reflections, the film it is shot on, its weather and
 * its song, made from the stop's look the way the engine's moods are
 * (`stage.setMood` dresses a stage in one).
 *
 * The film is one of the engine's grades or one of the tour's own: the
 * blown-out flash of a party photo from 2010 (`flash`), the ultraviolet
 * of a cave full of crystals under black light (`blacklight`), and the
 * strobe-white, magenta-shadowed glare of the kastle (`strobe`).
 */

const vignette = (k = 0.5) => `radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,${k}) 100%)`;

export const FILMS = {
  flash: { grade: 'flash', filter: 'saturate(1.25) contrast(1.12) brightness(1.06)', grain: 0.05, vignette: vignette(0.62), ui: null },
  blacklight: { grade: 'blacklight', filter: 'saturate(1.4) contrast(1.1) brightness(1.02) hue-rotate(8deg)', grain: 0.03, vignette: vignette(0.7), ui: null },
  strobe: { grade: 'strobe', filter: 'saturate(1.3) contrast(1.16) brightness(1.03) hue-rotate(-8deg)', grain: 0.06, vignette: vignette(0.66), ui: null },
};

/** The mood of a stop, from its look and palette. */
export function moodOf({ name, look, palette, tempo }) {
  const [sky, ground, intensity] = look.hemi;
  const mood = {
    name,
    game: 'rocknroller-iv',
    light: {
      hemisphere: { sky, ground, intensity },
      key: { color: look.key, intensity: look.keyK },
      lantern: { color: look.lantern, intensity: 1.1, distance: 22, decay: 0.9, height: 7 },
    },
    sky: { sky: look.skyColors, stars: look.stars, skyline: look.skyline, horizon: look.horizon },
    room: { colors: look.reflect, ceiling: look.ceiling },
    film: FILMS[look.grade] ?? GRADES[look.grade] ?? { grade: null, filter: null, grain: null, vignette: vignette(), ui: null },
    weather: look.weather ?? null,
    music: { band: 'music/band', theme: look.theme, tempo },
    palette,
    look,
  };
  mood.paintSky = (options) => paintSky({ ...mood.sky, ...options });
  mood.paintRoom = (options) => paintRoom({ ...mood.room, ...options });
  return mood;
}

export const MOODS = STOPS.map(moodOf);
