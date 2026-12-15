# Rock 'n' Roller IV: Krystal Kastles

It is 2010. Rock, the boulder, has been cut to a jewel, and the scene has
booked him for ten nights: a loft party, a record shop, the crystal caves under
the city, a synth factory, a thrift warehouse, a rooftop party, a gallery
opening, Critical Mass and the last L train, and then the last show of the
tour, in Krystal's own kastle. Every night the stage door is on the far side
of the venue, and between it and Rock are hipsters, scene kids, music critics,
laptop DJs, baristas, influencers, a downstairs neighbor with a broom and, now
and then, something much bigger. Run into them fast enough to smash them.

The crystal walls glow and grow spires. Glitter falls instead of snow.
Krystal's crystal balls are hidden three to a night, and every three you find
cut Rock a new jewel to roll in. The score is dance punk and glitchy chip
synths, played live.

The fourth [Rock 'n' Roller](https://github.com/h1ddenpr0cess20/rocknroller),
built on the
[Madness Engine](https://github.com/h1ddenpr0cess20/madness-engine) (the
renderer, physics, camera, stage and sound), with the nights, cast, props,
music and look all its own.

![The title screen](docs/screenshots/title.jpg)

![Krystal Kastle: her crystal ball on its table, and the Red Dragon](docs/screenshots/10-kastle.jpg)

## Run

```sh
git clone https://github.com/h1ddenpr0cess20/rocknroller-iv
cd rocknroller-iv
npm install
npm run dev               # → http://localhost:5173
```

It is a static page: no server, no keys. `npm run build` puts it in `dist/`,
which runs from any folder or path. It uses WebGPU where the browser has it and
WebGL2 otherwise. Node 22.12 or later.

## Play

| | |
|---|---|
| <kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> or <kbd>WASD</kbd> | Roll. The rooms run diagonally across the screen, so hold two at once. |
| <kbd>Space</kbd> or <kbd>Shift</kbd> | **Rev**: hold to charge. Harder push and a higher top speed, until it runs dry. |
| Hold the mouse or a finger | Roll toward the pointer. The further it is from Rock, the harder the push. On a touch screen there is a REV button. |
| <kbd>Q</kbd> <kbd>E</kbd>, or drag with the right mouse button | Turn the view. Dragging up and down tilts it. |
| Mouse wheel, or <kbd>+</kbd> <kbd>−</kbd> | Zoom. |
| Two fingers | Pinch to zoom, twist to turn, drag up or down to tilt. |
| <kbd>C</kbd> | Put the view back. |
| <kbd>Enter</kbd> / <kbd>Space</kbd> | Go, and carry on after a night. |
| <kbd>P</kbd> / <kbd>Esc</kbd> | A smoke break (pause). |
| <kbd>M</kbd> | Sound on or off. |

### With a controller

| | |
|---|---|
| Left stick or d-pad | Roll. |
| <kbd>A</kbd>, <kbd>X</kbd> or the right trigger | Rev. |
| Right stick | Turn the view and tilt it; press it to put the view back. |
| <kbd>LB</kbd> <kbd>RB</kbd> | Zoom. |
| <kbd>Start</kbd> | Pause. |
| In the menus | The stick or d-pad moves between the buttons, <kbd>A</kbd> presses one, <kbd>B</kbd> goes back (and out of the pause). Left and right on a slider move it. |

Any standard pad works; on a PlayStation pad, ✕ is A and ○ is B.

### Speed is everything

How hard Rock hits someone depends on how fast he was going, in tiles a
second. Everybody has a **toughness**, the speed it takes to smash them in one
go, and a **power**, how much it hurts to bounce off them.

| Speed | | What happens |
|---|---|---|
| 1.7 times what it takes (13 at the least) | **Flattened** | Gone, with double the hype. |
| At least their toughness | **Smash** | Gone, and it costs Rock nothing. |
| Over half their toughness | **Bonk** | You both bounce. It costs Rock some of their power, less the closer you were to a smash. |
| Under that | **Tap** | It hurts, all of their power, and they don't move. |

The furniture is fair game too: carts, benches, record crates, geodes, racks
of fixies, neon triangles and the smaller crystals all go over if Rock comes at
them fast enough (the bigger, the faster), for a little hype. Someone who isn't
smashed is still worn down, and a bouncer you can't hit hard enough can be hit
twice. The three bosses take a good deal more than that.

### Staying in one piece

- **Integrity** starts at 100. Knocks, live cables, things dropped on the beat, the floor going up, falls take it away; **gaffer tape** puts 25 back.
- At nothing, Rock shatters, unless he picked up a **lighter**: hold it up for an **encore**, and Rock gets back up on half.
- **Hype** is the score. Guitar **picks** are worth a little, a **crate of vinyl** full of them more; smashing people is worth more than that, and smashing them one after another builds a combo (up to ×5) that multiplies each one.

### Stars

Each night gives up to three:

1. **Make the show**: get to the stage door.
2. **Crowd-pleaser**: smash three in four of the people in the way.
3. **Souvenir hunter**: find all three of Krystal's **crystal balls**.

Your stars, best hype and best time for each night are kept in the browser's
local storage (`rocknroller4.v1`), and each night on the tour poster opens
when you finish the one before. The game plays the same with storage blocked.

### The Jewel Case

Rock starts out cut from **amethyst**. Every three crystal balls found, across
the whole tour, cut another jewel loose:

| Balls | Jewel |
|---|---|
| 0 | Amethyst |
| 3 | Sapphire |
| 6 | Ruby |
| 9 | Emerald |
| 12 | Aquamarine |
| 15 | Tourmaline |
| 18 | Topaz |
| 21 | Peridot |
| 24 | Garnet |
| 27 | Amber |
| 30 | Krystal (clear, for finding every one) |

A ball counts once: playing a night again finds no more than it had. The
review after a night says when a jewel has come loose, and the **Jewel Case**
on the title is where you choose which one Rock rolls in. The chips he sheds
when he takes a knock are the same stone.

![The Jewel Case](docs/screenshots/jewel-case.jpg)

### What is in the way

- **Guest list only**: a velvet rope or a barrier across the way on. Find the **backstage pass** somewhere on the same night to lift it.
- **Breakaways**: stud walls, curtains, panes of glass, partitions, shutters, a wall of crystal blocks, a fall of stone. Run at one fast enough and it gives way. Behind them are usually crystal balls.
- **Crystal walls**: everywhere, and only for looking at. They catch the light, glow in the dark and grow spires of crystal off their tops.
- **Drops**, coming down on the beat: crystal clusters, disco balls, crates of records, anvils in the synth factory. Wait for the moment they go up.
- **The floor goes up** on the beat: fog machines, solder sparks, steam off the pipes and the trains, fireworks.
- **Live cables** zap whatever rolls onto them: light strings down in a spill, the third rail, the test rooms at the synth factory.
- **Rides**: the tour van, a flatbed, a cable car over the chasm, a gondola on the river, the L train itself and a flying carpet across the crowd at the kastle. Get on while they wait.
- **Slick floors**: in the caves and on the platform, Rock can hardly push and hardly stop.
- **Belts** carry him: the sorting belts in the thrift warehouse, the crowd surging at Critical Mass. **Bumpers** (crystal shards, traffic cones, beach balls) throw him back.

## The tour

Ten nights, each laid out its own way, lit its own way, and played to its own
song.

| | Night | The way through |
|---|---|---|
| 1 | **The Loft Party** | Off the van, along the loading bay, into the yard with Krystal's first geode lit in the middle of it, up through the studios with the crates coming down from the mezzanine, across the roof garden to the guest list, and up to the fifth floor. Everything is taught here. |
| 2 | **The Record Shop** | An in-store at a record shop the size of a department store: past the listening booths, across the shop floor, up to the glow room under the one mirror ball on the tour, through the tape room and the dock, to the stage made of crates. |
| 3 | **Krystal Kaves** | Under the city, down through the crystal caves: the quartz ridge, the long slide, the cable car over the chasm, the slick crystal cave, and the stage over the underground lake, where **the Cave Troll** charges a toll. |
| 4 | **The Synth Factory** | An old mill where synths are built by hand: the soldering floor, a robot at every bench, the vault, the flatbed across the yard, the test rooms where the oscillators zap the floor, and the test chamber. |
| 5 | **The Thrift Warehouse** | Everything by the pound: the yard, the sorting belts with the bales coming down, the vintage aisle, the boiler room, the heap of what nobody wanted, and the staff room. |
| 6 | **The Rooftop Party** | Over the walk-ups: the roofs, the cable car over the gap, the gutter out to the water tower, the hotel's roof deck, the attic, and the party on the last roof. |
| 7 | **The Gallery Opening** | A crystal show on an island in the river: down the tower, along the river on the gondola, into the main room where **the Wizard of the Tower**, whose show it is, wants to know what you thought, and out through the sculpture garden. |
| 8 | **Critical Mass** | The last Friday of the month, every bike in the city on the avenue: the drum line, the route, the shed where the art bikes are built, and the bandstand where the ride ends. |
| 9 | **The Last L Train** | The last train to the end of the line: the platform under the crystal roof, down the cars, a party in the dining car, up on the roof in the tunnel, and off at the far end. |
| 10 | **Krystal Kastle** | Krystal's own kastle, its walls all crystal: the avenue to it, the concourse, down the stands under the disco balls, across the crowd on the flying carpet, and onto the stage, where her crystal ball stands lit on its table and **the Red Dragon**, woken by the bass, is waiting. |

| | |
|---|---|
| ![The Record Shop](docs/screenshots/2-records.jpg) | ![Krystal Kaves](docs/screenshots/3-kaves.jpg) |
| ![The Cave Troll](docs/screenshots/3-kaves-troll.jpg) | ![The Gallery Opening](docs/screenshots/7-gallery.jpg) |

## Krystal's crystal ball

The crystal balls are the engine's Krystal ball (`heroes/krystal`): clear glass
with a vision swirling inside it, in her own palette. The ones to find sit on a
little stand and turn; the showpiece at the end of the tour stands on her
velvet table, as big as a car (`src/scenery/kastle.js`). The geodes, disco
balls, crates, DJ decks, fixie racks and neon triangles are built there too.

## The crystal walls

The crystal walls (`src/scenery/crystalwall.js`) are painted as facets, a
seamless pattern of cut faces, each its own shade and tilt, and lit as a
crystal: a clear coat, iridescence, and a glow from inside in the night's
color (`look.crystal`) that shimmers with the music. A third of the wall tops
grow a cluster of crystal spires.

## The light and the weather

Each night is graded in its own light (`look.grade`): a party photo's flash,
the black light in the caves, a strobe's glare in the kastle. Its sky is
painted behind it, and on most nights glitter falls (`src/glitter.js`): cut
triangles, diamonds and sparkles in the night's colors, flashing as they turn.

The rig (the engine's `scenery/lightshow.rocknroller-iii`) keeps the beat of
the music: pars, spots, strobes, lasers, neon signs, chandeliers, festoons and
street lamps. Strobes and lightning never flash more than three times in any
second, and **Settings → Flashing lights** turns them, and the flashbulbs,
down to a glow.

## The music

Played live in Web Audio (`src/music/band.js`), with no audio files: dance
punk and chip-glitch indie, all of it this game's. Four-on-the-floor or a punk
beat, a fuzz or a bit-crushed bass pumping under the kick, cowbell, clap,
handfuls of open hats, choppy guitar stabs, an arpeggio through a bit crusher
with a dotted echo, and a lead that is a chip square, a saw, a pulse, a glass
bell or a vowel. Each night has its own song in its own key, built verse,
chorus, break, solo; the title has its own. The beat clock drives the hazards
and the lights.

## The cast

Sculpted in code (the engine's `characters/`, listed in `src/models/cast/`)
and baked in background workers while the page loads: hipsters, scene kids,
music critics, influencers, paparazzi, superfans, laptop DJs, ravers,
baristas, zine kids, cassette revivalists, emos, goths, electroclash
holdouts, posers, promoters, skaters, bike messengers, mothers with strollers,
the downstairs neighbor, security, bouncers, a beat cop, camera drones,
pigeons, cave bats, synth robots, tin robots, performance artists, painters
and slam poets. And three bosses, each fought differently: **the Cave Troll**,
who stamps so the floor throws Rock back; **the Wizard of the Tower**, who
moves only on the beat; and **the Red Dragon**, who lunges and then has to get
its breath back.

The page is a flyer for a warehouse party in 2010: black, photocopied, a
triangle for a logo, the type split magenta and cyan as if the print slipped.

## On the engine

The game runs on the
[Madness Engine](https://github.com/h1ddenpr0cess20/madness-engine), which
`npm install` fetches from GitHub. The renderer (WebGPU, or WebGL 2), the
physics, the controls, the arcade camera, the stage, the film, the sound, the
flying bits, the save slot and the sculpting kit are the engine's, and so are
Rock (`heroes/rock-jewel`), Krystal's ball (`heroes/krystal`), the rig, the
venue builder and digger, the textures and the cast. What is here is the game:
the nights, the rules, the crystal walls and props, the glitter, the score,
the jewel case, the HUD, and the game's own sounds. The game also lays every
floor tile square (`src/scenery.js`), so the floors run on from one tile to
the next.

## Develop

```sh
npm run dev       # the game, with hot reload
npm run build     # a static build in dist/
npm test          # node's test runner
npm run lint
```

The tests cover the rules (smashing, hype, integrity, the encore, stars,
storage, the jewel unlocks), the light rig and the strobe limit, the music
(every song whole bars and playable), the physics and camera, and every
night: each one has to be finished start to finish, with all three crystal
balls, by an autopilot (`test/helpers/autopilot.js`) that plans a route, waits
out the drops and the floor going up, takes a run-up at the breakaways,
fetches the backstage passes and duels the bosses. Every pickup has to be
somewhere Rock can reach and out of the hazards; every sign has to hang on a
wall the width of it; every prop has to be built, fit its footprint and face
open floor; everyone in the way has to be sculpted.

Other things in the box:

```sh
node scripts/map.js 4            # a night as text (they count from 1); --overlaps shows two pieces dug over each other
node scripts/drive.js 4          # put the autopilot through a night and say how it went
node scripts/bake.js             # bake every model and say what came out
```

`models.html` is a turntable for the cast (`?m=troll,wizard,dragon`, and
`&clip=attack&time=0&t=0.4` for a still of a moment in a clip), `props.html`
one for the props (`?p=krystalball`), and in the browser console
`rocknroller.debug.venue(i)` jumps to a night and `teleport(x, z)` puts Rock
somewhere on it.

## Credits

Rock is [Rock](https://github.com/h1ddenpr0cess20/rock)'s boulder. The engine
is the [Madness Engine](https://github.com/h1ddenpr0cess20/madness-engine),
which grew out of [Rock 'n' Roller](https://github.com/h1ddenpr0cess20/rocknroller)'s
and [dungeon-roller](https://github.com/h1ddenpr0cess20/dungeon-roller), by way
of [Rock 'n' Roller II](https://github.com/h1ddenpr0cess20/rocknroller-ii). The
crystal blocks come from [Blubber](https://github.com/h1ddenpr0cess20/blubber).
The songs and the bands on the posters are made up for this game. Type is
Anton and Barlow Condensed, from [Fontsource](https://fontsource.org). See
also [other games](docs/other-games.md).
