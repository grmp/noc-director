# NO OFF-CAMERA Director

Director is a SillyTavern extension for single-character NO OFF-CAMERA chats. It reviews the scene before the narrator responds. You can keep your existing character card, preset and saved chats.

## Installation

1. If you installed Director manually, move the old `noc-director` folder outside the extensions directory as a backup. Keep only one copy active.
2. Open **Extensions → Install Extension** and enter this repository's Git URL. The SillyTavern server needs read access. Keep credentials out of the URL. For manual installation, place the repository in `public/scripts/extensions/third-party/noc-director` with `manifest.json` at the root of that folder.
3. Reload SillyTavern and open **NO OFF-CAMERA · Director** under **Extensions**. Use the active Chat Completion connection or select a saved profile with a model. Reopen the panel after editing profiles. **Test Connection** sends a short request without chat data. A response confirms connectivity only.
4. Send a regular in-game message. After the first successful review, **Show Current State** displays the saved state and **Run Simulation** becomes available. Loading the extension alone sends no model request.

## Using Director

The chat bar shows the in-game day, time and nearby characters from the latest valid review. Before the first review, it shows the starting time. Expand the bar to read the Director instruction recorded for the latest turn. This view covers only the Director's contribution to the narrator prompt.

Settings apply to all supported chats for your SillyTavern account. A fixed profile applies only to Director. If that profile is unavailable, Director never switches providers automatically. Active connection mode uses your current Chat Completion settings.

- Automatic mode can skip reviews for up to two short dialogue turns by default. Choose a review every turn to check each new in-game message. OOC messages now use a Director review. Pure meta requests pause story time. Swipes reuse the cached plan.
- The default limits are 2,100 output tokens, ten recent messages and 2,600 characters per message. Higher limits can increase costs.
- Ratings update every 120 game minutes or on a major event. The NPC interval guides background activity. No background timer runs.
- By default, play continues after a review error. You can choose to stop generation instead. Notifications default to errors only. Debug mode logs technical metadata to the browser console.
- **Run Simulation** requests a preview and may incur provider charges. It leaves the clock and arrivals unchanged. **Show Current State** reads local data. Both views can reveal spoilers.

## Time and pacing

The Director interprets the current action in context. It can pause, play a scene, cut forward or ask for a narrated transition. There is no prescribed jump length. For example, try **(OOC: Skip some time, narrate it.)**. The Turn Inspector shows the transition in Validation.

For time jumps or deviations the narrator should add one HTML comment before any NPC records, e.g. `<!-- NOC32_REPORT {"elapsedMinutes":45} -->`. The duration covers the whole turn from its start. The active reply determines the displayed clock and the next review. The cached plan stays available for regeneration. The bar shows **Narrated** when a report is applied. Missing, malformed or duplicate reports leave the planned time in effect. The Director uses recent story prose to reconcile people and location at the next full review. The report cannot change private state, casting decisions or NPC records.

Only ordinary player messages that reach the generation interceptor are reviewed. Slash commands consumed by SillyTavern may bypass it. Comments are part of the stored reply and may appear in exports or edit mode. Filters that remove comments before saving prevent reconciliation. Existing replies without reports retain their original timing.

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

The Turn Inspector shows channel scores after the first valid assessment. Invalid scores preserve the previous rating. A decline can prompt one discretionary intervention at a natural break. A rise clears the pending intervention. Protected scenes suppress production cues, arrivals and cutaways. Scheduled commitments and independent character choices continue. Scene classification and the underlying estimates depend on the model.

## Data and limitations

The selected model receives the premise and cast overview from the card, simulation state and a limited excerpt of chat history. Chat exports may include state and Director instructions in message metadata. Director stores no API keys. VectFox and the NPC importer operate separately.

Director saves the review before narration finishes. If narration stops, the saved state may already include a planned event. Compatibility depends on your provider, VectFox and SillyTavern setup. If you encounter problems, try the active connection or restore your backup.

## VectFox and preset history filtering

Open the HTML generator in [the preset folder](_PRESET/) and load your Chat Completion preset. For an existing Director preset, select the option to add only the regex. Import the generated copy and allow preset regex scripts in SillyTavern. The rule applies to older player and narrator messages. Configure VectFox separately if it processes history independently.


Apply to historical message text before chunking, excluding the current Director system prompt and saved metadata. Replace all matches with an empty string using the global flag.

    /\[NOC32_SCENE\](?:(?!\[\/?NOC32_SCENE\])[\s\S])*\[\/NOC32_SCENE\]/g

For fields accepting a bare pattern, omit the outer slashes and enable global replacement separately. The filter leaves unmatched legacy markers intact. Do not extend matches to the end of a message.
