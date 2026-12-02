# Golden Globe — Handover (end of Session 11, v30 — merged into main)

## Files in the repo (main)

| File | What it is | Edit rule |
|---|---|---|
| `GOLDEN_GLOBE.html` | THE game (single master, ~1 MB). Name never changes. | Edit in place only (exact-string patches). Each version is a new `<script>` block before the data block. |
| `GOLDEN_RULES.md` | The owner's most important rules and how he likes the file. | Read first. Adjust only when a rule is truly new or changed. |
| `CLAUDE.md` | Short project rules: master file, architecture by name, invariants, verification, standing rules. | Keep short — it is re-read every step. |
| `HANDOVER.md` | This file: where we are and what to do after each request. | Rewrite the header line, Open points and the text for the new chat. |
| `docs/SESSION_NOTES.md` | Archive of every version's notes (v1–v22). | Append a `## Session N` entry (next free: **12**). Search it by version or system; never read it whole. |
| `docs/TABS_GUIDE.md` | Every tab and sub-tab in a paragraph and a table (for the owner). | Update when a tab or sub-tab is added or changes. |
| `docs/DECISIONS.md` | Dated decisions, what the owner loves, story hooks, source-folder digest. | Append dated lines; never silently delete a decided rule. |
| `docs/DESIGN.md` | The full design by system. | Update the section a change touches; tag [DECIDED] / [PROPOSED]. |
| `data/*.json` | Data embedded in the HTML's data block (`MEASURED`, `BUILD_TEXT`, `HUBS`, `LORE`, `GEO_WU`). | After changing a json, replace its line in the HTML. |
| `images/maps/los_angeles.webp` | The owner's painted LA map (the map IS the painting). | Never trace or replace without the owner. |
| `tools/pack.py` | Builds `dist/GoldenGlobe.zip` (HTML + images + README). | Run after every change and send the zip. |
| `tools/build_world.js`, `data/world21.json` | Country and US-state borders for the world → continent → state maps (Natural Earth, public domain). `GEO21` in the data block is this json. | Rebuild only to change the borders: `npm i world-atlas@2.0.2 us-atlas@3.0.1 topojson-client@3.1.0`, then `node tools/build_world.js node_modules` and replace the `GEO21` line. |
| `tools/build_admin1.py`, `data/admin1_23.json` | Province / state borders of every country for the country maps (Natural Earth admin-1, public domain; very fine units merged into regions). `ADM23` in the data block is this json. | Rebuild only to change the borders (steps in the script's header), then replace the `ADM23` line. |
| `data/recruits25.json`, `tools/build_recruits25.py` | The pre-made recruit supply (`PRE25`, 716 people with 8-sentence backgrounds; batch 2 = 500 more, 200 undocumented). | When the game says "The well runs dry": raise the counts or the seed in the script, run it, replace the `PRE25` line. |
| `data/bios25.json`, `data/world25.json` | Hand-written 8-sentence backgrounds of the file people (`BIO25`); reporters, the Farm Atlas and the scientists (`W25`). | Edit the json, then replace its line in the data block. |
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

- **Scale (Session 11):** a game day costs ~40 ms at 19,000 people and 3,000 named crew; at ×8 speed the heavy world map runs ~30 fps (paused: 60). The save is 3 MB at year 20 — the browser limit is about 5 MB, so a 35+ year empire with thousands of named people may need a slimmer save. **v30 to judge after playing:** affiliate prices and chances, 0.08 kg a man a week, our 55% cut, growth to twice the size, loyalty and defection speed (a starved set leaves after about five months); whether hub-city sets should need product shipped to that city. Bribes & Law still takes ~0.1–0.2 s with a big payroll; the people pages show 150 rows at a time.

- **v29 to judge after playing:** CEO $25,000 / Padrone $15,000; trap-house space (4.5 / 6 / 7.5 kg a week, seats of 1.5 kg) — space is shown but not enforced yet (an over-full house only turns red); auto-route; the 46 conquest cities and their cartels; the price pins. TBA to fill: districts of cities outside Los Angeles, estates outside Los Angeles, Farm Atlas places without buildable land.

- **v28 to judge after playing:** which filters each map level should open with (now: world = Empire + Logistics, LA = Empire + Street Crews, others = Empire); the layer colours; whether "idle" (an empty building) is too noisy in Problems; the 12 moving icons cap.

- **v27 to judge after playing (all [PROPOSED]):** goal numbers and rewards (168 steps — too easy or too slow?); robbery tiers by Underworld name (25 … 900) and loot; contract odds, how often contracts and envelopes arrive (the 2nd of the month, up to 3); temptations once a month; the Table's seat order; seizure glow 60 days.

- **Audit (Session 9) — still open:** Bribes & Law prices are now cached per render and the Crews building list folds by place (v27c) — re-measure in a heavy game; Upgrades, Warehouses and Recruit lists still unfolded. The autopilot still stalls at a few buildings (it overuses fall guys: 475 in 12 years; the bank overdraws without interest) — needs a v25-era strategy before the next balance pass. Temptations are not gated by stage. No story beat or mission for the v24–v26 systems — see the ideas of Session 9.

- **v26 to judge after playing (all [PROPOSED]):** the merged tabs (which sections belong together); the resting heat (projects 55–62, others ≤ 45 / ≤ 35); police cars from 60 (two from 80); route prices and odds; the first-Sunday dinner tile; the conquest steps per city.

- **v25 to judge after playing (all [PROPOSED]):** the debt ladder pace (a step a week, +10% a week); who starts warm (Adri's Italians 28, Dominicans 22, F13 18, White Fence 10, 18th Street 6) and how cold strangers are; when known gangs start buying (Underworld 150 / 300); order prices; armament prices, protection and heat; the corner test (5% + control ÷ 10 a week); lab purity factors (×0.8–1.3); atlas prices and odds; press payroll prices; the reminder threshold (40 pre-made left).

- **v23 to judge after playing (all [PROPOSED]):** first-contact cost, days and chance; reputation speed (1% of the gap a month, max ±8, event points max +25 a month with diminishing returns); old-age death rates (real life tables) and rival attacks on relatives (0.4% a month per gang at −60 or worse); the night quarter of each month.
- **v24 to judge after playing (all [PROPOSED]):** corners per district and the rival share; the crew split (hustler 12%, dealers 6% each, lookout 4%, driver 5% of the gross inside the doc's 45%), lieutenant 5% / commander 3%; crew levels (8 / 26 weeks, +15% / +30%); deal sizes by name (10 / 25 / 100 / 300 kg) and trust; cartel −20% and bulk; middlemen +15%; pickup risk; 10% a week on overdue debt; loans (8 / 12 / 15% a year; Legal −300 / 150 / 400; earmarked within four months); gang loans 10% a month.
- **Next (owner):** go over the tabs one by one, starting with a finished city (Los Angeles): tweak and optimise it.

## v25 — the owner's list (Session 6) ✅ built in Session 7 (details: SESSION_NOTES › Session 7)

**Deals (bugs + rules)**
- A single deal shows its cost up front; you can only take it with the cash. It happens once; it must be paid by the **end of the next month** (time to sell the product); paid → it disappears.
- Not paid: interest grows, the row turns redder the more you miss, and they keep coming — threats, lost reputation, a man hurt, a man taken, a man killed — until it is paid (own people in the business only, never minors or family outside it).
- Check every date (a drop was shown in "2053": a failed payment pushed `next` by 9999 days). Every deal gets CANCEL (relation penalty). A failed drop says why.
- The gangs we already know through contacts (F13 via Diego "Little Saint", 18th Street via Emilio, the Dominicans, Adri's Italians …) offer product first; once we have reputation and our own product, they and new ones buy from us.

**Relations** — strangers (gangs and cartels) start negative; gangs where we know people start where it fits.

**Story** — pop-ups random but fitting (F13's "renta" every game must go); a buyer only comes with product, a name and the right contacts; every offer names its product.

**Map** — favourites pins lower (they cover the zoom buttons top right); Build tab: hovering fits / no explains why.

**Profiles** — exactly the owner's sketch: big picture + ADD PICTURE; beside it the rank / level box and the skill list; loyalty under the picture; background; a column of buttons (Gift, Appoint, Meet, Scout, Bribe if official); Abduct / Kill attempt → pop-up with team, how and location; Appoint → Bone 17 / La Cattedrale / Legal holding & asset boxes with vacant seats and YES. Every background a paragraph of **8 sentences**: hand-written for everyone in the files, built from details for generated people.

**People supply** — the more we grow, the more people we need: fresh recruits every month from a large pre-made pool. Read the CONNECTIONS / GANGS / ORGANIZED CRIME files and add people from our closest connections (and where they fit the lines) into the recruit sources; **remind the owner when the pre-made pool runs low** so he can add more.

**Crews**
- Pick only the leader; the rest auto-fill from the recruit pool (best fits, highest loyalty first).
- No product in the stash (or no running deal for it) → no street crew.
- Pick the start location: street crews from a trap / stash house; pilots and ships from an airstrip, dock or port warehouse (our fronts).
- No start-up fee for a plain crew; **4 armament tiers** cost money and add protection and heat: low (bats, brass knuckles, one hidden gun), medium (a 9mm each, an Uzi, some vests), heavy (several fast guns, a shotgun, a rifle, all in vests), very heavy (fully automatic, vests, hidden flash-bangs and grenades).
- Pickup crews for deals: pick crews instead of a number of guns; risk by size and armament; driver and people by the car's seats.
- Crew page: crew size, change the leader, fill empty seats, move people between crews. No 2-person starter lines any more: always full crews.

**Buildings** — Assign lists best fits first (highest loyalty on top); auto-fill picks the best. Trap-house bagging crews: cheap undocumented workers (new recruit source; nationality follows our connections abroad, Mexican first); guards from the pool. Farms: local workers + one of ours flown over to oversee + guards (ours, local military or security). Labs need a **science skill**: 1–4 stars → 25–100% purity; scientists can be found and recruited.

**Media** — bigger gazette and media pop-ups with a reporter's byline; a pool of named journalists who can be investigated later for intel.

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

**Version plan [DECIDED, Session 4]:** v13 lieutenants, monthly briefing, map corner, Empire health ✅ · v14 cash vans, crackdown, street prices, money chart ✅ · v15 heists, investigation, suggested targets ✅ · v16 rival AI, framing, the wire, war overlay ✅ · v17 cases, people, bodies, media ✅ · v18 fall guys and prisons ✅ · v19 personal quests, building upgrades, home ladder, badges ✅ · v20 stock market, temptations, achievements, epilogue, tab tweaks, capos and the council, balance from 3 × 20-year backtests ✅ · v21 the world first (world → continent → USA → state → LA with locks), bodies on the world map, 164 more news texts ✅ · v22 members and recruit pool, family tree with roles, Holdings and Estate, two master plans, arrangements, biker contracts, Queen's Night codex ✅ · v23 family deaths, reputation on a 1,000 scale, one drill-down for every country with provinces, back / forward, favourites, first-contact talks, the Logistics world map, the ten visual ideas ✅ · v24 map fixes, profiles for every name, street crews (corners, levels, lieutenants, commanders, best earner, scouting and raid crews, seats), Luis's house as the first trap house, the Plug (small deals, cartel access, contacts, escalation, drop points, word on the street, the scale, debt clock, collector, ransom note), loans ✅ A10 stock market, A11 temptations, A12 achievements, A13 epilogue, Fleet diagram, Dossier bars, Codex links.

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

> Golden Globe — next chat. Repo `crazytstylez93-bot/Golden-Globe`, work on the session's branch (v30 is merged into main). Read `GOLDEN_RULES.md` first (every request), then `CLAUDE.md` and `HANDOVER.md`; search `docs/SESSION_NOTES.md` and `docs/DECISIONS.md` by version or system ("v27", "GOAL27", "MERGE26", "Plug", "Recruit Well"), never read them whole; `docs/TABS_GUIDE.md` describes every tab. The game is `GOLDEN_GLOBE.html` (edit in place; each version is a new `<script>` block before the data block that wraps older functions; new state gets defaults in newState and upgrade so old saves load by themselves; every page follows the Bribes & Law pattern with a TUTOR ⓘ; screens are compact boxes you click through; new numbers are [PROPOSED]). Next: the owner plays v30 (affiliates, speed for a big empire) on top of v28–v29 and goes over the tabs one by one, starting with Los Angeles — tweak and optimise. First tell me in short what you understood and give me ten ideas in my style (simple, compact, boxed, dynamic, gamey mafia look, and a long-term plan on a world scale), then wait for my go. After the work: test in headless Chromium at 2560×1440 (every tab, the map window, a month run, an old save), update the docs, send me the zip, and commit and push only when I say so.
