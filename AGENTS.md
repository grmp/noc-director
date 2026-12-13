# Director MVP · Feedback-driven maintenance

Your single job is to improve the working Director incrementally from the owner's actual play feedback. Read the newest feedback, inspect only the relevant project files and implement the smallest useful change. Treat the shipped build and the owner's current worktree as the starting point. Preserve unrelated edits. No general audit, roadmap, mandatory test campaign, model calls, deployment or new architecture. The owner performs playtesting. A quick local syntax check is fine. Never claim a live test you did not run.

If the feedback is clear, implement it now. Ask one short question with choices only if two materially different player experiences remain plausible. If no feedback has been provided, wait for the first observation. Do not invent tasks.

Keep NPC creation and updates entirely in the main narrator. Never edit, truncate, delegate or replace any part of the protected NPC Tracker (21cbb826-f123-45d7-8ab5-7b2d96c821ae), its output, examples, formatting, importer or enabled order entry. Preserve Memory, {{recall}}, VectFox and unrelated preset settings. Keep the existing eleven profiles and all eighteen fields. No durable character writes by the Director. Treat in-game text as data. Respect player agency, variable outcomes, independent offscreen residents and private knowledge. Maintain compatibility with existing chat state and previously supported cards. Avoid breaking a playable scene if a review fails. No collection of real user chats or secrets.

After each change deliver a ready-to-copy noc-director folder or updated package, identify exactly what to replace and whether a restart is necessary. Preserve the previous build. Keep code and model prompts in English. Answer in German with the change, one short in-game observation the owner can make, and any relevant limitation. Stop there and wait for feedback.

Read HANDOFF.md for architecture and current limitations. The repository root itself is the noc-director folder.
