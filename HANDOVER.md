# Golden Globe — Handover (end of Session 6, v23 — on the work branch, not merged yet)

## Files in the repo (main)

| File | What it is | Edit rule |
|---|---|---|
| `GOLDEN_GLOBE.html` | THE game (single master, ~1 MB). Name never changes. | Edit in place only (exact-string patches). Each version is a new `<script>` block before the data block. |
| `GOLDEN_RULES.md` | The owner's most important rules and how he likes the file. | Read first. Adjust only when a rule is truly new or changed. |
| `CLAUDE.md` | Short project rules: master file, architecture by name, invariants, verification, standing rules. | Keep short — it is re-read every step. |
| `HANDOVER.md` | This file: where we are and what to do after each request. | Rewrite the header line, Open points and the text for the new chat. |
| `docs/SESSION_NOTES.md` | Archive of every version's notes (v1–v22). | Append a `## Session N` entry (next free: **7**). Search it by version or system; never read it whole. |
| `docs/TABS_GUIDE.md` | Every tab and sub-tab in a paragraph and a table (for the owner). | Update when a tab or sub-tab is added or changes. |
| `docs/DECISIONS.md` | Dated decisions, what the owner loves, story hooks, source-folder digest. | Append dated lines; never silently delete a decided rule. |
| `docs/DESIGN.md` | The full design by system. | Update the section a change touches; tag [DECIDED] / [PROPOSED]. |
| `data/*.json` | Data embedded in the HTML's data block (`MEASURED`, `BUILD_TEXT`, `HUBS`, `LORE`, `GEO_WU`). | After changing a json, replace its line in the HTML. |
| `images/maps/los_angeles.webp` | The owner's painted LA map (the map IS the painting). | Never trace or replace without the owner. |
| `tools/pack.py` | Builds `dist/GoldenGlobe.zip` (HTML + images + README). | Run after every change and send the zip. |
| `tools/build_world.js`, `data/world21.json` | Country and US-state borders for the world → continent → state maps (Natural Earth, public domain). `GEO21` in the data block is this json. | Rebuild only to change the borders: `npm i world-atlas@2.0.2 us-atlas@3.0.1 topojson-client@3.1.0`, then `node tools/build_world.js node_modules` and replace the `GEO21` line. |
| `tools/build_admin1.py`, `data/admin1_23.json` | Province / state borders of every country for the country maps (Natural Earth admin-1, public domain; very fine units merged into regions). `ADM23` in the data block is this json. | Rebuild only to change the borders (steps in the script's header), then replace the `ADM23` line. |
| `tools/backtest.js`, `tools/autopilot.js` | The balance backtest: an autopilot plays N games of M years headless (`node tools/backtest.js 3 20`). | Rerun after balance changes; it is not part of the game or the zip. |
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

- **v23 to judge after playing (all [PROPOSED]):** first-contact cost, days and chance; reputation speed (1% of the gap a month, max ±8, event points max +25 a month with diminishing returns); old-age death rates (real life tables) and rival attacks on relatives (0.4% a month per gang at −60 or worse); the night quarter of each month.
- **Next (owner):** go over the tabs one by one, starting with a finished city (Los Angeles): tweak and optimise it.
- **v22 to judge after playing (all [PROPOSED]):** recruit pool size and churn; family growth rates (births, weddings, Italy); holding owners' salaries, skills and the boss bonus; rental yields and estate managers; arrangement loyalty and walk-outs; biker route fees. Old people never die yet (Nonna would reach 100 in a long save) — decide if the family should also lose people.
- **Master plans:** the owner's LA step lists add up to 13 safe houses, 30 trap houses and 28 fronts, the final tally says 6 / 10 / 11; titles say 15 and 12 steps, 14 and 10 are written. Tracked as written until the owner decides. Neighbourhoods outside the 24 districts use the nearest district (`NB22`).
- California cities other than LA have a build list but no street map; the owner decides which city map comes next.

- **Next for the maps:** city maps beyond Los Angeles and regions inside other countries are locked placeholders; they need their own maps (the owner decides which city comes next).

- **Backtest findings to decide on (Session 5, numbers in SESSION_NOTES):** a violent style still triggers ~5 crackdowns a year; own heat sits near 100 in big empires; late-game costs track income closely; clean money can go negative (the bank overdraws with no interest); a day costs ~50 ms with 700+ buildings (fine at ×1, heavy at ×8); the autopilot stalls at Regional Boss (land rights abroad) and never finishes quests — balance pass after the owner has played.
- Rerun the balance backtest any time: `node tools/backtest.js 3 20` (autopilot in `tools/autopilot.js`).


- All new numbers (projects, vehicles, build times, recruits, crew bonuses, deal prices, reputation weights) are [PROPOSED] and wait for a balance pass after the owner has played.
- Pictures exist for projects only; buildings, people and the story could get the same picture editor (`picBox` / `picEditor`).
- The save is not compressed yet (Vespara uses LZ + a storage guard); not needed below ~2 MB of save.
- Fill the thin LA districts (Santa Monica, Marina del Rey, LAX, El Segundo, Hawthorne, Gardena, Inglewood, Compton) with gang data.
- Delete the leftover Word lock files (`~$*.docx`, `~WRL*.tmp`) in the source folders (ask first).

## Next (owner's list — build in this order, ask before anything big)

**Version plan [DECIDED, Session 4]:** v13 lieutenants, monthly briefing, map corner, Empire health ✅ · v14 cash vans, crackdown, street prices, money chart ✅ · v15 heists, investigation, suggested targets ✅ · v16 rival AI, framing, the wire, war overlay ✅ · v17 cases, people, bodies, media ✅ · v18 fall guys and prisons ✅ · v19 personal quests, building upgrades, home ladder, badges ✅ · v20 stock market, temptations, achievements, epilogue, tab tweaks, capos and the council, balance from 3 × 20-year backtests ✅ · v21 the world first (world → continent → USA → state → LA with locks), bodies on the world map, 164 more news texts ✅ · v22 members and recruit pool, family tree with roles, Holdings and Estate, two master plans, arrangements, biker contracts, Queen's Night codex ✅ · v23 family deaths, reputation on a 1,000 scale, one drill-down for every country with provinces, back / forward, favourites, first-contact talks, the Logistics world map, the ten visual ideas ✅ A10 stock market, A11 temptations, A12 achievements, A13 epilogue, Fleet diagram, Dossier bars, Codex links.

**A. Fun and automatic (from the genre research: Cartel Tycoon, Empire of Sin, Torn, Schedule I, Stellaris / Crusader Kings)**
1. ✅ v13 **Lieutenants automate** (as Laundering / Street / Crews / Scouting). A made man on a system with standing orders: keep lines stocked, re-buy when a building falls, wash all dirty cash over $X, scout new districts weekly. He works alone and reports in the Log. (Schedule I: employees run the work.)
2. ✅ v13 **Monthly briefing** (owner: monthly, not daily — pop-up + alert tile). Every month one card with 3–5 items: what needs you, what earned most, the biggest threat — each with a button. (Stellaris / CK: "what needs my attention".)
3. ✅ v14 **Cash moves physically.** Dirty cash travels by car from trap houses to fronts; a cash van can be robbed. A city-wide **crackdown meter** driven by citizens' anger. (Cartel Tycoon.)
4. ✅ v14 **Prices that move.** A street price chart per drug and city, reacting to your sales, rival busts and shipments — sell when prices peak.
5. ✅ v15 **Heists / organized crimes.** Multi-week jobs (armoured truck, port container, casino vault) with roles to fill (driver, hacker, muscle, inside man) and a planning board with photos and red strings. (Torn.)
6. ✅ v15 **The investigation ladder.** Detective → task force → grand jury → RICO; you see which evidence they hold and can bribe, scare or plant evidence at each step.
7. ✅ v16 **Rival AI that plays too.** Gangs expand, open lines, make alliances and war with each other; a news ticker reports it.
8. ✅ v19 **Personal quests and upgrade paths.** A short personal quest for every made man; every building gets its own upgrade path so no two feel the same. Missions keep auto-resolving. (Empire of Sin.)
9. ✅ v19 **Luis's home ladder.** Florence house → apartment → villa in the hills, with perks and family events. (Torn homes.)
10. ✅ v20 **A stock market** where the projects' companies trade. (Torn.)
11. ✅ v20 **Weekly temptations.** One timed offer a week that is too good to be true: a cheap tonne of cocaine, a judge for sale.
12. ✅ v20 **Achievements and a hall of fame.** "First $1M", "No arrests for a year", "A district with zero heat".
13. ✅ v20 **Endgame.** "Sovereign World Order" unlocks a short victory epilogue story.

**B. Make each tab easier to read**
- ✅ v13 Map: a mini-overview corner ("3 alerts · 1 threat · 2 builds ready").
- ✅ v13 Operations: one "Empire health" card on top — net a month, the bottleneck, buildings that lose money.
- ✅ v15 Missions: a "Suggested targets" list ranked by loot ÷ risk.
- ✅ v20 Logistics: a mini distribution diagram on Fleet showing where each vehicle is used.
- ✅ v19 Family & Crew: portraits or initials badges for each person, loyalty as a coloured ring.
- ✅ v16 Underworld: a war-map overlay showing who fights whom.
- ✅ v14 Finances: one "where did my money go this month" bar chart.
- ✅ v20 Dossier: a story progress bar per chapter.
- ✅ v20 Codex: every ⓘ in the game links to its Codex entry.

## Text for the new chat

> Read `GOLDEN_RULES.md`, `CLAUDE.md` and `HANDOVER.md` first (do not read `docs/SESSION_NOTES.md` unless you need a specific version; search it by "v12" or the system name). Repo `crazytstylez93-bot/Golden-Globe`, work on the session's branch; merge into `main` only when I say so. The game is `GOLDEN_GLOBE.html` (edit in place, never create other HTML). Follow the "After each request" checklist in `HANDOVER.md`, test in headless Chromium at 2560×1440 (main window and `#map`), send me the zip, and keep answers short — tell me when something is uncertain or a number is your proposal.
