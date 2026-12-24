# Golden Globe — Handover (Session 118; the game is at v249 on the work branch; **`main` holds everything through v244**; the full battery has not run since v235)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**v249 (Session 118, newest; on the work branch, not in `main`) — the Crime Book, and who talks.** Points C and C2. Finances › Law › Ledgers › The Crime Book: OURS, THEIRS, WHISPERS, INFORMANTS. Any line is laid on any grown person who is not ours (also 🧾 on his file); a contact, an informant or a person of the street carries it; rumour, questioned, charged, sentenced; a lie that breaks comes back. Whoever is caught talking sits at the table first: six decisions, the stain for life, the false informant. Luis is called to the table when it comes out (`python3 tools/codemap.py v249`).

**v248 (Session 118; on the work branch, not in `main`) — who knows us.** Point D. A scout who finds a house is a man who walks home: his lieutenant knows after 2 to 6 days, then the commander, the boss. Only from the lieutenant on can they strike. 👁️ WHO KNOWS (Underworld › Street War, and the 👁️ FOUND seal) shows the chain, seven ways to silence each man, three ways to more names, a false address; the cell has "Who did you tell?". Nobody left who can talk = the mark is gone and 90 days nobody looks (`python3 tools/codemap.py v248`).

**v247 (Session 118; on the work branch, not in `main`) — the family table.** A new game opens at the round table: Luis, Nonna, Paolo, Vincent and Dott. Belardi sign Virelli Cultural Holdings over the two pizzerias and Nonna's Cuts. From then on the three shops wash like any front (`wo247()` is the list every reader of the washing asks); 🍕 PAOLO'S EVENING TILL on Finances › Laundering washes by itself what the books explain. The picture `story_table.webp` is still to come (`docs/PICTURE_PROMPT_TABLE.md`; `python3 tools/codemap.py v247`).

**v245 (the moments and the marks) and v246 (the false scene):** `docs/HANDOVER_ARCHIVE.md`; on the work branch too.

**The full battery is owed.** `main` got v236 to v244 on 2026-12-23 **without** it, on the owner's word ("we will not yet do the battery"). It last ran for v223 to v235 (Session 116; `docs/HANDOVER_ARCHIVE.md` › "The battery of Session 116"). When he says so: `BOTH=1 node run.js full` and `node run.js slow`. What did run for v244: the groups `jobs`, `look`, `money`, `people` at 1440, twenty-one tests at 1294 too.

**v237 to v244 (Session 117; in `main`):** the gangs and the table (v243), they come for us (v244), emblems, the branches (profit by place, campaigns, specialities, seasons, one window for every building, the city map and rival brands), raids and heists that pay — `docs/HANDOVER_ARCHIVE.md`, `python3 tools/codemap.py v238` and so on.

**Portraits (v236):** the next batch goes into `images/people/`, then `tools/faces.js`, `python3 tools/pictures.py`, `python3 tools/gang_prompts.py`, `node run.js v236 v185 v201`.

**What is next:** the owner makes pictures with ChatGPT and sends them; next version **v250**.
0. **The jobs in three sessions are complete** (v242, v243, v244; `docs/JOBS_PLAN.md`). **Two plans are running, both approved** (`docs/ACTION_PLAN.md` with `ACTION_SHOWS.md`, `ACTION_TALENTS.md`, `ACTION_EVENTS.md`; `docs/CRIME_SYSTEMS_PLAN.md`, his document on murder, framing and cleaning money; **Luis himself can be sentenced to death with enough evidence**): v245 to v249 are built (session 2 is complete); **next: session 3** = v250 and v251 (the scene board, the named man, trials, death row, appeals); session 4 = v252 and v253 (where shall it go, the auditor, the partners); session 5 = v254 (talents, trophies, the one who comes back) and v255 (250 small events).
1. **The portraits still to come: 347** — 251–555 without 411 (`docs/gang_prompts/`, file names in `LOOK_TABLE.csv`) and 556–598 (`PROMPTS_556-598.md`, `LOOK_TABLE_556-598.csv`); 1000 × 1200 WebP.
2. **A new or better emblem:** the file under its name in `EMBLEM_TABLE.csv` into a folder, `python3 tools/emblems.py <folder>`.
3. **A leader whose prompt changes or is new:** `python3 tools/leader_looks.py` writes his look into the game (v240).
4. **Owed:** nobody has played a year with v212–v234; every number in them is [PROPOSED].

**v223–v235 (Session 116; in `main`):** disputes, Respect and Influence, City Friends, generations, the cathedral's table, the leagues, who they are (`LOOK235`: change a line in `tools/gangs/gangs_*.txt`, run `to_game.py`) — `docs/HANDOVER_ARCHIVE.md` › "v228–v235".

**Older versions (v144 to v221):** `docs/HANDOVER_ARCHIVE.md` by version or session. **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict.**

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. **The plans** (`docs/WORLD_PLAN.md`, `FAME_PLAN.md`, `LIVING_PLAN.md`, `MONEY_PLAN.md`, `NONPROFIT_PLAN.md`, `FAVOUR_PLAN.md`) are all built; the action plan (`docs/ACTION_PLAN.md`) is running. The next version is **v250**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 119**. No poster waits; seven farm towns need a map.

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **The full battery** for v236 to v249: on the owner's word only.
- [ ] **v249:** every number of `V249` is [PROPOSED] (how well a person fits, who talks, how long to the sentence, the price of a lie, the stain, the informant). Play four months: lay two crimes on two houses, catch one talker and let him go on talking.
- [ ] **v248:** every number of `V248` is [PROPOSED] (how fast a man tells it on, the prices of silence, the chances). Play three months with two houses that look for us and catch one scout early.
- [ ] **v247:** make `story_table.webp` (prompt and five portraits: `docs/PICTURE_PROMPT_TABLE.md`). Play the first three months: do the three shops make the start too easy? Every number of `V247` is [PROPOSED].
- [ ] **v246:** every number of `V246` is [PROPOSED]: how much a dead man, a gun or a word at the coroner's counts, how often a story cracks, what it costs to mend. Play three loud raids: one with a dead man of theirs, one with only a witness, one with the ghost crew. A well laid scene (two dead, their guns, a neighbour) reaches 95: say whether that is too easy. The culprit is a house, not one man (that comes with v250).
- [ ] **v245:** every number of `V245` is [PROPOSED] (the chances of the marks, honour +1, ten minutes between big shows, the witness on a job without 🕊️ and 👁️: 18 in 100 and 6 more a size). Watch ten shows with sound off and say which are too long. The 18 pictures for the new moments: prompts in `docs/ACTION_SHOWS.md`; until they come the shows are drawn by code. Not built: small effects at the button for a sale, a delivery, a finished building.
- [ ] **v244:** every number of `V244` is [PROPOSED] (how fast they come, how strong, what a team adds, the steps of the right, the chances at a sit-down): play half a year with two or three gangs that hate us, once with guards and once without. In my trial with six angry gangs and few guards they came about twenty times in the first year and two to eight times in the second (eight guards a house from the middle of the first year on, the grudges fading).
- [ ] **v243:** every number of `V243` is [PROPOSED] (where respect starts, what a deed counts, how long it lasts, 60 as the line, the chances behind the boss's back): play a few months with two gangs, one raided and one paid. The Underworld name no longer opens a cartel.
- [ ] **v236, v238 to v241:** every number is [PROPOSED]: `docs/OPEN_POINTS.md` › "v236–v239", "v240 and v241" and "v237 and v242 (moved from the handover)".
- [ ] **The 33 second-in-commands (566–598):** their houses' looks (`tools/gangs/syndicates.txt`), origins and one-line lives (`tools/gangs/seniors.txt`) are the session's own [PROPOSED]; what the game already said of a person was kept. They stand in the prompts only, not in the game.
- [ ] **v223–v231:** every number is [PROPOSED]; the lines stand in `docs/OPEN_POINTS.md` › "Moved from the handover with the merge of Session 116".
- [ ] **v235:** the leaders' own files still tell their old looks (hair, clothes); offered to the owner: put the look of the prompts there, so picture and file agree. A gang's character has no effect on play yet.
- [ ] **v232, v233, v234:** every number of `V232`, `V233`, `V234` is [PROPOSED]: how often somebody steals, the risk of a dirty gift, the derby across the line.
- [ ] **v222:** every number of `V222` is [PROPOSED]. **The owner's call:** strip the comments from the game file (550 KB, 5 %) — keeping the version markers — or leave them.
- [ ] **v176–v222, Group 12, the tab check of Session 114:** `docs/OPEN_POINTS.md` › "Moved from the handover with v246".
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
> Golden Globe (Session 119). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. The game is at v249 on the work branch of Session 118 (`claude/blissful-mayer-4pp3pl`): start from that branch; `main` holds everything through v244. The full battery has not run for v236 to v249 (my choice; I say when). Built so far: v245 the moments and the marks, v246 loud on purpose, v247 the family table at the start, v248 who knows us, v249 the Crime Book and who talks. Work happens on the session's work branch; merge only on my word; the full battery runs only on my word. The next version is v250.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** build SESSION 3: `docs/CRIME_SYSTEMS_PLAN.md` (murder and framing, whole, nothing skipped), v250 = the scene board, several bodies and the coroner, then v251 = the named man, the trials, the death sentence, the appeals and the return. Luis himself can be sentenced to death with enough evidence. Build on v246 (`W246`), v248 (`G.v248`) and v249 (`send249`, `step249`, `CR249`). Finish, test and push one before you start the next. After that: v252 and v253 (cleaning money), v254 (talents), v255 (250 small events).
>
> Working rules that cost time before: a test never leans on a dice roll (fix `rng` or `frac` in the test); a line "passed when run again" is replayed with its seed; never edit the game file while a test run is going; a patch or test script with long game code is written to a file and run, never typed as a shell heredoc; no invented flavour text on a pay button, and a pay button is tested with a real click through the deal sheet.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
