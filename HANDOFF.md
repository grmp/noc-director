# Director handoff

Read [AGENTS.md](AGENTS.md) first, including its documentation rule for major changes. The owner gives feedback in German and handles playtesting. Use the current worktree and the latest request. See [README.md](README.md) for installation, controls and player-visible behavior.

## Entry points and compatibility

The repository root is the extension. Keep `manifest.json` and `index.js` here. There is no build step. The manifest's `generate_interceptor` calls `globalThis.nocDirector32`. In `index.js`, `target` limits operation to single-character chats. It checks `data.extensions.noc32.active` and falls back to supported card names when the flag is absent. Preserve the existing identifiers and accept old messages without newer fields.

| Location | Purpose |
| --- | --- |
| `extensionSettings.nocDirector33` | Account preferences and optional Connection Manager profile ID |
| `extra.nocSeed32` on the opening message | Initial pairings and planned arrival days |
| `extra.nocDirector32` on the player message | Cached plan, clock, audience and casting state, keyed by chat fingerprint |
| `extra.noc33Instruction` on the player message | Exact instruction, mode and fingerprint for the current turn |
| `[NOC32_SCENE]…[/NOC32_SCENE]` | Temporary system instruction for the narrator |
| `NOC32_REPORT` in the selected narrator reply | Optional elapsed-time correction for that reply |

`mount` and `config` manage settings. In `request`, active Chat Completion uses `generateRaw`. Fixed profiles use `ConnectionManagerRequestService.sendRequest` with the saved ID and extracted content. Never switch global profiles, store credentials or silently change providers. Routing changes apply on the next fresh review. `directive` takes the world reference from the card description before `<continuity>`. `row` prepares bounded history for the Director. Keep private user data outside Git. Only request sanitized examples when necessary.

The numbered sections in `policy` end with the non-paused JSON structure. Keep it aligned with `validate` and the separate pause response. `directive` escapes the card text inside `<world_reference>`. Preview and overnight instructions follow the closing tag.

## Turn lifecycle

1. The interceptor reads the original non-system history and requires a separate temporary prompt array. `fingerprint` covers the message sequence through each turn. Reuse matching plans on regeneration and swipes. Resolve the selected reply when continuing or finding prior state. Edits can invalidate later fingerprints.
2. Eligible short dialogue in Automatic mode can reuse state and advance one minute. Full reviews send current time, prior state, recent history, casting plan and audience context. `policy` describes the model contract. `validate` checks the response and constrains public fields.
3. Save a successful plan on the player message **before** narration finishes. `brief` selects observable facts, time and authorized cues. `inject` inserts the tagged system message before trailing user messages. The private `beat`, model estimates and production reasoning stay out of the narrator brief. The narrator controls reactions, dialogue, NPC creation and updates. Only narrated outcomes establish what happened.
4. If narration stops, the saved plan can already include an arrival or intervention. Check the cached plan, active reply and fingerprint before diagnosing a duplicate or missing event. With **Continue on error**, a failed review can inject a fallback using the last confirmed time, without new arrivals or a new successful plan. Strict mode aborts on review failure.

## Time and OOC

The show day rolls at 06:00 local time. Interpret player intent contextually, including implicit transitions. `scene` covers ordinary play, `skip` cuts forward and `montage` narrates the passage. Both jumps require positive whole minutes. `pause` handles pure meta requests with zero minutes and no new simulation state. `morningGap` is a narrow overnight recovery heuristic for missed transitions.

`resolved` derives the effective clock from the selected reply without rewriting the cached plan. See the [report format](README.md#time-and-pacing). Accept a single valid report with whole minutes from turn start, capped at 10,080. Missing or invalid reports retain the plan. A shorter reply can undo a scheduled audience check through `beforeCheck`. A major-event check survives that correction. The next full review receives `previousTiming` and reconciles location, witnesses and commitments without counting the elapsed time again.

`withoutReport` removes reports from temporary narrator history and Director input. Preserve the stored reply, including NPC records. The [preset generator](_PRESET/NOC32_Preset.html) separately filters complete historical scene blocks. Preserve the protected Tracker, Memory, recall and VectFox boundaries in AGENTS.md.

## Ratings and production

- The model estimates eight factors for each audience from available footage. `scoreAudience` validates integer arrays, applies `audienceWeights` and rounds the combined score once. Keep the [weight table](README.md#audience-and-scene-pacing), prompt order and smoke assertions aligned. Adult chemistry is the largest overall factor and is independent of romance.
- `rate` starts at 65 and applies valid estimates on a full review after 120 game minutes or a new `majorResolution`. Either restarts the interval. Keep the last measured trend between checks. `audienceResult` carries the delta, channel changes, trigger and reason into the next review. Invalid scores preserve the previous measurement.
- `audienceResponse` carries a decline in `declineFrom` until a natural break. Valid scores and a pending or new decline allow a discretionary response. `responded` prevents repeats until a rise clears the response state. A rise also cancels a pending intervention. A protected scene forces `naturalBreak` false, blocking discretionary events, arrivals and optional cuts. Scheduled commitments and offscreen activity follow separate rules. The model judges scene boundaries and relevance.
- The 20 casting lots in `draws` plan zero to three arrivals with probabilities of 10%, 35%, 50% and 5%. An ordinary admission requires an eligible unused planned day, all earlier slots used, no cancellation that day and at least three days since the previous admission. An override requires an eligible production response and a producer explanation of at least 25 characters. Both require a natural break and an unused day. Only the narrator invents the newcomer. Planned counts do not guarantee actual arrivals.

## Diagnostics and verification

`sceneState` shows the latest matching state and the current turn's instruction. `snapshot` supplies the local state view and preview. Preview makes one model request and never commits. The progress popup covers reviews and previews. `traceTurn`, `observeTurns` and `renderInspector` provide the optional session-only Turn Inspector. An exact match confirms that the instruction was present in the observed pre-send prompt. It cannot verify model compliance. Traces can contain private text.

Use `node --check index.js` for syntax and `node smoke.cjs` for mocked routing, failure recovery, legacy turns, timing, swipes, audience scoring and intervention gates. Warnings are expected for negative cases. These checks do not verify the live settings UI, actual profiles, target models or VectFox. Keep those limits explicit when handing off a change.
