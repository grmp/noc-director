# Reality TV Director

Director is a SillyTavern extension for single-character chats with any card. It reviews the scene before the narrator responds. You can keep your existing character card, preset and saved chats.

## Installation

1. If you installed Director manually, move the old `noc-director` folder outside the extensions directory as a backup. Keep only one copy active.
2. Open **Extensions → Install Extension** and enter this repository's Git URL. The SillyTavern server needs read access. Keep credentials out of the URL. For manual installation, place the repository in `public/scripts/extensions/third-party/noc-director` with `manifest.json` at the root of that folder.
3. Reload SillyTavern and open **Reality TV Director** under **Extensions**. Use the active Chat Completion connection or select a saved profile with a model. Reopen the panel after editing profiles. **Test Connection** sends a short request without chat data. A response confirms connectivity only.
4. In **Current chat**, choose a format and save as described below. Send a regular in-game message. After the first successful in-game review, **Show Current State** and **Run Simulation · Preview** can use the saved state. Loading the extension alone sends no model request.

**Decision settings** — On an existing active chat with a saved Decision connection, choose **Active review filter** once. The mode saves immediately per chat and returns on reload or chat switch. Older chats start Off. The mode and rating controls travel with the chat. The connection stays separate. Expand **Director connection** for the review profile and connection test, **Advanced settings** for limits and timing, or **Tests & previews** for comparison and state tools.

To update a Git installation, use SillyTavern's extension updater and reload the page. For a manual update, back up the old folder outside the extensions directory and replace it with the new one. You can continue an existing chat. Send a new message to see the updated review behavior. Regenerating a reply can reuse the previous plan.

**Upgrading to 3.33.0** — Replace `index.js`, `manifest.json` and `style.css` together and reload SillyTavern. The [Production window](#production-window) tracks newly issued cues. Older plans stay playable without conversion.

**Upgrading to 3.32.0** — Replace `index.js`, `manifest.json` and `style.css` together and reload SillyTavern. No configuration or save conversion is needed. Old plans display Attentive until a fresh review. Higher [Director tension](#director-tension) can increase review frequency and cost.

**Upgrading to 3.28.0** — Replace `index.js` and `manifest.json` together and reload SillyTavern. Active routing no longer rejects or truncates the latest narration at 3,200 characters. This can avoid forced Director reviews, but increases Decision input, cost and private dialogue exposure; provider context limits and, when used, the local bridge's 65,536-byte transport limit still apply. If a Decision request for narration over 3,200 characters fails, a full Director review is forced instead of Automatic reuse. Observation and legacy comparison limits are unchanged. No save conversion is required.

**Upgrading to 3.27.0** — Back up the old folder, replace `index.js`, `style.css` and `manifest.json` together, and reload the SillyTavern page. Existing chats use the [compact dashboard](#compact-dashboard) immediately. No save conversion or server restart is required.

**Upgrading to 3.26.0** — Replace `index.js` and `manifest.json` together and reload SillyTavern. No settings or save conversion are needed. In **Decision Log · spoilers**, the Director 3.26.0 summary starts at zero active decisions. Older attempts remain in the chat total. When all attempts belong to this release, one heading covers both totals.

**Upgrading to 3.25.1** — Replace `index.js` and `manifest.json` together and reload SillyTavern. No card, preset or save conversion is required. In **Active review filter**, a protected scene with only a pending decline can now use bounded routine short turns instead of forcing a Director review every turn. The decline remains pending; arrivals, events, unprotected declines and all other guards still require full review. A discretionary response can therefore wait until the scene ends or the next mandatory review. The Decision Log shows `Reuse` instead of `Full review · Arrival, intervention or pending decline` for an eligible protected turn.

**Upgrading to 3.25.0** — Replace the extension folder and reload SillyTavern. Keep the existing preset, cards and saves. The narrator now receives the simulated world state automatically. This increases narrator input tokens, especially with a large cast. The narrator provider and the saved **Last Director instruction** can now see offscreen secrets.

**Upgrading to 3.24.0** — Replace `index.js` and `manifest.json` together and reload SillyTavern. No card, preset or save conversion is required. Active timing checks now use situational criteria and report-aware reuse. Existing Decision Log entries remain readable as legacy timing; scores from different timing versions are not directly comparable. Playtest the new subjective 30% thresholds before relying on them for critical timing decisions.

**Upgrading to 3.22.0** — Replace `index.js`, `style.css` and `manifest.json` together and reload SillyTavern. No card, preset or save conversion is required. Reloading clears a queued **Direct next turn** direction; instructions already generated and saved for a turn remain available for same-turn regeneration, swipes and Continue.

**Upgrading to 3.21.0** — Existing Decision connections continue to use the standard model for live audience ratings. To select a separate model only for those ratings, open **Decision Connection Manager**, clear **Use standard model for live audience ratings**, enter **Separate live audience model** and save the connection. Routing, observation and timing checks keep using the standard model. Replace `index.js` and `manifest.json` together and reload the page. No card, preset or save conversion is needed.

**Upgrading to 3.19.0** — Existing chats keep their saved ratings and custom multipliers. The next live rating uses four new [Dynamics controls](#live-ratings) with their defaults. Reload the page after updating. No extra model requests or save conversion are required.

**Upgrading to 3.18.0** — Existing Active chats automatically use [live ratings](#live-ratings) with a working Decision connection. This adds one paid background request per completed scene reply. Select **Off** to avoid Decision calls. No bridge or preset change is needed. Opening a chat can save reconstructed timestamps locally without a model call.

**Upgrading to 3.6.3** — Full reviews and previews now send private card and lorebook context to the configured Director connection. Check that connection before sending a message. The next full review reads the current sources. Cached turns keep their existing plans. No card or preset conversion is needed. See [World Info](#where-world-info-comes-from) for scope and cost.

## Optional Decision API

Off by default. Choose **Observe only** for passive comparison or **Active review filter** for routine turn reuse, timing checks and live ratings in Automatic simulation. After replacing the extension folder, reload SillyTavern. If you run the optional local bridge, restart that Node process so it forwards Decision model usage and model information. The bridge accepts request bodies up to 65,536 bytes; larger requests receive HTTP 413 and can trigger the long-narration full-review fallback.

1. For NanoGPT use `https://api.nano-gpt.com/api/v1/decisions` with `typesafe/jev-latest` and skip the bridge. For direct TypeSafe access via the local bridge, open a terminal in the installed extension folder on the **browser computer**. With Node.js 20+ run `node decision-bridge.cjs http://127.0.0.1:8000`. Replace the last argument with the exact SillyTavern origin from your address bar, including scheme and port (for example `http://localhost:8000`). Keep the terminal open. Stop with Ctrl+C. No npm install is needed.
2. In an active Director chat open **Decision Connection Manager**. Keep the local API endpoint `http://127.0.0.1:8787/v1/systemone` and standard model `jev-latest` or enter another trusted [System One](https://docs.typesafe.ai/api/system-one) endpoint and model. Direct browser connections require CORS support and HTTPS or loopback HTTP. OpenAI chat endpoints are incompatible.
3. Enter the API key last. To reuse the connection across chats, reloads and browsers, select **Save connection to account** once. **This stores the key in plain text in server-side SillyTavern settings and potentially backups.** Use a revocable key. Skip saving for tab-only use. **Test Decision API** sends one potentially billable synthetic question. A result such as `test 99%` confirms a valid response. Check the bridge terminal, origin and browser network permissions on connection errors. Check the API key on HTTP 401.
4. Select **Observe only** or **Active review filter** under **Decision mode · this chat**. This immediately enables paid requests and Turn Inspector for this chat. Active also selects Automatic, even if your account uses Every turn. Select **Off · Director only** to restore your account defaults. In **Observe only**, the following comparison is available. On a new turn, open **Turn Inspector** and compare **Decision observer** with the Director request and output. For example, a short “Yes” after a consequential proposal might show high `review` even when Automatic reused the plan. Percentages estimate the chance of yes for a fresh review, scene protection, a natural break and an actual consequential change. They are independent estimates.

**Model selection** — The standard model always handles observation, active routing, paired comparisons and timing checks. **Test Decision API** tests this standard connection. Live audience ratings use the same model by default. To separate them, clear **Use standard model for live audience ratings**, enter **Separate live audience model** and save the connection or keep it tab-only. Both models use the same endpoint and API key. Saving stores these model preferences with the connection; clearing the key preserves them. If the separate model is empty or invalid, Active routing and timing checks continue with the standard model, but live ratings pause and Director ratings follow their normal schedule. Save the connection or reselect the mode after editing to apply it. The standard connection test does not validate the separate model; check that the next completed in-game reply receives a live rating without an audience error.

Observe sends up to four non-system messages with up to 1,600 characters each. Active routing sends a structured snapshot with two preceding excerpts of 400 characters each, the complete latest narration without the former 3,200-character cap, the player action (up to 1,600), and the previous Director scene's clock, place, nearby people, visible activity, protection and public event title and time when available. Longer narration increases Decision input, cost and private dialogue exposure and remains subject to provider context limits and, when used, the local bridge's 65,536-byte transport limit. HTML comments are removed. Dialogue may contain secrets. Neither mode includes a separate card, lorebook, producer plan, audience metrics or Director prompt. Cached turns, continuations and previews skip routing. New narration after a cached plan or continuation still qualifies for live ratings. Only routing and timing checks wait for the Decision model (up to 15 seconds per request).

Only use trusted endpoints and a trusted local machine. The bridge listens on IPv4 loopback and forwards the key and request to TypeSafe over HTTPS. The masked key remains accessible to scripts on the page. A saved key is reused only for its saved endpoint. Editing the endpoint clears the input and stops key reuse until reload or another save. Editing connection details, switching chats, applying chat settings or disabling Director stops observation. After one successful **Test Decision API**, editing connection details keeps the selected mode (requests pause until the connection is valid again) and saves it for the current chat. **Clear key** removes the key from this tab and current account settings. Reload other tabs. Backups are unaffected. Reloading restores the saved account connection and the current chat’s mode. Upgrading from 3.11.0 requires entering the old tab-only key once. Already sent requests cannot be recalled.

### Active review filter

Explicit OOC messages and required continuity checks go straight to Director. These include offscreen checks, a due cutaway review, cast updates, arrivals, events and unprotected pending production responses, timing corrections and the reuse limit. A protected scene with only a pending decline may instead use bounded routine reuse; the decline stays pending and all other guards still apply. A queued **Direct next turn** direction also forces a deterministic full review and skips Decision routing, even when short-turn or Active-filter reuse would otherwise apply. The raw direction is not added to the routing request. Otherwise one [System One request](https://docs.typesafe.ai/patterns/fan-out) asks twelve independent [yes/no questions](https://docs.typesafe.ai/primitives/noul). The player action must fit a routine minute with probability at least 70%. Each change probability must be at most 30%. The change checks cover player location, foreground attendance, scene or activity, OOC, time jumps, consequential decisions, revelations, conflict, relationships, production and a natural opening. Uncertainty requires a review. A timeout, malformed response or network failure uses the account's **Automatic** or **Every turn** routing for that turn. Automatic fallback uses the report-aware short-dialogue rule, and required reviews still take precedence. A failed Decision request for narration over 3,200 characters forces a full review instead of Automatic reuse.

Valid narrator reports no longer disable routine reuse by themselves. Harmless ordinary-scene mismatches and shortening an ordinary scene can still reuse the previous plan. Invalid reports, correction or jump mismatches, and an ordinary positive uncounted gap greater than three minutes still force a review; apart from the protected-decline exception above, the other continuity and production guards are unchanged.

Open **Decision Log · spoilers** after a new turn. A casual answer can show a one-minute reuse. An acceptance of a binding offer can show a full review with `commitment` as the decisive assessment. Live recalculation sends only an audience request. The proposed timing can still need a separate check. The last ten matching turns show the unrounded probabilities, routing reason, relevant request latencies and failures. Timing entries also show the timing version, trigger, selected criteria, thresholds and replan source and reason; older entries are labeled as legacy timing. Totals cover matching active attempts saved since 3.26.0, including retries; attempts saved before 3.26.0 appear in a separate untagged legacy section and never mix into these totals. Mixed histories also show the current filter summary when it covers a distinct set of attempts. Active scores and usage remain in the chat and its exports. Observe still keeps its scores only in the current tab.

On active Automatic reviews with a matching full plan and cast, the Director uses the previous plan and the history from that review’s player action onward, keeping at least four messages within your history limit. This can omit earlier dialogue details. Recovery and Decision API failures use the original history window. The log shows any reduction.

**Added calls** breaks down extra first reviews (Decision routing, mandatory review or API fallback) and extra reviews (Direction repair, Decision timing, local clock or both). Missing evidence appears as unknown; only attempts saved before 3.24.0 can lack it, and they are listed in the separate untagged legacy section. For example, `Timing + local clock 1` counts one extra call. Timing triggers explain why the model was consulted. Flagged criteria show which checks requested a revision. Both lists cover model-requested revisions and can overlap. Compare the release’s net percentage with the entire chat after several turns. Positive means fewer calls than 3.12, negative means more. Scene mix can affect the comparison.

**Decision Log** compares Director calls and token estimates with 3.12 on the same incoming states. Director token estimates divide input and returned text lengths by four, rounded up separately. An avoided review counts its original input and zero hypothetical output. Decision model usage comes from the API when available. For calls without reported usage, the input estimate uses serialized request content and the output is unknown. To compare total cost, apply the respective provider rates to the Director and Decision model input and output totals. Use actual billable counts and rates for the acceptance test, including provider-specific charges. The [TypeSafe model page](https://docs.typesafe.ai/models) describes direct TypeSafe billing.

For acceptance testing, label 50 or more matching Ex Island turns before reading the outcomes. Mark critical changes, ordinary turns and reviews required by a saved limit or continuity check. Count mandatory routine reviews separately and include them in the total review rate. With the default limit of two consecutive reuses, a long stretch of routine turns still requires roughly one full review in three. The 60% savings targets depend on the session's 3.12 baseline and mix of play. Compare request latency and actual billed cost with the Decision model included.

## Choose a show for this chat

Version 3.18.0 keeps the folder name and existing account preferences. Recognized NO OFF-CAMERA chats continue automatically with their original cast, openings and pairings. No card, preset or save conversion is required. Other chats start with Director off. Group chats remain unsupported.

1. Open a single-character chat and go to **Extensions → Reality TV Director**. Leave the account-wide **Enable Director** switch on.
2. In **Current chat**, check **Run Director in this chat**. Choose **NO OFF-CAMERA** (default) or **Custom**. On every card the default supplies the Mallorca dating format and adapts to the actual cast. It does not import the original profiles or their secrets.
3. For **Custom**, describe the public premise, roles, setting, schedule and stakes in plain text (up to 8,000 characters, no markup, braces or Director tags). The Director and narrator receive this text. Keep private information out. For example, “Six chefs share a mountain lodge. A guest judge assigns a team breakfast each morning. The best team after five days wins.” Leave **Possible arrival days** blank for a closed cast, or enter days such as `2, 5, 9` in increasing order at least three days apart. These are opportunities. A production override remains possible for open casts.
4. Select **Save chat settings**. After a successful review, check **Show Current State** for `cast` with individual names and statuses. For the cooking example you should see the established chefs without a required set of ten villa residents. The review asks for established hosts, judges and recurring staff as well as contestants. An offscreen host can have unknown activity without appearing in the scene. The narrator establishes new people. The Director tracks their activity from chat evidence. A missing status carries forward as `lastKnown`. Larger casts may require more **Output tokens**.

For **Custom**, the Director and narrator use the selected show rules for future play and keep established characters and events. A cooking competition can have judges and guests without assuming dating ceremonies or a paid stream. Audience weights stay fixed. After updating, check **Last Director instruction → Public show format** on a new in-game turn. In **Turn Inspector → Director input**, the system text stays the same across cards and shows. The JSON below it contains `showFormat` with the selected premise. Existing coded NOC statuses become named entries for the next full review. Previously saved messages remain unchanged.

The choice stays with this chat. Changing the format keeps past events, clock and ratings. Returning to NO OFF-CAMERA reuses its original pairing draw and planned arrival days. If 3.4.0 overwrote the opening draw, Director recovers it from an earlier NO OFF-CAMERA turn when available. Without a surviving copy it draws again. The next new player turn gets a full review. Start a fresh chat for an unrelated show. An existing card or preset can still influence the narrator. Use a compatible premise. The clock defaults to Day 1 at 20:35 on July 12, 2025 unless the opening supplies a time followed by `Day #N`. All formats share the timing, ratings and scene protection rules below.

## Using Director

The Director tracks time, nearby characters, offscreen activity and production decisions. The narrator writes the scene, chooses how characters react and maintains NPC records. Scene protection blocks discretionary production interruptions. The narrator decides when the conversation ends.

After updating the extension and reloading SillyTavern, open **Last Director instruction** on a new story turn. The public format comes first after the common rules. **Scene context** contains facts. **Turn cues** appears only when needed, for example to open at a jump destination. Your preset guides prose style. No preset edits, settings changes or chat migration are required. Provider caching depends on the full request.

Both prompts ask the models to consider what a character has already done today before starting a familiar activity again. For example, after Tom has cooked for the group, he can answer a question about his fee and still cook the dinner he agreed to prepare later. This applies automatically across formats on the next in-game turn after updating and reloading SillyTavern. You can continue your existing chat. Results depend on the models and the history they receive.

Outside live mode, **Recalculate rating next turn** in the panel opened by the rating score queues one full review in this chat, even for short dialogue. Click **Rating queued · Cancel** to undo it. Reloading clears the request. Cached replies, previews, OOC pauses, clock-only corrections and failed or invalid assessments leave it queued. A valid **Manual** result restarts the 120-minute interval and follows normal audience and production rules.

### Direct next turn

Select **Direct** in the dashboard to write an optional production, scene-focus or pacing direction of up to 2,000 characters. Select **Queue instruction** to save it for the next new turn. The button then reads **Queued** and reopens the existing text. **Clear** removes the queued direction or the current draft. Empty and overlong input is rejected, and the direction controls and textarea are disabled while a review is pending.

Queuing forces a full Director review even when short-turn reuse or the Active review filter would otherwise apply. The raw text goes only to the configured Director model as `playerDirection`. The Director formulates a separate, validated `narratorInstruction` of at most 600 characters; the raw text is not forwarded to the narrator and is not added to Decision routing, observation, timing checks or live-audience requests. The narrator receives only the generated instruction under **Player-approved direction**, within its existing responsibilities. Player choices, independent character decisions and NPC ownership remain open.

For multi-step directions, the Director must preserve every compatible step in order. For example, an immediate arrival can be followed by an announcement of randomly paired dates. If the generated instruction is missing, blank, a dash, over 600 characters or unsafe, Director makes one additional potentially paid request per generation. Check **Turn Inspector → Direction repair** for the reason and **Errors** for a final failure. A failed repair leaves the direction queued. Validation cannot detect every omitted step in otherwise valid text. Reload after replacing `index.js`, then queue your direction.

Starting with 3.29.0, queued directions take priority over discretionary production preferences. For example, queue “Introduce one new contestant immediately.” In an open cast, the narrator should introduce them this turn even during a protected scene, outside scheduled days or without a ratings decline. The day counts toward future automatic spacing. Custom shows without arrival days stay closed. A reported conflict leaves the request queued for editing. Check **Last Director instruction** because the model can misinterpret free text. Replace index.js and manifest.json together and reload before queuing.

In 3.29.1 the Director is instructed to pass along only the requested scope. Asking for an arrival leaves the narrator free to decide who answers a pending question, whether anyone speaks and where the scene ends.

The direction applies to one turn only. Regeneration, swipes and Continue reuse the saved generated instruction for that same turn without another Director call; later turns do not inherit it. Cached replies do not consume a newly queued direction. Previews send `playerDirection: null` and leave both queue and chat unchanged. OOC pauses, clock clarifications, clock-only corrections, invalid reviews, soft fallback and strict failures leave the direction queued. Changing the queued value asynchronously during a review aborts that review instead of applying a different direction.

The raw queue is session-only, isolated by character and chat, and cleared by reloading. It is never written to chat metadata. After successful story processing the queue is consumed. The generated instruction is saved in `extra.nocDirector32.data.narratorInstruction` and the turn's `extra.noc33Instruction`, so it remains available for same-turn reuse and appears in chat exports and **Last Director instruction**.

For example, queue “Increase pressure around the group's established decision, but do not choose its response.” Send the next player message and confirm that a full review occurs. Open **Last Director instruction** and inspect **Player-approved direction** for the Director-formulated guidance rather than the raw text. Regenerate or Continue to confirm reuse, then send a later turn and confirm that the block is not inherited.

**Up next** shows the next major event, show day, start time and remaining game time. Open it for a short preview of the announced activity and stakes. For example, at 16:30 a fixed firepit ceremony can show **Firepit · Day 2 · 18:00** with **1 h 30 min** remaining. **≈** marks estimates. Times before 06:00 carry a night label and belong to the preceding show day. The bar fills from the first plan for that time. **Due now** never forces a scene change.

An announced event without a start shows **No time yet**. A time without a public title shows **Next major event**. Older plans keep their countdown until a new full review can supply a title. No extra model call is made. The Director is asked to use public information only, but can misjudge what was announced or revise a time.

The narrator decides who arrives and how the newcomer enters the story.

### Production window

Select 🎬 in the scene bar to open a separate modal window. Its number counts open cues in this chat. A new cue still flashes unless reduced motion is enabled. The icon can change to 💣 for arrivals, ⚡ for exceptional interventions or 📅 for a scheduled start. A countdown alone never counts. Close the window with **Close** or Escape.

Expand any row to see the original cue, issue time, last review, elapsed game minutes and the Director’s explanation. **Open** contains Pending, In progress and Deferred items. **History** shows the last 20 closed items (Executed, Ignored or Obsolete). A date offered and declined counts as Executed. The participants decide whether to accept.

Regular Director reviews assess offers, arrivals, scheduled events and manual directions. For manual directions the original cue is the generated instruction. It is never automatically queued again. Opening the window makes no request. Outstanding items add text to regular reviews. The model can miss evidence or misclassify a cue. Skipped reviews leave its status unchanged. Assessments are saved in chat exports.

### Compact dashboard

The dashboard puts the game day, clock, location, rating, trend, Director tension, event countdown and turn controls on one row when there is room. **Nearby** shows who is nearby on a separate line. Select the location or **Nearby** to read the full location and list, including any text shortened to fit. On narrow chats, the top row wraps into several rows.

Select the rating score for **Dynamics**, **Statistics** and **Recalculate**, or **Recalculate rating next turn** outside live mode. Select the event title or countdown to see the scheduled time, progress meter and public preview. **Direct** opens the next-turn instruction. The turn button, for example **#337**, opens the full turn status, **Scene**, **Decision Log · spoilers**, **Audience details · spoilers**, **Last Director instruction** and the **Turn Inspector** when enabled. The dot on the turn button shows simulation status. The intervention icon still opens its own preview when a cue is available.

For example, the Nearby line can show “Nick returning; Kira at the bar.” A longer list opens in full when you select the line. An event with a countdown of **26 h 15 min** opens to show its scheduled day and time. Before the first review the bar shows the starting time and initial rating.

Tap the location for the full list of nearby characters. On narrow screens tap **Details** to reveal the panels. Open **Scene** for the full location and nearby list, the event day and time, the live rating mode or minutes until the scheduled rating check, the Director tension and the cutaway timer. Outside live mode, 45 minutes after a rating check, 75 minutes remain until the scheduled check. A major event, manual check or strong shift can reset that interval earlier. The cutaway timer measures elapsed game minutes since tracking started or the last confirmed cutaway. Expand **Last Director instruction** to read the Director's contribution to the current narrator prompt. Under **Scene context**, each available field has its own line, for example `- location = "Terrace"`. Regular scenes include separate narration guidance and, when applicable, timing instructions. A paused OOC turn shows **Meta turn** instead. Select a new turn to see these sections after updating. **Previous state** means the bar still uses an earlier valid review.

Except for per-chat Decision activation, **Dynamics**, **Current chat** and the session-only **Direct next turn** queue, settings apply to all supported chats for your SillyTavern account. The direction queue is isolated by character and chat and clears on reload. A fixed profile applies only to Director. If that profile is unavailable, Director never switches providers automatically. Active connection mode uses your current Chat Completion settings. If the selected model, Director profile or primary character or chat book changes while lore is loading, Director cancels the pending review before sending. Retry the turn or preview with the intended settings.

- Under **Extensions → Reality TV Director → Advanced settings → Simulation**, choose **Automatic** or **Every turn**. In Automatic mode, **Short turns to skip** allows 0–8 consecutive eligible short replies, with a default of 2. Each skipped review uses one minute as a fallback if the narrator omits a valid report. Set it to 0 to disable the shortcut. **Every turn** reviews each new eligible player message regardless of that setting. Swipes reuse the cached plan.
- The default limits are 2,100 output tokens and ten recent messages. Increasing either can raise costs. Each history entry includes up to the last 2,600 characters of processed text.
- **Thinking effort** is shared across Director profiles. Auto (default) inherits the profile and its additional parameters. With a fixed OpenRouter or OpenAI-compatible Custom profile, None requests `none`, while Minimum, Low, Medium, High and Maximum request `minimal`, `low`, `medium`, `high` and `xhigh`. These explicit choices override profile effort; for example, None overrides a High preset on the next fresh review, including streaming. OpenRouter receives these values as `reasoning.effort`, Custom as `reasoning_effort`. Models may reject or ignore unsupported values. Use Auto for endpoints requiring their own syntax. Without a fixed profile the active connection uses global AI Response Configuration. Reload after upgrading. No settings migration is needed.
- **NPC activity (game minutes)** guides background activity, with a default of 30 minutes. Ratings follow a separate schedule. No background timer runs.
- By default, play continues after a review error. You can choose to stop generation instead. Notifications default to errors only. Debug mode logs technical metadata to the browser console.
- **Run Simulation · Preview** sends one model request and may incur provider charges. It leaves the clock and arrivals unchanged. **Show Current State** reads local data. Both views can reveal spoilers.

## Narrator knowledge

Since 3.30.0 the narrator is instructed to weave significant offscreen consequences into the first naturally connected scene. A change matters if ignoring it would affect choices, commitments, relationships, useful knowledge or stakes. For example, if two contestants privately agree to share a kitchen station, they might set out two aprons there. Others can see the aprons without knowing about the agreement. Routine chores alone need no mention. Timing and execution depend on the models. Replace the extension folder and reload SillyTavern. Existing saves and presets work unchanged.

After a new story turn, open **Last Director instruction → Narrator-only world state** to inspect the JSON (spoilers). It includes all tracked people, their locations and aims where known, offscreen outcomes, witnesses, unresolved events, recent developments and commitments. Short turns and Continue reuse the previous review. A `lastKnown` entry may be outdated. The scene context identifies who is present.

If two residents argued privately in the kitchen, they may still be tense at dinner. A third resident may notice tension but needs a source to know what they argued about. The narrator applies this distinction through instructions, so mistakes remain possible. The extension keeps audience scores, production deliberations and the raw card and lore reference object outside this block.

## Checking a turn

The scene bar dot shows the current player turn. Orange means the Director is reviewing, green means the review completed, white means a short turn skipped review, and red means review failed or was interrupted. Hover over the turn button or open it for the full text status. For example, a green dot stays green when you swipe a completed turn. The swipe reuses its plan. No dot appears before a result is available during the initial Decision check.

Select the turn button in the scene bar, then open **Decision Log · spoilers**. Expand any of the last ten matching turns to compare planned and reported minutes, rating checks, Director tension, scene protection, production cues and cutaways. For example, “Decline pending · scene protected” means the Director held a response while the scene continued. Producer notes are the model’s explanation. An authorized intervention may never appear in the story.

The log works without the Decision model or Turn Inspector and uses existing chat history. Changing a swipe updates reported results. Edited history can invalidate older entries. It shows the current plan per turn, not every attempt. Observer percentages appear alongside the plan only while a matching inspector trace is available.

For standalone diagnostics, enable **Turn Inspector** under **Display & diagnostics** before sending a message. Expand **Turn Inspector** in the chat bar and select a recorded turn. It keeps up to ten runs in memory and clears them when you change chats, disable the inspector or reload. The input and output can contain private text and spoilers.

- **Director request** and **Validation** show whether a review ran and which transition the Director selected. A short turn or cached plan can skip the request. **Director tension** records the committed level and its generic display summary.
- **Pre-send prompt · Exact match** confirms that the recorded instruction was present in the prompt SillyTavern exposed before sending. The narrator may still interpret it differently.
- **Narrator reply** shows the received report duration when available. Check **Errors** and **Director output** if validation failed.

**Show progress popup** controls the temporary indicator during a review or preview. Turning it off leaves reviews enabled. When a Director connection profile is configured, the popup includes a collapsible **Thinking** section that streams the model's reasoning output in real time while the review runs. The section appears only when the model produces reasoning content. The standard Chat Completion path (without a profile) does not support reasoning streaming, so no Thinking section appears for it.

## Time and pacing

The show day changes at 06:00 local game time. The Director interprets the current action in context. A pure out-of-character (OOC) question can pause story time (`pause`). Ordinary play uses `scene`. A jump can cut directly to a later moment (`skip`) or narrate the passage (`montage`). Try **(OOC: Skip some time, narrate it.)** and look for `montage` under **Validation**. The duration depends on context unless you specify it.

Since 3.16.0 the Director estimates a waking time from bedtime, fatigue, routine, interruptions and commitments. The 06:00 boundary only changes the show day. For example, “We both sleep” can take the story to a rested morning with time to get ready for a group game. An explicit alarm before dawn can still wake you early. Travel, waiting and other jumps should account for activities already completed or happening at the same time. The narrator receives the planned clock and guidance on light, preparation and announced starts. Existing saved times stay unchanged.

### Saved time and recovery

Director records the start on each player message and the end on each completed reply, including the selected timing report. The hidden metadata travels with chat exports. Each swipe keeps its own time. Regeneration starts at the original turn start. Deleting a turn returns to the surviving history. On load, matching old plans supply recoverable timestamps. An edit near the beginning can invalidate plans while the latest surviving clock still reads Day 3 at 16:42. **Saved clock** indicates recovery of time alone. Other scene details may need a fresh review.

If a progressed chat has no reliable time, the dashboard shows **Clock unknown** and ordinary play pauses. Send an explicit correction such as **(OOC: Set the clock to 2025-07-14 at 16:42.)** Use the actual date and time of your story. An already saved but incorrect Day 1 cannot be identified automatically.

### Correcting the clock (3.17.0)

Send **(OOC: Correct the clock to 10:00)** to repair the current time. A question such as **(OOC: What time is it?)** leaves the clock alone. Use **(OOC: Skip to 10:00)** to play through elapsed time instead. Marking a direction with OOC or double parentheses forces a full Director review even inside dialogue. An unmarked indirect correction depends on model interpretation. Use a single 24-hour time and specify the date if needed. If asked to clarify, send a new message with the intended target.

A correction uses the current calendar date by default. From Day 2 at 05:13, setting 10:00 gives Day 3 at 10:00 because the show day starts at 06:00. Correcting back to 05:00 on that date returns to Day 2. At 23:00 a correction to 02:00 **tomorrow** keeps the same show day. Completed events stay completed.

A clock-only correction consumes zero game minutes. Check the dashboard for the corrected time. The narrator is asked to return only a hidden zero-minute report, so the reply may look empty. It preserves rating, cutaway and offscreen intervals, pending manual checks and casting history. A game in 15 minutes now appears at 10:15. A fixed 14:00 appointment stays at 14:00 even when approximate. A past appointment can become untimed pending clarification. The countdown never triggers an event. Older saves may lack the timing basis. Director can infer it from public context, otherwise an unknown deadline does not automatically move.

Combine the correction with an action to continue immediately. If walking back takes two minutes, the clock shows 10:02 with 13 minutes left to the game. A selected timing report counts from the corrected start. Reports cannot move a clock-only turn. Open **Decision Log · spoilers** to compare the original clock, corrected start, event timing and actual elapsed action. Cached turns retain their original plans. After replacing the folder, reload SillyTavern and send a fresh instruction. There is no save conversion or automatic rewrite of earlier turns.

### Timing check with the Decision model

Explicit OOC goes directly to Director. In **Active review filter**, only time-related OOC receives a subsequent Decision model check. Style, rules or character directions alone skip timing checks. Only in-game narration qualifies for the separate audience call. Director can flag timing in any language. Independent clock, duration and sleep cues can also select a check if Director misses the request; incidental time references alone do not trigger one outside OOC. These hints can still miss indirect wording or match an incidental reference. **Observe only** skips explicit OOC turns. Excerpts can still appear in the context of later requests or manual comparisons.

Each timing check uses one potentially billable Decision request with a situation-dependent subset of the seven criteria. Ordinary scenes no longer trigger a check merely for zero minutes, an estimated duration over three minutes, a title-only or approximate-only event edit, or a harmless narrator-report mismatch. Checks remain for explicit durations (including common numeric abbreviations) and clock commands, time-related OOC, corrections and clarifications, skips and montages, sleep and possible missed mornings, material positive previous report gaps, routing time-jump scores above 30%, event stamp or basis changes, removal of an existing event from a complete non-pause proposal, and narrow production-cue cases. A pause's schema-level missing event is not a deletion, and vague wording such as `for a while` does not alone make duration or rest binding. After a format change, the previous format's event is excluded from timing selection and Decision context. The request uses bounded active scene context plus public timing information, including the proposed correction, transition, elapsed time, end clock and event timing. **Off** and **Observe only** keep the Director's clock handling without this extra check.

In **Decision Log · spoilers**, **Timing check** shows the selected scores, timing version, trigger, criteria and thresholds. Clock corrections, elapsed-time accounting, event continuity, instruction compliance and binding durations, wake constraints and schedules use a 70% recheck threshold. Purely subjective duration, rest and schedule plausibility uses 30% only when no binding constraint applies; this exception needs playtest calibration. A flagged score or recognizable literal target mismatch requests at most one additional paid Director review from the original clock. The replan receives the complete first validated plan as `previousValidatedPlan` only in the Director payload, never in a Decision request. It remains a complete, internally consistent plan and preserves unaffected validated decisions. A persistent literal mismatch leads to a clarification with unchanged time. Failed routing skips the extra Decision call. If the check itself fails, the validated Director proposal remains available. A failed second review follows **Continue on error**. The Decision model does not rescore the revision or read the upcoming narration. Older log entries remain readable as legacy timing.

### Viewer-only cutaways

Starting with 3.8.0, tracking starts automatically on the first new in-game turn after installation or upgrade. No preset change is needed. **Show Current State** includes `cutawayMinutes`. The Director can suggest spontaneous glimpses, looks for opportunities after 30 game minutes and prioritizes them after 60. At 90 minutes the narrator receives a direct request at the next natural break without a protected scene, production intervention or arrival. This can cause additional full reviews even for short dialogue. Ratings are independent.

For example, viewers might see two less-seen residents making lunch. The player character learns nothing from the cut. Only a valid report in the selected response such as `<!-- NOC32_REPORT {"elapsedMinutes":5,"cutaway":true} -->` resets the timer at turn end. Use one combined report before NPC records. A missed report can lead to another request. The extension cannot verify the prose.

### Timing reports

The narrator receives the starting clock and decides how much time the story covers. A brief exchange can take zero minutes. Only skips and montages also specify a destination. After each narrated turn, including short replies, the narrator should add one HTML comment before any NPC records, e.g. `<!-- NOC32_REPORT {"elapsedMinutes":45} -->`. The duration covers the whole turn from its start. The active reply determines the displayed clock and the next review. Valid reports also participate in report-aware short-turn reuse; a harmless ordinary-scene mismatch or ordinary shortening alone does not force another review, while invalid reports and material positive timing gaps still do. The cached plan stays available for regeneration. The bar shows **Narrated** when a report is applied. Missing, malformed or duplicate reports leave the planned time in effect. The Director uses recent story prose to reconcile people and location at the next full review. A shorter reported duration can undo a scheduled rating check if the turn ends before the 120-minute threshold. The report cannot change casting decisions or NPC records.

For example, if the turn begins at 20:00, the selected reply reports 45 minutes, the clock shows 20:45. Selecting another swipe recalculates the time from the same start. **Plan only** means a jump used its planned duration because the reply had no recognized report. **Invalid report** means a recognized report failed validation.

Only player messages that reach the generation interceptor can be reviewed. Slash commands consumed by SillyTavern may bypass it. Comments are part of the stored reply and may appear in exports or edit mode. Filters that remove comments before saving prevent reconciliation. Existing replies without reports retain their original timing.

## Audience and scene pacing

### Proactive production

At a natural break the Director looks for one opportunity, even when ratings are steady or rising. It can start with an invitation, then offer a scarce privilege with a cost or a date outside current pairings when the group has settled. Other options include a voluntary overnight stay, separate outings, a slot exchange, a confidential vote or access to cleared footage. The show rules determine which options fit. Declining ratings give disruptive moves higher priority. There is no fixed turn interval.

For example, the production button can flash at a steady 65 after a group activity. Open it to see that a date is available outside current pairs. The narrator decides how the offer reaches the cast. Everyone can decline. A protected conversation or developing intimacy keeps its space. The next review after an intervention or arrival leaves room for consequences.

Fresh NO OFF-CAMERA draws have four or five possible arrivals over 18 days, starting on day 2 or 3. Existing draws and Custom dates stay intact. A missed day no longer blocks later dates. Ordinary arrivals remain at least three show days apart. A closed Custom cast stays closed.

### Director tension

The five segments show the pressure on production at the last full review. The Director gets the latest trend and private priorities. The narrator receives only the authorized condition, with no automatic pacing or staging advice.

| Level | Production priority |
| --- | --- |
| 1 · Relaxed | Protect successful dynamics after a strong gain |
| 2 · Attentive | Prepare opportunities and vary a stable show |
| 3 · Restless | Change access or proximity |
| 4 · Aggressive | Prioritize competing stakes and eligible arrivals |
| 5 · Chaos | Consider exceptional moves within existing admission and consent rules |

A gain of at least five points starts at 1, stable or modest growth at 2, a loss at 3 and a loss of five or more at 4. A renewed qualifying loss after a response starts at 5. Stagnation, unused conflict, an approaching finale or an ineffective move can add up to two levels together. A protected scene can show Chaos and still continue uninterrupted.

Active and Automatic allow at most one consecutive routine reuse at 4 and require full review at 5. Earlier mandatory checks still apply. The Active filter also checks for a natural opening even when nobody changes activity. This can send a settled breakfast conversation to Director without forcing an event. Live measurements can affect routing before the next full review updates the display. Short turns and clock repairs inherit the level.

### Rating statistics

Select the rating score, then open **📊 Statistics** beside **⚙ Dynamics**. The panel starts closed and reads saved measurements without a request. Rows are ordered by absolute influence. A star marks the strongest gain and penalty, including ties. Bars are relative to the largest contribution.

In live mode, **Signal** is the selected reply's measured probability. **Points** includes the saved multipliers, strength and smoothing across all three channels. At defaults, 100% Attention contributes +1.13 points, while 70% contributes zero. **Natural loss** and **Audience expectations** show calculated deductions with a dash in the signal column. Older measurements keep their original seven rows. **Previous movement** shows the part carried forward by smoothing. **Rating change** includes channel limits and rounding, so it can differ from the sum shown. Switching replies updates the panel. Missing measurements or a failed recalculation can leave the rating visible without a breakdown.

Outside live mode, **Avg /100** averages the three channel estimates for each of the eight factors. **Points** shows each factor's weighted share of the last committed rating. The change since the preceding rating appears separately.

### Live ratings

With **Active review filter** and a working connection, a spinner in Rating marks one asynchronous System One request after each completed in-game reply with a valid plan. You can play immediately. The existing rating stays visible until the result arrives. A new turn, edit, changed swipe or chat switch discards late results. A failed call shows a short status and keeps the previous score. There is no automatic retry or replacement Director call. The request uses the standard Decision model by default or the separate live audience model selected in **Decision Connection Manager**; routing and timing checks always keep the standard model.

One batch asks seven questions. It sends the end of the current narration (2,400 characters), action (600) and the last three available in-game turns (120 action and 280 narration characters each). HTML comments and tagged scene instructions are removed. Excerpts may still include private dialogue. The model is asked to judge aired material only. Limited context can make privacy, age and repetition hard to identify. Pure OOC pauses, clock-only corrections, stopped generations and previews skip live scoring.

| Signal | Live | Evening show | Social |
| --- | ---: | ---: | ---: |
| Attention | 20 | 15 | 10 |
| Suspense | 20 | 15 | 10 |
| Emotion | 10 | 20 | 10 |
| Chemistry between confirmed adults | 25 | 20 | 25 |
| Buzz | 5 | 10 | 25 |
| Fatigue penalty | 10 | 10 | 10 |
| Authenticity penalty for contrived behavior | 10 | 10 | 10 |

Select the rating score, then open **⚙ Dynamics**. Changes apply to the next rating in this chat. **Reset to defaults** restores all 14 controls. The controls remain visible but disabled outside live mode.

| Control | Default | Range | Effect per channel |
| --- | ---: | ---: | --- |
| Gain threshold | 70% | 0–95% | Attention through Buzz count only above this signal. |
| Penalty threshold | 50% | 0–95% | Fatigue and authenticity penalties count only above this signal. |
| Natural loss | 0.30 pts | 0–2 pts | Full loss with no gains. Half the loss at 0.5 points of gains. No loss at 1 point or more. |
| Audience expectations | 1.00 pt | 0–2 pts | No deduction at ratings up to 50. The deduction increases linearly to the selected amount at 100. |

Signals above their threshold increase linearly to full weight at 100%. The seven multipliers start at 100% (0–200%). Natural loss uses the sum of weighted gains before penalties. **Overall strength** starts at 100% (0–300%) and scales all new gains and deductions. **Smoothing** retains 25% of the previous movement (0–90%). Percentage controls move in five percentage points. The two loss controls move in 0.05 points. Set both losses to zero and both signal thresholds to 70% to restore the previous formula. **Intervention threshold** stays separate and starts at 5 points (1–20 in steps of one).

For example, suppose Attention is 80% and all other signals are below their thresholds. With default settings and no previous movement, a rating of 45 in all channels gains 0.26 points. The same scene at 85 loses 0.26 points. Check **Statistics** for fractional changes.

The three equally weighted channels start from the existing rating or 65. Each channel moves by at most +8 or −5 and stays within 0–100. The dashboard rounds the total and retains fractional movements internally. **Recalculate** rates the current reply from its original baseline. A continuation replaces the previous measurement. Selecting a scored swipe restores its result without a request. Selecting an unscored swipe keeps the last committed rating, starts no request and shows no measurement breakdown for that version. For example, a rating of 66 from a baseline of 65 remains 66 on an unscored swipe; **Recalculate** still starts that version from 65. If a chat was already on an unscored swipe when updating, select a scored swipe or use **Recalculate** once to restore the reference.

For example, a slide from 73 to 68 allows a response at a natural break. A recovery to 69 before that break cancels it. After a response at 68, another five-point slide to 63 qualifies again at the default threshold. Scheduled commitments and scene protection still apply. The Director uses the latest completed measurement and skips the 120-minute rating check.

**Audience details** and **Decision Log** show scores, channel movements, applied settings, elapsed time, token counts and errors. The log lists audience usage separately from routing and timing. Canceled requests may still be billed.

### Director ratings in Off and Observe modes

The simulated rating starts at 65. At the first full review after 120 game minutes have elapsed, on a manual request, on a new major event or on a strong shift, the extension averages three equally weighted channel scores and rounds once. A strong shift applies when the fresh combined score differs from the current rating by five points or more, so a short but intense conversation can move the rating before the interval ends. The Director estimates each factor from material available to that audience. Its estimates include buildup, repetition, fatigue and the impact of contrived drama. The table gives percentages in the same order as the score arrays in **Show Current State**.

| Factor | Live | Evening show | Social | Overall |
|---|---:|---:|---:|---:|
| Sex appeal and chemistry | 30 | 16 | 29 | 25 |
| Emotional attachment | 16 | 21 | 8 | 15 |
| Suspense | 19 | 14 | 12 | 15 |
| Rivalry | 10 | 17 | 18 | 15 |
| Romance | 7 | 18 | 5 | 10 |
| Novelty | 6 | 6 | 18 | 10 |
| Authenticity | 7 | 5 | 3 | 5 |
| Humor | 5 | 3 | 7 | 5 |

The scene bar shows the last measured change (↑ up, ↓ down, → steady or Initial). Select the turn button and expand **Audience details · spoilers** to inspect the trigger, game time, three channel changes and the Director’s explanation. The trend persists across ordinary turns. A major event or a strong shift resets the 120-minute interval. A long jump generates one assessment for the elapsed story. A shorter reported duration can still undo a scheduled check, but a strong shift reflects the reviewed scene and survives that correction. Older custom rating intervals no longer apply.

The Director judges whether a new event changes the stakes. A public partner switch, a consequential reveal or a pivotal first connection can qualify. Rumors and repeated reactions alone should not. The next review receives the measured changes so production can follow a developing relationship or address the fallout of a viral moment.

Sex appeal covers adult chemistry, flirtation, anticipation and consensual intimacy. It contributes independently of romance. The Director considers what each audience can see or hear. A private moment that never airs earns no direct credit. Repetition and forced drama can reduce interest.

The Turn Inspector shows channel scores after the first valid assessment. Invalid scores preserve the previous rating. A decline can prompt one discretionary intervention at a natural break. A rise clears a pending decline. Outside live mode a further measured drop after a response can qualify again without recovery. The model judges when a scene needs protection and when it has reached a natural break.

For example, a falling rating during a developing intimate scene can leave an intervention pending. While the scene is protected, the Director holds back unscheduled interruptions, arrivals and cutaways. If interest recovers before the scene ends, the pending intervention clears. Scheduled commitments and independent character choices continue.

## Data and limitations

Every Director review receives the selected public format, simulation state, message labels and limited chat history. The default comes from the extension. Custom text comes from the current chat.

### Where World Info comes from

Director sends a separate `privateContext` object with the same system prompt for every card. It reads the current card's name, description, personality and scenario when available. It also reads the chat's linked book, the primary character book and additional books linked to this character. If no primary book is linked, it uses the embedded character book when present. A linked primary book takes precedence over an embedded copy, even when loading fails. Global and persona selections alone never add books.

Director reads enabled, nonempty entries including their primary keywords, even when the people involved have not appeared recently. It skips disabled entries, combines duplicate content and does not run the narrator's keyword or probability checks. For example, an absent participant's relationship can inform an offscreen decision without a public reveal. The model must distinguish a known relationship from evidence that someone witnessed it.

**Costs and privacy** — All selected entries go to the Director model on every full review and preview. Large books can increase input costs or exceed the provider's context window. No automatic profile truncation is applied. Reviews serialize the stable card and lorebook context first and per-turn state last, so a provider with automatic prompt caching can reuse that shared prefix across consecutive reviews. Unavailable books are skipped. With **Turn Inspector** enabled, check **Director input → privateContext** for private text and the number of unavailable sources. **Run Simulation · Preview** also lists the entry and unavailable-source counts. Preview requests a full cast review at the current time. A pause-only reply displays an error without an automatic retry. Preview sends a model request. The connection test sends no card or story data.

The extension does not append the private reference object to the narrator prompt or save it in chat metadata. The model may use facts from it in review results. Inspectors can contain secrets. [SillyTavern World Info](https://docs.sillytavern.app/usage/core-concepts/worldinfo/) separately supplies activated entries to the narrator. Director leaves those settings and books unchanged.

### Stored data

Chat metadata can include saved custom text even while the default is selected. Chat exports may include state and Director instructions in message metadata. The raw **Direct next turn** queue is never written to chat metadata; only the generated `narratorInstruction` is saved in turn state and `extra.noc33Instruction` for same-turn reuse and exports. Live ratings also save an `extra.nocAudienceHold` plan/reply hash reference on the player message to hold the last selected measurement on unscored swipes; it adds no story text. Reloading clears an unconsumed raw queue. Director stores no API keys. VectFox and the NPC importer operate separately.

Director saves the review before narration finishes. New plans can include the chat-local `tension` level from 1 to 5, so chat exports contain that diagnostic state as well. If narration stops, the saved state may already include a planned event. Compatibility depends on your provider, VectFox and SillyTavern setup. If you encounter problems, try the active connection or restore your backup.

## VectFox and preset history filtering

New NO OFF-CAMERA cards ask the narrator to introduce contestants aged 21–35 who want to be on reality TV, show their personality on camera and seek out other contestants. They still challenge someone on arrival, but need no career stake or costly flaw. To use this update, import a newly generated card or replace the arrival instructions in your existing card description.

Open the [HTML generator](_PRESET/NOC32_Preset.html) locally and load your Chat Completion preset. For an existing Director preset, select **Nur RegEx ergänzen (bereits angepasstes Preset)**. Import the generated copy and allow preset regex scripts in SillyTavern. The generated **NOC32 · Director history** rule is already configured for prompt history. No manual **Markdown Only** setting is needed.

This rule strips complete `NOC32_SCENE` blocks from older player and narrator messages. The extension separately removes `NOC32_REPORT` comments from temporary history while preserving the original replies for time reconciliation. Configure VectFox separately if it processes history independently.

In VectFox, apply the following pattern to historical message text before chunking. Exclude the current Director system prompt and saved metadata. Replace all matches with an empty string using the global flag.

    /\[NOC32_SCENE\](?:(?!\[\/?NOC32_SCENE\])[\s\S])*\[\/NOC32_SCENE\]/g

For fields accepting a bare pattern, omit the outer slashes and enable global replacement separately. The filter leaves unmatched legacy markers intact. Do not extend matches to the end of a message.
