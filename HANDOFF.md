# Director handoff

Read [AGENTS.md](AGENTS.md) first, including its documentation rule for major changes. The owner gives feedback in German and handles playtesting. Use the current worktree and the latest request. See [README.md](README.md) for installation, controls and player-visible behavior.

## Entry points and compatibility

The repository root is the extension. Keep `manifest.json`, `index.js` and `style.css` here. There is no build step. The manifest's `generate_interceptor` calls `globalThis.nocDirector32`. In `index.js`, `target` limits operation to single-character chats. The account switch remains authoritative. Explicit chat activation takes precedence over `legacy`, which checks `data.extensions.noc32.active` then the original name pattern when absent. Other cards need no marker and start inactive. Preserve the existing identifiers and accept old messages without newer fields.

| Location | Purpose |
| --- | --- |
| `chatMetadata.nocShow` | Chat enable switch, format (noc/custom), public description and possible custom arrival days, saved via saveMetadata |
| `extensionSettings.nocDirector33` | Account preferences and optional Connection Manager profile ID |
| `extra.nocSeed32` on the opening message | NO OFF-CAMERA pairings and planned arrival days, retained across custom reviews |
| `extra.nocDirector32` on the player message | Cached plan, clock, audience and casting state, keyed by chat fingerprint |
| `extra.noc33Instruction` on the player message | Exact instruction, mode and fingerprint for the current turn |
| `[NOC32_SCENE]…[/NOC32_SCENE]` | Temporary system instruction for the narrator |
| `NOC32_REPORT` in the selected narrator reply | Optional elapsed-time correction and cutaway confirmation |

`mount` and `config` manage settings. In `request`, active Chat Completion uses `generateRaw`. Fixed profiles use `ConnectionManagerRequestService.sendRequest` with the saved ID and extracted content. Never switch global profiles, store Director profile credentials or silently change providers. Routing changes apply on the next fresh review.

`policy` is a single static Director system message. `reviewInput` puts `showFormat`, `closedCast`, `activityMinutes`, `preview` and `overnightGap` in the JSON input for both routes. `show` selects `nocFormat` or the validated chat description. `inject` quotes the public format for the narrator on regular, short, continued and fallback turns. Pause stays separate. Never put private notes into this setting.

`privateContext` reads the active character's name, description, personality and scenario for full reviews and previews. Load the chat link (`chatMetadata.world_info`), primary character link (`data.extensions.world`) and avatar-specific extra links via `loadWorldInfo`. `extraBooks` reads only `world_info.charLore` from SillyTavern's world-info module, matching the avatar filename without its extension. The import assumes the documented third-party install path. Never scan all installed books or trigger narrator activation. Without a primary link use `data.character_book`. A linked but inaccessible primary does not fall back to potentially stale embedded content. A failed source increments `unavailable`. Before sending, recheck chat identity and compare the temporary `reviewScope` snapshot of avatar, primary and chat links, enable switch and connection fields. Never log or persist the snapshot. Changes after dispatch cannot retract the request.

Include enabled entries independently of keyword activation for offscreen continuity. Deduplicate content and merge primary keys. `encode` escapes double opening braces in serialized JSON to preserve literal macros. Treat all sources as data. The Inspector may contain the entire private request. Keep the raw references out of saved plans and narrator briefs. The selected model can still misinterpret evidence. No automatic input cap applies to these sources. See [World Info](README.md#where-world-info-comes-from).

`historyFor` includes message labels. `reviewState` maps old coded fields to named observations in memory for preview and live reviews. It leaves stored replies and plans untouched. `validate` accepts a variable `cast` array with unique nonempty names (120 characters) and statuses (400). The shared prompt includes established non-player roles beyond contestants and reconciles profile updates without assuming entry order is chronological. Initial coverage depends on the model. Missing prior entries carry forward with `lastKnown`. Exit information belongs in status. These are private continuity observations. Identity reconciliation and exits depend on model evidence, history and token budget. The narrator and protected tracker retain sole ownership of NPC records. A format switch preserves prior simulation context. `showKey` prevents reuse of an incompatible plan on regeneration or a short turn. A zero or missing key with a saved pairs string can reuse the old default plan. The next fresh turn after a coded state requires a full review. Continue uses the selected reply.

`planFor` uses positional pairing for new default openings on all cards, honoring a valid numbered pairIndex or existing pairs string. Custom shows use explicit days, no seating and no admissions or overrides with an empty list. On returning from Custom, recover a 3.4.0 overwritten opening draw from the latest surviving non-custom plan when available. The original calendar and audience rules apply across formats. `previewShow` uses the same schema without committing. See [chat setup](README.md#choose-a-show-for-this-chat) for defaults and limits.

`row` prepares bounded history for the Director. Keep private user data outside Git. Only request sanitized examples when necessary.

The seven steps in `policy` start with the live transition decision and three illustrative cases. They end with the non-paused JSON structure. Keep the response template aligned with `validate` and the separate pause response. Preview requests the full scene at zero minutes via previewTask and rejects pause-only output without retry. Live OOC pauses remain valid. The overnight adjustment concerns a possible missing interval in live play.

`sceneContext` formats the fields selected by `brief` and `fallback` as one line per field. The text inside the scene tags is display and model input, not a JSON interface. Custom readers that parse its old punctuation need updating. Stored instructions retain their original text until replaced. `sceneVoice` supplies narration guidance, while `pauseNote` stands alone. The connection test asks only for OK and still accepts any nonempty reply.

### Prompt review

This is a local design checklist, not a vendor score or a model evaluation. Review the rendered Director request (including preview and overnight variants), narrator instruction (including short turns, continuations, pauses and recovery) and connection probe. Apply examples and data boundaries only where the task requires them. Each row counts once per cited guide. A pass requires the property on every applicable path.

Sources are [OpenAI](https://developers.openai.com/api/docs/guides/prompt-engineering) (O), [Mistral](https://docs.mistral.ai/inference/prompting) (M) and [Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) (A).

| Check | Guides | Evidence | Result |
| --- | --- | --- | --- |
| Identify the role and goal for complex tasks | O M A | Director role, executive producer assessment, narrator ownership | Pass |
| Separate standing rules from turn input | O M A | System and user messages in `request`, tagged scene instruction apart from chat | Pass |
| Delimit mixed reference material | O M A | JSON show format, XML example group, labeled scene facts with quoted strings | Pass |
| Organize complex instructions by task | O M A | Seven numbered steps, named narration and timing sections | Pass |
| Specify response form | O M A | One shared cast schema, pause, report placement and template, OOC-only reply, OK probe | Pass |
| Provide relevant context | O M A | Bounded history and time state for reviews, selected public fields for narration | Pass |
| Show contrasting cases for ambiguous decisions | O M A | Three transition examples and channel trend scenarios | Pass |
| Include multiple complete input/output demonstrations for complex tasks | O M A | Decision examples and templates only. Full turns would add cast and story details that could bias narration. | Open |
| Resolve conflicting instructions | M A | Live versus preview, pause exits early, private beat separate from public fields | Pass |
| Prefer descriptive scales | M | Numeric arrays required by `scoreAudience` despite verbal anchors | Open |
| Explain the reason for critical constraints | A | Previous elapsed time already included, limited knowledge from available footage | Pass |
| Keep reusable instructions before variable reference material | O | Static policy precedes format and history | Pass |

Equal weighting gives OpenAI 8/9, Mistral 8/10 and Anthropic 9/10. Recheck against the linked guidance when changing prompts. The checklist covers prompt design across providers. It excludes model selection, API-specific features and tool use. The smoke checks validate structure and routing locally. They cannot establish compliance by a live model.

## Turn lifecycle

1. The interceptor reads the original non-system history and requires a separate temporary prompt array. `fingerprint` covers the message sequence through each turn. Reuse matching plans on regeneration and swipes. Resolve the selected reply when continuing or finding prior state. Edits can invalidate later fingerprints.
2. Eligible short dialogue in Automatic mode can reuse state and advance one minute. Full reviews send current time, prior state, recent history, casting plan and audience context. `policy` describes the model contract. `validate` checks the response and constrains public fields.
3. Save a successful plan on the player message **before** narration finishes. `brief` selects observable facts, time and authorized cues. `inject` inserts the tagged system message before trailing user messages. The private `beat`, model estimates and production reasoning stay out of the narrator brief. The narrator controls reactions, dialogue, NPC creation and updates. Only narrated outcomes establish what happened.
4. If narration stops, the saved plan can already include an arrival or intervention. Check the cached plan, active reply and fingerprint before diagnosing a duplicate or missing event. With **Continue on error**, a failed review can inject a fallback using the last confirmed time, without new arrivals or a new successful plan. Strict mode aborts on review failure.

## Time and OOC

The show day rolls at 06:00 local time. Interpret player intent contextually, including implicit transitions. `scene` covers ordinary play, `skip` cuts forward and `montage` narrates the passage. Both jumps require positive whole minutes. `pause` handles pure meta requests with zero minutes and no new simulation state. `morningGap` is a narrow overnight recovery heuristic for missed transitions.

`resolved` derives the effective clock from the selected reply without rewriting the cached plan. See the [report format](README.md#time-and-pacing). Accept a single valid report with whole minutes from turn start, capped at 10,080. Missing or invalid reports retain the plan. A shorter reply can undo a scheduled audience check through `beforeCheck`. A major-event check survives that correction. The next full review receives `previousTiming` and reconciles location, witnesses and commitments without counting the elapsed time again.

`withoutReport` removes reports from temporary narrator history and Director input. Preserve the stored reply, including NPC records. The [preset generator](_PRESET/NOC32_Preset.html) separately filters complete historical scene blocks. Preserve the protected Tracker, Memory, recall and VectFox boundaries in AGENTS.md.

## Viewer-only cutaways (3.8.0)

`cutSince` on the plan starts at the first new turn base, including legacy chats. Only `resolved` reading a single valid selected report with boolean `cutaway:true` moves the effective baseline to the corrected end clock. The stored plan remains unchanged for swipes. Missing or inaccurate reports can cause repeats or false resets. Continue adds no second report. Reviews and previews receive `cutawayMinutes` at turn start. The model adds planned time for the 30/60 minute guidance. At 90 minutes unprotected short turns require review. `brief` requests a glimpse even without a specific idea at an eligible natural break. Protection, no break, an admission or an intervention defer it. No audience decline is required.

## Scene dashboard (3.10.0)

The manifest loads `style.css` scoped to `#noc33-scene`. Up to 1100px the Details button reveals the tools. At container widths up to 760px the clock and rating share the first row, followed by full-width location and event tiles. Nearby text and the event title each allow two lines when collapsed. The trend uses `data-dir` (up/down/flat/none). The location and Up next disclosures expand directly. The labeled `.noc-recalc` button stays inside the rating tile and uses `data-queued` for highlighting. `refreshScene` displays the resolved turn clock, plan location and nearby text, rating trend and countdown. Scene gives unabridged text, the event target and derived rating and cutaway times. Values reflect the latest matching plan and selected timing report. No new state or model calls. Keep the inspector in `.noc-tools` with the other disclosures.

- `refreshScene` toggles a session-only `ratingRequests` entry per character and chat. The next fresh review bypasses short-turn reuse. Only saving a valid Manual assessment consumes it. Manual takes label precedence over simultaneous automatic triggers. Like major checks it survives time corrections in `resolved`.
- The shared policy asks for optional `nextEvent` with a calendar stamp matching `now.stamp`, an approximate flag and optional public title (60 characters) and preview (180). A title with a null stamp has no timer. Old time-only plans still work. Text is bounded, filtered and rendered with textContent. The model decides what is public and may misclassify it. Never fall back to private game or producer notes. `plannedEvent` checks the date and retains the first turn start for an unchanged target. `eventProgress` uses the resolved clock, clamps at due and hides the meter without a usable target. Short turns inherit the target. A format change excludes the old target from display and review input. Older plans need no migration. Model estimates may drift. The display has no scheduling authority and never adds cues to narration.

## Ratings and production

- The model estimates eight factors for each audience from available footage. `scoreAudience` validates integer arrays, applies `audienceWeights` and rounds the combined score once. Keep the [weight table](README.md#audience-and-scene-pacing), prompt order and smoke assertions aligned. Adult chemistry is the largest overall factor and is independent of romance.
- `rate` starts at 65 and applies valid estimates on a full review after 120 game minutes, on manual request or on a new `majorResolution`. Each restarts the interval. Keep the last measured trend between checks. `audienceResult` carries the delta, channel changes, trigger and reason into the next review. Invalid scores preserve the previous measurement.
- `audienceResponse` carries a decline in `declineFrom` until a natural break. Valid scores and a pending or new decline allow a discretionary response. `responded` prevents repeats until a rise clears the response state. A rise also cancels a pending intervention. A protected scene forces `naturalBreak` false, blocking discretionary events, arrivals and optional cuts. Scheduled commitments and offscreen activity follow separate rules. The model judges scene boundaries and relevance.
- For NO OFF-CAMERA the 20 casting lots in `draws` plan zero to three arrivals with probabilities of 10%, 35%, 50% and 5%. An ordinary admission requires an eligible unused planned day, all earlier slots used, no cancellation that day and at least three days since the previous admission. An override requires an eligible production response and a producer explanation of at least 25 characters. Both require a natural break and an unused day. Only the narrator invents the newcomer. Planned counts do not guarantee actual arrivals.

## Settings (3.14.1)

`mount` groups chat setup, connections, limits, diagnostics and previews. The chat selector in `decisionManager` replaces the separate API checkbox. `config` overlays Inspector for both modes and Automatic for active only when chat and character match. Always persist from `accountConfig` so editing unrelated controls cannot save these overrides. The affected fields are locked until disarmed. Store only off, observe or active in chatMetadata.nocDecisionMode via saveMetadata. Missing or unknown values mean off. Restore after mount, chat reset, show save, account enable or connection save. Missing keys and connection edits pause requests. Off restores account behavior. No migration. Existing zero skip limits still prevent reuse.

## Decision observer (3.11.0)

`decisionManager` defaults to tab-only. Since 3.12.0 an explicit account save writes endpoint, model and plaintext key to `extensionSettings.nocDecision` via `saveSettingsDebounced`. Keep this separate from Director configuration. Only reuse a saved key for its saved endpoint. Changing the endpoint invalidates reuse. Clearing the key retains the saved endpoint and model. A server settings backup or another open tab may still contain the key. `resetTraces` disarms the chat binding. After cached paths exit, `observeDecision` runs without awaiting either a short or full turn. It strips HTML comments from copies of up to four messages and sends one System One request with four named noul questions. `decisionRequest` validates probabilities and returns only a summary or safe status. Only the originating inspector trace receives it. Passive mode adds no saved fields or routing changes. A reset discards the trace but cannot retract a dispatched request.

The optional Node adapter `decision-bridge.cjs` accepts one configured browser origin, binds 127.0.0.1:8787 and forwards only to TypeSafe with redirects disabled. It holds no configured key. Direct TypeSafe preflight rejected localhost:8000 during development. See [setup](README.md#optional-decision-api-3130) for trust boundaries. Browser timeout is 15 seconds, upstream timeout 13 seconds. Run `node decision-smoke.cjs` with loopback access for mocked settings, interceptor and real local HTTP with simulated upstream. This does not verify a paid request, browser permissions or decision quality.

## Decision Log (3.12.0)

`decisionEntries` reads up to ten latest matching player turns from `sceneState` using the history fingerprints. It summarizes saved plans, pause or fallback instructions and current review status. `resolved` supplies selected timing, rating corrections and optional cutaway confirmation. Show producer comments as model notes. Never infer that an authorized cue was narrated. A matching session trace can add observer scores by user message identity and hash. Passive history requires no new calls. Replaced plans, discarded replies and rejected proposals cannot be reconstructed. `renderDecisionLog` uses text nodes in a separate spoiler disclosure and does not require the inspector.

## Active review filter (3.13.0)

`decisionManager` arms either passive observation or active filtering per chat with the inspector enabled. Both share the saved connection. Active `decisionState` labels the latest narration and current player action. Since 3.13.2 up to two older messages (last 400 characters each since 3.13.4) appear under `earlierContext` for reference resolution only. Route version 6 (3.13.5) requires high confidence in both a routine action and ordinary interaction, with low risk for player intent, movement and scene ending. Noul criteria distinguish realized actions from background activity, anecdotes and proposals. The current route gets a second subtotal in mixed histories. Version 3 (3.13.2) clarifies intent and production questions. On successful filter responses in Automatic, `activeHistory` walks matching plans back to the last full review and retains that player action onward, with a four-message minimum inside the configured limit. Recovery, missing cast and changed context keep the original window. `originalInput` captures the baseline size before reducing reviewed history. Passive mode retains four messages. Only active mode awaits Jev. `requiredReview` guards continuity, recovery, confirmed time corrections, cast records, scene boundaries, production and activity limits before a new one-minute continuation. `filterDecision` requires routine and ordinary >= .70 and all risks <= .30 using unrounded answers. Missing or invalid responses fall back to the exact 3.12 predicate (`legacyLight`). A matching elapsed report is safe to consume on active reuse. Remove its reported value before saving the next turn. Keep the event countdown display-only.

`extra.nocRoutes` on player messages holds a fingerprint and active attempt summaries only. No raw API content, credentials, private references or narration. `routeUsage` compares dispatched Director calls to the 3.12 predicate on the same state and charges additional calls against savings. `chatUsage` totals matching history independently of the ten-entry detail view. Estimates use UTF-16 lengths / 4 rounded up per input and output, zero hypothetical output for avoided calls. No billing claims. The usual payload is built locally for skipped baseline reviews. No migration. Run `node active-smoke.cjs` for mocked routing, timing, cast, manual checks, recovery, cache, uncertainty and accounting. See README for limits.

`compareFilter` re-evaluates the latest attempt on up to 25 matching recorded turns, using the current Decision connection. The replay holds incoming plans and selected replies fixed except for the consecutive skip count. It uses original prompt sizes and recorded or mean response sizes. It excludes speculative output for avoided calls. Results are temporary and separate from actual usage. See README for limits.

## Diagnostics and verification

`sceneState` shows the latest matching state and the current turn's instruction. `snapshot` supplies the local state view and preview. Preview makes one model request and never commits. The progress popup covers reviews and previews. `traceTurn`, `observeTurns` and `renderInspector` provide the optional session-only Turn Inspector. An exact match confirms that the instruction was present in the observed pre-send prompt. It cannot verify model compliance. Traces can contain private text.

Use `node --check index.js` for syntax and `node smoke.cjs` for simulated chat controls, generic cast continuity, format changes, embedded and linked lore, preview, mocked routing, failure recovery, legacy turns, timing, swipes, audience scoring and intervention gates. Warnings are expected for negative cases. These checks do not verify the live settings UI, actual profiles, target models or VectFox. Keep those limits explicit when handing off a change.
