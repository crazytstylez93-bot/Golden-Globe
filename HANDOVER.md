# Golden Globe — Handover (Session 79; the game is at v139 on the work branch `claude/loving-bell-u6yec2`; **`main` holds everything through v136**; 11 Dec 2026)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**The game (Session 79, v139 — newest; on the work branch, not in `main`):** **the cartels, Queen's Night known in phases, the other cities.** A cartel counts the kilos we sell in its cities that are not its own (what we buy from it or its people comes off) and climbs seven steps: a word with a plaza fee → our supply squeezed → an abduction → a hit on a load → sicarios or a lieutenant → a commander → war. It does not scout: it takes a man and asks him (he talks after 2 days, its gangs then know his district too; a ransom brings him home). Queen's Night is nobody's market until a city knows it (a rumour → on the street → wanted → a threat, by the kilos sold there). Every city with districts where we stand has its own gangs' moves. Street War shows 🏴 The cartels; the split of a buy names whose kilos these are. Test `v139.js` (54 checks). The playtester (2 years): 3 cartel moves, money $2.58M. Details: the session note "Session 79"; code map v139.

**The game (Session 78, v138; on the work branch, not in `main`):** **their eye on us — the gangs of Los Angeles.** A gang answers what we take from its corners, one step at a time (a price → a push → a hard push or a lieutenant → a strike on a building or a lieutenant → war with the commanders), and hits only what it found by scouting. We can see them come and answer (pay, pull back, arm, guard, lie low, run them off, hit first). A flat in a block and a duplex hold more guards, are known sooner and keep the police away. Test `v138.js` (56 checks). Details: the session note "Session 78"; code map v138.

**The game (Session 77, v137; on the work branch, not in `main`):** a first deal is 1 to 10 kg, every buy shows its split, the playtester (`tools/tests/pace.js`). Test `v137.js`. The paragraph: `docs/HANDOVER_ARCHIVE.md` › "Session 77"; the session note "Session 77"; code map v137.

**The game (Session 76, v136; in `main`):** **1,000 more people in the California city hubs** — San Diego 240, San Jose 200, San Francisco 200, Santa Ana 130, San Bernardino 120, Fresno 110: 673 with a normal job (each of the 55 newest jobs once a hub), 198 for The Well (every seat in every hub), 129 experts (one professional of each kind a hub, 30 specialists, 39 lawyers). The second row of `BATCH135`; nothing stored. The old-game comparison: 0 of 19,164 changed. Test `v136.js` (25 checks). **The people plan of `docs/PEOPLE.md` › 9 is done.** Details: the session note "Session 76"; code map v136.

**Next:** the owner's four pieces of Session 74 are built (v133b the fixes · v134 depth · v135 Los Angeles 500 · v136 the California hubs 1,000). **Merged into `main` on the owner's word (Session 76):** the whole battery ran at both heights first (`BOTH=1 node run.js full`) — every test passes; four older tests were brought in line on the way (`v46b`, `v53`, `v65`, `v81`; `docs/SESSION_NOTES.md` › Session 76).

**Also ready: whatever the owner names. Sessions A, B and C of the city plan (v126, v127, v128) and v129 are built and merged into `main`.** Ready by rows only: a new painted city (the owner's poster into `docs/reference/cities/` first), a new state (its page in `LATE127`; the engine fills it with about 400 people), the first new country (its page in `LATE127`; its language's page of names stands in `LATE129`, and the national offices are wide enough since v129). To judge after playing (v129): whether a seat given by word should cost something (today: nothing), ready = ★ 3 / loyalty 55 for a lieutenant, ★ 4 / 65 for a commander, a made man of ★ 3 for a capo, gold = ambition 3 or more. To judge after playing (v128 [PROPOSED]): the links' numbers (`V128`: tribute $4,000 a building, the washing city +10% a city, officials talk −10%, the road's 1% / 2% a run, the State Crown's +5%), whether six job-seekers on the city page is the right number, the split of the 400. Older "to judge after playing" numbers (v125, v118b): `docs/OPEN_POINTS.md`.

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. The next version is **v140**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 80**.

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **Merge v137, v138 and v139?** They stand on the work branch; `main` is at v136. Before a merge: `BOTH=1 node run.js full`.
- [ ] **The cartels (v139):** grow past ten kilos a month from an independent supplier, or set `G.v139.kg["Los Angeles"]={c:60,q:0}` in the console, and open Underworld › Streets › Street War. **My calls, say if you want them otherwise [PROPOSED]:** the steps at 10 · 25 · 50 · 100 · 200 · 400 kg a month; the plaza fee $1,200 a kilo-month; the squeeze +25 % for 30 days; he talks after 2 days; the ransom $25,000 / $60,000; Queen's Night phases at 0.5 · 5 · 25 · 100 kg sold in a city; word travels inside a state (not "one road away"). **Not built:** the cartel asking for the recipe, a cook as a target, gang moves in a city without districts. HIT THEM FIRST is not tested by a real mission. **v138's calls still to confirm:** the four thresholds, the price (3 %), 30 days of quiet, a move every 7–14 days, the found chances.
- [ ] **Lag in a very large game (found in Session 79, old):** `lag97`'s heavy game (400 buildings) needs about 235 ms a day (v116: 13.5 ms); the hottest line is `bfOwn39b` (a search through every building for each `gBld87`). An index would fix it — one session with `lag97`. **`v93.js`** still misses about 1 run in 26 (the check after PAY).
- [ ] **The split and the first deals (v137):** open Finances › The Plug › Deal Book — a telegram card (− and +, the split) and an offer's sheet (move the kilo bar). **My calls, say if you want them otherwise [PROPOSED]:** a telegram names a lot between 1 and 10 kg and you change it with − and + (ten kilos of cocaine up front is out of a beginner's reach); one kilo of a first lot is handed over on trust while no other buy is open (else a new player buys nothing before the first payday); Vic comes back 21 days after a polite no; Street Talk once in 30 days at most; an opportunity is announced from one hired hand on. **To decide, the split shows it:** under La Eme's renta methamphetamine and crack leave next to nothing a kilo (+$600 / +$1,200 at list price, a loss at a dearer price); the street pays for the cut the crew sells, not for the purity you buy (the stash keeps no purity); a supplier's price climbs up to +60 % when debts are paid late.
- [ ] **The playtester (`tools/tests/pace.js`):** it plays the Path with one hand a step and reports what holds it back; what it measured stands in the session note "Session 77". Next hands when the owner wants it to go on: the steps of chapter 2 (a front business, laundering, control of a district, a cop on the payroll).
- [x] ~~**Merge?**~~ — done (Session 76): v133b, v134, v135 and v136 are in `main`; the whole battery at both heights ran first.
- [ ] **The 1,000 of the hubs (v136):** **my split, say if you want it otherwise [PROPOSED]:** San Diego 240, San Jose 200, San Francisco 200, Santa Ana 130, San Bernardino 120, Fresno 110; in each about two thirds normal jobs, a fifth for The Well, the rest experts (ten professionals a hub). They show in the Rolodex and in any seat's ⛲ The Well; By Job's WHERE lists a hub once we stand in it.
- [ ] **The 500 of Los Angeles (v135):** open Family & Crew › Recruiting › ⛲ By Job with WHERE = Los Angeles, and Professionals / Specialists / Lawyers. **My split, say if you want it otherwise [PROPOSED]:** 330 normal jobs · 110 for The Well (five a seat, they want in for certain) · 60 experts (30 professionals, 14 specialists, 16 lawyers); Los Angeles' names 42 % Latino, 24 % white, 14 % Asian, 9 % Black, 6 % Armenian / Slavic, 5 % Italian.
- [ ] **Depth (v134):** open Family & Crew › Bone 17 › 🧰 The Bench, seat a medic, a demolition man, a locksmith and a tech, then plan a heist or a raid and read the risk list (the row of your own man). **My calls, say if you want them otherwise [PROPOSED]:** one of each for the whole house, on one page (the plan said "a medic in a clinic or an HQ"); the medic 5 % a point, the others 1.5 risk a point above 3 (tech 1), at most 10; a past job from 26 years on for about three in ten, its skills one or two under; the years steps (2 / 10 / 20 years); +1 fit a year in the same seat; the list of the 55 jobs and the 100 past jobs. Since v135 every one of the 55 jobs has people.
- [ ] **The Well reads the world (v133):** open Family & Crew › Recruiting › ⛲ By Job — 18 jobs with how many stand there and the floor; pick a job and read its people (the line under the name says why each fits), then open any seat › ⛲ The Well. **My calls, say if you want them otherwise [PROPOSED]:** about one in eight people with a fitting normal job wants in (12 %), ages 18–55, each for three seats; where too few want a job the next most willing are asked until the floor stands; the page's name "By Job"; the picker shows the 20 best (🔄 for a new face).
- [ ] **Los Angeles is thin (v133, measured):** only about 190 ordinary adults of Los Angeles fit a seat, so a seat there reads "50 stand here: 12 in Los Angeles, 38 from other cities". The others come free from inside the country and by ✈️ from abroad. **I recommend** Session 75 puts its people in Los Angeles first.
- [ ] **What you see is what you get (v133):** a recruit's skills in The Well are now his skills after hiring — his card's four numbers, his source's signature (chemists Chemistry 8, hackers Hacking 8, veterans Shooting 7 and Medicine or Explosives 6, smugglers Driving 7; the other sources' in `docs/PEOPLE.md` › 9) and what his job taught him. In an old save the recruits waiting in The Well get their seats re-read once (the three they fit best). **My call:** someone of the world who stands in The Well may also be seated straight from Everyone for the seat he stands for — he wants in; officials, specialists, professionals and lawyers stay refused.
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
> Golden Globe (Session 74). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. `main` holds everything through v136. Work happens on the session's work branch; merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** *<the task — one task; next in the people plan: Session 74 = v134, "depth" (`docs/PEOPLE.md` › 9)>*.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
