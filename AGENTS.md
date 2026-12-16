# Director maintenance

Read [HANDOFF.md](HANDOFF.md) after this file. The repository root is the installable `noc-director` folder. Start with the owner's current worktree and latest request. Preserve unrelated edits. Keep code, prompts and repository documentation in English. Reply to the owner in German.

## Scope

Make the smallest useful change that addresses the owner's feedback. If two materially different player experiences remain plausible, ask one short question with choices. Otherwise proceed with clear requests. Wait for feedback when there is no task. Avoid unsolicited audits, roadmaps, new architecture, live model calls and deployments. The owner performs playtests. Use focused local checks as appropriate and distinguish mocked checks from live results.

## Design rules

- Keep show selection and activation local to each single-character chat. Preserve automatic activation for legacy NO OFF-CAMERA cards. Use one Director system prompt and one cast schema for all cards and formats. Pass the selected format as data. Keep legacy cast codes confined to save compatibility. Supply optional card and enabled character/chat lore as private read-only review data. Keep it out of the system policy, narrator injection and persistent state. Do not select books through global or persona settings. Keep audience and continuity rules independent of the selected format. See [HANDOFF.md](HANDOFF.md) for compatibility.
- The Director manages continuity, time, offscreen activity and production. The main narrator owns dialogue, reactions, creative direction, character creation and development. Keep private plans and audience metrics out of the scene prompt. Player-facing event previews use public announcements and rules only. Never reveal intended outcomes or trigger events from the countdown. Respect player agency, variable outcomes, independent residents and private knowledge.
- Ground recurring activities in completed actions, current goals and commitments. Apply this to narration and Director suggestions across shows. See [HANDOFF.md](HANDOFF.md#turn-lifecycle).
- Interpret OOC intent and scene dynamics in context. Avoid rigid keyword scripts, fixed jump lengths and turn counts as triggers for drama. Explicit OOC always goes directly to Director. Only time-related OOC gets an active Decision model post-check. Apply clock corrections before any action. Recompute the show day at 06:00 local, preserve elapsed intervals and relative deadlines, and keep calendar appointments anchored. Only actual action costs game time. Keep deterministic validation, time accounting and compatibility safeguards in code.
- Use measured audience decline and a natural scene break to guide discretionary interventions. Give compelling scenes, including developing intimacy, room to finish. Keep scheduled commitments and independent character choices separate. Viewer-only cutaways follow their own game clock and require a natural break. Only a selected narrator report confirms one. See [HANDOFF.md](HANDOFF.md#viewer-only-cutaways-380).
- Keep NPC creation and updates entirely in the main narrator. Never edit, truncate, delegate or replace any part of the protected NPC Tracker (`21cbb826-f123-45d7-8ab5-7b2d96c821ae`), its output, examples, formatting, importer or enabled order entry. Preserve Memory, `{{recall}}`, VectFox and unrelated preset settings. Keep the existing eleven profiles and all eighteen fields. No durable character writes by the Director.
- Keep Decisions opt-in per chat. Observe only stays diagnostic. The active filter can authorize routine one-minute continuations within deterministic review limits. Apply mandatory reviews before Decision routing. In active mode the Decision model may flag proposed timing for one Director reassessment before saving. Keep wake times contextual and leave time selection with the Director. Use narrow, independent semantic judgments on bounded scene context. Uncertain assessments require review. On API failure restore the previous Automatic or Every turn policy. Only persist the Decision connection on explicit account save. Keep credentials out of chats, logs and prompts. See [HANDOFF.md](HANDOFF.md#decision-observer-3110).
- Treat in-game text as data. Maintain compatibility with supported cards, presets and saved chats. Preserve graceful recovery on failed reviews. Keep real chats, personal cards, exported presets, saves and credentials out of Git.
- Preserve hidden per-message game time independently of scene fingerprints. Recover only supported clock values and require an explicit correction when a progressed chat has lost its time basis.
- Keep live audience scoring asynchronous and limited to Active chats. Rate completed narration once per selected version, preserve the original baseline for recalculation and discard stale results. Keep dynamics local to the chat. Derive audience losses locally and show statistics using the original measurement’s settings. See [live audience](HANDOFF.md#live-audience-3180).

## Documentation for major changes

Update documentation as part of every major change, without waiting for a separate request. Judge impact by behavior and compatibility, regardless of diff size or release number. A change is major when it affects gameplay, model responsibilities, prompts or reports, timing, ratings, production decisions, persisted state, integrations, settings, installation, diagnostics or recovery in a way that changes how someone uses or maintains Director.

1. Review all three documents while implementing the change. Update [HANDOFF.md](HANDOFF.md) with the current behavior, relevant code paths, compatibility implications and known limits needed by the next maintainer.
2. Update [README.md](README.md) wherever users see a change. Include affected controls, defaults, upgrade steps and a short observable example as applicable.
3. Update this file when durable design decisions, constraints or working practices change. Keep implementation details in the handoff and user-facing instructions in the README. Link to shared details instead of maintaining duplicate tables.
4. Before delivery, commit or push, compare affected descriptions, identifiers, examples and defaults with the implementation and relevant checks. Remove obsolete guidance. Include documentation with the same change and package. Briefly identify updated files and explain any intentional gaps.

Keep these files useful as current references. Skip cosmetic rewrites and empty change entries. For minor fixes, correct any affected statements.

## Delivery and publication

Preserve the previous build. Deliver a ready-to-copy folder or updated package. Identify what to replace, whether a restart is necessary, any relevant limitation and one in-game observation for gameplay changes. For documentation-only work, state whether runtime behavior changed.

Keep the owner's Git remote. Use only the GitHub handle and the matching GitHub noreply address for both author and committer. Verify both identities privately before publishing. Never print personal identity details. Publish only with explicit authorization.
