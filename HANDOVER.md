# Golden Globe — Handover (Session 118; the game is at v245 on the work branch; **`main` holds everything through v244**; the full battery has not run since v235)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**v245 (Session 118, newest; on the work branch, not in `main`) — the moments and the marks.** Points A and A2 of the action plan (`docs/ACTION_PLAN.md`). Twenty shows, one for each kind of moment, in three sizes; a click skips; at most one big one in ten minutes of play; the interrogation typed under a lamp. Every raid, heist, breakout, kill, abduction, fire and drive-by has three marks (🕊️ nobody hurt, 👁️ nobody saw, 💰 more than expected) with their chances on the plan board; 🕊️ or 👁️ is PERFECT and leaves no lead; two of three give honour and experience. A job with neither can now bring a witness. Off switch: Menu › Big shows (`python3 tools/codemap.py v245`).

**v244 (Session 117; in `main`) — the jobs, session 3 of 3: they come for us.** Anybody with a grudge who has watched a house long enough comes 30 days later; a rat or our people at the house warn us; one ⚠ and one red countdown left of the name in the Holdings, both as buttons in the building file; guards and security teams without a limit; they take what lies there; OUR GOODS on the raids page; MOVE THE GOODS, LAY BAIT, trackers, 🪤 BAIT RUN; Scientist Retrieval; false colours, sit-downs, our right to a payment or a war; rats tell by rank (`python3 tools/codemap.py v244`; how the bait is done: `docs/DESIGN.md` › v244).

**v243 (Session 117; in `main`) — the jobs, session 2 of 3: the gangs and the table.** RESPECT TOWARDS US everywhere, low to hostile at the start; a connect opens a book; the grudge deed by deed; ☠️ BETWEEN US in every file (seen when somebody inside talks, who warns 1 to 10 days ahead); offers are telegrams in the colour of the product; deals run every month without an end; a contact behind his boss's back; the split by the trap house; shot-callers only at the table; THE TREE, BRANCHES and HISTORY as boxes in the file (`python3 tools/codemap.py v243`).

**v236 (Session 117; in `main`):** the first 250 of the 555 gang leaders have their portrait (numbers 1–250 of `docs/gang_prompts/`; 583 portraits in the folder), and in a small frame every painted portrait shows the face (`python3 tools/codemap.py v236`). **The next batch:** the files into `images/people/`, `tools/faces.js`, `python3 tools/pictures.py`, `python3 tools/gang_prompts.py` (fills the column Status of both look tables), look once at a sheet of the cuts, `node run.js v236 v185 v201`.

**The full battery is owed.** `main` got v236 to v244 on 2026-12-23 **without** it, on the owner's word ("we will not yet do the battery"). It last ran for v223 to v235 (Session 116; `docs/HANDOVER_ARCHIVE.md` › "The battery of Session 116"). When he says so: `BOTH=1 node run.js full` and `node run.js slow`. What did run for v244: the groups `jobs`, `look`, `money`, `people` at 1440, twenty-one tests at 1294 too.

**v237 to v242 (Session 117; in `main`):** emblems, the branches (profit by place, campaigns, specialities, seasons, one window for every building, the city map and rival brands), raids and heists that pay — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v238` and so on.

**What is next:** the owner makes pictures with ChatGPT and sends them; next version **v246**.
0. **The jobs in three sessions are complete** (v242, v243, v244; `docs/JOBS_PLAN.md`). **The action plan is running** (`docs/ACTION_PLAN.md`, `ACTION_SHOWS.md`, `ACTION_TALENTS.md`, `ACTION_EVENTS.md`): session 1 = v245 (built) and v246 (loud on purpose); session 2 = v247 (who knows us) and v248 (the crime book, who talks); session 3 = v249 (talents, trophies, the one who comes back) and v250 (250 small events).
1. **The portraits still to come: 347** — 251–555 without 411 (`docs/gang_prompts/`, file names in `LOOK_TABLE.csv`) and 556–598 (`PROMPTS_556-598.md`, `LOOK_TABLE_556-598.csv`); 1000 × 1200 WebP.
2. **A new or better emblem:** the file under its name in `EMBLEM_TABLE.csv` into a folder, `python3 tools/emblems.py <folder>`.
3. **A leader whose prompt changes or is new:** `python3 tools/leader_looks.py` writes his look into the game (v240).
4. **Owed:** nobody has played a year with v212–v234; every number in them is [PROPOSED].

**v223–v235 (Session 116; in `main`):** disputes, Respect and Influence, City Friends, generations, the cathedral's table, the leagues, who they are (`LOOK235`: change a line in `tools/gangs/gangs_*.txt`, run `to_game.py`) — `docs/HANDOVER_ARCHIVE.md` › "v228–v235".

**v209–v221 (Session 115):** the seat, the league, bonuses, incidents, names, the leaders' score, gifts, the city screen — `docs/HANDOVER_ARCHIVE.md` › "Session 115".

**v206–v208 (Session 114; in `main`):** the bridge, favours and homes — the favour plan (`docs/FAVOUR_PLAN.md`) is complete (`docs/HANDOVER_ARCHIVE.md` › "v206–v208"). **v197–v205:** `docs/HANDOVER_ARCHIVE.md` › "v197–v205".

**Before that (v180, Session 109; in `main`):** blueprints and district policies — `docs/HANDOVER_ARCHIVE.md` › "Session 109".

**Older (v177: Bone 17 worldwide; v144 to v151):** `docs/HANDOVER_ARCHIVE.md` › "Sessions 84–86", "Session 87", "Session 88". **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict.**

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. **The plans** (`docs/WORLD_PLAN.md`, `FAME_PLAN.md`, `LIVING_PLAN.md`, `MONEY_PLAN.md`, `NONPROFIT_PLAN.md`, `FAVOUR_PLAN.md`) are all built; the action plan (`docs/ACTION_PLAN.md`) is running. The next version is **v246**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 119**. No poster waits; seven farm towns need a map.

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **The full battery** for v236 to v245: on the owner's word only.
- [ ] **v245:** every number of `V245` is [PROPOSED] (the chances of the marks, honour +1, ten minutes between big shows, the witness on a job without 🕊️ and 👁️: 18 in 100 and 6 more a size). Watch ten shows with sound off and say which are too long. The 18 pictures for the new moments: prompts in `docs/ACTION_SHOWS.md`; until they come the shows are drawn by code. Not built: small effects at the button for a sale, a delivery, a finished building.
- [ ] **v244:** every number of `V244` is [PROPOSED] (how fast they come, how strong, what a team adds, the steps of the right, the chances at a sit-down): play half a year with two or three gangs that hate us, once with guards and once without. In my trial with six angry gangs and few guards they came about twenty times in the first year and two to eight times in the second (eight guards a house from the middle of the first year on, the grudges fading).
- [ ] **v243:** every number of `V243` is [PROPOSED] (where respect starts, what a deed counts, how long it lasts, 60 as the line, the chances behind the boss's back): play a few months with two gangs, one raided and one paid. The Underworld name no longer opens a cartel.
- [ ] **v236, v238 to v241:** every number is [PROPOSED]: `docs/OPEN_POINTS.md` › "v236–v239", "v240 and v241" and "v237 and v242 (moved from the handover)".
- [ ] **The 33 second-in-commands (566–598):** their houses' looks (`tools/gangs/syndicates.txt`), origins and one-line lives (`tools/gangs/seniors.txt`) are the session's own [PROPOSED]; what the game already said of a person was kept. They stand in the prompts only, not in the game.
- [ ] **v223–v231:** every number is [PROPOSED]; the lines stand in `docs/OPEN_POINTS.md` › "Moved from the handover with the merge of Session 116".
- [ ] **v235:** the leaders' own files still tell their old looks (hair, clothes); offered to the owner: put the look of the prompts there, so picture and file agree. A gang's character has no effect on play yet.
- [ ] **v232, v233, v234:** every number of `V232`, `V233`, `V234` is [PROPOSED]: how often somebody steals, the risk of a dirty gift, the derby across the line.
- [ ] **v222:** every number of `V222` is [PROPOSED]. **The owner's call:** strip the comments from the game file (550 KB, 5 %) — keeping the version markers — or leave them.
- [ ] **v221:** every number of `V221` is [PROPOSED]; the league's costs are counted only from the day v221 loads.
- [ ] **v209–v219:** the numbers are [PROPOSED]; the lines stand in `docs/OPEN_POINTS.md` › "v209–v219 (moved from the handover)".
- [ ] **v176–v179 (the living map):** look at them in the game — `docs/OPEN_POINTS.md` › "v176–v179 (moved from the handover)".
- [ ] **v220:** every number of `V220` is [PROPOSED]; the car is no vehicle in the garage; the derby's measure "kilos" is not built.
- [ ] **v204:** the numbers in `V204` are [PROPOSED]. The source backstory still has Luis from Sicily (v203).
- [ ] **Group 12 revised (51 portraits in):** look at them in the game; Group 15's 120 portraits are not in the game yet.
- [ ] **The tab check (v197–v200, Session 114):** open Operations › The Flow › Prices, Underworld › Streets › Street Gang Rankings (all 100), and in a new game Street War, Prison List, The List, Inside, Street Fame, the ledgers, Dirty Cash, Trade Deals. Also Family & Crew › Recruiting (four tiles, chips) and Missions › Records › Goals. v200: Logistics › Network with a load under way, Missions › Expansion, a ranking after a month. The promised list is done (by tab: the session note "Session 114"); Who We Know and Officials stayed as they are — measured the game's own way they hold about 200 words. **My calls:** one drug open at a time; the smallest ranking card shows the power as a number only; which existing painting stands in which room; each room's GO; Raids & Taps keeps its tables; the tile names Muscle and Experts; a folded goal card shows the branch and "4 ladders". **The five room paintings are in** (`room_inside`, `room_evid`, `room_list`, `room_fame`, `room_queen`; 224 pictures; rows of the picture book through `RX199`).
- [ ] **The unsteady tests:** Session 114's battery: `v41b`, `v59`, `v206` leaned on a roll (fixed); `v112` (1294), `v108`, `v181` missed under load only; `v89` reads the best of three rounds. A line "passed when run again" is replayed with its seed. **My call:** money moved ahead of the prosecutor is safe from the letter (v190).
- [ ] **Cases (v142, v143, v144 — the three parts agreed in Session 82 are built):** open Finances › Cases › a file: ⚖️ THE COURT, THE PRESS, THE RIVALS · ⚖️ THE PROOF · 🕳️ THE GONE, THE GUARDED, THE TALK, and 🧷 the board with its marks. **My calls [PROPOSED]:** v142 — what each step needs, the budgets, the moves and answers, the five natures; v143 — "they see our hand", the clean-up, protection, the 32 reasons; v144 — when a file is ripe (task force, the court's proof, 60), the 28 days, the chances of the verdict, the three kinds of juror and their prices, bail, the deal, what guilty and not guilty do to the file, the three leaks, the tip and what the street does. **Said plainly (v144):** the click that opens the other file is the ↗ chip on the card; the judge is bought in Bribes & Law, the trial reads the ledger; a juror is not picked by hand; a tip does not hurt the rival, it only turns our file. **Not built:** an appeal, a trial of a gang soldier, the rival charged after a tip. The owner's words: `docs/DECISIONS.md`, Session 82.
- [ ] **The light docs (Session 71):** if a later chat misses something it used to know from `CLAUDE.md`, say so — the line goes back in (a recipe or a trap is one line).

## The files a chat needs (every file: `docs/FILES.md`)

| File | What it is | Rule |
|---|---|---|
| `GOLDEN_GLOBE.html` | THE game (one file, 12 MB). The name never changes. | Edit in place, exact-string patches; a version is a new block before `boot();`. Search it narrowly (some lines are 500 KB long). |
| `GOLDEN_RULES.md` | The owner's rules and how he likes the file. | Read whole, once a chat. A changed rule gets a dated line; nothing is deleted. |
| `CLAUDE.md` | Loaded into every step: what to read for which task, how the file is built, recipes, traps, invariants. | Keep near 20 KB. Never a version's code map. |
| `HANDOVER.md` | This file. | Rewrite "Where we are", the open points, the version and session numbers. Keep under 20 KB. |
| `docs/CODE_MAP.md` | The code, version by version (state, functions, wrappers, "In place", recipes). | Append the new version's entry at the end. Look up with `tools/codemap.py`; never read whole. |
| `docs/SESSION_NOTES.md` | Every session's notes. | Append `## Session N`. Search, never read whole. |
| `docs/BACKLOG.md` | What changed, piece by piece. | One line per piece a version changed. |
| `docs/DECISIONS.md`, `docs/DESIGN.md`, `docs/TABS_GUIDE.md` | Dated decisions · the design by system · every tab for the owner. | Only when that version decided, redesigned or moved something. Search, never read whole. |
| `docs/OPEN_POINTS.md` | Everything the owner still has to judge in the game. | Move this file's older points there; tick an answered one with a dated line. |
| `docs/CITY_PLAN.md`, `docs/GENERATION.md`, `docs/PEOPLE.md`, `docs/PLACES.md` | Cities and their links · the opening checklists · the people plan · every place ✅ / 🔲 (generated by `tools/places_md.py`). | Before opening a place or adding people. |
| `docs/TESTS.md`, `tools/tests/run.js` | What each test checks · the quiet runner and its groups. | Add a new test to its group in `run.js` and a line in `docs/TESTS.md`. |
| `tools/pack.py` | Builds `dist/GoldenGlobe.zip`; warns when `CLAUDE.md` or this file grows. | Run after every change and send the zip. |

Work happens on the session's work branch; `main` is updated only when the owner says so.

## After each version (the owner, Session 71 — the short checklist; the old one is in `docs/HANDOVER_ARCHIVE.md`)

**Always:**
1. **The game:** the smallest safe change as a new version block (wrap, never rewrite; lazy state, never in `newState`; old saves load by themselves). Every new page has its `TUTOR` ⓘ; new numbers are [PROPOSED] and explained in an ⓘ; map-window actions go through `CMDS`.
2. **Test (tier 1):** the version's own test `tools/tests/vNN.js` — written with the version, both heights when the layout changed — and the group the change touches (`node run.js <group>`): no page errors, the map window, a month run, an old save. `dup.js` says 0, `reach.js` lists only the three kept names. A change that adds people: the old-game comparison (golden rule 25). A painted city: group `city` at both heights (golden rule 24).
3. **Docs, four files:** `## Session N` in `docs/SESSION_NOTES.md` · the pieces in `docs/BACKLOG.md` · the version's entry at the end of `docs/CODE_MAP.md` · this file ("Where we are", open points, numbers).
4. **Screenshots** of the changed screens for the owner — taken once, at the end.
5. **Zip:** `python3 tools/pack.py`, send `dist/GoldenGlobe.zip`.
6. **Commit and push** to the work branch without asking; merge into `main` only on the owner's word.
7. **The promise check (golden rule 22):** the report opens with every promise of the session — done and how it was checked, or not done and why.

**Only when it applies:**
- `docs/DECISIONS.md` — the owner decided something, or a [PROPOSED] number was set (a dated line).
- `GOLDEN_RULES.md` — a rule is new or changed (a dated line; never delete).
- `docs/DESIGN.md` — a system's design changed (the touched section). `docs/TABS_GUIDE.md` — a tab, sub-tab or section was added, moved or renamed.
- `CLAUDE.md` — a new recipe ("a new X is …"), a trap, an invariant or a working rule: one line.
- `docs/OPEN_POINTS.md`, `docs/CITY_PLAN.md`, `docs/PLACES.md` (`python3 tools/places_md.py`), `docs/PEOPLE.md`, `docs/ALERTS.md`, `docs/POPUPS.md`, `docs/TESTS.md` — when the version touches their subject.
- Reference pictures `docs/reference/v62/vNN_*.jpg` — when a screen got a new look.
- **Before a merge into `main` (tier 2):** `BOTH=1 node run.js full`; `audit30` after a big change.

## Text for the new chat (short — `CLAUDE.md` and this file carry the rest)

> Start your first answer with the two reminders: "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" and "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?" (golden rule 27)
>
> Golden Globe (Session 118). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. The game is at v244; `main` holds everything. The full battery has not run for v236 to v244 (my choice; I say when). Session 117 put the first 250 portraits of the gang leaders in the game and made small frames show the face. It also put the 266 emblems in the game, and gave the branches their profit by place, campaigns, specialities, seasons, one window for every building, a city map and rival brands to take over. The prompts for the 347 leaders still to paint: `docs/gang_prompts/`. Work happens on the session's work branch; merge only on my word; the full battery runs only on my word. It built the jobs in three sessions (v242, v243, v244). The next version is v245.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** [name the task here].
>
> Working rules that cost time before: a test never leans on a dice roll (fix `rng` or `frac` in the test); a line "passed when run again" is replayed with its seed; never edit the game file while a test run is going; a patch or test script with long game code is written to a file and run, never typed as a shell heredoc; no invented flavour text on a pay button, and a pay button is tested with a real click through the deal sheet.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
