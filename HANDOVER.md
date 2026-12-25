# Golden Globe — Handover (after Session 123; **`main` holds everything through v263**, merged without the full battery on his word; the full battery is still due, "later")

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**v263 (Session 123, newest) — after the job.** 💨 One card when a job worked and one of theirs still stands: spare, take along (our cell), leave a message, lay the scene (a rule per team). Wounds in grades: a graze, three weeks, badly hurt (a doctor the same night or a scar for life). 📁 THEIR CASES (Finances › Cases): every tip and scene, with only what we know; their lawyer can be paid, frightened or left alone. 👊 The lieutenant answers small attacks (the alert still comes), counts them and settles it by his character, or asks for ⛪ a table: commander, crown, made men, the capo; Luis is never in the room, his word counts two votes. 🕶️ Who knows Luis stands on every man of ours (`python3 tools/codemap.py v263`).

**v262 (Session 123) — before the job.** One strength for everybody, two bars; 😰 nerves beside the chance, 🧢 hard to scare calms them; base risk +12; 👥 TEAMS and ⚡ QUICK PREP; a monthly line for small alerts; the boat's purity and the price inside the house (`python3 tools/codemap.py v262`).

**v261 (Session 123) — gangs with a temper, the rival in court, no comments in the file, a year measured.** Every one of the 266 houses is hot-headed, patient, business first, drilled, cruel, proud or quiet, and moves on us by it (the chip after its name says how); a tip to the police can end in the rival's charge and trial; 577 KB of comments are out (`tools/strip_comments.js`); `tools/tests/balance.js` plays a year of three sizes (`python3 tools/codemap.py v261`). The table of the year and the talk about combat: `docs/SESSION_NOTES.md` › Session 123.

**v245 to v260 (Sessions 118 to 122):** the moments and the marks (v245), the false scene (v246), the family table (v247), who knows us (v248), the Crime Book (v249), the scene board and the coroner (v250), who sits for it (v251), where shall it go (v252), projects that wash (v253), who they become (v254), the 250 small events (v255), the painted moments (v256), the sleeping stories (v257), the threads (v258), the missions, chapters and cities that come back (v259), the last gaps and fourteen faults (v260) — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v249` and so on.

**The full battery ran for v236 to v260 (Session 122); it is due for v261 to v263, when he says so.** Every red line was replayed with its seed and repaired; the numbers stand in `docs/SESSION_NOTES.md`. `sim30` ran nine years without an error and met its 45 minutes; the years after that did not run this time.

**New rule (2026-12-25): the second window height only for tests about the screen.** `BOTH=1 node run.js full` runs all at 1440 and picks the screen tests for 1294 by itself; once, when everything is finished (`docs/TESTS.md` › Two tiers).

**v237 to v244 (Session 117):** the gangs and the table (v243), they come for us (v244), emblems, the branches (profit by place, campaigns, specialities, seasons, one window for every building, the city map and rival brands), raids and heists that pay — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v238` and so on.

**Portraits (v236):** the next batch goes into `images/people/`, then `tools/faces.js`, `python3 tools/pictures.py`, `python3 tools/gang_prompts.py`, `node run.js v236 v185 v201`.

**What is next:** the owner makes pictures with ChatGPT and sends them; next version **v264**.
0a. **The story plan is built whole** (v257, v258, v259).
0. **The jobs in three sessions are complete** (v242, v243, v244; `docs/JOBS_PLAN.md`). **Two approved plans** (`docs/ACTION_PLAN.md` with `ACTION_SHOWS.md`, `ACTION_TALENTS.md`, `ACTION_EVENTS.md`; `docs/CRIME_SYSTEMS_PLAN.md`, his document on murder, framing and cleaning money; **Luis himself can be sentenced to death with enough evidence**): **both are built whole, v245 to v255; their pictures are in (v256).** Next: whatever the owner names; what is owed stands below.
1. **The portraits still to come: 347** — 251–555 without 411 (`docs/gang_prompts/`, file names in `LOOK_TABLE.csv`) and 556–598 (`PROMPTS_556-598.md`, `LOOK_TABLE_556-598.csv`); 1000 × 1200 WebP.
2. **A new or better emblem:** the file under its name in `EMBLEM_TABLE.csv` into a folder, `python3 tools/emblems.py <folder>`.
3. **A leader whose prompt changes or is new:** `python3 tools/leader_looks.py` writes his look into the game (v240).
4. **The combat system in two sessions is complete** (v262, v263; `docs/COMBAT_PLAN.md`). THE WAR is a long plan, not now. The talk on how Bone 17 and La Cattedrale are connected and who may know whom was given in chat (`docs/SESSION_NOTES.md` › Session 123); what he decides there may become a version.

**v223–v235 (Session 116):** disputes, Respect and Influence, City Friends, generations, the cathedral's table, the leagues, who they are (`LOOK235`: change a line in `tools/gangs/gangs_*.txt`, run `to_game.py`) — `docs/HANDOVER_ARCHIVE.md` › "v228–v235".

**Older versions (v144 to v221):** `docs/HANDOVER_ARCHIVE.md` by version or session. **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict.**

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. **The plans** (`docs/WORLD_PLAN.md`, `FAME_PLAN.md`, `LIVING_PLAN.md`, `MONEY_PLAN.md`, `NONPROFIT_PLAN.md`, `FAVOUR_PLAN.md`) are all built; the action plan (`docs/ACTION_PLAN.md`) and the crime systems plan are built too. The next version is **v264**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 124**. No poster waits; six farm towns need a map (Homestead, Guatemala City, Cusco, Cochabamba, Pedro Juan Caballero, Vancouver).

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **v263:** every number of `V263` is [PROPOSED]. Do ten raids: is the card after the job worth the click, do too many of ours come home hurt? Let one lieutenant handle a month of small attacks: does he settle it too soon or too late? Follow one of their cases to the verdict.
- [ ] **v262:** every number of `V262` is [PROPOSED]. Plan three raids on big gangs and three heists: are the nerves too high at the start, and do you see them fall as your name grows? Save two teams and use them. Set one corner to 45 % and one to 65 % and look at the loyalty after a month.
- [ ] **v261:** every number of `TM261` and `V261` is [PROPOSED]. Look at five gangs near your corners: does the temper fit the house, and do you feel it when they move? Send one tip and see the case through.
- [ ] **v260:** every number of `V260` is [PROPOSED] (three in a row for a name, −2 / −4 / −6 risk, the two sets). Play until a crew has three stars: does the name make jobs too safe?
- [ ] **v259:** every number of `V259` is [PROPOSED] (25 to 60 days, 8 days between two, +25 % for a prize that moved, +30 % and +7 % risk for a failed job, contracts at half more, the man inside −8 or −14 %). Play half a year: does too much come back at once, and is going back to a failed job worth it?
- [ ] **v258:** every number of `V258` is [PROPOSED] (6 to 12 days of rest, the sums, 75 days, two kilos for $34,000, what each trick gives). Play half a year: is a knot worth its price, and does the boat make the start too easy?
- [ ] **v257:** every number of `V257` is [PROPOSED] (18 to 40 days, 45 to 90 days, three at a time, the prices). Play half a year: do the roads come back too fast, and is a last word clear enough before you click it?
- [ ] **v256:** look at the twenty moments in play. `story_table`: the faces are close, not equal (Paolo has hair at the sides, Nonna is younger); a new file under the same name replaces it.
- [ ] **v255:** every number of `V255` is [PROPOSED] (eight a year, what the sums are counted from, what each answer does). Play a year: do they come too often or too seldom, are the sums right for your size? A very small game runs out of events that fit after about seven years.
- [ ] **v254:** every number of `V254` is [PROPOSED] (what each of the 190 cards does, how much work a rank asks, how often a trophy comes). Look at the first cards of your lieutenants: are three enough to choose from?
- [ ] **v253:** every number of `V253` is [PROPOSED] (the auditor's types, the fine, the price of a dinner, how often a partner asks, 5 % in the till). Play half a year with two projects at 100 % dirty: do the letters come often enough, and is a dinner too cheap?
- [ ] **v252:** every number of `V252` is [PROPOSED] (what raises and lowers the mix, 65 and 30 as its lines, what a reasonable gift is, how often a bad month comes). Play three months with KEEP IT RUNNING and say whether the mix climbs too fast.
- [ ] **v251:** every number of `V251` is [PROPOSED] (the years, the chance of an appeal, how often his people ask, what a warning needs, the five ways out). In my trial with a scene of quality 70 every 45 days about four men a year were sentenced and two questions a year came. Play a year with three men who sit; say whether the questions come too often.
- [ ] **v247:** play the first three months: do the three shops make the start too easy? Every number of `V247` is [PROPOSED].
- [ ] **v246, v248, v249, v250:** `docs/OPEN_POINTS.md` › "Moved from the handover with v253" and "with v255".
- [ ] **v243, v244, v245:** every number is [PROPOSED]; what to play and watch: `docs/OPEN_POINTS.md` › "Moved from the handover with v252".
- [ ] **v236, v238 to v241:** every number is [PROPOSED]: `docs/OPEN_POINTS.md` › "v236–v239", "v240 and v241" and "v237 and v242 (moved from the handover)".
- [ ] **The 33 second-in-commands (566–598):** their houses' looks (`tools/gangs/syndicates.txt`), origins and one-line lives (`tools/gangs/seniors.txt`) are the session's own [PROPOSED]; what the game already said of a person was kept. They stand in the prompts only, not in the game.
- [ ] **v223–v231:** every number is [PROPOSED]; the lines stand in `docs/OPEN_POINTS.md` › "Moved from the handover with the merge of Session 116".
- [ ] **v222, v232 to v234:** `docs/OPEN_POINTS.md` › "Moved from the handover with v263".
- [ ] **v176–v222, Group 12, the tab check of Session 114:** `docs/OPEN_POINTS.md` › "Moved from the handover with v246".
- [ ] **The unsteady tests:** Session 114's battery: `v41b`, `v59`, `v206` leaned on a roll (fixed); `v112` (1294), `v108`, `v181` missed under load only; `v89` reads the best of three rounds. A line "passed when run again" is replayed with its seed. **My call:** money moved ahead of the prosecutor is safe from the letter (v190).
- [ ] **Cases (v142, v143, v144 — the three parts agreed in Session 82 are built):** open Finances › Cases › a file: ⚖️ THE COURT, THE PRESS, THE RIVALS · ⚖️ THE PROOF · 🕳️ THE GONE, THE GUARDED, THE TALK, and 🧷 the board with its marks. **My calls [PROPOSED]:** v142 — what each step needs, the budgets, the moves and answers, the five natures; v143 — "they see our hand", the clean-up, protection, the 32 reasons; v144 — when a file is ripe (task force, the court's proof, 60), the 28 days, the chances of the verdict, the three kinds of juror and their prices, bail, the deal, what guilty and not guilty do to the file, the three leaks, the tip and what the street does. **Said plainly (v144):** the click that opens the other file is the ↗ chip on the card; the judge is bought in Bribes & Law, the trial reads the ledger; a juror is not picked by hand; a tip turns our file, and since v261 it can put the rival on trial. **Not built:** a trial of a gang soldier. The owner's words: `docs/DECISIONS.md`, Session 82.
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
2. **Test (tier 1):** the version's own test `tools/tests/vNN.js` — written with the version, both heights when the layout changed — and the group the change touches (`node run.js <group>`): no page errors, the map window, a month run, an old save. `dup.js` says 0, `reach.js` lists only the six kept names (`CLAUDE.md`). A change that adds people: the old-game comparison (golden rule 25). A painted city: group `city` at both heights (golden rule 24).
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
- **Before a merge into `main` (tier 2):** `BOTH=1 node run.js full` once, when everything is finished; `audit30` after a big change.

## Text for the new chat (short — `CLAUDE.md` and this file carry the rest)

> Start your first answer with the two reminders: "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" and "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?" (golden rule 27)
>
> Golden Globe (Session 124). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. The game is at v262 on the branch `claude/keen-franklin-d5cwje`; `main` holds v261: start from the branch unless I say it is merged. The next version is v263, "after the job" (`docs/COMBAT_PLAN.md` › 4): the smoke card, wounds, the rival's case, their small attacks, Luis out of sight. After it you explain how the positions of Bone 17 and La Cattedrale are connected and who may know whom. The full battery is due when I say so. Work happens on the session's work branch; merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** [name the task here]. If I name none: tell me in short what is open and what you recommend, then wait.
>
> Working rules that cost time before: a test never leans on a dice roll (fix `rng` or `frac` in the test); a line "passed when run again" is replayed with its seed; the full battery runs once, before a merge, when everything is finished, and the second window height only for tests about the screen; never edit the game file while a test run is going; a patch or test script with long game code is written to a file and run, never typed as a shell heredoc; no invented flavour text on a pay button, and a pay button is tested with a real click through the deal sheet.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
