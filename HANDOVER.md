# Golden Globe — Handover (end of Session 3, v12)

## Files in the repo (main)

| File | What it is | Edit rule |
|---|---|---|
| `GOLDEN_GLOBE.html` | THE game (single master, ~1 MB). Name never changes. | Edit in place only (exact-string patches). Each version is a new `<script>` block before the data block. |
| `GOLDEN_RULES.md` | The owner's most important rules and how he likes the file. | Read first. Adjust only when a rule is truly new or changed. |
| `CLAUDE.md` | Short project rules: master file, architecture by name, invariants, verification, standing rules. | Keep short — it is re-read every step. |
| `HANDOVER.md` | This file: where we are and what to do after each request. | Rewrite the header line, Open points and the text for the new chat. |
| `docs/SESSION_NOTES.md` | Archive of every version's notes (v1–v12). | Append a `## Session N` entry (next free: **4**). Search it by version or system; never read it whole. |
| `docs/DECISIONS.md` | Dated decisions, what the owner loves, story hooks, source-folder digest. | Append dated lines; never silently delete a decided rule. |
| `docs/DESIGN.md` | The full design by system. | Update the section a change touches; tag [DECIDED] / [PROPOSED]. |
| `data/*.json` | Data embedded in the HTML's data block (`MEASURED`, `BUILD_TEXT`, `HUBS`, `LORE`, `GEO_WU`). | After changing a json, replace its line in the HTML. |
| `images/maps/los_angeles.webp` | The owner's painted LA map (the map IS the painting). | Never trace or replace without the owner. |
| `tools/pack.py` | Builds `dist/GoldenGlobe.zip` (HTML + images + README). | Run after every change and send the zip. |
| `tools/measure_districts.py`, `tools/extract_lore.py` | Re-measure district outlines; extract lore from the Word files (filters Hard rule 6). | Only when the map or the source text changes. |
| `BUSINESS/`, `CONNECTIONS/`, `GANGS/`, `ORGANIZED CRIME/`, `SCOUTING AND LOOTING/`, `STORY/`, `US DISTRIBUTION TAB/` | The owner's Word files: the source of truth for data (`STORY/` is tone only). | Read with `pandoc -t gfm --wrap=none` into the scratchpad, then grep. Never edit. |

Work happens on the session's work branch; `main` is updated only when the owner says "push and merge".

## After each request, update

1. **Game change:** smallest safe change as a new or extended version block in `GOLDEN_GLOBE.html` (wrap older functions, never rewrite them). New state gets a default in `newState` and in `upgrade` (old saves must load by themselves).
2. **Test** in headless Chromium from `file://` (main window and `#map` window): no page errors on any tab, the changed screens screenshotted, a month run (`dayTick` over 30+ days), an old-save load. Check speed after big changes (open < 1 s, a day ≈ 1 ms).
3. **Pages:** every new page follows the Bribes & Law pattern and has a TUTOR ⓘ entry (`TUTOR["tab|Sub"]`); new actions started in the map window go through `CMDS`.
4. **Docs:** add a `## Session N` entry to `docs/SESSION_NOTES.md`; dated decisions to `docs/DECISIONS.md`; the touched section of `docs/DESIGN.md`; GOLDEN_RULES only for a new rule.
5. **Zip:** `python3 tools/pack.py` and send `dist/GoldenGlobe.zip`.
6. Commit with the trailer lines, push the work branch; merge into `main` only on the owner's OK.

## Open points

- All new numbers (projects, vehicles, build times, recruits, crew bonuses, deal prices, reputation weights) are [PROPOSED] and wait for a balance pass after the owner has played.
- Pictures exist for projects only; buildings, people and the story could get the same picture editor (`picBox` / `picEditor`).
- The save is not compressed yet (Vespara uses LZ + a storage guard); not needed below ~2 MB of save.
- Fill the thin LA districts (Santa Monica, Marina del Rey, LAX, El Segundo, Hawthorne, Gardena, Inglewood, Compton) with gang data.
- Delete the leftover Word lock files (`~$*.docx`, `~WRL*.tmp`) in the source folders (ask first).

## Next (owner's list, in order)

1. Lieutenants with standing orders that automate systems.
2. A morning briefing card.
3. Market prices that move; heists (organized crimes with roles); the police investigation ladder up to RICO; rival AI that expands and wars; achievements; Luis's home ladder.

## Text for the new chat

> Read `GOLDEN_RULES.md`, `CLAUDE.md` and `HANDOVER.md` first (do not read `docs/SESSION_NOTES.md` unless you need a specific version; search it by "v12" or the system name). Repo `crazytstylez93-bot/Golden-Globe`, work on the session's branch; merge into `main` only when I say so. The game is `GOLDEN_GLOBE.html` (edit in place, never create other HTML). Follow the "After each request" checklist in `HANDOVER.md`, test in headless Chromium at 2560×1440 (main window and `#map`), send me the zip, and keep answers short — tell me when something is uncertain or a number is your proposal.
