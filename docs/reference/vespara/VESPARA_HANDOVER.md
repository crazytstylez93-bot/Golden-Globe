# Kingdom of Rust — Handover (end of Session 609)

## Files in the repo (main)

| File | What it is | Edit rule |
|---|---|---|
| `VESPARA_GALAXY_DATA.html` | THE app (single master, ~10 MB). Name never changes. | Edit in place only. A new canon upload is copied over it. |
| `KOR_RUMORS_HOOKS_CH3_SESSION20_UPDATED.html` | Rumors & Hooks board (writing file). Name = `CH<chapter>_SESSION<n>`. | `git mv` to the new session name on each update. |
| `CHAPTER 1 - 3.docx` | The story, Chapter 1 to Chapter 3 Session 20. | Replaced by the user's upload. |
| `KOR_People_File.docx` | People File (voices, traits) through Session 20. | Update after every story session. |
| `KOR_Core_Overview_*.docx`, `KOR_CODE_1_*.docx` | Story-chat rules. | Only on request. |
| `CLAUDE.md` | Short project rules (65 KB). Read every step. | Keep short. |
| `docs/SESSION_NOTES.md` | Archive of all per-session notes (260–609). | Append new `## Session N` entries here. |
| `tools/korz.py`, `board_sync_roots.py`, `planet_fill.py` | Unpack/pack data blocks; sync board Nyxroot counts from the game; planet pages. | |
| other docx/txt | Races, names, planet types, geography, terraforming, NYX transport, profiles. | Reference. |

Work happens on branch `ccr-2f607d5f-93kr4o`; `main` is updated only when the user asks. A stale tracking ref makes the stop hook claim "unpushed commits": compare `git ls-remote origin <branch>` with `git rev-parse HEAD`, then `git update-ref refs/remotes/origin/<branch> <hash>`.

## After each request, update

**Any app change (galaxy file):**
1. Smallest safe change in the module that owns it; test headless (`NODE_PATH=/opt/node22/lib/node_modules`, `file://`): all inline scripts parse, tab sweep, `KORSession104.runUnifiedMonth()`, no page errors.
2. New hover/window ids go in the strip list of `buildCanonMasterHtml`; new `factionInfo.kor.*` state goes in the `applyState()` whitelist; new spends call `KORBudget583.gate`; payments to people/powers call `KORPartnerMoney541.credit`.
3. Add a `## Session N` entry to `docs/SESSION_NOTES.md` (next free: **610**). Do NOT grow `CLAUDE.md`; only add a line to its Standing rules if a rule is truly new.
4. Commit with the trailer lines, push the branch.

**New canon upload (`Galactical_Data_CANON_*.html`):** `cp` it over `VESPARA_GALAXY_DATA.html`, delete the dated file, commit.

**After each story session (new chapter text):**
1. Chapter data: unpack `kor-d521-10-STORY_CHAPTERS` (`python3 tools/korz.py unpack`), append `{session,title,preview,summary (exactly 10 sentences),sourceNote}` to chapter-3, `pack`.
2. People File: add anyone who appears in 2+ scenes.
3. Rumors board: run `python3 tools/board_sync_roots.py <board.html> VESPARA_GALAXY_DATA.html`; write `meta.lastSession` (order, advanced, 2–4 leads); bump `v` on changed cards; set `meta.month`, `meta.sess`, new `inputEpoch` / `boardRevision`; `git mv` to the new session name.
4. Story register for franchise/patent interest: edit `REG572` in the franchise module (new `ses:` entries; capacities are ceilings, nothing granted unless the story says so).
5. Update CLAUDE.md's board file name if it changed.

## Open points

- Same-power duplicate leader names (e.g. Tikak Thessian) are not renamed.
- Startup is ~10–12 s headless (galaxy generation); needs structural work.
- Pyrerysir/Purerusir name flag and the Delvidra location conflict are open in the story.

## Text for the new chat

> Read `HANDOVER.md` and `CLAUDE.md` first (do not read `docs/SESSION_NOTES.md` unless I ask or you need a specific session's details; search it by "Session N" or module name). Work on branch `ccr-2f607d5f-93kr4o`; push to `main` only when I say so. One task per request. The app is `VESPARA_GALAXY_DATA.html` (edit in place, never create other HTML). Follow the "After each request" checklist in `HANDOVER.md`. Keep answers short and tell me when something is uncertain.
