# Golden Globe — Handover (Session 114; the game is at v203; **`main` holds everything through v196**)

**Keep this file short** (under 20 KB; `tools/pack.py` warns): the newest state, what is next, the newest open points, the checklist. An older state moves to `docs/HANDOVER_ARCHIVE.md`, an older open point to `docs/OPEN_POINTS.md` — moved, never deleted.

## Where we are

**v203 (Session 114, newest; on the work branch, not in `main`):** loyalty to the Don (blood, member for life, a promotion binds both houses, hover preview), the outfit badge `chip203`, bars instead of faces, Luis is Sofia and Alessandro's son. **v202:** four contacts follow the dossier. **v201:** Group 13 — 142 of the 847 leaders painted; a leader who shares a name gets a file of his seat (`oc_<org>_p<nnn>_<slug>.webp`, found by outfit + name: `oc201`), and his tree card opens his seat, not the namesake's file; 16 old portraits retired; the 705 prompts wait in `docs/reference/group13/`. **v200:** things in motion — Logistics › Network shows every load under way as a card on the map (ON THE ROAD NOW); Conquest opens with the next city as a poster; the rankings show ▲ ▼ since the 1st and one line: who is ahead, who is behind us, the climber. **v199:** less text (Recruiting in four tiles, Goals folded) and the five room paintings. **v198:** the quiet rooms. **v197:** the rule repairs of the tab check (`BUILD_ID`: **a version sets it**). The longer text: `docs/HANDOVER_ARCHIVE.md` › "Session 114, v197–v199". **Next: the open point "The tab check".**

**Session 113 (no version; on the work branch):** the unsteady tests repaired, `tools/tests/steady.js` (`SEED=GG-… node run.js vNN` replays a seed) (`docs/HANDOVER_ARCHIVE.md`).

**v196 (Session 112):** everyone is the same in every new game — a draw named in `PT196` reads the fixed seed; old saves keep theirs. **A new draw that makes people goes into `PT196`.** **v192–v195:** the non-profits under the Virelli Foundation (`docs/NONPROFIT_PLAN.md`, complete) and the board rule (the Don chairs, Il Notaio is treasurer, the public face is chosen). **v188–v191:** the money plan (`docs/MONEY_PLAN.md`, complete) and its linking pass. **v187:** every made pop-up asks for its own picture first. The longer text of this state: `docs/HANDOVER_ARCHIVE.md` › "Session 112".

**The game (v183–v186; in `main`):** **all 206 pictures are in, and round 2's first 230** (group 10; 217 portraits, groups 11–14; 15–20 to paint: `docs/PICTURE_TRACKER_ROUND_2_OWNER.md`). v183 / v184: a file and a story poster show their picture whole. v185: people's pictures (`images/people/`, 1000×1200, `<name>.webp`, and pools `pool_…_01.webp`), the picture book's views 🏠 BUILDINGS BY TYPE and 👤 PEOPLE, the opening story's row, cards for a first house (city / state / country / continent) and a city's hold passing 25 · 50 · 75 · 100 %. **v186: the same people in every new game** (the organisations' trees, the street bosses, height · skin · hair · age) so a leader's portrait by name stays right; a running save keeps its own people. **What to paint next: `docs/PICTURE_TRACKER_2.md` (groups 10–19, 1,693 pictures, batches 44–387) with `docs/PICTURES_2.md`** — written by `node tools/people_prompts.js`. New files: into the folder → `python3 tools/pictures.py` → the zip. **The next version is v197** (the battery passed on v196 at both heights, Session 112).

**Before that (v180, Session 109; in `main`):** blueprints and district policies — `docs/HANDOVER_ARCHIVE.md` › "Session 109".

**Older (v177: Bone 17 worldwide; v144 to v151):** `docs/HANDOVER_ARCHIVE.md` › "Sessions 84–86", "Session 87", "Session 88". **In a test: `trial(name)` makes a running trial, `force(100)` / `force(0)` the verdict.**

**Next:** the owner's four pieces of Session 74 are built (v133b the fixes · v134 depth · v135 Los Angeles 500 · v136 the California hubs 1,000). **v137 to v144 merged into `main` on the owner's word (Session 84):** every test passed at both heights first (the session note "Session 84" › Before the merge). **v145 to v151 merged the same way (Session 88, fifth part), v152 to v156 in Session 89 (sixth part: two repairs in place — a day's speed with 35 painted cities, the alert hold over the whole day).** **v157 in Session 90** (the battery at both heights first; three old test flaws found: `docs/OPEN_POINTS.md` › "Found in Session 90"). Before a merge: `BOTH=1 node run.js full`.

**Also ready: whatever the owner names. Sessions A, B and C of the city plan (v126, v127, v128) and v129 are built and merged into `main`.** Ready by rows only: a new painted city (the owner's poster into `docs/reference/cities/` first), a new state (its page in `LATE127`; the engine fills it with about 400 people), the first new country (its page in `LATE127`; its language's page of names stands in `LATE129`, and the national offices are wide enough since v129). To judge after playing (v129: a seat given by word, the ready marks; v128: the links' numbers, the split of the 400; v125, v118b): `docs/OPEN_POINTS.md`.

## Start here (new chat)

0. **Open with the two reminders** (golden rules 18 and 27): "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?" — then: "Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs) or List 3 (the experts)? How many, and where?"
1. Read `GOLDEN_RULES.md` and this file. `CLAUDE.md` is loaded by itself.
2. **Wait for the owner to name the task; then read only what `CLAUDE.md` › "What to read for which task" names for it.** If he names none, tell him in short what the open points below are and what you recommend, then wait for his go.
3. **The plans:** `docs/WORLD_PLAN.md` (v161–v165), `docs/FAME_PLAN.md` (v166–v170), overseas logistics (v173–v175) and `docs/LIVING_PLAN.md` (v176–v180) are done and in `main`; the pictures (v181–v186) too. **`docs/MONEY_PLAN.md` is complete** on the work branch: part 1 = v188, part 2 = v189, part 3 = v190 (all fifteen ideas). **`docs/NONPROFIT_PLAN.md` is complete** (v192–v194, all ten ideas). No plan is running. The next version is **v204**: a new block just before `boot();` at the end of the last game script. The next session note is **Session 115**. The next merge into `main` waits for the owner's word (Session 113's repairs, v197 and v198 are not in `main`; before it: `BOTH=1 node run.js full`). No poster waits; seven farm towns need a map.

## Open points — the newest (all of them, back to v35: `docs/OPEN_POINTS.md`)

- [ ] **v203:** proposed next — introductions (a contact vouches → sit-down → Trade Deals and The Plug). The source backstory still has Luis from Sicily, raised by an uncle and aunt.
- [ ] **Group 12 revised (51 portraits in):** look at them in the game; Group 15's 120 portraits are not in the game yet.
- [ ] **Group 13 (v201):** 705 leaders to paint; 136 leaders share one file with a namesake (a split would rename people, rule 25: the owner's call).
- [ ] **The tab check (v197–v200, Session 114):** open Operations › The Flow › Prices, Underworld › Streets › Street Gang Rankings (all 100), and in a new game Street War, Prison List, The List, Inside, Street Fame, the ledgers, Dirty Cash, Trade Deals. Also Family & Crew › Recruiting (four tiles, chips) and Missions › Records › Goals. v200: Logistics › Network with a load under way, Missions › Expansion, a ranking after a month. The promised list is done (by tab: the session note "Session 114"); Who We Know and Officials stayed as they are — measured the game's own way they hold about 200 words. **My calls:** one drug open at a time; the smallest ranking card shows the power as a number only; which existing painting stands in which room; each room's GO; Raids & Taps keeps its tables; the tile names Muscle and Experts; a folded goal card shows the branch and "4 ladders". **The five room paintings are in** (`room_inside`, `room_evid`, `room_list`, `room_fame`, `room_queen`; 224 pictures; rows of the picture book through `RX199`).
- [ ] **The unsteady tests (Session 113):** the next full battery shows whether a line still says "passed when run again" — it now names its seed and first failed check, and keeps the first try (`shots/log_<test>_<H>_first.txt`). `v182` and `v191` showed no miss of their own. Session 114: `v79` and `v167` cured by their seed; `v111` missed once under load (a tutorial pop-up's kicker at 11 px, 1294). **My call:** money moved ahead of the prosecutor is safe from the letter (v190) — say so if the bank it reaches should still be able to seize it.
- [ ] **Moment cards (v182, Session 111):** run a month and watch the top of the screen; Menu › 🎞️ MOMENTS. **My calls [PROPOSED]:** which moments get a card, 60 kept, a click goes through the card.
- [ ] **The world (v194):** lobby a city grant, let trust fall and watch the watchdog, open a chapter where you hold an account, answer a relief appeal. **My calls [PROPOSED]:** `V194`, `GRANT194`; a chapter is a line, not a house.
- [ ] **The benefit calendar (v193):** set a soup night, run a month, build a rung, watch knowledge grow a benefit. **My calls [PROPOSED]:** `V193`, `BEN193`, `PRJ193`; reports instead of pop-ups; a patron has no written tie.
- [ ] **Non-Profits (v192):** found the Foundation, open a daughter each way, seat a board, give over the line, grow one. **My calls [PROPOSED]:** `V192`, `TIER192`, `WAY192`; daughters only at home; one board seat a person; the widow is a surname, not a person.
- [ ] **The linking pass (v191):** send money abroad with and without a shell; lend more home than the month's room; open a money man's and a nominee's page; choose a district with a Foundation building on the map; read the line on The Books. **My calls [PROPOSED]:** `V191`; one post a person; no dot on the map; the top bar unchanged. **Left:** the nominee picker is its own pop-up; a weakness comes from the seed; `HOW189` has typed numbers.
- [ ] **Banks Abroad (v190):** reach a country, open an account, carry money there, lend it home, build a project from it. **My calls [PROPOSED]:** every number of `V190` and `BANK190`; no account in the United States; projects only in our districts at home.
- [ ] **Shells & Foundation (v189):** seat the three money men, found a shell and give it a name, send money through, found the Foundation and raise a programme. **My calls [PROPOSED]:** every number of `V189`; the posts on the money page (not The Bench); nominees picked from twelve cards; the gala on 17 October.
- [ ] **Living buildings (v179, Session 108):** zoom into a district with a few buildings; switch them off in 🏭 Operations. **My calls [PROPOSED]:** the four states and their looks, 🎀 3 days, 📦 2 days; a moment's click opens the file and pays nothing. The marks are as small as the pins on the whole-city view.
- [ ] **Need bubbles (v178, Session 107):** open the map with a few buildings; click a bubble; switch them off in ⚠️ Problems. **My calls [PROPOSED]:** on by default, 26 px, a list for more needs, a bundle lists and does not drill down. A bubble can stand up to 2.5 seconds after its need is met (the needs' cache). **`clicks98` solved (Session 109):** three causes, see the session note.
- [ ] **Bone 17's chapters (v177, Session 106):** put a La Cattedrale building in a painted city abroad (Bogotá), then buy a trap house there and start a line on it. **My calls:** the gate (one La Cattedrale building in the city), no chapter in a city without districts, corners abroad sell from the continent's buildings at the line's own price. **The battery ran (Session 109):** `BOTH=1 node run.js full` passed at both heights for v173–v180 (the session note); v176–v180 merged into `main` on the owner's word (Session 109).
- [ ] **The colourings (v176, Session 106):** open the map, the panel's 🗺️ FILTERS › 👑 Empire or 💊 Street Crews › 🎨 Colour the map; zoom out and in. **My calls [PROPOSED]:** the tint 0.14 → 0.6; presence = half ground, half market, 0 % with nothing (the owner's rule; the halves are my call); Bone 17's ground = its control share, its market = its crews' kilos; La Cattedrale's ground = its buildings against the district's room, its market = every kilo of ours there, a large deal spread over the client's districts by the client's hold; upwards by people (an open city = 8 districts); kilos = the larger of last month and this month so far; markets outside the 22 hub cities are Los Angeles's by size (designer drugs at half); above a city only areas with something of ours carry a number. **Said plainly:** Bone 17's overlay is empty abroad until v177; a low share is a faint tint on the coloured Los Angeles poster (the number carries it); Bone 17's ground stays small against the gangs (three houses in South Los Angeles are about 3 %); on the United States map California's number stands behind the open panel. **Decide for v177:** when may a Bone 17 chapter open abroad? (my default: once La Cattedrale has a building in that city).
- [ ] **Cases (v142, v143, v144 — the three parts agreed in Session 82 are built):** open Finances › Cases › a file: ⚖️ THE COURT, THE PRESS, THE RIVALS · ⚖️ THE PROOF · 🕳️ THE GONE, THE GUARDED, THE TALK, and 🧷 the board with its marks. **My calls [PROPOSED]:** v142 — what each step needs, the budgets, the moves and answers, the five natures; v143 — "they see our hand", the clean-up, protection, the 32 reasons; v144 — when a file is ripe (task force, the court's proof, 60), the 28 days, the chances of the verdict, the three kinds of juror and their prices, bail, the deal, what guilty and not guilty do to the file, the three leaks, the tip and what the street does. **Said plainly (v144):** the click that opens the other file is the ↗ chip on the card; the judge is bought in Bribes & Law, the trial reads the ledger; a juror is not picked by hand; a tip does not hurt the rival, it only turns our file. **Not built:** an appeal, a trial of a gang soldier, the rival charged after a tip. The owner's words: `docs/DECISIONS.md`, Session 82.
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
> Golden Globe (Session 115). Repo `crazytstylez93-bot/Golden-Globe`, one game file `GOLDEN_GLOBE.html`. `main` holds everything through v196; Session 113's repairs and v197–v203 wait on the work branch. Work happens on the session's work branch; merge only on my word.
>
> Read `GOLDEN_RULES.md` and `HANDOVER.md`, then nothing more until you know the task: `CLAUDE.md` says what to read for it.
>
> **This chat:** *<the task — one task; e.g. the next groups of pictures (the zips attached), the next poster into `docs/reference/cities/`, or new people>*.
>
> When the version is done: the short checklist in `HANDOVER.md`, screenshots of the changed screens, the zip, commit and push to the work branch. A short report that opens with the promise check.

**For the owner — what makes a chat cheap** (my recommendation, Session 71): name the task in the first message · one task a chat · rows-only work (a painted city, a page of names, texts, docs) runs well on Opus 5.5 at medium effort; keep high effort (Opus or Fable) for a new system, an engine or a bug hunt · ask for the whole battery only before a merge.
