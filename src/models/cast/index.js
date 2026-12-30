import artist from 'madness-classics/characters/artist';
import barista from 'madness-classics/characters/barista';
import bat from 'madness-classics/characters/bat';
import bikeman from 'madness-classics/characters/bikeman';
import bikewoman from 'madness-classics/characters/bikewoman';
import bouncer from 'madness-classics/characters/bouncer';
import clubber from 'madness-classics/characters/clubber';
import cop from 'madness-classics/characters/cop';
import critic from 'madness-classics/characters/critic';
import dj from 'madness-classics/characters/dj';
import dragon from 'madness-classics/characters/dragon';
import drone from 'madness-classics/characters/drone';
import emo from 'madness-classics/characters/emo';
import fan from 'madness-classics/characters/fan';
import goth from 'madness-classics/characters/goth';
import hipster from 'madness-classics/characters/hipster';
import influencer from 'madness-classics/characters/influencer';
import mime from 'madness-classics/characters/mime';
import motherstroller from 'madness-classics/characters/motherstroller';
import neighbor from 'madness-classics/characters/neighbor';
import paparazzo from 'madness-classics/characters/paparazzo';
import pigeon from 'madness-classics/characters/pigeon';
import poet from 'madness-classics/characters/poet';
import poser from 'madness-classics/characters/poser';
import promoter from 'madness-classics/characters/promoter';
import raver from 'madness-classics/characters/raver';
import robot from 'madness-classics/characters/robot';
import scenekid from 'madness-classics/characters/scenekid';
import security from 'madness-classics/characters/security';
import skater from 'madness-classics/characters/skater';
import tapetrader from 'madness-classics/characters/tapetrader';
import tinbot from 'madness-classics/characters/tinbot';
import troll from 'madness-classics/characters/troll';
import wizard from 'madness-classics/characters/wizard';
import zinekid from 'madness-classics/characters/zinekid';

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
