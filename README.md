# NO OFF-CAMERA Director

Director is a SillyTavern extension for single-character NO OFF-CAMERA chats. It reviews the scene before the narrator responds. You can keep your existing character card, preset and saved chats.

## Installation

1. If you installed Director manually, move the old `noc-director` folder outside the extensions directory as a backup. Keep only one copy active.
2. Open **Extensions → Install Extension** and enter this repository's Git URL. The SillyTavern server needs read access. Keep credentials out of the URL. For manual installation, place the repository in `public/scripts/extensions/third-party/noc-director` with `manifest.json` at the root of that folder.
3. Reload SillyTavern and open **NO OFF-CAMERA · Director** under **Extensions**. Use the active Chat Completion connection or select a saved profile with a model. Reopen the panel after editing profiles. **Test Connection** sends a short request without chat data. A response confirms connectivity only.
4. Send a regular in-game message. After the first successful in-game review, **Show Current State** and **Run Simulation · Preview** can use the saved state. Loading the extension alone sends no model request.

To update a Git installation, use SillyTavern's extension updater and reload the page. For a manual update, back up the old folder outside the extensions directory and replace it with the new one. You can continue an existing chat. Send a new message to see the updated review behavior. Regenerating a reply can reuse the previous plan.

## Using Director

The Director tracks time, nearby characters, offscreen activity and production decisions. The narrator writes the scene, chooses how characters react and maintains NPC records. A Director review can leave a conversation uninterrupted.

The chat bar shows the in-game day, time, rating and nearby characters. Before the first review, it shows the starting time. Expand **Last Director instruction** to read the Director's contribution to the current narrator prompt. Under **Scene context**, each available field has its own line, for example `- location = "Terrace"`. Regular scenes include separate narration guidance and, when applicable, timing instructions. A paused OOC turn shows **Meta turn** instead. Select a new turn to see these sections after updating. **Previous state** means the bar still uses an earlier valid review.

Settings apply to all supported chats for your SillyTavern account. A fixed profile applies only to Director. If that profile is unavailable, Director never switches providers automatically. Active connection mode uses your current Chat Completion settings.

- Under **Extensions → NO OFF-CAMERA · Director → Simulation**, choose **Automatic** or **Every turn**. In Automatic mode, **Short turns to skip** allows 0–8 consecutive eligible short replies, with a default of 2. Each skipped review advances the planned clock by one minute. Set it to 0 to disable the shortcut. **Every turn** reviews each new eligible player message regardless of that setting. Swipes reuse the cached plan.
- The default limits are 2,100 output tokens and ten recent messages. Increasing either can raise costs. Each history entry includes up to the last 2,600 characters of processed text.
- **NPC activity (game minutes)** guides background activity, with a default of 30 minutes. Ratings follow a separate schedule. No background timer runs.
- By default, play continues after a review error. You can choose to stop generation instead. Notifications default to errors only. Debug mode logs technical metadata to the browser console.
- **Run Simulation · Preview** sends one model request and may incur provider charges. It leaves the clock and arrivals unchanged. **Show Current State** reads local data. Both views can reveal spoilers.

## Checking a turn

Enable **Turn Inspector** in the Director settings before sending a message. Expand **Turn Inspector** in the chat bar and select a recorded turn. It keeps up to ten runs in memory and clears them when you change chats, disable the inspector or reload. The input and output can contain private text and spoilers.

- **Director request** and **Validation** show whether a review ran and which transition the Director selected. A short turn or cached plan can skip the request.
- **Pre-send prompt · Exact match** confirms that the recorded instruction was present in the prompt SillyTavern exposed before sending. The narrator may still interpret it differently.
- **Narrator reply** shows the received report duration when available. Check **Errors** and **Director output** if validation failed.

**Show progress popup** controls the temporary indicator during a review or preview. Turning it off leaves reviews enabled.

## Time and pacing

The show day changes at 06:00 local game time. The Director interprets the current action in context. A pure out-of-character (OOC) question can pause story time (`pause`). Ordinary play uses `scene`. A jump can cut directly to a later moment (`skip`) or narrate the passage (`montage`). Try **(OOC: Skip some time, narrate it.)** and look for `montage` under **Validation**. The duration depends on context unless you specify it.

For time jumps or deviations the narrator should add one HTML comment before any NPC records, e.g. `<!-- NOC32_REPORT {"elapsedMinutes":45} -->`. The duration covers the whole turn from its start. The active reply determines the displayed clock and the next review. The cached plan stays available for regeneration. The bar shows **Narrated** when a report is applied. Missing, malformed or duplicate reports leave the planned time in effect. The Director uses recent story prose to reconcile people and location at the next full review. A shorter reported duration can undo a scheduled rating check if the turn ends before the 120-minute threshold. The report cannot change casting decisions or NPC records.

For example, if the turn begins at 20:00, the plan allows 30 minutes and the selected reply reports 45, the clock shows 20:45. Selecting another swipe recalculates the time from the same start. **Plan only** means a jump used its planned duration because the reply had no recognized report. **Invalid report** means a recognized report failed validation.

Only player messages that reach the generation interceptor can be reviewed. Slash commands consumed by SillyTavern may bypass it. Comments are part of the stored reply and may appear in exports or edit mode. Filters that remove comments before saving prevent reconciliation. Existing replies without reports retain their original timing.

## Audience and scene pacing

The simulated rating starts at 65. At the first full review after 120 game minutes have elapsed or on a new major event, the extension averages three equally weighted channel scores and rounds once. The Director estimates each factor from material available to that audience. Its estimates include buildup, repetition, fatigue and the impact of contrived drama. The table gives percentages in the same order as the score arrays in **Show Current State**.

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

The scene bar shows the last measured change (📈 up, 📉 down, ➡️ steady or initial). Expand **Audience details** to inspect the trigger, game time, three channel changes and the Director’s explanation. The trend persists across ordinary turns. A major event resets the 120-minute interval. A long jump generates one assessment for the elapsed story. Older custom rating intervals no longer apply.

The Director judges whether a new event changes the stakes. A public partner switch, a consequential reveal or a pivotal first connection can qualify. Rumors and repeated reactions alone should not. The next review receives the measured changes so production can follow a developing relationship or address the fallout of a viral moment.

Sex appeal covers adult chemistry, flirtation, anticipation and consensual intimacy. It contributes independently of romance. The Director considers what each audience can see or hear. A private moment that never airs earns no direct credit. Repetition and forced drama can reduce interest.

The Turn Inspector shows channel scores after the first valid assessment. Invalid scores preserve the previous rating. A decline can prompt one discretionary intervention at a natural break. A rise clears a pending intervention and allows a later decline to prompt another response. The model judges when a scene needs protection and when it has reached a natural break.

For example, a falling rating during a developing intimate scene can leave an intervention pending. While the scene is protected, the Director holds back unscheduled interruptions, arrivals and cutaways. If interest recovers before the scene ends, the pending intervention clears. Scheduled commitments and independent character choices continue.

## Data and limitations

The selected model receives the premise and cast overview from the card, simulation state and a limited excerpt of chat history. Chat exports may include state and Director instructions in message metadata. Director stores no API keys. VectFox and the NPC importer operate separately.

Director saves the review before narration finishes. If narration stops, the saved state may already include a planned event. Compatibility depends on your provider, VectFox and SillyTavern setup. If you encounter problems, try the active connection or restore your backup.

## VectFox and preset history filtering

Open the [HTML generator](_PRESET/NOC32_Preset.html) locally and load your Chat Completion preset. For an existing Director preset, select **Nur RegEx ergänzen (bereits angepasstes Preset)**. Import the generated copy and allow preset regex scripts in SillyTavern. The generated **NOC32 · Director history** rule is already configured for prompt history. No manual **Markdown Only** setting is needed.

This rule strips complete `NOC32_SCENE` blocks from older player and narrator messages. The extension separately removes `NOC32_REPORT` comments from temporary history while preserving the original replies for time reconciliation. Configure VectFox separately if it processes history independently.

In VectFox, apply the following pattern to historical message text before chunking. Exclude the current Director system prompt and saved metadata. Replace all matches with an empty string using the global flag.

    /\[NOC32_SCENE\](?:(?!\[\/?NOC32_SCENE\])[\s\S])*\[\/NOC32_SCENE\]/g

For fields accepting a bare pattern, omit the outer slashes and enable global replacement separately. The filter leaves unmatched legacy markers intact. Do not extend matches to the end of a message.
