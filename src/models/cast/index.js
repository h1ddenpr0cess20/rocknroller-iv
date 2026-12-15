import artist from 'madness-engine/characters/artist';
import barista from 'madness-engine/characters/barista';
import bat from 'madness-engine/characters/bat';
import bikeman from 'madness-engine/characters/bikeman';
import bikewoman from 'madness-engine/characters/bikewoman';
import bouncer from 'madness-engine/characters/bouncer';
import clubber from 'madness-engine/characters/clubber';
import cop from 'madness-engine/characters/cop';
import critic from 'madness-engine/characters/critic';
import dj from 'madness-engine/characters/dj';
import dragon from 'madness-engine/characters/dragon';
import drone from 'madness-engine/characters/drone';
import emo from 'madness-engine/characters/emo';
import fan from 'madness-engine/characters/fan';
import goth from 'madness-engine/characters/goth';
import hipster from 'madness-engine/characters/hipster';
import influencer from 'madness-engine/characters/influencer';
import mime from 'madness-engine/characters/mime';
import motherstroller from 'madness-engine/characters/motherstroller';
import neighbor from 'madness-engine/characters/neighbor';
import paparazzo from 'madness-engine/characters/paparazzo';
import pigeon from 'madness-engine/characters/pigeon';
import poet from 'madness-engine/characters/poet';
import poser from 'madness-engine/characters/poser';
import promoter from 'madness-engine/characters/promoter';
import raver from 'madness-engine/characters/raver';
import robot from 'madness-engine/characters/robot';
import scenekid from 'madness-engine/characters/scenekid';
import security from 'madness-engine/characters/security';
import skater from 'madness-engine/characters/skater';
import tapetrader from 'madness-engine/characters/tapetrader';
import tinbot from 'madness-engine/characters/tinbot';
import troll from 'madness-engine/characters/troll';
import wizard from 'madness-engine/characters/wizard';
import zinekid from 'madness-engine/characters/zinekid';

/**
 * Everyone sculpted, by name (see foes.js for who they are): all of them the
 * engine's. The troll and the wizard are bosses here, so they stand taller
 * than the engine has them; the dragon is sculpted at its full size already.
 */
export const CAST = {
  artist, barista, bat, bikeman, bikewoman, bouncer, clubber, cop, critic, dj, dragon, drone, emo, fan, goth, hipster,
  influencer, mime, motherstroller, neighbor, paparazzo, pigeon, poet, poser, promoter, raver, robot, scenekid,
  security, skater, tapetrader, tinbot,
  troll: { ...troll, scale: 2.6 },
  wizard: { ...wizard, scale: 2.5 },
  zinekid,
};
