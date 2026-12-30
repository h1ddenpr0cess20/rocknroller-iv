import { FACING, PROPS } from 'madness-classics/scenery/gear/decor';
import { BUMPERS, DROPS } from 'madness-classics/scenery/gear/travel';
import './crystalwall.js';
import { iceblocks } from './iceblocks.js';
import * as KASTLE from './kastle.js';

/**
 * The Krystal Kastles tour's own scenery, put in with the engine's: Krystal's
 * ball, the crystal growing through the floors, the decks and the crates and
 * the bicycles, the engine's ice blocks stacked (built by name wherever a
 * venue stands one); what comes down on the beat and what to bounce off; and
 * the crystal walls (`crystalwall.js`). Import this once, before a venue is
 * built or drawn.
 */
export const SIGHTS = { iceblocks, ...KASTLE.PROPS };
Object.assign(PROPS, SIGHTS);
for (const kind of KASTLE.FACING) FACING.add(kind);
Object.assign(DROPS, KASTLE.DROPS);
Object.assign(BUMPERS, KASTLE.BUMPERS);
