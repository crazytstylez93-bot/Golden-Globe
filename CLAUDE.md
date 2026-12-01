# Golden Globe — crime empire game

A single-file HTML management game: from a small-time hustler in South Los Angeles to a global cartel. You play Luis Virelli. **Bone 17** is the street arm and **La Cattedrale** is the cartel it answers to; they are separate organisations. **Virelli Cultural Holdings** is the legal face. Style: The Godfather, vintage night-map look.

## First thing every session

0. Read **`GOLDEN_RULES.md`** (repo root): the most important rules and how the owner likes the file.
1. Read **`HANDOVER.md`** (repo root) completely. It is the memory between chats: status, decisions, open questions, session log.
2. Read **`docs/DESIGN.md`** for the part of the game the task touches (grep first; do not read whole files you do not need).
3. At the END of every session, update `HANDOVER.md`: the STATUS block, the DECISIONS LOG (dated lines), OPEN QUESTIONS, IDEAS TO DO and the SESSION LOG. Never silently delete a decided rule; supersede it with a dated line.

## Source material

- The owner's original Word files (the old chat RP game) live in the 7 folders in the repo root: `BUSINESS`, `CONNECTIONS`, `GANGS`, `ORGANIZED CRIME`, `SCOUTING AND LOOTING`, `STORY`, `US DISTRIBUTION TAB`. They are the **source of truth for data** (prices, tiers, gangs, syndicates, buildings, people).
- `HANDOVER.md` section 7 maps every folder to the game system it feeds.
- To read them: `pandoc -t gfm --wrap=none file.docx` into the scratchpad, then grep. Never paste whole files into the chat.
- `STORY/` is **tone reference** (what the owner likes), not text to copy into the game. In-game text is written fresh.
- `docs/reference/la_map_style_reference.png` is the owner's approved **map look**. Use it as a style and layout reference only; never trace it, and never use the real city seal.

## Hard rules

1. **We start from zero.** At the start Luis owns only the two family pizzerias in South LA. Everything else in the files (HQs, labs, warehouses, farms, crew) is a catalogue or a pool of possibilities, not owned.
2. **Every building kind can be built on the map** where the region suits it and has a free slot (DESIGN section 6). The map drills down: World → Country/State → City → District/Region.
3. **Time:** play/pause and ×1/×2/×4/×8 at the lower left; the date advances day by day at the upper right. **Story pop-ups pause** the game; reports (raids, earnings) go to the Log and do not pause.
4. **Missions are sent, not played:** pick a team, it travels on the map, the mission auto-resolves, and a report arrives. Missions breed new missions.
5. **Power is linked:** gangs answer to patrons (La Eme, CJNG, Triads…). Hitting a gang lowers its ⚡ and its patron's (DESIGN section 9).
6. **Family Firewall:** no open crime talk in front of family who are not in the business. Minors are family background only, never in crime. No explicit sexual content in game text.
7. **Maps are our own embedded SVG** (public-domain outlines plus our hand-drawn districts), clickable and animated. AI images are only for decoration.

## Working agreements (carried over from the owner's other project)

- **English only**: UI, game text, code comments, docs.
- **Confirm before committing.** Tell the owner what you understood or changed; commit and push only when asked. Work branch: see the session's git instructions.
- Ask before anything big or hard to undo. **Give a recommendation, not a long list of options.**
- **Keep the work cheap:** one fresh chat per task (HANDOVER.md is the memory); read only what the task needs (grep first); test only what changed; no work that was not asked for; short reports. If a tool fails twice, stop and tell the owner.
- The owner writes quickly with typos ("hoover" = hover, "Chat GTP" = ChatGPT). Read for intent.
- Tags in docs: **[DECIDED]** owner said so · **[PROPOSED]** my default · **[MISSING]** owner must supply.

## Files

- `GOLDEN_GLOBE.html`: the game (master file; edit it in place with exact-string patches). Each version (v9, v10, v11 …) is its own `<script>` block before the data block; it wraps earlier functions instead of rewriting them (see GOLDEN_RULES section 3).
- `images/maps/los_angeles.webp`: the owner's painted LA map. **The painting is the map**: district outlines are measured on it.
- `data/*.json`: embedded in the HTML's data block at the end:
  - `la_districts.json` (`MEASURED`): the district outlines;
  - `buildings_text.json` (`BUILD_TEXT`): building descriptions from the OPERATION STRUCTURE docs;
  - `us_hubs.json` (`HUBS`): the 21 hub cities with gangs per city;
  - `lore.json` (`LORE`): source text that v7 brought into the game (named gang spots, histories, activities, estate perks, Luis's file, Serrano Vista). Rebuild it with `python3 -I tools/extract_lore.py <pandoc-md folder> data/lore.json`; that script also filters out text that breaks Hard rule 6;
  - `geo_world_usa.json` (`GEO_WU`): continent and state shapes from the owner's Project Zomboid map data.
  After changing a json, replace its line in the HTML.
- `tools/measure_districts.py`: re-measures the outlines (patches between painted borders + colour merge + manual cut lines; needs `pip install scipy scikit-image`). A new painted map needs this run again with new seeds.
- `tools/pack.py`: builds `dist/GoldenGlobe.zip` (HTML + images + README) for the owner. Always send the zip after a change.
- **Two windows:** `#map` in the URL makes a window the map screen. Only the main window runs the clock, saves and story; the map window mirrors the state through postMessage and sends commands back (`CMDS` in the TWO SCREENS block). New actions started from the map window must go through a command.
- **Target screens:** two 2560×1440 monitors (desktop browser). No phone layout needed.

## Technical conventions

- **One HTML file** in the repo root: `GOLDEN_GLOBE.html`. No `_NEW`/`_FINAL` copies; history lives in Git. Works offline from `file://`. Pictures are NOT embedded: they live in `images/` next to the HTML and ship in the zip.
- **Saves keep up with the file:** the owner plays one long save while the game grows. A new feature must reach old saves by itself (upgrade on load); never ask for a new game.
- **Seeded randomness** (`frac(seed)`) for anything reproducible (loot, reports, events, generated regions); never bare `Math.random()` there.
- Keep numbers as numbers; format money with one helper (never parse `toLocaleString` output).
- Animate only `transform`/`opacity`; respect `prefers-reduced-motion`.
- Wrap all `localStorage`/IndexedDB access in try/catch; the game must still render without it.
- Map interaction on every level: hover lights the border, click selects and opens the info panel, locked areas show a LOCKED pop-up.
- Verify in headless Chromium (Playwright is preinstalled): open via `file://`, check for page errors, take a screenshot after visual or map changes.
