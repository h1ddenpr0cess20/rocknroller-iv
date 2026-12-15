/**
 * What Rock says. Not much, and flatly: he is several tons of stone cut to
 * a jewel, it is 2010, and everybody at these parties has a band. A line is
 * picked for what just happened; the people have a line of their own, said
 * the first time one is smashed.
 *
 * At some stops he picks up the mood of the place (`look.voice`): at the
 * parties he goes a bit ironic (`ironic`), down in the crystal caves
 * everything glows and so, apparently, does he (`glowing`), and in the
 * kastle at the end he is, for a rock, a little starstruck (`starstruck`).
 */

export const QUIPS = Object.freeze({
  smash: ['Noted.', 'Excuse me.', 'They\'ll be fine.', 'Was that someone?', 'Mm.', 'Rolling through.', 'Sorry. No I\'m not.', 'That was their whole aesthetic.', 'Pardon the jewel.'],
  crit: ['That was a lot of person.', 'Rock accepts the applause.', 'Oops. Anyway.', 'Cut. Polished. Gone.', 'They\'ll blog about it.'],
  bonk: ['Ow. For a rock, I felt that.', 'Firm.', 'I need a run-up.', 'Skinny jeans. Dense person.'],
  tap: ['That\'s just bumping into someone.', 'Speed, Rock. Speed.', 'Walking into people. Like at a show.'],
  fell: ['Gravity was big in 2010 too.', 'Down. As is tradition.', 'I\'m a rock. This is what I do.', 'Stage dive. No crowd.'],
  zapped: ['I did not need that.', 'Mm. Tingly.', 'Somebody patched the synth wrong.'],
  crushed: ['That came down. I was under it.', 'Flattened. By the decor. Rude.'],
  burnt: ['Warm.', 'That was pyro. Somebody\'s showing off.', 'Fog machine. On fire. Bold.'],
  scalded: ['Steam. I\'ve been steamed.', 'Like a pour-over.'],
  thud: ['Hard landing.', 'Ouch. Floor.'],
  tape: ['Gaffer tape fixes everything.', 'Patched.', 'Tape. Every facet.'],
  lighter: ['A lighter. In case of me.', 'Somebody will hold this up. For me. Later.'],
  pass: ['A backstage pass. I\'m on the list.', 'Plus one. The one is me.'],
  locked: ['Guest list only. I\'m not on it yet.', 'It\'s shut. I need the pass.'],
  sturdy: ['It\'s holding. I need more speed.', 'That wall is real. For now.'],
  broke: ['It was a wall. Was.', 'There was a room behind that.', 'I\'ll pay for that. I won\'t.', 'Shortcut.'],
  globe: ['A crystal ball. It knows things.', 'Krystal\'s. She\'ll want it back.', 'It\'s round. I like it.', 'I see... more rolling.'],
  encore: ['...Fine. One more.', 'They want an encore. Do I have a choice?', 'Back up. I\'m a professional.'],
  combo: ['Now we\'re rolling.', 'That\'s a lot of people at once.', 'Combo. Is that what this is.'],
  clear: ['That was a show.', 'Next night.', 'Thank you, and good night.', 'Somebody will have photos.'],
  tour: ['That\'s the tour. I\'d like to sleep.', 'The kastle. Done. I\'m going home to be a rock.'],
  shattered: ['I\'ve been better.', 'In pieces. As expected.', 'Well. That\'s that.', 'Glitter. I\'m glitter now.'],
  ready: ['Okay.', 'Let\'s go.', 'Where\'s the venue?', 'Rolling.', 'Is that a cowbell? It\'s always a cowbell.'],
});

/** The parties: Rock, ironically. */
export const IRONIC = Object.freeze({
  smash: ['You probably haven\'t heard of me.', 'I was into that before it was cool.', 'So over it. Over you.', 'Ironic smash. Totally.'],
  crit: ['That was on vinyl. Now it\'s on the floor.', 'Very lo-fi of you.'],
  bonk: ['Ow. That was a real mustache.', 'Firmer than it looked. Unlike the band.'],
  tap: ['Sorry. Is this the guest list?', 'Excuse me. Is this the line?'],
  fell: ['Down. Very underground.', 'Off the edge. Authentic.'],
  tape: ['Tape. Distressed. Like the jeans.'],
  pass: ['On the list. Obviously.'],
  locked: ['Not on the list. Yet. Ugh.'],
  globe: ['A crystal ball. Vintage.', 'It says I\'ll be famous. Ironically.'],
  clear: ['That was a scene.', 'I\'ll say I was there before it was big.'],
  ready: ['It\'s a loft. Of course it\'s a loft.', 'Right. Where\'s the party.'],
});

/** Down in the crystal caves: everything glows. */
export const GLOWING = Object.freeze({
  smash: ['Under black light. They glowed. Then flew.', 'Geode. Opened.', 'I am also a crystal. A heavy one.'],
  crit: ['Shattered. Like a geode. Them, not me.', 'Facet to face.'],
  bonk: ['Ow. Quartz.', 'Crystal on person. Crystal wins.'],
  tap: ['Slipped. On a crystal. A rock.', 'Glowing. Not going.'],
  fell: ['That was a hole in the cave.', 'Down. Into the sparkle.'],
  crushed: ['Stalactite. Of course.', 'The ceiling joined in.'],
  tape: ['Tape. It glows now too.'],
  globe: ['A crystal ball. Down here. With the other crystals.', 'It\'s glowing. We match.'],
  clear: ['Out of the cave. Still glowing.', 'I can see my facets.'],
  ready: ['It\'s dark. Then it isn\'t.', 'Smells like amethyst.'],
});

/** The kastle at the end: for a rock, a little starstruck. */
export const STARSTRUCK = Object.freeze({
  smash: ['Sorry. Is that Krystal?', 'Don\'t look. She\'s looking.', 'Out of the way. She\'s on at ten.'],
  crit: ['Bigger than you. Still nervous.', 'That one had wings. Had.'],
  bonk: ['Something\'s up there.', 'Ow. Was that a scale?'],
  tap: ['Not now. She\'s here.', 'Out of the way. I\'m on the list.'],
  fell: ['Down. In the kastle. Great.', 'I didn\'t like that.'],
  burnt: ['Fire. From a dragon. At a gig.', 'Warm. Too warm.'],
  locked: ['Locked out. Of the kastle.'],
  globe: ['Her crystal ball. She\'ll know I touched it.', 'It\'s glowing. It\'s fine. It\'s fine.'],
  clear: ['Did she see me? Did she?', 'Krystal Kastle. Played it.'],
  ready: ['Who\'s on before us?', 'It\'s all crystal. Even the stairs.'],
});

const VOICES = { ironic: IRONIC, glowing: GLOWING, starstruck: STARSTRUCK };

/** A line for `kind`, in `voice` where it has one, picked by `random` (a function giving 0 to 1). */
export function say(kind, voice = null, random = Math.random) {
  const lines = VOICES[voice]?.[kind] ?? QUIPS[kind];
  if (!lines?.length) return '';
  return lines[Math.floor(random() * lines.length) % lines.length];
}
