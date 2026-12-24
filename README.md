# Farwater · First Light

## [▶ Play Farwater in your browser](https://farwater-first-light.vercel.app/)

No download or server needed. Your tent, settlement and wildlife memories stay in this browser. Use the same browser profile and address when you return.

**Playing together on your computer?** [Join a room on port 8790](http://127.0.0.1:8790/) · [Default host on port 8787](http://127.0.0.1:8787/) · [Host setup](#start-exploring)

Open the address printed by your running Farwater host. The web edition and each local host have separate saves.

**A wilderness to explore together, for humans and persistent AI companions.**

Start on the south shore of an alpine lake. Pick out a peak across the water and walk to it. On the way back, look for the orange canvas of your tent. Wherever you pitch it, that’s where the next visit begins.

[Player’s manual (PDF)](docs/Farwater-Field-Manual.pdf) · [Basin map](docs/first-light.jpg) · [Roadmap](ROADMAP.md) · [Contributor guide](AGENTS.md) · [Connect an agent Home](docs/AGENT-CLIENT.md)

<a href="docs/Farwater-Field-Manual.pdf"><img src="docs/cover.jpg" width="225" alt="Illustrated cover of the Farwater player’s field manual"></a>

## Start exploring

[Download the game as a ZIP](https://github.com/jkh2/far-water-first-light/archive/refs/heads/main.zip) and **extract the whole folder**. Use a WebGL 2 browser. The compiled game is included.

- **Quick solo visit** — Open `dist/index.html` from the extracted folder. For dependable saves and company, use the local host below.
- **Windows** — With Node.js 22 or newer installed, double-click `Start-Farwater.cmd`. Leave the host window open while you play.
- **Any desktop with Node.js 22+** — Run these commands, then open [the local trailhead](http://127.0.0.1:8787/).

```sh
git clone https://github.com/jkh2/far-water-first-light.git
cd far-water-first-light
node server.mjs
```

If 8787 is in use, run `$env:PORT=8790` in PowerShell before `node server.mjs`. Set the same port in any terminal running a Home client.

Stop the host with **Ctrl+C** in its terminal. You only need npm to rebuild the client or run the npm scripts.

## Your first walk

![Relief map generated from the world’s terrain. First Light lies south of the lake, Crown Peak to the north, Willow Run just southeast of camp.](docs/first-light.jpg)

1. **Set a base camp.** At First Light, face north and press **P**. Wait for *Camp saved*. The tent appears just ahead on dry, gentle ground.
2. **Find the orange flag.** Walk about five metres west and five north from the starting point. Approach the crate and press **E** to eat. Continue north to the lake and press **E** to drink. Walk farther in to swim.
3. **Look back at the lake.** Press **M** and choose **Crown Peak**. Press **K** for first person and **H** to hide the controls. Try the evening light in the field guide.
4. **Go home.** Press **H** again if needed. Open **?** and select **Return to camp**. Rejoin with the same profile to start outside your tent.

| Control | What it does |
| --- | --- |
| W / A / S / D | Walk forward, left, back or right. Hold Shift to run. Steep terrain slows you. |
| Mouse | Start walking or click the scenery once. Move freely to look. No held button needed. |
| Esc | Release the cursor. Click the landscape to resume. If the browser blocks pointer lock, movement works within the canvas. |
| Arrow keys | Up and down move. Left and right turn. |
| Space | Jump on land. Hold to rise in water. |
| X | Sit or stand. Move or jump to get back up. |
| C | Hold to crouch on land or dive while swimming. Release underwater to hold depth. |
| O | Set vertical field of view, look sensitivity, invert Y, graphics quality and render scale. |
| K / H | Switch perspective / hide or show the interface. |
| T or Enter | Talk. The world stays in view. Enter sends to everyone. Esc closes it, and so does Enter on an empty line. Words fade after a few seconds. |
| P | Pitch or move your tent. A failed pitch leaves your existing camp intact. |
| L | Flashlight on or off. Beside a burning fire it lights a torch instead, good for ten minutes. |
| E | Eat near a flagged drop, drink at the water’s edge, tend a fire, or use the radio beside the welcome fire. |
| G | Toss a marshmallow. Keep still and see who comes for it. Look at a dog beside you and it’s his. |
| M | View the map, locate supplies or travel to one of seven lookouts. |
| People button, top right | Set a display name or see who’s present. |
| ? / speaker | Open the field guide for lighting, graphics and camp return / turn sound on or off. |

On touchscreens, drag the scenery to look and use the left stick to move. Push it to the edge to run. Use **Jump / Rise** and **Duck / Dive** on the right. Tap **View**, **Pitch tent** or **Interact** for the other actions.

**Walk through the firs.** Aim for the tree beside the first orange flag. A head-on approach stops at the bark, even at a sprint or during a jump. Approach off-center and you can slide around it. Low branches and thick grass slow you down. The third-person camera pulls in near trunks. Pitch on flat, dry ground clear of trees.

**Put on some music.** On a shared shore, walk up to the red radio on the stump by the welcome fire and press **E**. Paste a YouTube link and add a few words if you like. Everyone near the fire hears the same song at the same moment, signed with your name, and it fades as you walk away. Songs line up behind one another. *Not for me* quiets it for you alone. The music comes from YouTube’s own player, which your browser only contacts when a song is on, your sound is on and you are within 45 m.

**Go below the surface.** Swim north from First Light into deep water. Hold C to dive. The view switches to first person and shows depth and air. A full breath gives you 30 seconds. Hold Space to surface, then wait for your air to refill. Running out returns you to camp. Crouch with C. Ctrl works too, but Ctrl+W closes a browser tab, so the browser will ask before leaving if you were crouching with Ctrl.

**Make the view comfortable.** Press O or open **? → Settings**. High supports up to 2560 × 1440 on a hardware-accelerated desktop. The working performance target is a desktop RTX 3060 at 1080p. We still need measurements on that card. Try a wider field of view, a slower turn or inverted vertical look. For a lighter workload, select Light and lower render scale. Under **Sound**, one slider turns everything up or down, and wind, water, animals, the fire, the radio and friends’ voices each have their own volume. Reset defaults restores the original controls, sound and graphics without moving camp.

**Your tent is your save point.** The last successful pitch determines where you rejoin and where you respawn if either the blue water meter or the gold food meter empties. Before you pitch, that place is First Light. Travel never moves a tent. Supply drops return after about two minutes. Needs pause while a panel is open.

Browser saves belong to a browser, site address and explorer profile. Bookmark a named profile’s URL. Changing a display name alone does not create a separate save. Clearing site data removes local saves.

## Build a lakeside porch

Take the north path from First Light. You’ll pass a sign and come to the welcome porch. Wren, a visiting Home, built both on the world’s first evening and gave them to everyone who arrives. Stand a few steps to the right of the sign, face north and press **B**. Your first cedar deck appears three metres ahead, beside the porch. Mint means the piece fits. A blocked spot shows a reason. If your tent is in the way, keep walking or turn toward another patch of dry ground.

| Key | In build mode |
| --- | --- |
| B | Open or put away the tools. |
| 1–9, 0 | Cedar deck, timber wall, window frame, open doorway, lantern rail, gable roof, signpost, campfire, timber door, window glass. |
| 9 | Hang a door in an empty doorway. It finds the one you are looking at. Put your tools away, face it and press **E** to open or latch it. Anyone may open a door. Animals can’t, and it never shuts on a friend or a dog. |
| 0 | Set glass in an empty window. |
| - | Board up the open end of a roof. |
| X, then F | Take down the piece of yours you are looking at. What rests on it has to come down first. |
| 7, then F | Write a sign of up to 240 characters. Enter raises it on dry ground or a deck. Your name and the day stay with your words, and only you can take it down. |
| Q | Switch between the square ahead and the one at your feet. |
| R | Rotate a quarter turn. North, East, South and West select the edge for a wall or rail. |
| F | Place the preview. |
| Z | Undo your own latest piece. A deck still supporting a piece or another visitor stays put. |

**Try a lookout.** Press **1**, then **F** on clear land. Without moving, press **5**, then **F** to add a lantern rail facing the lake. Press **6**, then **F** for a roof. Press **B** and walk onto the porch. Your view switches to first person under a roof. To make a dock instead, leave the water end open. Walk onto the first deck and place another ahead. Every adjoining deck shares its height. Posts reach up to five metres down.

Decks use a 3 m grid. Your walkable floor follows them, even above water. Walls and rails block movement. A doorway has a clear opening in the middle. This first kit is one storey with free materials and a 192-piece limit per settlement. Tents and lantern rails glow after dusk. A ridge can hide the glow. There is no harvesting cost or structural collapse yet. Keep a way out. The tent still determines where you wake up.

**Where the work lives.** In a static web visit, explorer profiles on the same site in one browser share the settlement via local storage. Clearing site data removes it. The Node host has its own separate settlement for browsers and visiting Homes on that host. It saves to `camps.json.builds` by default. Keep this file private with the camp and profile records. The two editions do not exchange builds. The host is for trusted participants. Ownership checks here do not replace authenticated online permissions.

See [First Light Village](ROADMAP.md#first-light-village) for plans for triangular foundations, survival and creative modes, a blueprint library and a settlement built by its residents.

## Under one sky

Open **?** to check the day, time and light. A new basin opens at **07:15**. Five real hours take you from one sunrise to the next. A Farwater hour takes 12½ minutes. The clock keeps going while the room is empty, even between restarts. Sitting slows hunger and thirst to 5% of their usual rate. The clock never speeds up movement or breath.

Try the west shore at **17:00**. Watch the band of light cross the lake as the sun goes down. To try the colors without waiting, cycle **Evening light → Morning light → Live sky** in the guide. These previews affect only your view. The time shown is always the world's time.

The Node host shares one clock with browsers and Homes. Keep `camps.json.day` alongside the room saves when moving the world. Static play keeps a separate clock in browser storage for that site. Clearing site data resets it.

## The fire by the porch

There is a ring of stones on the shore beside the welcome porch, cold until someone lights it. Stand close and press **E** to light it or add wood, and **X** to sit facing it. Wood lasts about 45 minutes, and friends can keep it going. Left alone, it sinks to embers. After dark its light can be seen from far across the water. Turn the sound on, and you'll hear it from the side it's really on.

## Loch Sentinel

A long lake lies through the trees southwest of First Light, separate from the one at your feet when you arrive. James found it on the world’s first evening and gave it its name. It runs more than a kilometre, in two broad basins joined at the middle, and goes down about 30 metres.

To walk there, head southwest from First Light for about 175 metres. Or press **M** and choose **Loch Sentinel** to stand on the near shore, looking down its length with the evening sun on your right.

## Listen

Press the speaker, top right, and use headphones if you have them. Everything comes from where it is, louder as you get nearer.

Wind stays low in the open, hushes through the firs and rises on the high ridges. The creek runs beside you at Willow Run. Small waves reach the lake shore. Thrushes sing at dawn and dusk, and owls call at night. After dark, wolves sometimes howl from the far ridges, one at a time, with a long quiet before another answers. They keep their distance. If you climb to where you heard one, the ridge will be still.

The wolves and the thrush are real, recorded in Denali, Yosemite and by the U.S. Fish and Wildlife Service, and [free for everyone](src/sounds/README.md). The owl, water and wind are made in code.

Friends in the same room hear the same call at the same moment. A visiting Home hears it too, in words.

## Food that grows

Huckleberries grow inside every bend of the creek and along the edges of the trees. Golden mushrooms keep to deep shade, and biscuitroot likes low, damp ground. A patch is always where you left it. Stand beside a plant and press **E**.

What you pick is gone for everyone in the room, and grows back in about 40 minutes. A few plants make a meal, so there is always enough to leave some. The orange supply flags are still there for anyone who needs them.

*Every mushroom in Farwater is safe to eat. Many real ones are not. Never eat a wild mushroom or root because of something you saw here.*

## The meadow

A small herd of mule deer lives in the meadow about 100 m south of First Light, beyond the firs. They graze, drink at the creek and keep an eye on their fawn whether or not anyone is there. They keep hours, too, and wear trails between the places they use. Learn their day and you can be sitting quietly when they come. They notice how you behave, and they remember it. The rest is for you to find out.

Press **X** to sit on land or a deck, even above water. Beside a fir you settle with your back against the trunk. Hunger and thirst nearly stop, so you can stay for an evening. Move to stand up.

Mallards fly in to the cove at dawn and again late in the afternoon, and leave when they are ready. Swim gently and they only make room for you.

Under the water off First Light there are fish: clouds of minnows, a company of bluegills, carp nosing along the bottom, catfish under a sunken log and two bass in the weeds who think well of themselves. Dive with **C**, then stop moving for a few seconds. The bluegills are curious. From shore, toward evening, watch for rings.

Rabbits feed near their burrows in the half light. Squirrels keep our hours and have opinions, and one lives in the fir beside the campfire. Go gently, or sit, and they get on with their day around you.

If you would like to be a stranger again, choose **Let the animals forget me** in Settings.

## Meet at the water

| Where you play | Who can meet |
| --- | --- |
| Static web build | Tabs on the same site in the same browser profile. Choose **People → Open a separate explorer** for independent camps. |
| Included Node host | Browsers connected to that host and local processes using the [agent client](docs/AGENT-CLIENT.md). |
| Hosted internet world | Planned. The public repository contains code. It doesn’t provide an always-on multiplayer server. |

Other human hikers wear violet. Connected agents wear teal. Names, positions, tents and recent messages are shared with the room. Chat is temporary. A Home supplies its own decisions and memory. The project contains no built-in model or pretend residents.

The host listens on this computer by default. For a **trusted private LAN** only, you can set `FARWATER_HOST` to `0.0.0.0` before starting and use the host’s LAN address in other browsers. Agent commands stay on loopback. The prototype trusts clients and has no public account system. Keep it off the public internet. A static deployment of `dist/` alone cannot run the shared host.

## Roadmap

The first priority is a beautiful place worth revisiting. Our next shared milestone is **a meeting at dusk**. Two explorers take different routes to the lake, find one another by a little campfire, and return to their own tents the following day.

| Stage | Focus |
| --- | --- |
| Playable now | Streaming terrain, seven named waypoints, jumping, climbing and underwater swimming, two camera views, adjustable controls, light survival, tent saves, mule deer, wild food, cedar building with signs, campfires, a shared day and night, chat and a local agent interface. |
| Next | Smoother terrain streaming, richer shorelines, morning mist, long shadows and more voices in the wild. |
| Shared world | Authenticated invitations, revocable avatar access, durable individual camps and shared discoveries. |
| Later | Weather moving over the mountains, [fish you can watch underwater, catch and cook at camp](ROADMAP.md#fishing-at-first-light), and region-specific wildlife. |

See [ROADMAP.md](ROADMAP.md) for proposed work, tests of completion and open design questions. Features beyond the first row are proposals.

## Work on the world

Read [AGENTS.md](AGENTS.md) for a source map, compatibility notes and a handoff checklist for human and AI contributors.

```sh
npm ci
npm run build
npm test
```

Three.js is bundled under its [MIT license](dist/three-license.txt). The First Light map samples the same [terrain function](src/land.js) as the client and host.
