import { JEWELS } from 'madness-engine/heroes/rock-jewel';

/**
 * Rock's colors. He starts cut from amethyst; every three of Krystal's
 * crystal balls found on the tour, in all, cut the next jewel loose, and he
 * can be set in any of those he has from the Jewel Case on the title. Ten
 * nights, three balls a night: the last, clear krystal, is for finding
 * every one.
 *
 * A ball counts once: the most found at each stop (the save's `globes`) is
 * what is added up, so playing a stop again finds no more than it had.
 */

/** Crystal balls found for each jewel past the first. */
export const PER_JEWEL = 3;

/** In the order they come loose; `hex` for those the engine's table doesn't have. */
export const UNLOCKS = [
  { id: 'amethyst', name: 'Amethyst' },
  { id: 'sapphire', name: 'Sapphire' },
  { id: 'ruby', name: 'Ruby' },
  { id: 'emerald', name: 'Emerald' },
  { id: 'aquamarine', name: 'Aquamarine' },
  { id: 'tourmaline', name: 'Tourmaline' },
  { id: 'topaz', name: 'Topaz' },
  { id: 'peridot', name: 'Peridot' },
  { id: 'garnet', name: 'Garnet' },
  { id: 'amber', name: 'Amber' },
  { id: 'krystal', name: 'Krystal', hex: '#e8ecff' },
].map((j, i) => ({ ...j, hex: j.hex ?? JEWELS[j.id], need: i * PER_JEWEL }));

export const FIRST = UNLOCKS[0].id;

/** Crystal balls found in all, from a save's `venues`. */
export const found = (venues = {}) => Object.values(venues).reduce((s, v) => s + (v?.globes ?? 0), 0);

/** The jewels `n` balls have cut loose, in order. */
export const unlocked = (n) => UNLOCKS.filter((j) => n >= j.need);

/** Whether `id` is open with `n` balls found. */
export const isOpen = (id, n) => unlocked(n).some((j) => j.id === id);

/** The jewel by id (the first, for one that isn't known). */
export const jewelOf = (id) => UNLOCKS.find((j) => j.id === id) ?? UNLOCKS[0];

/** The next one to come loose after `n` balls, or null once they all have. */
export const nextJewel = (n) => UNLOCKS.find((j) => n < j.need) ?? null;

/** The jewels found between `before` and `after` balls: those to announce. */
export const newlyOpen = (before, after) => UNLOCKS.filter((j) => before < j.need && after >= j.need);
