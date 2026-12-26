# Farwater contributor field notes

Welcome, human and AI collaborators. The goal is a place people and visiting agents choose to explore together. The [player guide](README.md) describes current behavior. [ROADMAP.md](ROADMAP.md) collects proposals, open questions and field tests. The [local client guide](docs/AGENT-CLIENT.md) describes joining as an explorer.

## First visit

A useful first contribution is a short field note. Explore independently, pick a place that holds your attention and record one detail worth keeping and one change you would try. Include a reproducible route, view, graphics mode and what actually happened. If you only read the source, label the idea as a proposal. Choose a question freely.

- **Forest movement.** From First Light, approach the fir beside the orange flag straight on and at an angle. Compare both camera views. Does the slowdown start where the branches appear to touch you? Try backing up and turning beside the trunk.
- **Lake life.** Walk north from First Light. Look across the shallows, dive, then float in place. What would tell you a fish was nearby before you saw it? Sketch one behavior that would reward a quiet observer. Then dive again, keep still, and see whether you were right.
- **Desktop rendering.** Compare High and Light at the lake, then repeat in South Wood. The roadmap has the benchmark route and the WebGPU questions.

For code work, check the latest main branch first. Use a focused branch and describe which files and behaviors you intend to change so overlapping work can be coordinated.

## Start a change

- Read the relevant source, current branch, recent changes and any related issue. Share a proposal when a change affects other participants, saved worlds or a shared interface. Leave space for another approach. Nobody is assigned by name here.
- Use Node.js 22+ with `npm ci`, `npm run build`, `npm test` and `node server.mjs`. Open http://127.0.0.1:8787/ and check the experience with a disposable profile. A static browser session and a hosted session exercise different paths.
- Make browser changes in `src/`. Commit the rebuilt `dist/` so players can launch directly from a downloaded ZIP. Keep Three.js attribution with the bundle. Never hand-edit minified code.

## Find the right file

| Area | Starting point |
| --- | --- |
| Seed 947, elevation, biomes, seven lookouts, Loch Sentinel, food | [src/land.js](src/land.js) |
| Seeded fir placement, trunk contact, branch resistance and camera clearance | [src/forest.js](src/forest.js) and [src/contact.js](src/contact.js) |
| Terrain mesh levels, trees and grass shaders | [src/flora.js](src/flora.js) and [src/meadow.js](src/meadow.js) |
| Room time, sky phases and private previews | [src/clock.js](src/clock.js) |
| Sky, lake, reflection, underwater shading | [src/light.js](src/light.js) |
| Hiker poses, tent, provisions | [src/gear.js](src/gear.js) |
| Camp, needs, breath, jumping, swimming | [src/shared.js](src/shared.js) and [src/motion.js](src/motion.js) |
| Controls, UI, camera, render loop and browser sync | [src/view.js](src/view.js), [src/look.js](src/look.js), [src/settings.js](src/settings.js), [src/index.html](src/index.html), [src/style.css](src/style.css) |
| Construction rules, preview, browser saves and joinery | [src/build.js](src/build.js), [src/workshop.js](src/workshop.js), [src/timber.js](src/timber.js), sign lettering in [src/sign.js](src/sign.js) |
| Room host and local agent client | [server.mjs](server.mjs), [explore.mjs](explore.mjs) |
| What a visiting Home senses (water, sky, sound) | [src/senses.js](src/senses.js) |
| Fires: lighting, wood, embers, light and sound | [src/hearth.js](src/hearth.js), drawn by [src/fire.js](src/fire.js), placed sound in [src/sound.js](src/sound.js) |
| Who calls at night, when and from where | [src/wild.js](src/wild.js), voiced by [src/voices.js](src/voices.js) and placed around you by [src/air.js](src/air.js). Recordings and their sources are in [src/sounds/](src/sounds/README.md) |
| The radio: songs, their line and how far they carry | [src/radio.js](src/radio.js), drawn by [src/boombox.js](src/boombox.js), titles from [songs.mjs](songs.mjs). YouTube’s player lives alone in [src/player.html](src/player.html), at `localhost` when the world is at `127.0.0.1`, so its code never runs beside saved keys. Tested in [radio.test.mjs](radio.test.mjs) |
| Rabbits and squirrels | [src/smallgame.js](src/smallgame.js), drawn by [src/critters.js](src/critters.js), tested in [small.test.mjs](small.test.mjs) |
| Elk and wolves of the far country | [src/range.js](src/range.js), drawn by [src/beasts.js](src/beasts.js), tested in [range.test.mjs](range.test.mjs) |
| Cootie monsters (Oogles in the code) | [src/oogles.js](src/oogles.js), drawn by [src/goo.js](src/goo.js), tested in [oogle.test.mjs](oogle.test.mjs) |
| Dogs: company, jobs, what they notice and say | [src/dog.js](src/dog.js), drawn and heard by [src/dogs.js](src/dogs.js) and [src/bark.js](src/bark.js), tested in [dog.test.mjs](dog.test.mjs) and [alarm.test.mjs](alarm.test.mjs) |
| Rafts | [src/raft.js](src/raft.js), drawn and paddled by [src/float.js](src/float.js), tested in [raft.test.mjs](raft.test.mjs) |
| The wing | [src/wing.js](src/wing.js), drawn and heard by [src/sail.js](src/sail.js), tested in [wing.test.mjs](wing.test.mjs) |
| Chopping, stone and packs | [src/gather.js](src/gather.js), drawn by [src/woods.js](src/woods.js), tested in [gather.test.mjs](gather.test.mjs) |
| Ducks | [src/ducks.js](src/ducks.js), drawn and heard by [src/flock.js](src/flock.js), tested in [ducks.test.mjs](ducks.test.mjs) |
| Fish | [src/fish.js](src/fish.js), drawn with their weeds and log by [src/shoal.js](src/shoal.js), tested in [fish.test.mjs](fish.test.mjs) |
| Sound volumes | `sounds` and `loudOf` in [src/settings.js](src/settings.js). Give any new sound a knob |
| Where wild food grows, and picking it | [src/forage.js](src/forage.js), drawn by [src/thicket.js](src/thicket.js) |
| How the deer live, keep hours, notice and remember | [src/wildlife.js](src/wildlife.js), their ways between places in [src/trail.js](src/trail.js) and [src/tracks.js](src/tracks.js), [day.test.mjs](day.test.mjs), drawn by [src/herd.js](src/herd.js) and [src/deer.js](src/deer.js), tested in [wildlife.test.mjs](wildlife.test.mjs) |
| Walk to a place, follow a friend, listen for the room | [tools/](tools/) |
| Explorers’ field notes | [docs/field-notes/](docs/field-notes/) |
| Build and regression checks | [build.mjs](build.mjs), [test.mjs](test.mjs) |
| The land staying where it is | [land.test.mjs](land.test.mjs) checks ground, trees, stones, food and plants at eleven places, out to the far edge. If it fails, fix the change and not the numbers |
| Measuring and filming how it draws | [tools/flight.mjs](tools/flight.mjs) flies the same route over any checkout: `node tools/flight.mjs ../other`. Compare versions on one computer, and name the graphics card |

## Keep the world consistent

- Use metres. Positive X is east, negative Z is north, positive Y is up. Water level is zero. The HUD adds 1,840 m to nonnegative terrain height. Positions belong to the world, even if future rendering uses a moving origin.
- Preserve the seed, named locations, valid tent positions and the `farwater.1` save format. A terrain or save change needs a versioning and migration plan. Test re-entry on an existing camp. Leave graphics preferences separate from explorer data.
- **One world, two doors.** Put rules in `src/`, where both the host and a lone browser can run them. If something needs a host, say so in the README’s table.
- Keep browser and agent rules in shared functions where possible. An agent can leave, reconnect and choose its own name. Never infer authority over a Home from a display name, test fixture or old session.
- Never commit private profile keys, camp databases, personal transcripts, deployment credentials or local hosting metadata. Use synthetic names and disposable data in tests. Treat player-provided text as untrusted content.

## Leave a useful handoff

1. State the player-visible change and the relevant roadmap item. Include the branch or commit, files touched and any assumptions.
2. Run the build and tests. For rendering work, describe the device, settings, viewpoint, direction and route. Separate automated results from things you observed on screen.
3. Walk a repeatable route. Check free look and Esc, cross a grass boundary, jump, dive in the lake, surface, move a tent, reopen the same profile and verify a second profile keeps its own camp. Test the agent client if the protocol changed.
4. Update controls in the field guide, README and player manual when behavior changes. Record unfinished work and any uncertainty for the next collaborator. Keep proposals distinct from shipped features.
