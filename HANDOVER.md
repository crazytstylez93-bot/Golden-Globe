# Golden Globe — Handover (Session 87; the game is at v147 on the work branch `claude/loving-bell-u6yec2`; **`main` holds everything through v144**, v145 to v147 are not merged; 13 Dec 2026)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**The game (Session 87, v147 — newest; on the work branch, not in `main`):** **the farm towns' own outfits and the cartels that fit them.** Each of the 34 towns with land for a plantation names its cartels (from our fourteen; the first is the one it had) and has its own real outfits: 144 in 33 towns, at most 7 (Fresno keeps its four) — rows at the END of `OUT121` (`v:147`), each with eleven people, a relation, a raid house and a page; **no home district yet: the owner paints the maps first** (`docs/FARM_TOWNS.md`). An outfit joins the Underworld's lists only when we stand in its town or its relation has moved (`far147`). Every member carries a street name, so no name can equal a townsman's; the comparison: 0 changed (`OLD=… SKIP=none NEWF=same147.json node same25.js`). Test `v147.js`; the session note "Session 87"; code map v147.

**The game (Sessions 85–86, v145, v146; on the work branch, not in `main`):** the 24 landscapes with room for a plantation carry a real city's name (`WAS145`; the ids never change) and are full cities (65 → 94 cities); new: Acapulco, Ciudad Victoria, Guatemala City, Tirana; Guatemala and Albania hold 400 people each. **A late city (`Z146`) names its people from sixteen surnames of its own and is made last; the cartels' trees and the recruits' families never reach into it** (`NEWF=same146.json`). Tests `v145.js`, `v146.js`; the session notes "Session 85", "Session 86"; the archive › "Sessions 84–86".

**The game (Session 84, v144; in `main`):** the board's three marks (orange border, red cross, a stamp), the trial of one person, the leak and the tip. Test `v144.js`; the session note "Session 84"; the archive › "Sessions 84–86". **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict; with many files the page folds a file into a tab.**

**The game (Sessions 82–83, v142, v143; in `main`):** a file climbs on kinds of proof, has a budget a month and a lead with a nature who plans moves we may answer (v142); a killed or held person is missed — the clean-up popup, the tied file, protection by the step, 32 small reasons to talk (v143). Tests `v142.js`, `v143.js`; the session notes "Session 82", "Session 83". **A test's own file starts on the trail: `delete c.tr140` (or the test's `file()` helper); `see(100)` / `see(0)` force v143's roll.** The block and the patrols (v141): `docs/HANDOVER_ARCHIVE.md` › "Session 81, v141".

**The game (Sessions 78–80, v138, v139, v139b; in `main`):** the gangs answer what we take from their corners and hit only what they found (v138); the cartels count the kilos that are not theirs and climb seven steps, Queen's Night is known in phases a city, every city counts (v139); a held man gives away only his part, by chance (v139b). Tests `v138.js`, `v139.js`. The paragraphs: `docs/HANDOVER_ARCHIVE.md` › "Sessions 78–79". Before: the archive › "Session 76", "Session 77".

**Next:** the owner's four pieces of Session 74 are built (v133b the fixes · v134 depth · v135 Los Angeles 500 · v136 the California hubs 1,000). **v137 to v144 merged into `main` on the owner's word (Session 84):** every test passed at both heights first (the session note "Session 84" › Before the merge). Before a merge: `BOTH=1 node run.js full`.

**Also ready: whatever the owner names. Sessions A, B and C of the city plan (v126, v127, v128) and v129 are built and merged into `main`.** Ready by rows only: a new painted city (the owner's poster into `docs/reference/cities/` first), a new state (its page in `LATE127`; the engine fills it with about 400 people), the first new country (its page in `LATE127`; its language's page of names stands in `LATE129`, and the national offices are wide enough since v129). To judge after playing (v129): whether a seat given by word should cost something (today: nothing), ready = ★ 3 / loyalty 55 for a lieutenant, ★ 4 / 65 for a commander, a made man of ★ 3 for a capo, gold = ambition 3 or more. To judge after playing (v128 [PROPOSED]): the links' numbers (`V128`: tribute $4,000 a building, the washing city +10% a city, officials talk −10%, the road's 1% / 2% a run, the State Crown's +5%), whether six job-seekers on the city page is the right number, the split of the 400. Older "to judge after playing" numbers (v125, v118b): `docs/OPEN_POINTS.md`.

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. The next version is **v148**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 88**.

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **The trail (v140):** open Finances › Cases after one of ours was killed or hurt (or run `kill138(G.sc24.crews[0].dealers[0],"was killed by Florencia 13")` in the console) and read 🧭 THE TRAIL and 👥 WHO KNOWS WHAT. **My calls, say if you want them otherwise [PROPOSED]:** the places a kind knows (2 · 3 · 4 · 5 · 6 · 5 · 6 · 8 up the ranks); the chances a week (70 / 35 / 15 where he worked; 20 why); cold after 45 days; the ransoms; which step a cartel may take whom from. **Not on the trail yet:** drug, robbery, money and violent files from our own acts — I recommend putting them on it next.
- [ ] **The block and the patrols (v141):** Build › Trap house › Apartment block (the whole block); Underworld › Streets › Street War shows the patrol line once we hold 60 % of a district. **My calls [PROPOSED]:** the block's price and numbers; what 60–80 % and 80–100 % do; the patrols are not drawn on the map (v141b: the cartels obey them like the gangs).
- [ ] **Cases (v142, v143, v144 — the three parts agreed in Session 82 are built):** open Finances › Cases › a file: ⚖️ THE COURT, THE PRESS, THE RIVALS · ⚖️ THE PROOF · 🕳️ THE GONE, THE GUARDED, THE TALK, and 🧷 the board with its marks. **My calls [PROPOSED]:** v142 — what each step needs, the budgets, the moves and answers, the five natures; v143 — "they see our hand", the clean-up, protection, the 32 reasons; v144 — when a file is ripe (task force, the court's proof, 60), the 28 days, the chances of the verdict, the three kinds of juror and their prices, bail, the deal, what guilty and not guilty do to the file, the three leaks, the tip and what the street does. **Said plainly (v144):** the click that opens the other file is the ↗ chip on the card; the judge is bought in Bribes & Law, the trial reads the ledger; a juror is not picked by hand; a tip does not hurt the rival, it only turns our file. **Not built:** an appeal, a trial of a gang soldier, the rival charged after a tip. The owner's words: `docs/DECISIONS.md`, Session 82.
- [ ] **The farm towns (v145–v147):** click a town on the map (Culiacán, Kingston, Bari, Tirana): the city page names 🎴 the cartels that fit and 🔪 its own outfits (a name opens the outfit). **The owner paints a map for each town next: `docs/FARM_TOWNS.md` (22 countries, 34 cities, 33 without a map).** A painted town gets districts, real streets and a home district for each outfit (the row keeps its id; only `home` is filled). **My calls [PROPOSED]:** which cartels fit which town; each outfit's strength; the eight crews marked † carry a real place's name (no documented name found); the street names by language; a cartel that only *fits* a town has no people there yet; the lists rule (`far147`; with an empire in every farm town the Kingpins room would overflow: open). **Seen, not changed:** a town without a map takes its streets from its language's list (a Reggio Calabria set on a Naples street) until its map is painted. **If Los Angeles shows no painting on your computer:** keep the zip's `images` folder next to the game file.
- [ ] **Merge v145, v146 and v147** into `main` when the owner says so (the whole battery first).
- [x] ~~**Merge v137 to v144**~~ — done in Session 84 on the owner's word; the next versions stand on the work branch again until he says so.
- [ ] **The cartels (v139):** grow past ten kilos a month from an independent supplier, or set `G.v139.kg["Los Angeles"]={c:60,q:0}` in the console, and open Underworld › Streets › Street War. **My calls, say if you want them otherwise [PROPOSED]:** the steps at 10 · 25 · 50 · 100 · 200 · 400 kg a month; the plaza fee $1,200 a kilo-month; the squeeze +25 % for 30 days; they ask him after 2 days; what he knows by rank (2 · 3 · 4 · 5 places) and the chance he gives it away (85 % less half his loyalty); the ransom $25,000 / $60,000; Queen's Night phases at 0.5 · 5 · 25 · 100 kg sold in a city; word travels inside a state (not "one road away"). **Not built:** the cartel asking for the recipe, a cook as a target, gang moves in a city without districts. HIT THEM FIRST is not tested by a real mission. **v138's calls still to confirm:** the four thresholds, the price (3 %), 30 days of quiet, a move every 7–14 days, the found chances.
- [ ] **Lag in a very large game (found in Session 79, old):** `lag97`'s heavy game (400 buildings) needs about 235 ms a day (v116: 13.5 ms); the hottest line is `bfOwn39b` (a search through every building for each `gBld87`). An index would fix it — one session with `lag97`. **`v93.js`** still misses about 1 run in 26 (the check after PAY).
- [ ] **The playtester (`tools/tests/pace.js`):** it plays the Path with one hand a step and reports what holds it back; what it measured stands in the session note "Session 77". Next hands when the owner wants it to go on: the steps of chapter 2 (a front business, laundering, control of a district, a cop on the payroll).
- [x] ~~**Eleven old tests fail on `main` too**~~ — done in v133b (Session 73, part 2): all eleven pass; ten were out of date, two real faults were found and fixed (the Kingpins list cut off; a full trap house that said nothing on the crew's line).
- [ ] **The clarity pass (v133b):** open Underworld › Meeting Rooms › Kingpins (all 97, names readable), Operations › The Flow › Prices, and hover any text that ends in "…". **My calls [PROPOSED]:** a list column 170 px, at most 6 columns; the Path step's new words. **Not checked by the sweep:** popups and files, the map's zoom levels and the map window, late-game pages, the tone of the texts — say if you want a second pass over those.
- [ ] **The job makes the skills (v132):** open a person with a normal job (BY JOB › 👷 Everyday work, or any nurse, mechanic, lawyer) — the skill bars now follow the job. The values a job gives (`JOBSK132`, the list in `docs/PEOPLE.md` › 9) are [PROPOSED]: say which job should give something else. **My calls:** a job only raises a skill, never lowers one; the crew, the family, recruits of The Well and hand-written people (Sal, Adri's circle) keep their own numbers; a chef, a baker, a forger, a curator and a dispatcher give no skill.
- [ ] **A hired hand can carry a prisoner's name (seen in v132, as old as v99):** `hand24` does not know the names of the men in prison (`G.v99.pz`), so about one game in twelve hires a second "Johan Paulino"; a breakout then leaves the freed man idle instead of lying low. Not fixed: a fix changes who is drawn (golden rule 25 — it needs the old-game comparison); the test `v99.js` steps around it.
- [ ] **The 1,000 and the 45 jobs (v132):** the split inside your 300 / 400 / 300 is mine (Los Angeles 140, New York City 60, seven in every city abroad) and so is the list of the 45 jobs and the group's name "Everyday work" [PROPOSED]. They can be met through BY JOB like everyone; they take a seat only when the job matches it. **My call:** the Rolodex opens one job group at a time (nine buttons on top) instead of all columns at once — say if you want it otherwise. Session 73 makes The Well read them.
- [x] ~~**The people plan — my three readings**~~ — answered (Session 72): only 100 more normal jobs in all; "older jobs" = past jobs; no fixed 100 — the experts' lists join golden rule 27 and the normal jobs stay the bulk.
- [ ] **The Well first and the rows (v131):** open any seat — it lands on ⛲ The Well; every row reads name · age · origin · job now · fit · skills · loyalty. **My calls, say if you want them otherwise:** a rank seat (commander, capo, crown) still opens on Everyone; the trade adds 25 to the fit (gold bar ★) [PROPOSED]; which job goes with which seat (a mechanic → driver and garage, a doctor → clinic, an accountant → manager and books …).
- [ ] **✈️ overseas (v131):** the trip is $4,000 inside a continent and $9,000 across an ocean [PROPOSED], paid when the seat is taken, confirmed on the deal sheet first. Only another country counts — another state or city inside the country is free. Say if a move inside the country should cost too.
- [ ] **The light docs (Session 71):** if a later chat misses something it used to know from `CLAUDE.md`, say so — the line goes back in (a recipe or a trap is one line).

## The files a chat needs (every file: `docs/FILES.md`)

| File | What it is | Rule |
|---|---|---|
| `GOLDEN_GLOBE.html` | THE game (one file, 8.3 MB). The name never changes. | Edit in place, exact-string patches; a version is a new block before `boot();`. Search it narrowly (some lines are 500 KB long). |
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
> Golden Globe (Session 74). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. `main` holds everything through v144. Work happens on the session's work branch; merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** *<the task — one task; next in the people plan: Session 74 = v134, "depth" (`docs/PEOPLE.md` › 9)>*.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
