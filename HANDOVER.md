# Golden Globe — Handover (after Session 123; **`main` holds everything through v265**; v266, v267 and v268 stand on the work branch; the full battery is due for v261 to v268, "later", when he says so)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**v268 (Session 123, newest) — the row house.** A new game is Luis alone: no trap house, no crew. His small row house on Florence Ave is his first HQ; he trades it in for a bigger one, or buys first and sells after. Every rental property can become an HQ. "Buy a trap house" is a real first step (`python3 tools/codemap.py v268`).

**v267 (Session 123) — the zoom button and Sunday Mass.** − 100% + on every tab, sub-tab and pop-up (80 to 150 %); words 14, titles 16, numbers fill their box; boxes say a name and a state, explanations stand in a hover of one or two sentences; lists of 10 to 15 rows (golden rules 28 to 31). ⛪ Church Mass: portraits of who went, fixed gifts, and a detective who may see who shares a pew. ♥ Opinion of Luis really runs from −100 to +100 and follows loyalty; parish families have a love of their own; friends of the boss (91+) and such families sit at Mass with us (`python3 tools/codemap.py v267`).

**v266 (Session 123) — readable.** No text under 14 px on any page, pop-up or hover card; long lists have a search field and "+ more" (no more name boxes); the Circle = the head, Consigliere, Underboss, capos; a click on a gang in Sit-downs opens it; Raids has a search field per section (`python3 tools/codemap.py v266`).

**v265 (Session 123) — they were there.** Every killing binds the people of ours who did it: they talk less, more so when they were two or three, and one of them can be told "you were there too" (180 days: stays, asks for nothing, tells nobody; it costs loyalty). They also know where the body lies: a talker shows the police, and there are twelve days to move it. Contracts and silenced witnesses stand in the Dirty Ledger too (`python3 tools/codemap.py v265`).

**v264 (Session 123) — who knows whom.** A man who talks gives up only the people he really knows, so a police file climbs only as far as the people in it reach: corner, hustler, lieutenant, Commander and Crown, made man, capo, High Command, Luis. Without a way to him Luis is no suspect and it never becomes RICO (the strip in Finances › Cases › The web says where the trail stops; 🕶️ WHO KNOWS WHOM on Family & Crew). A City Crown needs no oath and does not know Luis. Somebody below the line may find out: convince, frighten, send away or silence (`python3 tools/codemap.py v264`).

**v261 to v263 (Session 123)** — tempers and the rival in court; before the job (strength, nerves, teams); after the job and THEIR CASES (v263): `docs/HANDOVER_ARCHIVE.md`.

**v245 to v260 (Sessions 118 to 122):** the moments and the marks (v245), the false scene (v246), the family table (v247), who knows us (v248), the Crime Book (v249), the scene board and the coroner (v250), who sits for it (v251), where shall it go (v252), projects that wash (v253), who they become (v254), the 250 small events (v255), the painted moments (v256), the sleeping stories (v257), the threads (v258), the missions, chapters and cities that come back (v259), the last gaps and fourteen faults (v260) — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v249` and so on.

**The full battery ran for v236 to v260 (Session 122); it is due for v261 to v268, when he says so.** Every red line was replayed with its seed and repaired; the numbers stand in `docs/SESSION_NOTES.md`. `sim30` ran nine years without an error and met its 45 minutes; the years after that did not run this time.

**New rule (2026-12-25): the second window height only for tests about the screen.** `BOTH=1 node run.js full` runs all at 1440 and picks the screen tests for 1294 by itself; once, when everything is finished (`docs/TESTS.md` › Two tiers).

**v237 to v244 (Session 117):** the gangs and the table (v243), they come for us (v244), emblems, the branches (profit by place, campaigns, specialities, seasons, one window for every building, the city map and rival brands), raids and heists that pay — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v238` and so on.

**Portraits (v236):** the next batch goes into `images/people/`, then `tools/faces.js`, `python3 tools/pictures.py`, `python3 tools/gang_prompts.py`, `node run.js v236 v185 v201`.

**What is next:** the owner makes pictures with ChatGPT and sends them; next version **v269**.
00. **[PROPOSED] The look in two sessions** (one spacing, fewer golds, livelier buttons; no smaller text): `docs/LOOK_PLAN.md`. Wait for his go.
0b. **Who gets which seat:** a proposal with names went to him (family: Consigliere, Underboss, capos, made men; friends: City Crowns, Commanders, Lieutenants). Nobody is seated; wait for his word (also: raise the uncles' skills or not).
0a. **The story plan is built whole** (v257, v258, v259).
0. **The jobs in three sessions are complete** (v242, v243, v244; `docs/JOBS_PLAN.md`). **Two approved plans** (`docs/ACTION_PLAN.md` with `ACTION_SHOWS.md`, `ACTION_TALENTS.md`, `ACTION_EVENTS.md`; `docs/CRIME_SYSTEMS_PLAN.md`, his document on murder, framing and cleaning money; **Luis himself can be sentenced to death with enough evidence**): **both are built whole, v245 to v255; their pictures are in (v256).** Next: whatever the owner names; what is owed stands below.
1. **The portraits still to come: 347** — 251–555 without 411 (`docs/gang_prompts/`, file names in `LOOK_TABLE.csv`) and 556–598 (`PROMPTS_556-598.md`, `LOOK_TABLE_556-598.csv`); 1000 × 1200 WebP.
2. **A new or better emblem:** the file under its name in `EMBLEM_TABLE.csv` into a folder, `python3 tools/emblems.py <folder>`.
3. **A leader whose prompt changes or is new:** `python3 tools/leader_looks.py` writes his look into the game (v240).
4. **The combat system in two sessions is complete** (v262, v263; `docs/COMBAT_PLAN.md`). THE WAR is a long plan, not now. Who may know whom, from the talk after it, is built (v264).

**v223–v235 (Session 116):** disputes, Respect and Influence, City Friends, generations, the cathedral's table, the leagues, who they are (`LOOK235`: change a line in `tools/gangs/gangs_*.txt`, run `to_game.py`) — `docs/HANDOVER_ARCHIVE.md` › "v228–v235".

**Older versions (v144 to v221):** `docs/HANDOVER_ARCHIVE.md` by version or session. **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict.**

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. **The plans** (`docs/WORLD_PLAN.md`, `FAME_PLAN.md`, `LIVING_PLAN.md`, `MONEY_PLAN.md`, `NONPROFIT_PLAN.md`, `FAVOUR_PLAN.md`) are all built; the action plan (`docs/ACTION_PLAN.md`) and the crime systems plan are built too. The next version is **v269**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 124**. No poster waits; six farm towns need a map (Homestead, Guatemala City, Cusco, Cochabamba, Pedro Juan Caballero, Vancouver).

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **v268:** start a new game: is $85,000 for the row house right, and is a trade-in at 90 % fair? Is the start without a trap house too slow (rent $1,400 a month, two months down)?
- [ ] **v267:** every number of `V267` and `MASS267` is [PROPOSED]. Browser zoom at 100 % (Ctrl+0), then the button in the game. Is 12 rows a page right, are the numbers large enough? Play half a year with the house at Mass: does a detective link somebody too often or never? Does opinion climb too slowly (about a year to +91 for a man at loyalty 97 to 100)?
- [ ] **v266:** every number of `V266` is [PROPOSED]. Open ten pages and five pop-ups: is anything still too small, or did something you need disappear?
- [ ] **v265:** every number of `V265` is [PROPOSED]. Send three men on two killings and one on a third: is it worth it to share the blood? Hold one of them twice: does the price feel right? Do talkers show a body too often (every second one who knows of one)?
- [ ] **v264:** every number of `V264` is [PROPOSED]. Play half a year with thirty people below the line: does somebody find out too often (10 to 25 % a month)? Is a street witness (weight 9, two more a rung) worth silencing? Do too few files reach Luis now?
- [ ] **v263:** every number of `V263` is [PROPOSED]. Do ten raids: is the card after the job worth the click, do too many of ours come home hurt? Let one lieutenant handle a month of small attacks: does he settle it too soon or too late? Follow one of their cases to the verdict.
- [ ] **v261, v262:** `docs/OPEN_POINTS.md` › "Moved from the handover with v267".
- [ ] **v253 to v260:** `docs/OPEN_POINTS.md` › "Moved from the handover with v264" and "with v265".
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
5. **Send him the HTML file only** (his word, 2026-12-25); the zip (`python3 tools/pack.py`) only when pictures changed.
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
> Golden Globe (Session 124). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. The game is at v268 on the branch `claude/keen-franklin-d5cwje`; `main` holds v265: start from the branch unless I say it is merged. The next version is v269. The full battery is due when I say so. Work happens on the session's work branch; merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** [name the task here]. If I name none: tell me in short what is open and what you recommend, then wait.
>
> Working rules that cost time before: a test never leans on a dice roll (fix `rng` or `frac` in the test); a line "passed when run again" is replayed with its seed; the full battery runs once, before a merge, when everything is finished, and the second window height only for tests about the screen; never edit the game file while a test run is going; a patch or test script with long game code is written to a file and run, never typed as a shell heredoc; no invented flavour text on a pay button, and a pay button is tested with a real click through the deal sheet.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the HTML file, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
