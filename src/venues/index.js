import { loft, LOFT } from './loft.js';
import { records, RECORDS } from './records.js';
import { kaves, KAVES } from './kaves.js';
import { synths, SYNTHS } from './synths.js';
import { thrift, THRIFT } from './thrift.js';
import { rooftop, ROOFTOP } from './rooftop.js';
import { gallery, GALLERY } from './gallery.js';
import { mass, MASS } from './mass.js';
import { ltrain, LTRAIN } from './ltrain.js';
import { kastle, KASTLE } from './kastle.js';

/**
 * The nights of the Krystal Kastles tour, in order, from a loft party to
 * Krystal's own kastle: each dug with the engine's digger a piece at a
 * time, with the people, hazards and crystal balls put into the pieces by
 * where they are in them. `STOPS` are their looks, for the moods; `VENUES`
 * build them.
 */
export const STOPS = [LOFT, RECORDS, KAVES, SYNTHS, THRIFT, ROOFTOP, GALLERY, MASS, LTRAIN, KASTLE];
export const VENUES = [loft, records, kaves, synths, thrift, rooftop, gallery, mass, ltrain, kastle];

export function loadVenue(index) {
  // The rig's lights on posts stood where nothing walks or rolls into them.
  return VENUES[index]().settleRig();
}
