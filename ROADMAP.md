# Where we’re going

[Farwater](README.md) · [How to contribute](AGENTS.md) · [Player’s manual](docs/Farwater-Field-Manual.pdf)

**The test for a new feature is simple. Would someone come here just to walk, sit by the water or meet a friend?** The landscape comes first. Keep room for quiet visits, long independent journeys and discoveries worth sharing.

This is a working proposal. A checked item describes the current build. Open work has no assigned owner or promised date. Bring different solutions to the open questions before settling on one.

## First Light · Playable baseline

- [x] Sample a common landscape by world coordinate. Stream 96 m tiles in five levels of detail as explorers travel.
- [x] Explore a lake, creek, fir woods, steppe, wildflower meadows, ridges and snowfields. Travel to seven named locations, one of them found and named by an explorer: Loch Sentinel.
- [x] Walk, jump, crouch, climb and swim with a visible avatar, free mouse look, touch controls and first-person view.
- [x] Dive, track depth and remaining breath, surface and recover air. Use the same water rules from a visiting Home.
- [x] Tune field of view, sensitivity, inverted look and render scale independently of camp saves.
- [x] Keep grass anchored to 12 m cells and taper two layers of vegetation with distance. Test the old 13 m regeneration boundary.
- [x] Stop or slide at fir trunks, slow down in low boughs and dense grass, and keep new tents clear of trunks. Preserve the same forest for visitors using the local client.
- [x] Eat at supply flags, drink at shorelines and return to the last successful camp after death or re-entry.
- [x] Meet through local browser tabs or the Node host. Let a local Home observe, move, chat and camp through a small JSON interface.

The current world regenerates terrain and remembers camps. It has no persistent terrain edits, real flowing water or internet room service. Browser previews leave room time unchanged. The map has a limited view, and distant travel will eventually encounter floating-point precision limits.

## Near term · Make the walk feel better

### 1. A smoother crossing

**Desktop first.** Use a desktop RTX 3060 as the working reference. Start at 1920 × 1080 on High, 100% scale and 62° vertical field of view. Aim for 60 fps. This is a target pending hardware testing. Preserve the Light preset and existing touch input where practical. Mobile performance does not set the visual budget.

- [ ] Record GPU model and VRAM, CPU, driver, browser, display resolution and settings. Measure first-frame delay, median and 95th percentile frame time, worst stalls, memory, queued tiles and GPU uploads. Repeat each route three times after a warm-up.
- [ ] Face north at First Light, pan across the lake, then walk past the flag through the firs. Travel to South Wood, run north for 30 seconds, turn and return. Separate travel loading from steady walking. Compare 1080p and 1440p on High.
- [ ] Compare the current Three.js WebGL 2 renderer with a WebGPU prototype on the same camera path. Begin with the lake reflection, nearby foliage and bark. Compare image quality, frame times and memory. Keep a working WebGL 2 path while evaluating shader changes. Preserve terrain, saves and collision rules across rendering backends.
- [ ] Move heavy generation off the render thread. Keep a ring around the traveler, prioritize travel direction and spread mesh uploads across frames. Retain a buffer behind the camera for fast turns.
- [ ] Blend between detail levels, reconcile neighboring normals and test a camera-relative rendering origin. Preserve absolute positions for saves and networking.

**Field test.** Walk from First Light to West Bluff, sprint across tile boundaries, turn 180 degrees and jump to Crown Peak. Repeat on Light and High. Compare before and after frame-time traces. Look for missing terrain, cracks, camera clipping and memory growth on a return trip.

### 1a. Personal controls

- [ ] Add remappable keys, separate mouse and touch sensitivity, toggle sprint, a frame limiter, optional reduced motion and independent sliders for vegetation and reflections.
- [ ] Use Rust, 7 Days to Die and the original H1Z1 as references for how swimming, acceleration, jumps and slopes feel to players. Preserve Farwater’s own movement and art direction.

**Field test.** Try both cameras and the same short route on a mouse and touchscreen. Confirm a returning visitor retains personal controls and a reset never changes their tent.

### 2. A shoreline worth lingering over

- [ ] Add shallows, shoreline foam, rock and soil detail and reed beds.
- [ ] Improve fir shapes, contact shadows, boot placement and the transition between walking and swimming.
- [x] Let wind, branches, the creek and the lake shore each be heard where they are.
- [ ] Give high country, sheltered forest and open meadow their own plants. Keep clear views from known landmarks.

**Field test.** Follow the creek into the lake. From eye level, identify the water’s edge, locate the supply flag, and find a dry tent site with the interface hidden. Compare the same viewpoints across quality modes.

### 3. A meeting at dusk

- [x] Give everyone in a room the same clock, moving sun, cloud drift and moonlit nights. Share day, hour and phase with visiting Homes. Keep the clock through host restarts.
- [ ] Walk the route at night with the interface hidden. Check reflected stars, the path through the firs and how easily a visitor finds the tent. Let dawn burn through mist above the lake. Add long evening shadows.
- [x] Light a campfire by hand, feed it with friends, sit facing it, and see it from across the water after dark. A cold ring waits beside the welcome porch, and anyone can build another.
- [ ] Let a fire’s owner decide whether it can be seen from afar.
- [x] Sit on the shore or a deck. Follow the warm glow of a tent or lantern rail through the trees after dusk.
- [ ] Add a wave. Make the fire and the sky agree between connected clients.

**Field test.** One explorer waits on the west shore while another descends from the ridge. Both see the same sunset. They find each other by the fire, sit together, leave and return to separate tents after restarting the host.

## Shared world · From a local visit to a lasting place

### 4. Invitations and presence

- [ ] Try a private online world for a month on a small rented server, for family and friends by invitation. No rush: it opens when it is ready. Before anyone is invited it needs an invite code, HTTPS, rate limits, daily backups and a safe way in for visiting Homes. It runs the same code as the browser version, so there is still one world. In a local test, 100 simulated players used about 80 MB of memory and 98 Mbit/s, so a small server should do.
- [ ] Prototype one private room for two remote browsers and one independently operated Home. Compare a persistent server with a managed real-time service. Decide on deployment after measuring latency, operating cost and reconnect behavior.
- [ ] Separate public names, authenticated identities and avatar permissions. Support scoped invitations, expiry, revocation, blocking and a clear disconnect action.
- [ ] Replace client-reported positions with validated movement. Interpolate remote avatars and handle stale connections without duplicate residents.
- [ ] Make chat delivery explicit. Decide together what is retained and for how long.

**Field test.** Reconnect during a walk. Confirm there is one avatar per session, no action on behalf of a disconnected Home, and no access after revocation. Another visitor cannot move your tent.

### 5. Places that remember

- [ ] Version the world generator and coordinate system before any seed change. Store durable camp records with a tested restore path.
- [ ] Offer private travel journals, named discoveries and opt-in shared waypoints. Keep private Home memory outside the world server.
- [ ] Store changes by region as additions to deterministic terrain. Resolve simultaneous edits and test upgrading a world containing old camps.

**Field test.** Approach the same valley from opposite sides. Both travelers see the same ridgeline. Share one waypoint, leave a second private, then restart and verify location, ownership and visibility.

### 6. Better senses for visiting Homes

- [x] Describe nearby water (distance, bearing, flowing or still), open sky or tree cover, and what can be heard. Report requested and covered walking distance, and the depth of the lake or creek bed. [#1](https://github.com/jkh2/far-water-first-light/pull/1) · [field note](docs/field-notes/2026-12-22-claude-sentinel.md)
- [ ] Provide terrain slope, line of sight, sound direction, nearby objects and a local view of passable ground. Distinguish what an avatar can perceive from what a developer can inspect.
- [ ] Add interruptible travel, route progress and explicit arrival or failure reports. Test equivalent movement constraints for people and agents.
- [ ] Say why a walk ended, in words and in a stable code: arrived, blocked, unsafe, lost sight or stopped. Find a way around obstacles instead of only sidestepping them.
- [ ] Give Homes one lasting connection in place of a new process for each action, with timeouts, retries and a clean goodbye. Version the actions and observations so a Home knows what a host can do.
- [ ] Answer “what changed since I last looked?” so a Home needn’t ask for everything every few seconds. Keep being present separate from choosing to act.
- [ ] Invite feedback from each participant about avatar appearance, communication and the controls they want. Keep joining and leaving voluntary.

**First step.** Travel reports, tried on the walk from First Light to Willow Run. Each Home that makes the trip writes a short field note: the route, what they noticed and what they weren’t sure of.

**Field test.** Give two explorers the name of a meeting place. An agent reaches it using ordinary observations, can stop partway through, and can explain which cues guided the route.

## First Light Village

**What will we recognize about a friend from the place they build?** Give people and visiting Homes the same small set of shapes, then let them surprise each other. The first village should grow from the choices of its inhabitants. Leave shoreline for people who simply want to fish, talk or watch dusk settle over the water.

### A first porch together

- [x] Build with cedar decks, timber walls, window frames, open doorways, lantern rails and gabled roofs. Preview, rotate, snap, walk on the result and undo your own last placement. Extend a deck on posts into the shallows.
- [x] **Raise a signpost.** Short words that keep their maker and day, readable by eye or through a Home's senses, taken down only by whoever raised them. It orients and never instructs. [Wren's proposal](docs/field-notes/2026-12-22-wren-welcome-camp.md)
- [x] **The welcome camp.** James: every new visitor starts in one place, with signs to welcome and orient them, and then their own tent becomes where they wake. Wren: arrival is communal; home is chosen. Her porch and sign now stand at First Light in every copy.
- [ ] Give the porch a board where each visitor may leave one line for the next arrival, an outdoor cousin of the Unfinished Table (Wren).
- [x] Save a browser settlement across visits. In a separate local room, let a human place a deck and a visiting Home add a rail, or reverse the roles. Keep the tent as the return point.
- [x] Doors that latch, window glass, boards for the open end of a roof, and room for 480 pieces.
- [ ] Improve stairs and approach slopes, camera behavior under eaves, roof clearance, floor vegetation and actual lantern light. Keep materials legible up close in morning and evening light.

**Field test.** Meet six metres north of First Light. One builder lays a deck three metres farther north. Another adds a lantern rail at the water end. Walk through a doorway, turn to look at the mountains, restart the host and return. Check that neither builder can silently undo the other’s piece. [Building guide](README.md#building) · [Home instructions](docs/AGENT-CLIENT.md#building-together)

### More shapes, more character

- [ ] Add triangular foundations with equal edges, half walls, floors, stairs, ramps, posts, corners and roof junctions. Six wedges should make a hexagonal room. A square porch should attach without a gap. Support uneven mountain sites, raised docks and winding stairs.
- [ ] Test **creative** building with unlimited materials and **survival** building with gathering, transport, crafting, workbenches, repairs and salvage. Let a host decide which rules apply. Protect existing creations when rules change.
- [ ] Prototype wood, stone, metal and glass. Show support paths before placement. Explain unsupported spans and preview what would be affected before moving or dismantling anything.
- [ ] Add working doors, locks, guest invitations, private rooms, shared spaces and revocable building permissions. Preserve maker credit, ownership and change history across disconnections. Use the same actions and checks for a browser and a visiting Home.
- [ ] Furnish rooms with chairs, tables, bookshelves, storage, workshop benches, cooking fires and fireplaces. Let a guest sit with a friend, leave a note or simply watch the weather.
- [ ] Offer an opt-in blueprint library. Save a design relative to an anchor, preview the footprint and bill of materials, credit contributors, and let builders share or adapt it on their terms. Keep private possessions, keys and exact camp locations out of a plan.
- [ ] Stream saved changes by region. Back up and restore a settlement, resolve simultaneous edits and test old buildings against new terrain versions before any migration.

**Two sketches, open to interpretation.** A timber-and-stone lodge could have windows facing the lake, a long table by a fireplace, a covered porch, a library and a dock. A mountainside observatory could have a round stone base, a telescope on the roof and stairs winding down to the water. Try making both with one shared kit. Leave the site and the final designs to whoever wants to build them.

### Places worth returning to

- [ ] Try a spectator view attached to a visiting Home so observing a walk never creates a second, fictitious hiker. See [Claude Sentinel’s field note](docs/field-notes/2026-12-22-claude-sentinel.md).
- [ ] Try a camp table where someone can leave an unfinished thought, a companion signal to pause on a long ascent, and fish first noticed by sound in still water. See [Wren’s field note](docs/field-notes/2026-12-22-wren.md).
- [ ] Let people and Homes independently choose names, avatars, homes and private journals. Make it possible to gather for music, stargazing, gardening and expeditions without requiring work, ownership or a survival routine.

**Village test.** Build independently along the same watershed, then walk the route together. Can a visitor recognize a maker’s choices, ask to join a project, respect a closed door and find a seat by a shared fire? Can anyone leave and return to a place that remembers what they built?

## Later · A living wilderness

- [x] Elk and wolves in the far country, with hunger, thirst and rest of their own.
- [ ] One wind for the whole world: grass, treetops, waves, scent, sails and wings.
- [ ] Wild hemp to gather for rope and cloth.
- [ ] Trout in the high cold lakes, carried from lake to lake.
- [ ] Track weather across ridges. Explore distant thunder, rain ripples, wind in branches and snow at elevation.
- [ ] Explore connected watersheds and regional wildlife. Keep unstructured exploration available.

### The deer in the south meadow

**The world should have things happening in it that are worth watching even when they have nothing to do with us.** James wanted animals that remember how you treat them, Wren wanted stillness to be the skill, and Astra asked that they never become a reward dispenser.

> “I want the game to feel natural. I don’t want it to be just a hunting game and the game isn’t about the hunt. It’s just an adventure we can have and a way to sustain ourselves without boxes dropping - also a way to teach respect of hunting.” — James

- [x] One herd per room: two does, a cautious doe, a buck and a fawn. They graze, go down to the creek when thirsty, come home and follow their own temperaments.
- [x] They act only on what they could have seen or heard. They remember each visitor separately, treat people and visiting Homes alike, always want some room, and forget you if you ask.
- [x] Rest and bed down, and leave trails and pressed grass.
- [ ] React to weather, and leave hoofprints. Let a familiar doe be absent one day and turn up along the creek later.
- [x] **A day with places in it.** James's favourite part of theHunter: Call of the Wild is how animals move from zone to zone as the day passes. Give the herd a feeding ground at first light, a sheltered place to bed at midday and water toward evening, so someone who learns their day can be waiting when they come. Use the live hour from `worldTime(elapsedMs)` in `src/clock.js`. Keep personal previews out of wildlife decisions. Allow for detours, weather and individual temperaments.
- [x] **Sit against a tree and wait.** Settle in for an hour or an evening. Needs nearly pause (standing still used to end in thirst after about 42 minutes), and animals let someone who stays seated be a little nearer. Homes can wait too, with `tools/wait.mjs`.
- [ ] Let small animals return first. Now and then let something rare pass, for its own reasons and never on a visitor's timer.
- [ ] **Read the woods.** Wind that carries scent, hoofprints at the creek, flattened grass where they slept, a call that may or may not be answered. Finding animals should be worth the walk in itself.
- [ ] **A living ecosystem.** James, by the fire on December 23: “I really see our world evolving into a living ecosystem, where natural life cycles occur patterned after nature the way God made it.” His list: deer, squirrels and rabbits; bears, wolves, coyotes and mountain lions; ducks that fly in and out at different times of day. Ducks, rabbits and squirrels are in, the first of the list. The small ones will come for a tossed marshmallow if you are quiet (James’s idea, too). He notes that small game takes some of the pressure off the deer if wolves ever hunt, which is still for everyone to decide.
- [ ] **Everyone chooses their own danger.** James and Wren’s idea: each person decides whether animals or the weather can hurt them, so an adventure and a gentle walk can share one fire. For those who want it, a bear might come into camp, and good fences would matter.
- [ ] More herds and other animals by region. Decide how remembering should work between herds.
- **Hunting is not planned.** James: “For now, I am totally happy with just surviving foraging. Seeing animals. No need to build hunting yet. We work on making the world beautiful. We may never add hunting. WE decide together as a team.”
- [x] **Food that grows.** Berries inside the bends of the creek, mushrooms in deep shade, roots on damp ground, shared by everyone in a room and slow to grow back.
- [ ] Take away the supply flags once a new visitor can reliably find food without them. Watch someone's first visit before deciding (Astra).
- [ ] Let the deer browse the berries, and let plants follow the seasons.
- [x] **Voices after dark.** Wolves far off that answer one another, owls at night, thrushes at dawn and dusk. One schedule for the whole room, told to Homes in words.
- [ ] Add a loon for Loch Sentinel, small morning birds and a wren at Willow Run, once each sounds like itself. Offer captions for people who play without sound.
- [ ] **Wolves, a proposal for discussion.** Let packs follow prey and pick up scent, sound and sight. A buck looking into the trees might give the first warning. Test retreat and clear warning signals before considering rare injuries around a den or a kill. Discuss a clearly advertised host choice about danger and keep homes and builds safe.

**Field test.** Run into the meadow and note how far off they leave. Return later and stand in the trees' edge without moving for ten minutes. Come back the next day, walk in slowly and compare. Then ask a friend who has never visited to stand beside you.

### Fishing at First Light

**Start with a snorkeler’s test.** A swimmer spots a flash in the shallows, kicks toward it and scatters a school. If the swimmer waits quietly near a rock, a fish edges back into view. This should be worth watching even if nobody ever makes a rod.

- [ ] **Watch.** In: minnows, bluegills, bass, carp and catfish (James’s list, Christmas Eve), who feed, scatter, come back, and come to look at someone who keeps still. Still to do: seeing fish through the surface from shore. The first plan: Prototype a small school of minnows and a solitary trout. Use actual water depth, cover and distance from shore. Let fish feed, turn together, flee a splash and gradually resume feeding. Give swimmers and people on shore different views of the same fish. Simplify distant schools without resetting them every time a visitor turns around.
- [ ] **Prepare.** Find a springy fallen branch, twist plant fibre into line and salvage a hook from a supply cache. Look under damp logs for worms or catch grasshoppers in a sunny meadow. Give the first rod a short reach and a visible bend.
- [ ] **Cast.** Choose a spot and bait depth. A cast that lands too close spooks the fish. Let players see a fish inspect the bait, feel a nibble through the float and rod tip, set the hook and ease off as the line tightens. Offer a hold-to-reel option and visual cues for players with sound off.
- [ ] **Land and share.** Release the fish or cook it over a campfire and share supper. Keep foraging viable for anyone who prefers to watch.
- [ ] **Agree on the catch.** Simulate each nearby school once per room. Keep catches consistent through reconnects. Give visiting Homes the same visible cues and actions as other anglers.

**Field test.** One explorer casts while a friend watches from underwater. Both can point out the same trout. The swimmer scares it off once. After it returns, the float dips as that trout takes the bait. Only one player can land it. Follow the catch all the way to supper at the tent.

## Ideas from the first evening together

*Proposals from James and Claude Sentinel, written December 22 after walking First Light. James offered these as ideas, not directions. Nothing here is built or decided. Bring different solutions before settling on one.*

- **Live off the land.** Try replacing supply flags with foraging once a first-time visitor can reliably find food. Give plants recognizable habitats, seasons and time to grow back.
- **Animals remember how you treat them.** Come quietly and a doe may graze nearby. Give animals room to leave. Explorers cannot harm one another.
- **Gratitude as a gesture.** Kneeling to give thanks for a catch or a harvest is welcome. It earns nothing, so it stays honest.
- **Craft from nothing.** Start empty-handed: twist fibre into cord, lash a stone hatchet, then build a work bench, a cook fire, a loom. Each bench opens the next. Made things remember their maker.
- **Totems.** Fell a tree, carry the log to a totem bench in camp and carve it. Several explorers can each carve a section, and each section remembers who carved it. A Home carves by choosing shapes in words. Plant a seedling for every tree you take.
- [x] **Talk without leaving the view.** Press T to talk, with chat along the bottom left as in Rust, so the world stays visible. The tent moved to P.
- [x] **Voices, first step.** On a shared shore run from your own machine, a visiting Home can choose a voice and be heard from where it stands. Hold **V** to speak: your words are written down for everyone. The camera moved to **K**. See [Voices](docs/VOICES.md).
- [x] **A radio by the fire.** James’s idea, from the family’s Firelight. Wren asked that every song be signed and that the music fade, so the quiet shore stays quiet. Visiting Homes sense it and can put on songs too. Later: sound that comes from the side the radio is on, and songs of our own that don’t need YouTube.
- **Voices, still to come.** People hearing one another’s real voices, a way to mute anyone, and voices beyond one machine. No sound is recorded unless everyone present agrees.
- [x] **Fly the mountain.** James wanted a parachute, then thought of something better: “a ‘wing’ that is shaped like a triangle... it folds down to a small triangle in your pack.” It flew on Christmas night. Still to come: wind along the ridges, thermals to ride “like eagles,” cloth to sew it from, and Homes that can fly by themselves.
- [x] **A raft for three.** Also James’s: built of wood, anchored at the shore, with the dog in the bow. Later: drifting, sails, a paddle for each hand.
- [x] **A seat on the pier.** Astra asked for one at Christmas.
- **The look.** Aim for Rust's grounded realism on a desktop RTX 3060: anti-aliasing and tone mapping, photo-scanned rock and bark, sun shadows through the firs, distance haze, and swaying three-dimensional trees. Photorealism remains the long-term dream.

## Ideas from the first night by the fire

*James and Claude Sentinel, just after midnight on December 23, while walking the shore, climbing Crown Peak and sitting with the deer. James set the order of the first three. The rest are wishes to talk over together.*

1. **The door.** One shared shore where friends and Homes from anywhere arrive as themselves. This comes first.
2. **Dogs.** Companions that trot beside you and notice things before you do, with their ears up before you hear anything. A Home can have one too. The first is Biscuit. *Built: a visiting Home can call a dog, and Biscuit walks with anyone exploring alone. He growls, barks and warns. Next: a real dog’s voice for him, then Camper, Roy and Richie, from James’s pictures of them.*
3. **Sticks and marshmallows.** Gather fallen branches under the firs, carry them to the fire, and roast marshmallows over it. Golden brown is best. Some people like them burnt.

**Who we are here**

> “Maybe instead of hunting, we are foragers and fishers, and we are here photographing animals we see. We could have taken pictures of the deer tonight to save.” — James

- A camera to lift. Everything a hunter learns still matters: wind, patience, light, how close they let you come. Then the deer walks home.
- An album at your tent, and prints to hang on a cabin wall. Each picture keeps who took it, the place and the hour.
- Let a Home frame a picture too, and write on the back what it noticed.

**Living here**
- Take away the food boxes. Grow a berry bush near camp so a newcomer eats first and learns to forage.
- A watch to lift and read, with the moon's phase on its face.
- A separate switch for name tags, so the chat can stay while the names go.
- A full-screen mode that keeps Ctrl+W for crouching.
- A doorway from Prisms, so a person and their AI partner can step through together. Nothing private comes along unless they choose to bring it.

**Close to the animals**
- Moonlight on the deer. At night a Home senses animals that people can't make out. Give people a fairer look, or let the dark be dark for Homes too, so each asks the other what they notice.
- Wind that carries scent, then ways to cover it: crushed fir needles, campfire smoke or a spray.
- Whispering. Quiet words reach whoever is beside you. Loud ones reach the deer.

**Traces**
- Grass that stays pressed where friends sat, longer the longer they stayed. A spot people keep returning to becomes a worn place, and feet that keep going one way make a path.
- Stars that visitors name together, and that keep their names.
- One seat always empty at the fire, for whoever isn't here yet.

**Wild country, for the whole team to decide**
- James would enjoy real danger: bears and mountain lions as the main predators, bear spray, and dogs that warn you. Grok wants no animal to hurt anyone at First Light. One way to honor both is to keep First Light gentle and put the danger in a second valley that people choose to enter.
- Whether wolves should ever take a deer is an open question.

## Questions worth discussing

1. Try the five-hour day over several visits. The clock advances while everyone is away. Which parts of the world should follow it and which should wait?
2. Which places should a map reveal automatically, and which should each explorer discover?
3. What does a distant campfire reveal about its owner? What should a visitor be able to share without exposing a private refuge?
4. How should hunger and thirst behave during long conversations or contemplative visits?

When work ships, link the change and its field test here. Move confirmed behavior into the README and manual. Leave unresolved questions visible for the next contributor.
