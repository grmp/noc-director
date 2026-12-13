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

- Automatic mode can skip reviews for up to two short dialogue turns by default. Choose a review every turn to check each new in-game message. Out-of-character messages pause reviews. Swipes reuse saved state.
- The default limits are 2,100 output tokens, ten recent messages and 2,600 characters per message. Higher limits can increase costs.
- Ratings and NPC intervals guide the model in game minutes. No background timer runs.
- By default, play continues after a review error. You can choose to stop generation instead. Notifications default to errors only. Debug mode logs technical metadata to the browser console.
- **Run Simulation** requests a preview and may incur provider charges. It leaves the clock and arrivals unchanged. **Show Current State** reads local data. Both views can reveal spoilers.

## Data and limitations

The selected model receives the premise and cast overview from the card, simulation state and a limited excerpt of chat history. Chat exports may include state and Director instructions in message metadata. Director stores no API keys. VectFox and the NPC importer operate separately.

Director saves the review before narration finishes. If narration stops, the saved state may already include a planned event. Compatibility depends on your provider, VectFox and SillyTavern setup. If you encounter problems, try the active connection or restore your backup.

## VectFox and preset history filtering

Open the HTML generator in [the preset folder](_PRESET/) and load your Chat Completion preset. For an existing Director preset, select the option to add only the regex. Import the generated copy and allow preset regex scripts in SillyTavern. The rule applies to older player and narrator messages. Configure VectFox separately if it processes history independently.


Apply to historical message text before chunking, excluding the current Director system prompt and saved metadata. Replace all matches with an empty string using the global flag.

    /\[NOC32_SCENE\](?:(?!\[\/?NOC32_SCENE\])[\s\S])*\[\/NOC32_SCENE\]/g

For fields accepting a bare pattern, omit the outer slashes and enable global replacement separately. The filter leaves unmatched legacy markers intact. Do not extend matches to the end of a message.
