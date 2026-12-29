# Golden Globe — Handover (after Session 123; **`main` holds v313**)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**v313 (newest; next is v314) — ❤️ SEDUCE, a timer on every gift, talents of skipped ranks** (`codemap.py v313`). **v312: linked tabs ⧉, full screen ⛶.** v311: the job report, real prices, a crew keeps its things. v310: churches, 60 gifts. v309: cheap extras for a job. v308: the Family tree, pay by share, WANTS, COLLECT ALL. v307: map views with a name.
**v306 — Entertainment Business on stage:** stage lights, neon, the headliner, bars that play the beat of ten genres, records that turn (`python3 tools/codemap.py v306`).
**v305 — the living look everywhere:** nine kinds of people with their own portrait and file (La Cattedrale over Bone 17 over a holding, only with a post), paintings on tabs, cards and buttons, light behind every pop-up, clicks that answer (`python3 tools/codemap.py v305`).
**v301 to v304 — the bought officials and FLIP:** `docs/DOUBLE_PLAN.md`, `docs/HANDOVER_ARCHIVE.md`.

**v297 — college:** three schools at real prices, the gift window (purse, name on the paper, AGREE), good name, opinion and loyalty for the family and La Cattedrale, the trail of the money; the older faults.
**v296 — SIGN a star:** the sign window (label, stars, manager, share, gifts, 20 promises), promises kept or broken, every star's family known, songs of two labels split by fame.

**v293 (Session 123) — the empire and the street**, session 4 of the artist plan: partners, companies, mentor, a star at the table, the last tour and the Hall of Fame, rival labels (bring over a star, buy the label), beef, hostile cities, bought plays, music in a conquest. **When all is done the artist asks for a new contract, which brings the next level; LATER costs loyalty.** The music pages stand under Operations › **Entertainment Business** (`docs/MUSIC_PLAN.md` 0.0f, `python3 tools/codemap.py v293`).

**v292 — the stage:** SHARE against work, events, tours over 221 real halls, the Tour Ledger, fan cities (0.0e).

**v275 (Session 123) — one and a half, and a main screen twice as large.** Pages and pop-ups about 22 px, tabs 24, titles 26; bar, side bar, panel, clock, map cards and hovers 28 to 30 px, both windows; empty cards let their letters grow; the zoom button moves the frame too (golden rules 29, 30; `python3 tools/codemap.py v275`). **Judge a picture at 2515 × 1331, his real size.** In `main`.

**v268 to v271 (Session 123)** — the row house (v268), what you get and the ledger (v269), stand behind them (v270, v271); **v261 to v266** — tempers and the rival in court; before the job (strength, nerves, teams); after the job and THEIR CASES (v263); who knows whom (v264); they were there (v265); readable (v266): `docs/HANDOVER_ARCHIVE.md`.

**v245 to v260 (Sessions 118 to 122):** the moments and the marks (v245), the false scene (v246), the family table (v247), who knows us (v248), the Crime Book (v249), the scene board and the coroner (v250), who sits for it (v251), where shall it go (v252), projects that wash (v253), who they become (v254), the 250 small events (v255), the painted moments (v256), the sleeping stories (v257), the threads (v258), the missions, chapters and cities that come back (v259), the last gaps and fourteen faults (v260) — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v249` and so on.

**The full battery ran for v236 to v260;** for v301 it ran 190 of 287 tests (stopped: he finds checking too slow). Since v281: own tests and those of what changed.

**New rule (2026-12-25): the second window height only for tests about the screen.** `BOTH=1 node run.js full` runs all at 1440 and picks the screen tests for 1294 by itself; once, when everything is finished (`docs/TESTS.md` › Two tiers).

**v237 to v244 (Session 117):** the gangs and the table (v243), they come for us (v244), emblems, the branches (profit by place, campaigns, specialities, seasons, one window for every building, the city map and rival brands), raids and heists that pay — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v238` and so on.

**Portraits (v236):** the next batch goes into `images/people/`, then `tools/faces.js`, `python3 tools/pictures.py`, `python3 tools/gang_prompts.py`, `node run.js v236 v185 v201`.

**What is next:** the music (v287 to v296) and the bought officials (v301 to v304) are built whole, the new look too (v305, v306); the owner names the next task. **Another chat changes the look (UI) of the same file: start from the newest `main`.**
00. **The uncles' skills:** raise them or not? Asked, not answered.
0b. **Who gets which seat:** a proposal with names went to him (family: Consigliere, Underboss, capos, made men; friends: City Crowns, Commanders, Lieutenants). His answer: not yet, keep it in mind (`docs/BACKLOG.md`).
0a. **The story plan is built whole** (v257, v258, v259).
0. **The jobs in three sessions are complete** (v242, v243, v244; `docs/JOBS_PLAN.md`). **Two approved plans** (`docs/ACTION_PLAN.md` with `ACTION_SHOWS.md`, `ACTION_TALENTS.md`, `ACTION_EVENTS.md`; `docs/CRIME_SYSTEMS_PLAN.md`, his document on murder, framing and cleaning money; **Luis himself can be sentenced to death with enough evidence**): **both are built whole, v245 to v255; their pictures are in (v256).** Next: whatever the owner names; what is owed stands below.
1. **The portraits still to come: 203** — 351–450 and 495–555 without 411 (`docs/gang_prompts/`, file names in `LOOK_TABLE.csv`) and 556–598 (`PROMPTS_556-598.md`, `LOOK_TABLE_556-598.csv`); 1000 × 1200 WebP. Prompts are also ready for **the parish families** (`docs/parish_prompts/`, start with `00_START_HERE.md`): 168 people in Los Angeles, 3,438 elsewhere; no picture yet.
2. **A new or better emblem:** the file under its name in `EMBLEM_TABLE.csv` into a folder, `python3 tools/emblems.py <folder>`.
3. **A leader whose prompt changes or is new:** `python3 tools/leader_looks.py` writes his look into the game (v240).
4. **The combat system in two sessions is complete** (v262, v263; `docs/COMBAT_PLAN.md`). 

**v223–v235 (Session 116):** disputes, Respect and Influence, City Friends, generations, the cathedral's table, the leagues, who they are (`LOOK235`: change a line in `tools/gangs/gangs_*.txt`, run `to_game.py`) — `docs/HANDOVER_ARCHIVE.md` › "v228–v235".

**Older versions (v144 to v221):** `docs/HANDOVER_ARCHIVE.md` by version or session. **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict.**

## Start here (new chat)

0. **Open with the three reminders** (golden rules 18, 27 and 36): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs), List 3 (the experts) or List 4 (the stage: artists, hunters, managers, stars)? How many, and where?" Then the church (golden rule 36): "Shall we make a new church with a new family in an open city? Which city?" — first look in `docs/CHURCHES.md` and name two or three open cities.
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. **The plans** (`docs/WORLD_PLAN.md`, `FAME_PLAN.md`, `LIVING_PLAN.md`, `MONEY_PLAN.md`, `NONPROFIT_PLAN.md`, `FAVOUR_PLAN.md`) are all built; the action plan (`docs/ACTION_PLAN.md`) and the crime systems plan are built too. The next version is **v312** (wishes: end of `docs/BACKLOG.md`): a new block just before `boot();` at the end of the last game script. The next session note is **Session 124**. No poster waits; six farm towns need a map (Homestead, Guatemala City, Cusco, Cochabamba, Pedro Juan Caballero, Vancouver).

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **v305, v306:** the colours of the nine kinds, the strength of the light and the ten beats are ours: too much, too little? Is a page or window slower on his computer?
- [ ] **v292, v293:** all numbers are [PROPOSED]. Is a new contract about every fifteen months too often? Is −1 loyalty every ten days for LATER enough?
- [ ] **v288:** wages, bonuses and growth are [PROPOSED].
- [ ] **v287:** all numbers are [PROPOSED]. Is a club in a skyscraper or on a rooftop worth its price? The focus genres bring the hunters more of that sound (v288); sales come with session 3.
- [ ] **v285, v286:** all numbers are [PROPOSED]. Is a first war (18 Respect) too slow? Is a war of a small player too long?
- [ ] **v280:** paying the family ($25,000, 50 % and more with a good lawyer, guilty −6 or +8, suspicion +6 when refused) is [PROPOSED]. Is a robbery without a jury right? Is there still a row of buttons he wants as a drop-down?
- [ ] **v279:** on his own computer: is every hover quick now, on the map, a page and in a pop-up? If one place still lags: its name and what the mouse is on.
- [ ] **v278:** in the city map of a branch: are the names large enough in New York City (35 areas, the smallest 17 px)? Is the blurred poster behind it fine?
- [ ] **v277:** every number of `V277` is [PROPOSED]. Take a judge off one of our trials and one of a framed man: is a scandal too easy (48 % alone, about 80 % with help), is what comes out too rare (3 to 30 %)? Is killing a judge heavy enough (federal heat +35, a murder file, the hardest judge)? Is 40 % at most for a win thrown out too much?
- [ ] **v267, v269:** `docs/OPEN_POINTS.md` › "Moved from the handover with v277".
- [ ] **v276:** every number of `V276` is [PROPOSED]. Follow one of our men and one framed man to the verdict: are the chances with strangers (3 to 20 %) too low, are the prices right (a dropped charge = four monthly envelopes)? Does our lawyer in their chair come out too often (15 to 35 %)?
- [ ] **v275:** every number of `V275` is [PROPOSED]. Browser zoom at 100 % (Ctrl+0), the button in the game at 100 %. Is any page, pop-up or hover still too small, or one too large? Is $50.1M in the bar enough (the exact sum in the hover)? The two large trees and small raid labels are 19 px: fine?
- [ ] **v270:** every number of `V270` is [PROPOSED]. Back one mayor to the vote with clean money and one with dirty: is being found out too rare or too often (a $100,000 campaign: 1.8 % a month clean, 4.5 % dirty)? Are the sums right for a governor (up to $5,000,000)?
- [ ] **v265, v266:** `docs/OPEN_POINTS.md` › "Moved from the handover with v275".
- [ ] **v263, v264, v268:** `docs/OPEN_POINTS.md` › "Moved from the handover with v276".
- [ ] **v261, v262:** `docs/OPEN_POINTS.md` › "Moved from the handover with v267".
- [ ] **v253 to v260:** `docs/OPEN_POINTS.md` › "Moved from the handover with v264" and "with v265".
- [ ] **v251, v252:** `docs/OPEN_POINTS.md` › "Moved from the handover with v270".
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

> Start your first answer with the three reminders: "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" and "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs), List 3 (the experts) or List 4 (the stage: artists, hunters, managers, stars)? How many, and where?" (golden rule 27) and "Shall we make a new church with a new family in an open city? Which city?" (golden rule 36; the open cities stand in `docs/CHURCHES.md`)
>
> Golden Globe (Session 124). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. `main` holds v313. The next version is v314. Work happens on the session's work branch; merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** [name the task here]. If I name none: tell me in short what is open and what you recommend, then wait.
>
> Working rules that cost time before: a test never leans on a dice roll (fix `rng` or `frac` in the test); a line "passed when run again" is replayed with its seed; the full battery runs once, before a merge, when everything is finished, and the second window height only for tests about the screen; never edit the game file while a test run is going; a patch or test script with long game code is written to a file and run, never typed as a shell heredoc; no invented flavour text on a pay button, and a pay button is tested with a real click through the deal sheet.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the HTML file, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
