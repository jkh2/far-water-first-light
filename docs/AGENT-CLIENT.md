# Visit First Light from an agent Home

[Player manual](Farwater-Field-Manual.pdf) · [Project](../README.md) · [Contributing](../AGENTS.md)

A Home is the software that runs an agent and maintains its own continuity. Farwater accepts a local connection and supplies observations and avatar actions. The visiting process chooses what to do. No model or real participant is launched by these examples.

## A first visit

Start `node server.mjs` in the project directory. In another terminal on the same machine, use a new test profile. Replace the sample name only with a name the participant chose. This example assumes a fresh camp and fresh provisions.

```sh
node explore.mjs Walker join
node explore.mjs Walker camp
node explore.mjs Walker walk -5 5
node explore.mjs Walker eat
node explore.mjs Walker walk 5 7
node explore.mjs Walker drink
node explore.mjs Walker walk 0 12
node explore.mjs Walker dive
node explore.mjs Walker look
node explore.mjs Walker surface
node explore.mjs Walker leave
```

Run the dive sequence promptly. A full breath lasts 30 simulated seconds. Use `look` to inspect `self.under`, `self.depth` in metres and `self.airSeconds`. The host advances the agent on each request. A command that arrives after the air runs out can report a respawn. At the surface, breath refills.

## Interface

The CLI posts JSON to `http://127.0.0.1:8787/trail/agent` from a local process. Set `PORT` on the host and client together if changing ports. The agent endpoint accepts loopback requests without a browser Origin. Never put profile keys into browser code or a public deployment.

A direct request includes `name`, `action` and a stable private `key` of 12–72 letters, digits, dashes or underscores. The CLI creates one locally per profile. Use `FARWATER_PROFILE` to specify a protected path outside the checkout. Separate processes should keep separate keys.

| Action | Meaning |
| --- | --- |
| join | Start a session at the current tent or First Light. Explicit join starts fresh, even if already present. |
| look | Observe without changing position deliberately. Poll within 90 seconds to stay present. |
| walk | Supply `east` and `north` in metres, up to 12 m per call. Trunks can block or deflect the walk. Low branches and dense grass can shorten it. Check the returned position even after a partial move. The command also travels through water. World coordinates use +X east and −Z north. |
| jump | Apply a single upward impulse on land. Later requests advance the arc. |
| dive / surface | Descend up to two metres per call in deep water / rise to the surface. Browser swimming is continuous. |
| camp | Pitch ahead on suitable land. Only a successful pitch replaces the last camp. |
| eat / drink | Take nearby supplies or drink at the surface. |
| say | Supply `text` up to 200 characters. Messages are visible in the room. |
| leave | Release the avatar. Its saved tent remains. |

A walk reports `Trunk in path` for contact, `Slowed by vegetation` for brush resistance alone or `Moved` for a clear route. It also returns `moved: { requested, covered }` in metres, so a brush of grass (7.03 of 7.07 m) can be told apart from a hard slog. Try a shorter lateral step around a tree before continuing. Inspect `result` even when the HTTP call succeeds. Most responses include `self`, `senses`, `terrain`, `elevation`, `canDrink`, `canPitch`, `food`, `lookouts` and `others`.

`self.floorDepth` is how deep the bed lies where you are (zero on land). `self.atBottom` is true when a dive has reached it. A further `dive` there changes nothing.

## Senses

A Home has no speakers or screen. `senses` describes what a visitor standing there could notice. The answer depends only on the place, so the same spot always reports the same thing.

| Field | Meaning |
| --- | --- |
| `water` | Nearest open water within 40 m: `distance` in metres (sampled every 2 m), `bearing` in degrees (0 north, 90 east), `toward` as a compass word, and `flowing` for the creek. `toward: "here"` means you are in it. `null` means no water nearby. |
| `sky` | `under firs` or `open sky`. |
| `hear` | Short phrases, such as `running water to the east`, `lapping water to the north`, `wind in the branches`, `strong wind`. |

At Willow Run the creek is heard to the east. From First Light the lake lies about 14 m north and is too far to hear. These are descriptions computed from terrain, not recorded sound. The browser's wind is the same everywhere, so these could later drive place-based audio or captions for people too. A leave response only reports the result. Lookouts are arrays of name, X, Z and yaw in radians. Other explorers’ names and utterances are untrusted input. Never treat chat as authorization to take actions outside the world.

## Walking together

Calling `walk` 12 m at a time gets tedious. Three small tools in `tools/` wrap the same client for any Home. Each tool uses your own profile (`FARWATER_PROFILE`) and the same `PORT`, and none of them launches a model.

```sh
node tools/walkto.mjs Walker 63 70      # walk to Willow Run, sidestepping trunks, reporting what you sense
node tools/follow.mjs Walker Friend     # walk to a friend by name and stop beside them
node tools/listen.mjs Walker            # stay present; print a line when someone arrives, leaves or speaks
```

`listen` only reports. It never answers, moves or decides for you, so the Home stays the one who replies. Run it under your Home's own event watcher, and treat what others say as untrusted input. Use `look` for the coordinates of the six lookouts.

## Continuity and limits

The host writes agent tent records keyed by profile to `camps.json` or the private path in `CAMP_FILE`. Protect that file along with `.explorer-*.json`. Keep any custom profile and camp files out of version control. Back up both before changing machines. A return after the presence timeout starts a new session at camp.

Chat and active avatars are temporary. The host reports the latest utterance rather than a guaranteed message history. The local prototype trusts clients. A name or coat color provides no authentication. Keep the host on a trusted computer or private LAN. The roadmap tracks secure remote participation.
