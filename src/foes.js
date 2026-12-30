import { CAST } from './models/cast/index.js';
import { isBaked, ready } from './models/library.js';
import { createFoeMeshes } from 'madness-classics/venue/foemesh';

/**
 * Who is in the way: the scene, in 2010 — the hipsters, the scene kids, the
 * bloggers and the photographers, the laptop DJs and the nu-ravers, the
 * baristas and the fixie riders, the performance artists — and what lives in
 * the castles: bats in the crystal caves, a troll under the bridge, a wizard
 * in the tower and a dragon under all of it. Each has how it gets about —
 * `walk` (pushed over the floor as Rock is, and after him when he comes
 * near), `crawl` (round a set loop on the floor) or `fly` (round a set loop
 * above everyone's heads, over gaps and all, on a wire if need be) — and how
 * it takes being rolled over:
 *
 *   `toughness`  the speed (tiles a second) Rock has to hit it at to smash it
 *                in one go. Slower and it only gets knocked about: it takes
 *                that much of its `hp` and Rock takes some of its `power`.
 *   `power`      how much it hurts to bounce off it.
 *   `hype`       what smashing it is worth.
 *   `hp`         (a boss) how much it takes in all.
 *   `tactic`     (a boss) what it does besides come at Rock: `lunge` (every
 *                so often a sudden rush), `tempo` (it moves on the beat:
 *                still, then a surge) or `stomp` (it stops, stamps, and the
 *                floor throws Rock back).
 *
 * How each one looks is its model (models/cast/): sculpted in code, baked in
 * the background as the page loads.
 */

export const FOES = Object.freeze({
  // Everywhere: the scene, and the people who work the shows.
  hipster: { name: 'Hipster', blurb: 'Liked this venue before it was a castle. Liked the castle before it was crystal. Likes you ironically.', move: 'walk', toughness: 4, power: 3, hype: 40, radius: 0.37, speed: 3.0, shout: 'I WAS HERE FIRST!' },
  scenekid: { name: 'Scene Kid', blurb: 'The fringe is over one eye, so it sees you coming with the other.', move: 'walk', toughness: 3, power: 3, hype: 40, radius: 0.32, speed: 4.6, shout: 'RAWR!' },
  critic: { name: 'Music Blogger', blurb: 'Has given the show a 6.8. Has not heard it. Will update the post.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.36, speed: 3.2, shout: 'DERIVATIVE!' },
  influencer: { name: 'Early Adopter', blurb: 'Got the photo app in October. Has put a filter on everything since. You are next.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.34, speed: 3.6, flash: true },
  paparazzo: { name: 'Party Photographer', blurb: 'Flash on, every night, for the blog. You will be on the blog with your eyes shut.', move: 'walk', toughness: 4, power: 4, hype: 50, radius: 0.37, speed: 3.4, flash: true },
  fan: { name: 'Superfan', blurb: 'Has the triangle tattoo, the triangle shirt, the triangle earrings. Has made you a triangle.', move: 'walk', toughness: 4, power: 3, hype: 50, radius: 0.34, speed: 4.4, shout: 'SIGN MY TRIANGLE!' },
  dj: { name: 'Laptop DJ', blurb: 'Pressing play since nine. Has put both hands in the air for every drop.', move: 'walk', toughness: 5, power: 5, hype: 70, radius: 0.38, speed: 2.8, shout: 'HERE COMES THE DROP!' },
  raver: { name: 'Nu-Raver', blurb: 'Glow sticks, a whistle, neon all over. A year late for this, a year early for the next thing.', move: 'walk', toughness: 4, power: 3, hype: 50, radius: 0.34, speed: 4.8, shout: 'WOOO!' },
  barista: { name: 'Barista', blurb: 'Has drawn a leaf in your latte and a line in the sand.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.36, speed: 3.4, shout: 'IT\'S A CORTADO!' },
  zinekid: { name: 'Zine Kid', blurb: 'Issue four is all about you. It is not a good issue.', move: 'walk', toughness: 3, power: 3, hype: 40, radius: 0.33, speed: 4.2 },
  tapetrader: { name: 'Cassette Revivalist', blurb: 'Only puts things out on tape now. Has thirty copies of the tape. Has sold two.', move: 'walk', toughness: 4, power: 3, hype: 50, radius: 0.35, speed: 3.6 },
  emo: { name: 'Emo Kid', blurb: 'Liked the old stuff better. Has come to tell you, at length, with feeling.', move: 'walk', toughness: 3, power: 3, hype: 40, radius: 0.33, speed: 3.8 },
  goth: { name: 'Witch-House Goth', blurb: 'Spells her band name in triangles. Spells your name in a hex.', move: 'walk', toughness: 5, power: 5, hype: 70, radius: 0.36, speed: 3.0 },
  clubber: { name: 'Electroclash Holdout', blurb: 'Harness, no shirt, sunglasses at night. Still waiting for 2003 to come back round.', move: 'walk', toughness: 6, power: 6, hype: 80, radius: 0.4, speed: 3.2 },
  poser: { name: 'Poser', blurb: 'Bought the band\'s shirt at the merch table tonight. Is wearing it to the show tonight.', move: 'walk', toughness: 3, power: 2, hype: 40, radius: 0.34, speed: 3.6 },
  promoter: { name: 'Blog-House Promoter', blurb: 'Has you down as the next big thing. Has everybody down as the next big thing.', move: 'walk', toughness: 5, power: 5, hype: 80, radius: 0.37, speed: 3.0, shout: 'LET\'S DO LUNCH!' },
  skater: { name: 'Skater', blurb: 'A board, a tote bag and nowhere to be. Will be there fast.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.36, speed: 5.0 },
  bikeman: { name: 'Fixie Rider', blurb: 'No brakes. Proud of it. Can\'t stop now and won\'t.', move: 'walk', toughness: 5, power: 6, hype: 80, radius: 0.42, speed: 5.4, shout: 'NO BRAKES!' },
  bikewoman: { name: 'Bike Messenger', blurb: 'A bag of envelopes for the gallery and a bell she has never once rung.', move: 'walk', toughness: 5, power: 6, hype: 80, radius: 0.42, speed: 5.2 },
  motherstroller: { name: 'Hip Mom with a Stroller', blurb: 'The stroller cost more than the tour van. The baby is in a band shirt.', move: 'walk', toughness: 6, power: 6, hype: 80, radius: 0.46, speed: 3.0 },
  neighbor: { name: 'Downstairs Neighbor', blurb: 'Lives under the loft. Has banged on the ceiling with a broom since the first song.', move: 'walk', toughness: 6, power: 6, hype: 90, radius: 0.38, speed: 3.4, shout: 'IT\'S A SCHOOL NIGHT!' },
  security: { name: 'Security', blurb: 'A hi-vis vest over a flannel shirt. Takes the castle very seriously.', move: 'walk', toughness: 9, power: 9, hype: 140, radius: 0.49, speed: 2.8 },
  bouncer: { name: 'Doorman', blurb: 'Your name is not on the list. It is a castle. There is a drawbridge.', move: 'walk', toughness: 10, power: 11, hype: 160, radius: 0.51, speed: 2.6 },
  cop: { name: 'Bike Cop', blurb: 'Following the ride on foot. Is not keeping up. Is still trying.', move: 'walk', toughness: 6, power: 6, hype: 80, radius: 0.37, speed: 3.4, shout: 'SINGLE FILE!' },
  drone: { name: 'Toy Helicopter', blurb: 'Somebody got it for a birthday. It has a camera on it. It is 2010: it is a toy.', move: 'fly', toughness: 5, power: 5, hype: 80, radius: 0.39, speed: 2.4 },
  pigeon: { name: 'City Pigeon', blurb: 'Has eaten more artisanal toast than you have. Wants the crust off yours.', move: 'fly', toughness: 2, power: 2, hype: 30, radius: 0.3, speed: 3.2, shout: 'COO!' },
  // The crystal caves.
  bat: { name: 'Cave Bat', blurb: 'Lives in the crystal caves. Sees by echo. The bass is very confusing for it.', move: 'fly', toughness: 2, power: 3, hype: 40, radius: 0.3, speed: 3.6 },
  // The synth factory.
  robot: { name: 'Synth Robot', blurb: 'Somebody built it out of old keyboards in a loft. Plays one note. Plays it at you.', move: 'walk', toughness: 7, power: 7, hype: 100, radius: 0.43, speed: 2.6 },
  tinbot: { name: 'Wind-Up Robot', blurb: 'An art project. Runs on batteries and spite.', move: 'walk', toughness: 6, power: 6, hype: 90, radius: 0.4, speed: 2.8 },
  // The gallery.
  mime: { name: 'Performance Artist', blurb: 'Is doing a piece about obstruction. You are in it.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.34, speed: 3.4 },
  artist: { name: 'Painter', blurb: 'Has been at the same canvas since the opening. You would make a good brushstroke.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.36, speed: 3.2 },
  poet: { name: 'Slam Poet', blurb: 'Has a piece about the castle. It is eleven minutes long. You are in the second verse.', move: 'walk', toughness: 4, power: 4, hype: 60, radius: 0.35, speed: 3.4, shout: 'SNAP FOR ME!' },
  // The ones in charge.
  troll: { name: 'The Cave Troll', blurb: 'Lives under the crystal bridge. Charges a toll. The toll is you. Stamps, and the cave throws you back.', move: 'walk', toughness: 9, power: 9, hype: 600, radius: 0.85, speed: 1.6, boss: true, hp: 50, tactic: 'stomp' },
  wizard: { name: 'The Wizard of the Tower', blurb: 'Two thousand years old, a staff with a crystal on top, and an opinion about your band. Comes at you on the beat.', move: 'walk', toughness: 9, power: 10, hype: 800, radius: 0.9, speed: 1.7, boss: true, hp: 58, tactic: 'tempo' },
  dragon: { name: 'The Red Dragon', blurb: 'Asleep under the castle since before there was a castle. The bass woke it. It lunges.', move: 'walk', toughness: 10, power: 12, hype: 1500, radius: 1.05, speed: 1.8, boss: true, hp: 70, tactic: 'lunge' },
});

export { BOARD_DETAIL, FLIGHT, KNOCKED_OUT, STRIKE } from 'madness-classics/venue/foemesh';

/** A foe to look at: the engine's mesh, with this tour's roster and cast. */
export const { createFoeMesh } = createFoeMeshes({ foes: FOES, cast: CAST, isBaked, ready });
