# Golden Globe — Handover (Session 71; the game is at v131 on the work branch `claude/loving-bell-u6yec2`; `main` holds v129 and the light docs; 10 Dec 2026)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**Session 71 — no game change: the docs made light** (the owner: "every time we do a session I feel like we use a lot of usage … do all of the fixes but make sure the rules and how I like my file stays good and also make sure the AI still knows what to do when doing things like making new cities and new people"). `CLAUDE.md` went from 260 KB to 20 KB — it is loaded into every step of every chat — and this file from 225 KB to under 20 KB. Nothing was deleted: the version-by-version code map is `docs/CODE_MAP.md` (looked up with `python3 tools/codemap.py <version | name>`), the test list `docs/TESTS.md`, the older states and built roads `docs/HANDOVER_ARCHIVE.md`, the owner's check list `docs/OPEN_POINTS.md`, the files table `docs/FILES.md`. `CLAUDE.md` keeps the rules, a table "what to read for which task", the recipes for new cities, states, people, seats and screens, and the traps. New: the quiet test runner `tools/tests/run.js` (one line a test, groups, two tiers) and the shorter checklist below. `GOLDEN_RULES.md` is whole; it gained dated lines only.

**The game (Session 71, part 3, v131 — newest; on the work branch, NOT merged — merge only on the owner's word):** **The Well first, the trade in the fit, rows at a glance, ✈️ overseas, friends by background.** A simple seat opens on ⛲ The Well (the first tab). The fit counts a person's trade (`match131`, +25 [PROPOSED]) — before, a recruit offered as a guard fitted a guard post no better than anyone. A job that matches the seat is the exception to v130. Every picker row has fixed columns under a header (name · age · origin · job now · fit · skills · loyalty); someone abroad carries ✈️ and the trip is confirmed on the deal sheet ($4,000 / $9,000 [PROPOSED]). Luis's circle and the story's friends are friends from day one, with 🍷. Test `v131.js` (51 checks, both heights).

**The game (Session 71, part 2, v130; on the work branch, NOT merged):** **a job decides the seat, friends of the family, the best-fit tag on every hover card** (the owner had seated a Superior Court judge as a house guard from Connections). Officials, specialists, professionals, lawyers and people with an ordinary job never take a seat (`job130`: red in the picker, their job shown, ✕ NOT FOR A SEAT; `joinUs98` refuses); a sitting official found in the crew of a save goes back to his office once (`mig130`). **🍷 Friends of the family** is a tab right of Our people (trust 70+, lost under 55 [PROPOSED]; Sal starts there). The best-fit tag of the person page stands on every name hover card. Test `v130.js` (44 checks, both heights).

**The game (Session 70, v129):** **my rule first, the three rank pages, names abroad, national offices** (merged into `main` on the owner's word: "do these, then look at the md's files, then merge the file and then give me a handover text for a new chat"). **Golden rule 26 — my rule first, then game mechanics:** no ★ level, loyalty, blood oath or rung in between blocks a seat or a promotion given by hand; the button always works and reads 👑 BY MY WORD when the person is not ready (the promotion window, the appoint window, the Wall, the Organigram, every seat picker). A man who is not made and takes a made man's seat is sworn in at the seat; a man on another post leaves it. Only the Family Firewall, a person truly away, an outsider's will, money and a seat that does not exist still decide. **Lieutenants, Commanders and Capos read the same:** who holds the seat · who can be given it — three cards a row, gold (ready and ambitious) → green (ready) → dashed (not ready) · the places that need one; commanders come from the lieutenants, capos from the made men; the standing orders sit on the holder's card (⚙️ ORDERS). **The four fixes:** a duplicate name no longer leaves a one-sided tie; `v41.js` and `v118b.js` pass again; job-seekers abroad no longer carry a middle initial (15 late pages of names by language or country, 855 new surnames; about 320 job-seekers renamed once, on the owner's OK); every country holds 17 national seats in 15 kinds of office (240 new officials, named last). **Found and fixed (a v128 bug on `main`):** after a reload about 20 job-seekers took a tree person's name. **Golden rule 25 proven:** 2,473 officials, 122 trees, the locals of 65 cities, every professional, specialist, lawyer and cartel contact unchanged; only the job-seekers with an initial were renamed. Tests: `v129.js` (55 checks at 1440 and at 1294) and the battery. Details: `docs/SESSION_NOTES.md` › Session 70.

**Next — the people plan in four sessions (the owner, Session 71 part 4; the full text and the two job lists: `docs/PEOPLE.md` › 9; golden rule 27):** **Session 72 = v132, the job makes the person** — 45 new normal jobs, a job → skills table read by `sk32`, 1,000 new people with normal jobs (300 California, 400 rest of the USA, 300 overseas; rule 25 comparison), Los Angeles' thin trades lifted. **Session 73 = v133, The Well reads the world** — The Well fed from normal jobs (people who want into crime), a floor of 50 a job and 100 for dealer / lookout / driver / scout, jobs from a recruit's own skills, a signature skill a source, counts and "why he fits". **Session 74 = v134, depth** — seats for Medicine, Explosives, Lockpicking and Hacking, normal jobs up to 100 more, 100 past jobs, years on the job. **Session 75 = v135, more people** — ask the owner how many recruits (List 1), normal-job people (List 2) and specialists (hitmen, lawyers …), then add them. One session a chat.

**Also ready: whatever the owner names. Sessions A, B and C of the city plan (v126, v127, v128) and v129 are built and merged into `main`.** Ready by rows only: a new painted city (the owner's poster into `docs/reference/cities/` first), a new state (its page in `LATE127`; the engine fills it with about 400 people), the first new country (its page in `LATE127`; its language's page of names stands in `LATE129`, and the national offices are wide enough since v129). To judge after playing (v129): whether a seat given by word should cost something (today: nothing), ready = ★ 3 / loyalty 55 for a lieutenant, ★ 4 / 65 for a commander, a made man of ★ 3 for a capo, gold = ambition 3 or more. To judge after playing (v128 [PROPOSED]): the links' numbers (`V128`: tribute $4,000 a building, the washing city +10% a city, officials talk −10%, the road's 1% / 2% a run, the State Crown's +5%), whether six job-seekers on the city page is the right number, the split of the 400. Older "to judge after playing" numbers (v125, v118b): `docs/OPEN_POINTS.md`.

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or specialists? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. The next version is **v132**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 72**.

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **The people plan (Session 71 part 4, `docs/PEOPLE.md` › 9):** confirm the "should give" column of List 2 (which skills a normal job gives) and my reading of the numbers — 45 new normal jobs in v132 and 55 more in v134 make your "100 more"; say if you meant 145. "100 more older jobs" is read as 100 past jobs (a job a person had before).

- [ ] **The Well first and the rows (v131):** open any seat — it lands on ⛲ The Well; every row reads name · age · origin · job now · fit · skills · loyalty. **My calls, say if you want them otherwise:** a rank seat (commander, capo, crown) still opens on Everyone; the trade adds 25 to the fit (gold bar ★) [PROPOSED]; which job goes with which seat (a mechanic → driver and garage, a doctor → clinic, an accountant → manager and books …).
- [ ] **✈️ overseas (v131):** the trip is $4,000 inside a continent and $9,000 across an ocean [PROPOSED], paid when the seat is taken, confirmed on the deal sheet first. Only another country counts — another state or city inside the country is free. Say if a move inside the country should cost too.
- [ ] **Friends by background (v131):** 33 friends from the first day — Luis's thirty hand-written contacts and Nina Russo, Talia Ortega, Mase Carter. They can be asked for a seat from day one (most need convincing). Say if someone should not be a friend, or if they should first be met in the story before they can be seated.
- [ ] **A job decides the seat (v130):** open any seat picker › Connections — an official, a specialist, a professional, a lawyer and anyone with an ordinary job is red, shows the job and reads ✕ NOT FOR A SEAT. **My calls, say if you want them otherwise:** job-seekers and recruits can always be asked whatever their trade; the old friends from the start (Sal, Adri's people) and cousins too; a heist still hires a specialist for the job.
- [x] ~~**BY JOB after the new rule (v130)**~~ — answered (Session 71): a job that matches the seat is the exception; built in v131.
- [ ] **Friends of the family (v130):** the tab right of Our people — trust 70 or more makes a friend, under 55 the tag is lost, a friend is +15 more willing [PROPOSED]. Only Sal is one at the start; say if someone else should start there, or if the tab should also show friends who cannot take a seat (an official who is a friend stays red under Connections).
- [ ] **Your save (v130):** on loading, Victor Anderson (and any other sitting official who was seated) goes back to his office with an alert; the guard seat is empty again.
- [ ] **Miami, Detroit and New York City (v127):** open the three painted maps — are the district outlines where you expect them (Springwells in Detroit; the five boroughs of New York)? The outfits that hold each district, the focus per district and the name mixes per state (Florida, Michigan, New York) are [PROPOSED].
- [ ] **My rule first (v129, golden rule 26):** open Family & Crew › Bone 17 › Lieutenants and Commanders, and La Cattedrale › Capos — three cards a row, gold = ready and ambitious, green = ready, dashed = not ready with 👑 BY MY WORD. **My calls, say if you want them otherwise:** a seat given by word costs nothing extra (no loyalty loss, no envy of the men passed over — the person simply works at their own level); a man who is not made is sworn in at the seat without the ceremony (no $10,000, no +20 loyalty); with every city commanded the lieutenants' cards on Commanders carry no button until a seat is free.
- [ ] **What still stops the hand (v129):** a child (Family Firewall), a person in hospital / prison / held ("the seat waits"), an outsider who does not want to join, money, a holding that is not founded, a city that is not open. Say if any of these should give way too.
- [ ] **Names abroad (v129):** about 320 job-seekers abroad got a new name once (their old one carried a middle initial). The people who already lived abroad — locals and people with a job — keep their initials: renaming them would break golden rule 25. Say if you want them renamed anyway, once.
- [ ] **New York as one map (v127, my call):** 35 districts on one painted map, the borough named first in each district's text — no borough level to click through. Say if you want the boroughs as a zoom level after all.
- [ ] **The nine links (v128):** open a city page › 🔗 Links with a building there and with a crown — do the ten rows read right, and are the numbers right ([PROPOSED]: tribute $4,000 a building a month through the capo, the State Crown at three crowns, +10% laundering a city, −10% on a seat, 1% / 2% a run on a road, refuge +12%, a rat's 25%)? My calls: tribute only with a capo; the State Crown is a title on the capo, not a new seat; "gangs start warmer" and "his heat stays behind" are not built.
- [ ] **Job-seekers who stay (v128):** ten in every city; the city page shows six and "＋N more looking for work" opens the rest. Say if six is too few or the window is one click too many.
- [ ] **Santa Ana and San Jose (v126):** open both painted maps — are the district outlines where you expect them? The outfits that hold each district, the focus per district and Santa Ana's market (counted as the county seat's, about 800,000 people) are [PROPOSED].
- [ ] **The 400 people of a state (v128, golden rule 25):** built with the split [PROPOSED] 150 officials / 120 recruits and job-seekers / 50 professionals / 40 specialists / 40 lawyers — Florida about 450, Michigan 412, New York about 470. The new officials are written with a middle initial ("Rolando J. Bermudez") so they can never take an older name. Say if the weight should lie elsewhere.
- [ ] **Owner checks (older, still open):** the road's pace and kilos (v113 [PROPOSED]); the flair texts — the right tone?; the daily reputation amounts, the 40% monthly cap and the level floors (v115 [PROPOSED]).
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

> Start your first answer with the two reminders: "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" and "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or specialists? How many, and where?" (golden rule 27)
>
> Golden Globe (Session 72). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. `main` holds everything through v129 and the light docs of Session 71; v130 and v131 are on the work branch `claude/loving-bell-u6yec2` until I say merge. Merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** *<the task — one task; next in the people plan: Session 72 = v132, "the job makes the person" (`docs/PEOPLE.md` › 9)>*.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
