# Golden Globe — open points (the owner's check list)

Things for the owner to judge in the game, newest first, and every [PROPOSED] number waiting for his word. Moved out of `HANDOVER.md` on 2026-12-10 (Session 71), verbatim. `HANDOVER.md` keeps only the points of the newest sessions; a point answered by the owner is ticked here with a dated line, never deleted. Search it by version (`grep -n "v122" docs/OPEN_POINTS.md`), never read it whole.

- [x] **Parish portraits of Los Angeles:** all 168 are in (his 34 of 31 December 2026, v371).
- [x] **v321, v321b, v324, v325 (answered 29 December 2026):** Rocco is 52, so Paolo (54) is the eldest son; Calogero Virelli is right; the three shops may be sold for more than the chair cost ("for now ok"); an own theme always does better: yes.

<!-- moved from HANDOVER.md on 2026-12-22 (Session 115), verbatim -->
- [ ] **Seen while testing v274, not changed (it was so before):** the map window opens at 1600 × 1000; below 1900 px wide the frame has no zoom, so its small labels are 12 px until the window is made full screen. A day of the clock takes 39 ms in `v89.js` (its limit is about 35 on this machine), the same in v273 and v274.
- [ ] **v208:** someone who moves out alone can get a home that is too good (my proposal: the cheapest step) — not decided. The numbers in `V208` are [PROPOSED]. Who wants a home for a grown child (`V208.will`) is the session's choice. A home's place is free (any state, any city); only the homes the game makes by itself stay in California. A home of somebody outside the family shows spouse and children only when their family is known.
- [ ] **v207:** the numbers in `V207` are [PROPOSED]. Not built from the plan: a loan of a place or a car, a favour for the hospital or a lawyer (only bail), an ear that brings new people from business (it thickens the books instead).
- [ ] **v206:** the numbers in `V206` are [PROPOSED]; a clean face in an emptied seat is the ordinary seat picker (no button of its own).
- [ ] **v205:** the numbers in `V205` are [PROPOSED]; the tiles PROMOTE / HOLDINGS / BONE 17 / LA CATTEDRALE are hidden, not removed (their panels still open from the job card).
- [ ] **The farm towns (v145–v147):** click a town on the map (Tirana): the city page names 🎴 the cartels that fit and 🔪 its own outfits (a name opens the outfit). **The owner paints a map for each town next: `docs/FARM_TOWNS.md` (22 countries, 34 cities, 7 without a map since v156).** A painted town gets districts, real streets and a home district for each outfit (the row keeps its id; only `home` is filled). **My calls [PROPOSED]:** which cartels fit which town; each outfit's strength; the eight crews marked † carry a real place's name (no documented name found); the street names by language; a cartel that only *fits* a town has no people there yet; the lists rule (`far147`; with an empire in every farm town the Kingpins room would overflow: open). **Seen, not changed:** a town without a map takes its streets from its language's list (a Reggio Calabria set on a Naples street) until its map is painted. **If Los Angeles shows no painting on your computer:** keep the zip's `images` folder next to the game file.
- [ ] **People live on (v165, Session 95):** hire a few men, run some months: a 🪑 ask to retire, a 🕯️ failing official, a 💍 wedding, a 🙏 ask — open the person's file (the box heads FAMILY). **Decide:** can people die of old age? (my default: yes — officials always with an alert first, strangers of 75+, never our own men). **My calls [PROPOSED]:** every number in `V165` (`docs/DECISIONS.md`).
- [ ] **The street breathes (v164, Session 94):** open a district on the Los Angeles map (a mood or a task force shows at the top of its panel) and Codex › Story › Front Pages › 📰 READ THE FRONT PAGE after the 1st. **My calls [PROPOSED]:** every number in `V164` (`docs/DECISIONS.md`) — how often a mood comes and how hard it bites, how often a task force forms and what it does.
- [x] **A long game crashes the tab (found in Session 95; measured and answered in Session 101, v171):** `sim30` ran 365 days without a pause, so the browser never collected; the game's clock pauses between steps. `sim30` now pauses after each day. `mem171` (sim30's 20 years with the pause and the memory measured) ran all 20 years without an error (103 minutes): 17,600 people, 3,600 crew, 521 buildings at year 20; the JS heap after a collection 30 MB at the start, 79 MB in year 10, 98 MB in year 20; the process stayed at 730–900 MB around year 11, where it used to pass 4 GB and die; a day 357 ms in year 10 (v170's run: 621 ms), 517 ms in year 20; every save worked (packed 1.3 MB in year 10, 2.0 MB in year 20). Still heavy at year 20: a save takes up to 2.9 s, the worst day (a 1st) 3.1 s, the world map 10 fps, and the saved state is 11.1 MB — 6.9 MB of it case files (the open cases that never end); the story previews' copies kept alive stay at 7–10 MB
- [ ] **People's pictures (v185, v186):** Menu › Pictures › 👤 PEOPLE and 🏠 BUILDINGS BY TYPE; put a first portrait into `images/people/`; start a new game twice and compare a gang's tree. **My calls [PROPOSED]:** every new game has the same leaders (a running save keeps its own and shows pool pictures); a leadership = a syndicate's boss and lieutenants, a club's presidents, a gang's set leaders; the children stand in the family group as family pictures; "perished families" read as the parish (716); the hold as the per cent, 25 · 50 · 75 · 100; a person's clothes still follow the role. **No card yet:** the parish feast, the newspaper, the end of the game.
- [ ] **The wash (v188):** Finances › The Books › Laundering — wash over the line and watch a front's meter; start a plate; sponsor a feast. **My calls [PROPOSED]:** every number of `V188`; the unnamed inspector; a feast for all fronts and its whole month busy.
- [ ] **Pictures (v181, v183, v184):** open a building's file, a holding, and let a story come. **My calls [PROPOSED]:** the 600 px column, the 44 texts, the blurred backdrops, a story's picture at the right of its band, **the kind's picture before the plain night** (the owner's brief said mood first — asked, not answered). **Seen:** the pictures are lighter than the game's night look; some carry flags and signs.
- [ ] **Blueprints and policies (v180, Session 109):** open a building's file (the BLUEPRINT strip under THIS HOUSE NEEDS): 📋 COPY, then 📌 PASTE in another of its type; choose a district of ours on the map (the POLICY strip under its card). **My calls [PROPOSED]:** what a blueprint holds (not guards, vehicles, corner crews or front jobs), a step never over half the money, one policy a district and its four numbers, a set wants a lieutenant from three crews. A policy has no mark on the map yet.
- [ ] **An open case grows without end (found in Session 101):** a new crime of the same kind and district within 120 days joins the open file — at year 9 one case holds 1,828 pieces of evidence and 1,485 people; the daily case work grows with it. Cap or split a file? The owner decides.
  - Session 101, measured on the year-9 game: evidence is 0.7 MB of the 3.4 MB case files; the people in them are 1.7 MB. Bundling old evidence would save at most 7% of the save and would change cases (suppress takes the heaviest piece, a lost trial rounds each piece, links point per piece), so the owner's rule left the cases alone. Still open if it ever matters: the people in long files.
- [ ] **A loaded game does not repeat itself (found in Session 101):** the same file run twice from the same save differs after 5 days; something outside `G` and the seed takes part (`same25` still passes). A session of its own.
- [ ] **Still slow at scale (Session 101):** the Registry rebuilt every day (80–100 ms at year 9), a story pop-up's previews (about 230 ms a choice), the 1st still about 2 s at year 9 and 3 s at year 20, a save up to 2.9 s and the world map 10 fps at year 20. **Session 102 (v172):** a save holds the game only 0.05–0.08 s at year 9 and the world map draws 54 frames a second paused — both fine; the slowness is the days' work. Made cheaper with the same answers: the police's daily check (3×), a Registry build (19%), the 1st (about 6%). Still the biggest daily costs: the Registry built again on every seat change, the alerts (30–40 ms), the story previews.
- [ ] **The walk plays a new seed each run (a test, not the game; Session 89):** `city.js` › "family ties lead to it" can read 0 for an old city on a rare seed (San Bernardino in v152, San Jose in v155's walk at 1294 — each passed when run alone). A fixed seed for the walk would end it; proving it costs two full walks (about 45 minutes each).
- [ ] **The trail (v140):** open Finances › Cases after one of ours was killed or hurt (or run `kill138(G.sc24.crews[0].dealers[0],"was killed by Florencia 13")` in the console) and read 🧭 THE TRAIL and 👥 WHO KNOWS WHAT. **My calls, say if you want them otherwise [PROPOSED]:** the places a kind knows (2 · 3 · 4 · 5 · 6 · 5 · 6 · 8 up the ranks); the chances a week (70 / 35 / 15 where he worked; 20 why); cold after 45 days; the ransoms; which step a cartel may take whom from. **Not on the trail yet:** drug, robbery, money and violent files from our own acts — I recommend putting them on it next.
- [ ] **The block and the patrols (v141):** Build › Trap house › Apartment block (the whole block); Underworld › Streets › Street War shows the patrol line once we hold 60 % of a district. **My calls [PROPOSED]:** the block's price and numbers; what 60–80 % and 80–100 % do; the patrols are not drawn on the map (v141b: the cartels obey them like the gangs).
- [x] ~~**Resort estates are rarer in the market (seen at the merge of v145–v151):** the pool grew 268 → 412 places; a reserved share?~~ — decided 2026-12-14 (Session 89, the owner: "you do the resort estates"): **no reserved share**, no new number; the owner can overrule.
- [x] ~~**Which Bari poster?**~~ — decided 2026-12-14 (Session 89, the owner: "do the poster you want for bari"): poster A, Santo Spirito in the corner (v153).
- [x] ~~**Merge?**~~ — done (Session 76): v133b, v134, v135 and v136 are in `main`; the whole battery at both heights ran first.
- [ ] **The 1,000 of the hubs (v136):** **my split, say if you want it otherwise [PROPOSED]:** San Diego 240, San Jose 200, San Francisco 200, Santa Ana 130, San Bernardino 120, Fresno 110; in each about two thirds normal jobs, a fifth for The Well, the rest experts (ten professionals a hub). They show in the Rolodex and in any seat's ⛲ The Well; By Job's WHERE lists a hub once we stand in it.
- [ ] **Owner checks (older, still open):** the road's pace and kilos (v113 [PROPOSED]); the flair texts — the right tone?; the daily reputation amounts, the 40% monthly cap and the level floors (v115 [PROPOSED]).
- [ ] **The 1,000 and the 45 jobs (v132):** the split inside your 300 / 400 / 300 is mine (Los Angeles 140, New York City 60, seven in every city abroad) and so is the list of the 45 jobs and the group's name "Everyday work" [PROPOSED]. They can be met through BY JOB like everyone; they take a seat only when the job matches it. **My call:** the Rolodex opens one job group at a time (nine buttons on top) instead of all columns at once — say if you want it otherwise. Session 73 makes The Well read them. *(moved here in Session 89)*
- [ ] **The Well first and the rows (v131):** open any seat — it lands on ⛲ The Well; every row reads name · age · origin · job now · fit · skills · loyalty. **My calls, say if you want them otherwise:** a rank seat (commander, capo, crown) still opens on Everyone; the trade adds 25 to the fit (gold bar ★) [PROPOSED]; which job goes with which seat (a mechanic → driver and garage, a doctor → clinic, an accountant → manager and books …).
- [ ] **✈️ overseas (v131):** the trip is $4,000 inside a continent and $9,000 across an ocean [PROPOSED], paid when the seat is taken, confirmed on the deal sheet first. Only another country counts — another state or city inside the country is free. Say if a move inside the country should cost too.
- [ ] **Friends by background (v131):** 33 friends from the first day — Luis's thirty hand-written contacts and Nina Russo, Talia Ortega, Mase Carter. They can be asked for a seat from day one (most need convincing). Say if someone should not be a friend, or if they should first be met in the story before they can be seated.
- [ ] **A job decides the seat (v130):** open any seat picker › Connections — an official, a specialist, a professional, a lawyer and anyone with an ordinary job is red, shows the job and reads ✕ NOT FOR A SEAT. **My calls, say if you want them otherwise:** job-seekers and recruits can always be asked whatever their trade; the old friends from the start (Sal, Adri's people) and cousins too; a heist still hires a specialist for the job.
- [x] ~~**BY JOB after the new rule (v130)**~~ — answered (Session 71): a job that matches the seat is the exception; built in v131.
- [ ] **Friends of the family (v130):** the tab right of Our people — trust 70 or more makes a friend, under 55 the tag is lost, a friend is +15 more willing [PROPOSED]. Only Sal is one at the start; say if someone else should start there, or if the tab should also show friends who cannot take a seat (an official who is a friend stays red under Connections).
- [ ] **Your save (v130):** on loading, Victor Anderson (and any other sitting official who was seated) goes back to his office with an alert; the guard seat is empty again.
- [ ] **Miami, Detroit and New York City (v127):** open the three painted maps — are the district outlines where you expect them (Springwells in Detroit; the five boroughs of New York)? The outfits that hold each district, the focus per district and the name mixes per state (Florida, Michigan, New York) are [PROPOSED].
- [ ] **My rule first (v129, golden rule 26):** open Family & Crew › Bone 17 › Lieutenants and Commanders, and La Cattedrale › Capos — three cards a row, gold = ready and ambitious, green = ready, dashed = not ready with 👑 BY MY WORD. **My calls, say if you want them otherwise:** a seat given by word costs nothing extra (no loyalty loss, no envy of the men passed over — the person simply works at their own level); a man who is not made is sworn in at the seat without the ceremony (no $10,000, no +20 loyalty); with every city commanded the lieutenants' cards on Commanders carry no button until a seat is free. **To judge after playing (moved here from `HANDOVER.md`, Session 89):** whether a seat given by word should cost something (today: nothing); ready = ★ 3 / loyalty 55 for a lieutenant, ★ 4 / 65 for a commander, a made man of ★ 3 for a capo; gold = ambition 3 or more.
- [ ] **What still stops the hand (v129):** a child (Family Firewall), a person in hospital / prison / held ("the seat waits"), an outsider who does not want to join, money, a holding that is not founded, a city that is not open. Say if any of these should give way too.
- [ ] **Names abroad (v129):** about 320 job-seekers abroad got a new name once (their old one carried a middle initial). The people who already lived abroad — locals and people with a job — keep their initials: renaming them would break golden rule 25. Say if you want them renamed anyway, once.
- [ ] **New York as one map (v127, my call):** 35 districts on one painted map, the borough named first in each district's text — no borough level to click through. Say if you want the boroughs as a zoom level after all.
- [ ] **The nine links (v128):** open a city page › 🔗 Links with a building there and with a crown — do the ten rows read right, and are the numbers right ([PROPOSED]: tribute $4,000 a building a month through the capo, the State Crown at three crowns, +10% laundering a city, −10% on a seat, 1% / 2% a run on a road, refuge +12%, a rat's 25%)? My calls: tribute only with a capo; the State Crown is a title on the capo, not a new seat; "gangs start warmer" and "his heat stays behind" are not built. **To judge after playing (moved here from `HANDOVER.md`, Session 89) [PROPOSED], `V128`:** tribute $4,000 a building, the washing city +10% a city, officials talk −10%, the road's 1% / 2% a run, the State Crown's +5%; whether six job-seekers on the city page is the right number; the split of the 400.
- [ ] **Job-seekers who stay (v128):** ten in every city; the city page shows six and "＋N more looking for work" opens the rest. Say if six is too few or the window is one click too many.
- [x] ~~**New York's streets (v127):**~~ fixed in v128: each borough names its own outfits first (New Springville Boys, Black Spades added).
- [ ] **Santa Ana and San Jose (v126):** open both painted maps — are the district outlines where you expect them? The outfits that hold each district, the focus per district and Santa Ana's market (counted as the county seat's, about 800,000 people) are [PROPOSED].
- [ ] **The 400 people of a state (v128, golden rule 25):** built with the split [PROPOSED] 150 officials / 120 recruits and job-seekers / 50 professionals / 40 specialists / 40 lawyers — Florida about 450, Michigan 412, New York about 470. The new officials are written with a middle initial ("Rolando J. Bermudez") so they can never take an older name. Say if the weight should lie elsewhere.
- [x] ~~**Seen in v128, not changed:**~~ fixed in v129 (Session 70): the duplicate name's one-sided ties, the two stale checks in `v41.js` and `v118b.js`, the middle initials of job-seekers abroad, the four repeating national roles.
- [ ] **Names of the new cities' people** come from a list of their own (125 Californian surnames: Latino, white, Asian, black). Sureños and La Eme have no Santa Ana chapter in their trees (an existing organisation never gains a city) — Santa Ana's streets are its six local outfits. Agree?
- [ ] **Seen while testing v126, not changed (it was so before):** the page of a Virelli who is not in the crew (Sofia Virelli, Alessandro's wife, opened by name) reads "Legal world" and "You have never met", and her spouse box does not show Alessandro. A family member should read as family there. Say if you want it fixed in Session B.
- [ ] **The one road (v113):** play the first five chapters — is the pace right? The kilos ([PROPOSED]: 3 · 12 · 40 kg, then 10 · 50 · 200 kg of our drug)? Anything to move between the acts?
- [ ] **The living world (v125):** play three months — do you notice who came to town? Is the Rolodex the right place for "who do I know"? BY JOB in the seat picker — useful, or one row too many? The prices and chances are [PROPOSED].
- [ ] **No deadlines (v125):** an ask waits for ever (new ones stop at eight waiting); a project request makes its project stand still while it waits; the oldest plain contracts leave quietly when more than six wait — right? Still timed, not asked for: temptations, the council's requests, opportunities, the yearly investor meeting (skips itself after 30 days), The List's 90 days, trade offers.
- [x] **No story timers (v113):** quests' deadlines and the Consigliere's answer removed in v113b (the owner: "Yes remove the timers"); asks & tasks, project requests and contracts followed in v125.
- [ ] **Story posters (v112):** the colours per kind — clear enough? The chips — too many on a busy choice? The receipt: 11 s right?
- [ ] **A Close over a story** brings the story back (only its ✕ puts a candle story off) — agree?

**Session 55 — v111b (check in the game)**
- [ ] **Posters:** the kicker inside the painted title and the ✕ on the trade screens and stories — readable on every painting?
- [ ] **Decide later:** a story from a candle can now be put off with ✕ (back to its candle, 2 days). Keep, or should every story be answered at once?
- [ ] **Upgrade windows:** kept as two (a building's grades vs an HQ's defence) — agree?
- [ ] Long lists still scroll inside a popup — seven at 1440 (building file rows, farm atlas, an office, a district's officials, AUTO-FILL, a body, a new crew), ten at 1294 (+ the trust document, MISSIONS, the road up): part 2 / 3.

**Session 55 — v111 (check in the game)**
- [ ] **The frame:** do the old boxes now look like the newer ones (kicker, title, ✕ corner, gold / red / plain feet)? Any kicker that names the wrong thing?
- [ ] **The size:** small popups are now really 1.3× larger and tall ones smaller — too big anywhere? Five long lists still scroll at the smallest size (building file rows, farm atlas, an office, a district's officials, AUTO-FILL): part 2 lays them out again.
- [ ] **Part 2 (v112):** start with the building file, or another kind first?

**Session 54 — v110 (check in the game)**
- [ ] **The person page:** is the free room gone? SOCIAL gold enough? The picture large enough?
- [ ] **Closing:** Close shuts all; is ◀ BACK in the banner wanted, or only ◀ ▶ for people?
- [ ] **The tree:** colours and the job line readable at the tree's zoom?
- [x] **Popups:** in three parts (Session 55); part 1 built in v111.
- [ ] **Words:** some social buttons still say "Warn him" / "Help his family" for a woman (the S40 labels are not gendered yet).

**Session 53 — v109 (check in the game)**
- [ ] **The faces:** style D everywhere (person page, tree, People, the picker, the Council) — any face that looks wrong (hair, age, clothes)?
- [ ] **The backgrounds:** 📜 on Recruit, Lawyers, Specialists, Professionals, Poaching, The List, Prison List — do they fit? Affiliates and Gang Crews list sets, not people (their people are on Poaching).

**Session 52 — v108 (check in the game)**
- [ ] **The whisper:** right place (left of the clock)? Too often, too rarely (60 s apart, 6 an hour)? Quiet enough?
- [ ] **Its words:** any hint that says the wrong thing on a page? GOT IT retires it; Codex › Start here › Tips & Tricks lists them all.
- [x] **The portraits:** D, built in v109.

**Session 51 — v107 (check in the game)**
- [ ] **❓ HOW everywhere (v107b):** click any 🔒 or a grey button on any page or popup: the HOW popup opens with ways and GO ➜.
- [ ] **The Organigram:** Pope · Council · Capos · Made men · Branches — right order? Capo California's region drop-down: enough?
- [ ] **Bone 17 tree:** four crews a column — readable with many sets?
- [ ] **HOW DO I GET THERE:** any lock or red button that still leaves you without a way? (Tell me the text it shows; one row adds it.)

**Session 50 — v106 (check in the game)**
- [ ] **The portraits:** which of the four styles (A La Luce, B La Banconota, C Il Manifesto, D L'Inchiostro)? Then v107 draws every face in it.
- [ ] **The map box:** is 520 px the right width? Anything still double?
- [ ] **The seat picker:** 20 a page, the tags, SORT / SHOW — readable enough now? Any drop-down of people that still shows the browser's list?

**Session 49 — v105 (check in the game)**
- [ ] **The person page:** does it look right now, with the goal and the little tree on the tiles and the matches in the spouse frame? Anything still more than a click away?
- [ ] **Popups:** is 1.3× the right size for the small ones? The story posters: big enough, too big?
- [ ] **The Holdings cards:** do the branch icons say enough, or do you want the money per branch there too?

**Session 48 — v104 (check in the game)**
- [ ] **The map:** the breadcrumb and START HERE — enough to find the start? The locked card after 3 s — right delay?
- [ ] **Can do now:** is 50% the right line? Grouped by organisation clear?
- [ ] **The Catalogue's cards and BUY:** quicker than the old list?
- [x] **The next big thing:** the Session 48 ideas are off the list (the owner, 2026-12-10).

**Session 48 — v103 (check in the game)**
- [ ] **The groups:** open each tab — can you find everything? Anything you miss from its old place?
- [ ] **The switches:** Recruiting's The List / Prison List chips, Law's VIEW and LEDGER drop-downs, Prices — clear enough?
- [ ] **Start here:** is five steps right for a new player?

**Session 48 — v102 (check in the game)**
- [ ] **The frame:** click through a few tabs — do the two rows stay put? Are the rail words and the Needs-you words readable?
- [ ] **Text size:** Menu › Text size 115% / 130% — which one do you play with?
- [ ] **Mass:** after "LUIS GOES — EVERY SUNDAY", is the seal enough?

**Session 48 — v101 (check in the game)**
- [ ] **The tree:** zoom in, drag left and right, let the days run. Does it stay put?
- [ ] **The Organigram:** large enough to click? Is ten made men on the chart right (＋N for the rest)?
- [ ] **The review:** which of the recommendations to build first (see the Session 48 chat).


**Session 47 — v100 (check in the game)**
- [ ] **The plan's box column:** Missions › Jobs › Raids or Heists → PLAN. Are the boxes and their colours clear? Is the % on each box what you wanted? Anything missing from the column (crew and jobs stay on the board)?
- [ ] **ON THE JOB and the %:** the 🪑 beside a place. Stamp readable? The % per name right?
- [ ] **The Organigram left to right:** right order and size? Should the made men take more room?
- [ ] **Convincing [PROPOSED]:** green at 60% interest; a talk +10 (+4 a charisma point over 5), a gift $5k family / $10k connection +25, a promise +40; convinced for 60 days; a failed way waits 7 days. Right?
- [ ] **Legal 40% and asks every 21 days [PROPOSED]:** does Legal now climb at the pace you want?

**Session 46 — v99 / v99b (check in the game)**
- [ ] **Word of mouth and scouts:** are the odds right (8% a loyal man, two a month; a scout $1,500, 6–10 days, 3–5 names)? [PROPOSED]
- [ ] **The try-out month:** ranges for 30 days in the skills, the person page and the seat picker. Long enough?
- [ ] **The prison list:** bail $15k–$60k, county and lower state prisons only; WAIT pays the fee on release. Fair?
- [ ] **Jail Breakout:** play one from BREAK OUT to the getaway. Is the manhunt (federal heat +3, district +8) too soft or too hard? Is a limit of two on the board right?
- [ ] **Poaching:** 20% base, offers +0 / +12 / +25%, a crown harder, 1 in 10 a plant. Right?
- [ ] **The 🪑 buttons:** heist places, the Organigram, guards, front jobs. Is any seat still without one?

**Session 45 — v98 (check in the game)**
- [ ] **Clicks:** play a big save at ×4 and click around the top (crests, sub-tabs, Needs you) while front pages come in. Any button still dead? Name it and the page.
- [ ] **The seat picker:** the Wall's empty seats, The Flow's commander / lieutenant, a van's FILL AUTOMATICALLY → ONE OF OURS, a building's low seats, a bagging room, a new corner crew's leader. Right order and colours? [PROPOSED: 3 green, the ten best recruits, want below 25 = red]
- [x] **Not yet on the picker:** guards, front jobs, heist roles, the Organigram's crown and capo menus, High Command. Done in v99b.
- [ ] **The Flow:** the four arrows, the dots, the red bottleneck, the summary line. Readable now? The boxes small enough?
- [ ] **The top row:** 6 squares, then ＋ [PROPOSED]. Right number?

**Session 44 — v96 · v97 · v97b (check in the game)**
- [ ] **Where to look (your questions 13, 14, 17):** the night plan = the map → zoom to a country with a glowing city (Italy, Japan, Texas…) → click the glowing city: the city page opens, the night plan is its left half. Focus = a warehouse or lab you own → its file → the 🧭 Focus row. Open cities = the glowing cities on a country map; a locked one shows the wax seal with what is missing.
- [ ] **The jobs list (v96):** the strip under the last row (▼ NEXT, ▲, the wheel), raids by organisation after Gangs / Motor clubs / Cartels. The look you meant?
- [ ] **Contracts in Quests (v96):** Missions › Quests › 📜 Contracts (list and detail, ASSIGN BEST). Keep them there, or fold them into the quests themselves?
- [ ] **The chase (v96):** 13 moves a way; gold = combines, dim = clashes. Plates $3,000, the doctor $5,000, the motel $400 [PROPOSED]. OK?
- [ ] **Shop earnings (v97) [PROPOSED]:** a front keeps what a real shop of its kind keeps — pizzeria 10%, barber 8%, restaurants 8–12%, clubs and hotels 15%, the law office 25%, farms 6–10%. A new game now earns about $16k a month from its fronts (was $108k) plus the $24k holding bonus; the early game leans on the street. Right, or a little more?
- [ ] **The cut (v97) [PROPOSED]:** $750 · $2,400 · $6,500 a month by building size (×0.67 for a state or country). OK?
- [ ] **The leftovers (v97) [PROPOSED]:** 50 kg / 500 kg a month; 2 crews or sets make a gang a partner (deals 5% better); the city's gang 7–30 days after an opening (heat +5, 35% a building shut 5 days); 17 more cities. Right numbers, and which countries next?
- [ ] **Lag (v97b):** play a big save at ×8 on Finances, Family & Crew › Hearts and Bone 17 › Street Crews. Still lag anywhere? Name the page.

**Session 42–43 — answered in Session 44** (the jobs 1–10 and the world 11–20; what was built is in SESSION_NOTES › Session 44). The points below stay for the record.

**Session 42 — v92 the heists (check in the game)**
- [ ] **The page:** Missions › Jobs › Heists: the list left (four sizes, LA / abroad), the board in the middle, the costs right with the total. The look you meant?
- [ ] **Intel:** a medium job has 3 phases, a large one 5; each narrows the payout, lowers the risk 3 points and turns a ?? into a job. Enough phases?
- [ ] **The chase:** run (nobody dies, half the bags) or fight (65% of the bags, but people may be hurt or killed). Only a man who talks brings a case. Right balance?
- [ ] **Rides and gear (v92b):** the Rides tab: seats, a driver a vehicle, crates for the gear and the haul; the Gear tab: five parts with options. Are the vehicles and crate sizes right?
- [ ] **Raids (v94):** 359 targets, the ally boxes, the cops or the gang's chase, THEY KNOW, framing with materials. The right cuts and chances?
- [ ] **Heists / Raids pages (v94):** list · target · our jobs, the plan window with FILL THE REST. Is "Contracts" the right name for the old Board?
- [ ] **Easier jobs (v95):** NEXT STEP on the card, the risk in the drop-downs, LAST CREW, Contracts in lines with ASSIGN BEST, leads, RAID OUR ENEMIES, the map pins. Is 3 days the right warning for a contract, and 1.5 damage the right cost of a raid in a war?
- [ ] **Quests (v93):** 62 personal quests (made men, co-founders, branches), Missions › Quests as list and detail. Enough of them, and the right rewards?
- [ ] **Contracts (v93):** 64 in all, opened by the Underworld name. The right mix on the board?
- [ ] **Cards and evidence (v92c):** intel 1–10 with cards, job vehicles and clothes, weapons and heat, the Evidence Ledger and planting. Are the card numbers and the planting chances right?
- [ ] **The chase (v92b):** run / fight / hide, then the moves. Enough moves, and the right ones?
- [ ] **Fences:** jewels 55%, art 70%, gold 30%, goods 40%, bonds 50%, guns 45%, plants 45%, product 40%; 10 points less after 60 days [PROPOSED]. OK?

**Session 42 — v91 the living world (check in the game)**
- [ ] **Locals:** open a city page (Naples, Tokyo…) › 👥 People: twelve locals with names of the country, a job and a street; click one (six sentences, 🍷 MEET $2,450, opinion +8). Enough, or more per city?
- [ ] **The night plan** left on the city page: streets as lights, our buildings gold, the locals as pins. Is it the look you meant?
- [ ] **Focus:** a warehouse or lab file › 🧭 Focus: land (+50% trucks), sea (hidden dock), air (hidden hangar); S / M / L = 2 · 5 · 10 boats / 1 · 3 · 6 planes for $245,000 · $870,000 · $2,640,000 / $390,000 · $1,380,000 · $3,950,000 [PROPOSED]. OK?
- [ ] **Sit-downs:** 3 buildings in a city → its cartel asks; 10 in a state or country → the three strongest. The cut $11,750 a building a month (city) / $7,900 (state or country) [PROPOSED]; a year's deal. OK?
- [ ] **Not in v91 yet** (from the plan): the 50 kg / 500 kg a month triggers, the same deal with gangs for gang crews and affiliates, a rival's own gang arriving within 30 days, the gold / red rings on the glow, more cities per country. Which first?

**Session 42 — v90 the place engine (check in the game)**
- [ ] **Open cities:** zoom to a country with a conquest city (Japan, Italy, Texas…): it glows; click it for the city page. Enough on it, or more tabs first (v91 has the night plan with Control · Build · Officials · Jobs · Projects · Estates · People)?
- [ ] **The gap seal:** click a locked continent, state or city. Is the list of what is missing clear?
- [ ] **Safe houses abroad:** a conquest city needs "a house of our own"; abroad La Cattedrale may now buy a safe house in an open city (trap houses stay Bone 17's, in LA). OK?
- [ ] **Crackdowns per city:** at 75 (heat above 45 pushes it, our buildings a little, paid officials pull it down) for 21 days, +8% risk there [PROPOSED]. OK?
- [ ] **v91 opinion by distance** [PROPOSED, the owner left it to me]: a deal changes opinion ×1 for a street corner, ×0.6 a set's leader, ×0.35 a gang boss, ×0.2 a cartel's plaza boss, ×0.1 the cartel's top. OK?

**Session 41 — v89 and the places (check in the game)**
- [ ] **Speed:** play a big save at ×8 and open Family & Crew › Family and La Cattedrale. Still lag anywhere? Name the page.
- [x] **Places:** the place engine is v90 (Session 42).

**000000000000000000000. Session 40 — v87b and v88 (check in the game)**
- [ ] **Hidden loads [PROPOSED]:** a car or van 25% of its space, a truck 6%, a boat 40%, a plane 100%; never more than the free room at the destination (at least 20% of its space). Right shares?
- [ ] **Labs [PROPOSED]:** 1,500 · 6,000 · 20,000 kg by size. Enough?
- [ ] **Rounds [PROPOSED]:** up to 6 trap houses a round, 30 minutes a stop, 1 hour to load, the road 1.3 × the straight line. The round always starts and ends at the warehouse.
- [ ] **Guards:** our idle crew first (guards and enforcers, best shots first), then recruits from the list with the guard role (their fee, then on the wage roll). When nobody is free the place stays short. Right?
- [ ] **Jobs [PROPOSED]:** small 5 places, medium 9, large 13; salaries $1,800 → $6,500 over six ranks. The titles come from real job lists (sources in SESSION_NOTES › Session 40).
- [ ] **Projects [PROPOSED]:** shares small 10–20, medium 30–60, large 80–160, huge 200–400, mega 500–900; 2–7 investors a phase. Requests: 12% a month per stake, 30 days, solved = a month sooner, late = two months later.
- [ ] **Families [PROPOSED]:** 14 parish families, 8 cousins in Sicily, Nonna's five best; an event costs $200–$2,000 and meets 2–3 singles (+12). Luis can go only while single; anyone single in the family of an age to marry can go too.

**00000000000000000000. Session 39 — v87 the building files (check in the game)**
- [ ] **My reading:** the top of every branch ladder is the Operational Manager that already exists in Holdings (5% of the branch's money, no salary); someone placed straight on a high job needs the skill for it. The family pizzerias share one ladder ("Virelli Pizzerias"). Right?
- [ ] **The jobs [PROPOSED]:** seats 4 · 3 · 2 · 1, salaries $1,800 · $2,800 · $4,200 · $6,500, skill 0 · 3 · 5 · 7, 3 · 4 · 6 · 9 months before a promotion, locals fill up to 70% (some places stay free), one of ours +2% of the shop's revenue. Right sizes?
- [ ] **The guards [PROPOSED]:** $1,500 to hire + the gear, $2,500 a month, 2–5 a building; a strike is stopped at defence ÷ 120 (at most 85%); a guarded front earns 15% less at war. Guards are men from the street (no names), not our crew — right?
- [ ] **The fleet [PROPOSED]:** EMERGENCY $2,000 a vehicle, 7 days, 30 days' rest; escape cars −15% heat and −20% arrests each. The kilos a month come from v43's trips (a truck on a short LA run shows 90,000 kg a month — the cap is the stock, not the truck). Should a short run carry less?

**0000000000000000000. Session 38 — v86 HQs (check in the game)**
- [ ] **My reading:** the sub-tab key stays "Estate" (it reads HQs); a let estate is not an HQ (its teams go home); the old safe / trap houses and rental properties are behind 🏘️ Rental properties on the HQ page. Right?
- [ ] **The teams [PROPOSED]:** 12 teams (fee · wage a month · 🛡️ ⚔️ 🕵️ · days): door men $5,000 · $6,000 · 8/0/0 · 3; armed patrol $12,000 · $14,000 · 16/4/0 · 5; lookouts $6,000 · $8,000 · 6/0/8 · 3; K-9 $10,000 · $9,000 · 10/2/2 · 5; raid lawyer $20,000 · $15,000 · 0/0/14 · 1; escort drivers $15,000 · $12,000 · 8/8/0 · 5; roof marksmen $25,000 · $16,000 · 14/10/0 · 7; strike team $40,000 · $30,000 · 6/28/0 · 7; wheelmen $30,000 · $18,000 · 4/14/0 · 5; counter-surveillance $30,000 · $20,000 · 2/0/18 · 7; private contractors $60,000 · $45,000 · 30/12/0 · 10; sicarios $120,000 · $60,000 · 10/40/0 · 14. An HQ holds 1–5 by class. Right sizes?
- [ ] **The threats [PROPOSED]:** a gang threat a week 3% (+1.5% a hostile gang, at most +8%; 2% abroad) × the class, warned 3–8 days ahead; their strength 20 + 8 × class + up to 35; our chance 50% + defence − strength; a hit costs $5,000–10,000 × class in dirty cash, a team out 14 days and the house at ×0.7 for 20 days (Respect −1 at the family home). Police: on the 1st, federal heat ÷ 400 + 1.2% a criminal room (at most 25%); a warning (2 days) from cover 15; a fail seizes 8% of the dirty cash + $20,000 × class and a tenth of the stash.
- [ ] **Attack [PROPOSED]:** STRIKE FIRST 40% + attack − strength (once a threat; heat +4 in the district); the quick reaction force answers an attack on our LA spots with attack ÷ 120 (at most 60%); violent LA missions −1 risk per 8 attack (at most −10). Should attack do more (raid a rival's house from the HQ)?

**000000000000000000. Session 37 — v85 Open Projects by type (check in the game)**
- [ ] **The board [PROPOSED]:** 6 at the start, at most 12, at most 2 new a quarter; a project shown is never larger than the growth level + 1; a removed project never comes back. Right sizes?
- [ ] **People who fit [PROPOSED]:** 1% off a project a person whose job fits the type, at most 4%; shown up to 4 names on the card.
- [ ] **The faster cook [PROPOSED]:** two phases; each wins back 25% of the kilos the purity costs (at 100%: ⅓ → ½ → ⅔ of the normal output; 50% and below unchanged).
- [ ] **Portraits:** a small prop for the job (badge, stethoscope, gavel, pizza peel, wrench, hook, wings, ledger, briefcase, pin, cleaver, rosary, keys, glass, crate, flask). **Backgrounds:** three hand-written sentences per faction (22) and per rank (crown, commander, lieutenant) for the rival street people; the contacts already had theirs. Tell me the groups you want written next.
- [ ] **Cash vans on the map:** a dashed green line from every trap house with cash waiting to where its van goes; it lights up while a van is on the road.

**00000000000000000. Session 36 — v84 Vacations (check in the game)**
- [x] **Who belongs where:** Family = Luis's partner and children; Friends = the wider family, family friends and our own people; Contacts = people met outside the organisation. **[DECIDED, Session 37 — kept as built]**
- [x] **The numbers [DECIDED, Session 37]:** green at a score of 55, yellow within 30 below; a gift $3,000 × the package × the place's wealth; asking as the Don −3 loyalty; talk 30% + 8 a charm point above 5 (10–90%); cabin prices ×1 · 1.6 · 2.6 · 4.5 · 8 · 14.
- [ ] **Kept from v43b:** the review page with CONFIRM after the window, the stand-ins while people are away, the end popup.

**0000000000000000. Session 36 — v83 Labs and Activities (check in the game)**
- [x] **Relation from a sale:** +1 · +2 · +3 · +4 a month of delivery for 25 · 50 · 75 · 100% (new, good stuff warms them even at 25%). **[DECIDED, owner, later in Session 36]**
- [x] **The purity rows [DECIDED, Session 37]:** kilos ×4/3 · 1 · ⅔ · ⅓ of the lab's normal output; the cook's ★ needed 0 · 2 · 3 · 4; buyers pay ×0.7 · 1 · 1.35 · 1.8 and want ×0.8 · 1 · 1.25 · 1.5; street crews feel half.
- [x] **The new research [DECIDED, Session 37]:** Better cut +4% price a phase, Yield +5% kilos a phase, Cheaper ingredients 8% back a phase, Packing +12% space, Smell-proof −20% stops, Brand stamp +8% price and +1 heat, Lab safety −1 heat a phase, Signature drug +10% price, +25% wanted, +1 relation; a phase costs 30 RP × its number and 1 kg × its number.
- [x] **Idea 4 (a faster cook)** built in v85: Faster cook I–II (two phases) win back kilos at the top purity rows (at 100% ⅓ → ½ → ⅔). Idea 8 is kept for later.
- [ ] **Activities:** GO runs at once only for a night you host alone or with random guests; the others open PLAN. Your Activities pictures came from an older copy of the file: unzip the new zip.

**000000000000000. Session 35 — v82 Underworld, deals and Recruiting — answered 7 Dec 2026 (Session 36): yes to all**
- [x] **The gang crew's cut:** 35% kept where ours keep 45%; home at relation −30 (25% a week). **[DECIDED]**
- [x] **The bulk ladder:** 15 → 30 → 60 → 120 → 250 → 500 kg → 1 → 2 → 5 tons, a rung per deal seen through, capped by the Underworld name; gangs and clubs a 1 kg taste, then 3 · 6 · 12 · 25 · 50 kg a month; terms 3 / 6 / 12 months. **[DECIDED]**
- [x] **The meeting-room moves:** toast $2,000 +2 · gift $10,000 × tier +5 · favour from 25 · slight −6 · threat −15 · walk-out −10 and 30 days closed · war from −60. **[DECIDED]**
- [x] **My readings:** three rankings as three pages of one layout; "Meeting Rooms"; old Plug links open the Deal Book; **La Eme ranks but makes no deals — it only takes its cut (the renta) and enforces (the green light)**, as the game already does; Hired = working now or has done a job; muscle at skill 4 + level, out 7 days. **[DECIDED]**
- [x] **Done in v85:** the in-game ⓘ texts of v82 still end in [PROPOSED] (the gang crews, the muscle, the deal sheet, the board's dotted line); drop the tag on the decided ones.
- [x] **Done in v85 (22 removed):** `node tools/tests/reach.js` lists as replaced by v82: the v30 / v31 Affiliates pages, the v36 Deal Book page (`dealPage36` / `dealBind36`) and the v33 Activities page (`actPage33` / `actBind33`, `curTab33`); it also still lists leftovers of v80 / v81 (`fleetPage43`, `rosterPage65`, `calPage65`, `sitPage46`, `dinnerPage26` …). The old Rankings (v62 / v72), Who's Who (v66) and Street Crews (v39) pages are no longer shown but are not reported, because their names still appear elsewhere. Nothing was removed in this version: check `hubBox31` (still used by the City supply window) and pass `NOREG` / `KEEP` as the file's head says before `APPLY=1`.

**00000000000000. Session 34 — v81 Family & Crew (check in the game)**
- [ ] **The collection plate [PROPOSED]:** Nothing · $50 · $250 · $1,000 · $5,000 · $20,000 a Sunday (clean money). Each paid Sunday: Nonna +1 trust; from $250 Legal name +1 (+2, +3 at the top two); from $1,000 heat −1 (−2, −3) and one in three of the family at Mass +1 trust. Thanks once each: $500 · $5,000 · $25,000 (Luis at Mass counts double) · $100,000 (Public Image +1) · $500,000 (Honour +1, heat −10) · $2,000,000 (Public Image +2), and 4 · 13 · 26 · 52 Sundays in a row (two of them bring an introduction). Right sizes? Should a missed Sunday cost more than the row?
- [ ] **"Pop up in Missions on top":** I put the quests and asks first in the 🎯 MISSIONS popup and a 📜 count on its chip; nothing opens by itself. Say so if you meant a popup that opens when a quest arrives.
- [ ] **People — the order of the ranks:** High Command · Capos · City Crowns · Set Commanders · Lieutenants · Made men · Hustlers · Soldiers · Runners · Inside · Contacts · then the others (rival crowns, the law, politics, business, cartel contacts — closed at first). A made man with a Bone 17 post stands under that post. Right?
- [ ] **Club sit-downs [PROPOSED]:** a good one opens the club's talks after 3 days, without the $10,000 and Respect 6. Should it do more (a cheaper cut, a first route)?
- [ ] **The calendar** lists Mass, the dinner, the Board Feast, the books, the Don's decision, birthdays, nights, trips, weddings, quest deadlines and buildings that finish. Anything missing (court dates, deals that run out, loans)?
- [ ] **Street Crews — ＋ ADD:** each type opens its own way to add (a new corner crew, baggers for a trap, a building to staff, a lieutenant or commander to appoint, raiders to train, scouts to send). Tell me the type where it is not what you expect.
- [ ] **Made men only on the Organigram:** the soldiers of the old row are on People. ⬆ CAPO takes the first free capo chair; a third chair is still bought with ＋ A NEW CAPO.
- [ ] **First sub-tab:** also a loaded save forgets where you stood inside a tab (it still opens on the map).

**0000000000000. Session 33 — v80 Logistics (check in the game)**
- [ ] **The biker numbers [PROPOSED]:** by the club's power 1–5: routes 2 / 3 / 4 / 5 / 6, kg a run 40 / 60 / 90 / 130 / 180, cut 2 / 3 / 4 / 5 / 6% of the cargo's wholesale worth. One run a week per route. Right sizes?
- [ ] **Pulled over [PROPOSED]:** a club 1–12% a run before the payroll (strong clubs about 4–5% on average, weak ones about 11%); hired trucks 3% inside California and up to 18% across the country. Thirty payroll points in a state take 80% of the stops there away. Too kind, too hard?
- [ ] **Hired trucks changed with it:** they used to lose 3% everywhere; now a long road costs them more. Say so if you want the trucks back at a flat 3%.
- [ ] **Heat:** eleven vehicles moved by one or two fires (the armoured luxury sedan is now 5, the limousine 4, the trawler 1). The driver's car now counts on a cash run. Any vehicle that feels wrong?
- [ ] **What bikers carry:** the weekly shipments from the LA stash to your other cities. Should a club also be able to carry something else (raw cargo, cash)?
- [ ] **Old saves:** signed routes wait for a road — PICK A ROAD on Contractors.

**000000000000. Session 32, third part — v79 (check in the game)**
- [ ] **Clicks and lag:** every page should now answer the first click and the mouse should move freely from box to box. If one still does not, tell me the page and the button.
- [ ] **The Map icon:** no hover menu. The level ladder opens with a click on the icon while the map is open — keep it that way, or take the ladder away altogether? The hover cards on the map itself (district card, seals) are unchanged: should they go too?
- [ ] **Hall of Fame rewards [PROPOSED]:** bronze / silver / gold $5,000 / $20,000 / $75,000 and name +2 / +5 / +10; a person's plaque: bonus $1,000 / $4,000 / $12,000 (the house pays, not you), loyalty, and a favour (a new contact, a rival spot on the map, or material on a rival's man). Earner plaques at $100,000 / $300,000 / $750,000 a month for one corner. Right sizes?
- [ ] **More plaques?** There are 139 on a new game (44 La Cattedrale, 32 Bone 17, 47 Holdings, 16 Our People) and eight more for every city you enter. Name what you still miss.
- [ ] **Jobs:** Contracts, Intel and Reports are gone as pages — contract teams and envelopes are on the Board, Intel and Reports behind two buttons. Is anything missing there now?
- [ ] **Open Projects:** 35 boxes a view on your screen, NEXT for the rest. Smaller boxes (more per view) or as it is?

**00000000000. Session 32 (check in the game)**
- [ ] **v78 rewards:** they now wait for your click (30 days, then the Consigliere collects). Are the new sums right — a plan line pays a quarter of its step's money shared over the lines; a chapter pays $20,000 × its number and Respect +1? [PROPOSED]
- [ ] **v78 name boxes:** where a list is too long for the view its names are boxes above it (Open Projects, Drug Prices, Contacts …). A list of several hundred says "＋ n more — narrow the list". Tell me a page where you would rather have something else.
- [x] **v78 Holdings:** the co-founders are one line each (the owner: "yes shrink the co-founders to one line"; done in v79).
- [ ] **v78 left as it was:** the roster's "Show 60 more" button; the step rows on Missions › The Path are drawn at 75% to make room.
- [ ] **v77 toolbar:** every page now opens with one line (📊 NUMBERS, drop-downs, search). Is there a page where a number should stay visible all the time instead of behind NUMBERS?
- [ ] **v77 Path card:** ✕ folds it to the 🎯 seal; it never lies over the ＋ or the Needs-you row.
- [ ] **v77 Recruit:** source tiles left, compact cards right — is this the layout you meant by "the boxes from before"?
- [ ] **v77 clicks:** if a click still does nothing somewhere, tell me the page and the button; the real-mouse pass (812 clicks) found four causes and all are fixed.
- [ ] **Next:** the check main tab by main tab. Noted for it: one number row still in the body of Missions › Hall of Fame, Logistics › Transport Planner and Routes, Finances › Monthly Overview; Logistics › Fleet's seven provider boxes; the red count badge over the last letter of the open sub-tab's name (ORGANISATION); the Path card's small heading wraps when it is narrow.
- [ ] **Still unanswered from Session 31** (the points below): portraits, hand-written backgrounds, cash vans as map lines, the roster by rank.

**0000000000. Session 31 (check in the game)**
- [ ] **v76 portraits:** enough detail now? Are the right people scarred (gang, bikers, did time, cruel) and the family clean?
- [ ] **v76 backgrounds:** six sentences, links. The generated ones (for people without a written story) — good enough, or should some groups get hand-written ones?
- [ ] **v76 map:** kilos on the supply lines. Cash is only shown on corner lines (the only lines with a recorded take) — do you want cash vans drawn as lines too?
- [ ] **v76 roster:** portraits and a rank badge. Is that the "rank card" you meant, or do you want the cards grouped by rank?
- [ ] **Open Projects** already folds (▾ ▸); **Codex** already has coloured edges; a click already pins a map card. Tell me if you meant something else.

**000000000. Session 30 (check in the game)**
- [ ] **v74 Cargo:** is this the chart you meant? Is the "LA stash" box right as the place every trap house draws from?
- [ ] **v74 rooms:** are the right organisations in each room (La Eme sits at The Table)? Are the actions enough, or do you want more deals started from the room?
- [ ] **v75 portraits:** close enough to your picture? They are drawn by the game (flat cartoon, not painted). More detail is possible per job.
- [ ] **v75 map window:** anything that still differs from the main map?
- [x] **Still to build:** done in v76 (Session 31) — see the Session 31 points above.

**00000000. Session 29 (check in the game)**
- [ ] **v73 the Budget side by side:** is this what you meant by "Costs and Earnings side by side"? Are the OK / LOW / HIGH chips (against the period before, 80% / 120% [PROPOSED]) the right measure?
- [ ] **v73 this month's bar:** spent · still to pay · free. Useful?
- [ ] **v73 the chain I → V** on Farms, Labs, Research, and research as two chains. Right?
- [ ] **v72 deal sheet:** buy, rent, hire, an envelope, a Deal Book offer — one click more, but you see the price and what you keep. Good, or too much for small things (hiring)?
- [ ] **v72 Rankings:** size ladder and sort chips; the three meters in a gang's file. Clear?
- [ ] **v72 eye-catchers:** wax seal, ink line under titles, smoke over the skyline, candle on the crest. Too much, too little?
- [ ] **v71 one view:** walk the tabs — is anything still scrolling, or drawn too small to read? (The fitting never goes below 34% for a drawing; tell me the page.)
- [ ] **v71 pages and tabs:** ◀ ▶ / the wheel for long lists and tabs for blocks — good, or should some page be laid out by hand instead?
- [ ] **v71 Organigram:** small seat plates, Blood Rules behind a link. Right?
- [ ] **v71 Find anything (🔍 or /):** does it find what you look for? What is missing from it?

**0000000. Session 28 (check in the game)**
- [ ] **v70 play the first hour** (a new game): does the Path always say what to do next? Is the HOW box right and enough?
- [ ] **v70 Path rewards [PROPOSED]:** $10,000 a step in chapter 1 up to $6.5M. Felt, too much?
- [ ] **v70 corner order [PROPOSED]:** from 1 kg a month at list price whenever crews are short. Too easy?
- [ ] **v70 not tuned:** heat, monthly costs, the decision prices; years 2–20 (the autopilot stalls at chapter 2). Tell what feels wrong after playing.
- [ ] **v69 one frame:** open a few old popups (a building, an organisation, the ledger, a person). Is the frame right everywhere?
- [ ] **v69 Operations in five:** Business · Estate · Farms & Labs · The Flow · Stock. Good names?
- [ ] **v69 left:** Relations as one table, the Connections Board and the two ledgers as tile popups, Cases as one list. Still wanted?

**000000. Session 27 (check in the game)**
- [ ] **v68 The Don's decision:** is the 12th right, and one a month enough? Read a few questions: is the tone right (20 in the pool; more are easy to add)?
- [ ] **v68 prices [PROPOSED]:** about 1% and 4% of the money you hold, effects small (reputation ±3…12, loyalty ±1…5). Too light, too heavy?
- [ ] **v68 the Consigliere** takes the free answer when a month turns unanswered. Or should the question wait for ever?
- [ ] **v68 small rewards:** money counting up, the DEAL CLOSED / SOLD stamp, the gold flash on a Path step — too much, too little?
- [ ] **v67 Finances:** four sub-tabs (The Books · Loans & Stocks · Law · Cases). Is LAUNDER on the Cattedrale box enough, or should Laundering be a popup?
- [ ] **v67 the top bar:** Heat and People are back, each with a card. Is "the hottest place we work in" the right Heat number?
- [ ] **v67 Reputation:** the tab is gone; the five traits now close the name's breakdown. Anything missed from the old Overview page?
- [ ] **v67 not done:** Cases is still four tiles (board, rats and raids do not open from a case); the two ledgers are tiles, not popups — wanted in v69?

**00000. Session 26 (check in the game)**
- [ ] **v66 Streets:** Street Crews and Affiliates show one district (the DISTRICT drop-down; it starts on the district picked on the map). Right default? "Every district" is still there.
- [ ] **v66 Who's Who:** the organisations roster — the two lines on a card, the order (strongest first), 60 at a time.
- [ ] **v66 the district card on the map:** hover a district, click to pin, the three buttons; the ⚖️ Officials layer in the layer bar. Is 180 ms right, and is the card in the way of the district panel?
- [ ] **v66 Officials** now sit in Finances › Bribes & Law. Relations is still four tiles (not one merged table) and the Connections Board is still a tile — wanted before v69?
- [ ] **Recruit Well:** the ＋ box at the end of the recruit pool, with Back.
- [ ] **v65b rhythm:** the family dinner every second month, the Board Feast once a quarter, asks due after 65 days [PROPOSED] — enough time now?
- [ ] **v65 People:** is the roster the right landing page, are the two lines on a card the right ones, and is 60 cards at a time right? VIEW › Table still shows the old pages as they were.
- [ ] **v65 Organisation:** the two pills (La Cattedrale / Bone 17) sit in the tile row — clear enough, or do you want two real sub-tabs?
- [ ] **v65 Social life › Calendar:** only the next Sunday Mass is listed (every Sunday would fill the page). Missing anything on it?
- [ ] **v65 Family:** Luis's own section is gone (the 👤 tile opens his person page); the members card row now shows on Organisation and Recruiting only.
- [x] *(done in v66)* Recruit Well is the pool's ＋ box. The old tables keep their layout until the look pass (v69).

**0000. Session 25 (check in the game)**
- [ ] **v64 Needs you:** the top row — are three cards the right number, is the order right (debt · raid · La Eme · loan · story · council · the house needs · the Path), does GO land where you expect? Right click = later for 7 days: too long, too short? ＋ : the list and the reports fold.
- [ ] **v64 the briefing on the 1st:** does it read at a glance? Is "the hottest place" the right heat number, and the newest street news the right rival line? The ledger popup no longer opens by itself — miss it?
- [x] *(Session 26: needs only, done for Family & Crew; v66 and v67 do their tabs)* **Sub-tab badges and brass tiles** still count as before; v64 calmed the main screen only. Say if they should count needs only too (it would fit v65–v67, tab by tab).
- [x] *(Session 26: kept; dated line in Hard rule 1)* **Nonna's Cuts** is a family company from day one since the ChatGPT update; Hard rule 1 names only the two pizzerias. Keep it (and add it to the rule) or make it a buy-out again?
- [ ] v63: the ⭐ on the compact Estate boxes; the chapter popup in Missions › The Path › Chapters.

**000. Session 23 (check in the game)**
- [ ] **Open Projects:** Operations › Estate › Open Projects — the folds, ≤20 cards in LA (district menu), the card layout and the sheen; BUY IN → the receipt; 🤝 ask a contact (after joining one project); ✕ dismiss. Do the chain and the templates feel authentic? Are the finder's fee (2%) and the persuade chances right?
- [ ] **The Path:** the pinned card at the top centre, GO, the step popup, Missions › The Path. Are the rewards right ($3,000 … $6M dirty, Underworld +4 … +25, seal ×3)?
- [ ] **v60:** the Family tree and the Logistics map: is the top compact enough? Which page next for the frame?
- [ ] **v61:** Missions in three sub-tabs; the Dossier pages in Codex › Story and the Press Room in Finances.
- [x] v62 part 1 (Session 24): design language, project popups, The Budget, Risk & Heat, Codex A–Z.
- [x] v62 part 2 (Session 24): power cards, household file, ledger in columns, person file ties, Vespara polish.
- [x] Chat 1 (Session 25): v63 Clean-up + v64 The calm main screen.
- [ ] **Next — chat 2: v65 Family & Crew**, then chats 3–5 (see "The road ahead"; the owner gave the go on 6 Dec 2026, so the open points below are listed in short but do not block v63).

**00. Session 22 (check in the game)**
- [ ] **The reorganisation plan** (`docs/REORG_PLAN.md`): the owner's go, or what to change. Start with v59 The Path.
- [ ] **v58:** Operations › Estate / Farms / Labs / Research: are the boxes now the same as The Flow's? Open a mission report or a reward receipt and click a name. Hover the Map icon for the levels.
- [ ] **ChatGPT changes to judge:** the rail is less see-through than golden rule 12 asks (alpha 0.42); the map oval no longer names the level; the compact Estate box shows no upgrade star; estates abroad can only be bought where the continent is opened.

**0. Built in Session 21 (check in the game)**
- [ ] **v54 hover menus:** hover each icon on the right rail: do the sub-tabs read well, is the menu easy to reach with the mouse, does every row go to the right page? The Map icon: the six levels. Drag the zoomed world and a continent.
- [ ] **v53 zoom:** on the world map, wheel in over North America → the USA → California → LA → a district, then all the way out. Does the drill point (×2.5) feel right, or too early / late? Wheel over Europe (locked): the seal and the bounce. Click a rung on the ladder.
- [ ] **v53 world panel:** open the oval: the four folds in the sketch's order, Continents and Filters closed; a continent row flies in; right-click a favourite to remove it.
- [ ] **v53 number card:** hover Legal / Underworld in the top bar and a reputation bar in the panel — is the bulk right (this month, top 5, the line, the next stage, the fastest ways)? Click: the breakdown's four tabs. Which totals next (money, people, heat)?
- [ ] **v53 family tree:** Family & Crew › Luis & Family › Family: − ＋ FIT 1:1 and drag; does the royal look with the tree crest match La Cattedrale's?
- [ ] **v53b spouse picker:** open Luis → click the empty spouse box: who fits (the cousins first where the blood allows), 🔎 LOOK FOR A SPOUSE, the filters, PROFILE, 💍 PROPOSE (yes → the wedding day). Is anyone's gender guessed wrong (the ⚥ switch in the picker fixes it)?
- [ ] **v53b social actions:** open one of ours → the social panel: 💍 The Heart · 🤝 Win them over (7) · 🗡️ Put them in their place (5) · ⚙️ Business & other. Do the effects and waits feel right?

**0b. Built in Session 20 (check in the game)**
- [x] **Marriages inside the family:** built (v51). Check: Family & Crew › Luis & Family › Hearts — a single adult's partner box lists 🩸 cousins; a brother never shows.
- [ ] **v51 outcome popups:** 🗂️ blackmail a council member with two findings (photographs, an account) — does the six-sentence outcome read well and quote them? Frame without material (random lines); approach an official until one takes the envelope. Close goes back to the popup underneath.
- [ ] **v52 the estate market:** Operations › Estate › 🏷️ Estate Market — filters, VIEW an estate (description, rooms, features, staff, areas), BUY one in LA and one abroad; 🏡 Our Homes — MAKE IT HOME, BACK TO FLORENCE, Rent out, ⬆ the upgrades (the cell, the vault), SELL. Does the popup match the sketch's feel? Does an estate abroad show in Reputation › Vacations › 🏡 Our Estates?

**1. To verify in the running game (things the tests cannot judge)**
- [ ] **v50 made men, promotions, ambition:** open one of ours → PROMOTE: do the three ladders read well, do the needs make sense (Soldier loyalty 50, Hustler ★2, Lieutenant ★3 + 55, Set Commander ★4 + 65, City Crown ★5 + 75; Capo ★3, High Command ★4 + 70)? Family & Crew › The Organisation › Made Men (＋ swear in). Play a few 1sts: Underworld › Connections › Ambitious (TAKE HIM IN, NO), keep a promise, break one. Is "he walks below 35 loyalty" too harsh?
- [ ] **v49 the person page:** click names everywhere (crew, family, an official, a gang member, Luis): does it match the sketch? Hover the traits (three sentences each), open every panel (✕ / Esc close only the panel), the spouse and ◀ ▶, ✎ add and ⬇ download a picture. Is anything from the sketch missing?
- [ ] **v47 / v48 the main screen and the look:** is the frame right on both monitors, do the crests, the alerts and the rail feel right; does every tab's touch read well (the owner's overlap check is done by script: 0 problems over 131 pages)?
- [ ] **v43b Vacations:** Reputation › Vacations › Trips: click a place, try the six packages, pick days on the calendar, tick picks in each group (locked ones say which package opens them), watch who comes change (party picks pull the crew, family picks bring the children with their parents), ✕ / ＋ people, 🧾 REVIEW (land layout) → CONFIRM; a voyage (sea layout, the ship, picks per port); buy a home abroad in Our Estates and plan a stay; while a trip runs: the crew member says "on vacation" and cannot be sent on a mission; give someone a seat (Bone 17 crown) and see the 🪑 stand-in in the profile; the "Home from …" popup.
- [ ] **v43 fleet, parking & places:** Logistics › Fleet (click a group, a vehicle, ＋ Buy for this job, the market tabs); buy a truck from a warehouse to a trap house; open a building file › 🅿️ Parking (＋ a garage, click a free space); buy a building and tick extra parking; a plane from a farm abroad to a lab (raw cargo on the 1st); 🥩 Nonna's Cuts by the pizzerias; Plan a night → the calendar → the start card and the end popup. Do the parking prices, the street risk and the trip cap feel right?
- [x] **Same-name officials** — fixed in v49 (the seat travels with the name: `SEAT49` / `data-b49`). *Was:* with some seeds two payroll seats share a name; `who24(n)` then opens the first seat, so a prosecutor's profile can show another seat's actions. Fix with seat ids on names (`data-p24` → seat id) when the person page is rebuilt (v49). The v41 test now picks a unique name.
- [ ] **v42 case sources:** cases follow what happened — 46 sources, six only after an event (corner pickup, missing person, assault, arson, cash van, SEC alert); a kidnap that went well brings a missing-person report 40%, a fire an arson investigator 50%. There is no beat-up / rough-up action yet: add it with v46 (Blood & the Circle), it opens an assault report.
- [ ] **v42 cases & court:** 🗂️ blackmail a council member: click the findings to stack them (gold edge = fits) and watch the %; they are gone afterwards. Open a gang member's profile → 🔎 dig for dirt. Finances › Cases: open a file (how it was built, court, the lawyer and motions, the suspects and their links, frame into the spot), 🧷 the evidence board, Rats (grill), Raids & Taps (a raid warning with the cover popup, a sweep, anti-bug). Family & Crew › Recruiting › Lawyers (hire one, give them a case). The 📁 seals on the LA map. Do the numbers feel right?
- [ ] **v41b:** 🎭 frame a deputy mayor (twelve ways; the escort and the affair are strongest on politicians); Family & Crew › Recruiting › Professionals (who you know, "Still out there"); open any profile → 👪 Family → pick who looks for it, play the days, then the relatives with city and country and 😠 / 🚐 / 🗡️ (children never). Do the prices and % feel right?
- [ ] **v41 law & politics:** Finances › Bribes & Law — pick Europe (the later filters turn red TBA), open the Police Department block; 🔎 dig on a council member (a professional, the days, the colours), then 🗂️ blackmail with the material (four choices and their %), 🎭 frame a judge; the Bribe Ledger after a month; open a District attorney's profile: the file, the family, "A word about the family" and "Take a relative" (children are never touched). Are the numbers right?
- [ ] **v40 the profile:** click any name (crew, an official, a known rival, a family portrait): does it match sketch 2? Try a red action (it says why and what makes them willing), Train / Mass / Bonus on one of ours, choose a boost in a slot, and Family & Crew › The Organisation › Asks & Tasks (ACCEPT a task, YES / LATER / NO on a promotion). Are the twelve actions per set the right ones? Do the levels (150 / 400 / 900 XP) and the boosts feel right? "📜 Old profile" and "🌳 Family card" still open the old ones.
- [ ] **v39b building file:** click any building (The Flow, Estate, a 📍, the map): five stat buttons (each opens its + / −), the ID card, the rows of boxes (⬆ and ➕ open the right window and Close brings the file back), the inventory with its week stamp. Do the five colours and the movement feel right? Is anything missing from the sketch? "📜 Full file" still opens the old file.
- [ ] **v39 Underworld:** Underworld › Power: Street Crews (filter a gang, pick the house, BUY / LEAN a crew — it becomes our corner crew with its own boss), Affiliates (sets of four, $1,000 a set a month, 📍 district; ⚔️ send a set to a war; in the mission planner tick a set for a hit), Connections (three tables, gift), the board (dashed gold = an independent's supplier). Deal Book: OPEN a buy offer, pick the 📍 drop-off, accept, watch "On the way". Are the suppliers of the independents right?
- [ ] **v38 upgrades:** click ⬆ on any building (The Flow, Estate, the building file): ten type cards + six branch cards, group chips, BUY. Operations › Estate › Upgrades lists every building with its grade, work and cheapest next level. Do the costs feel right (a share of the building's price × 1 / 2 / 3.5) and the times (7 / 14 / 30 days, small jobs 60%)? Are the branch upgrades the right flavour?
- [ ] **v37 trap houses & The Flow:** Operations › Street › The Flow — does one row per set read well (warehouse → house → rooms → runner → ranks → crews)? HIRE a bagging crew, add a runner, appoint a commander and a lieutenant, try the filters (Europe → red TBA). Logistics › Cash Runs: ＋ ADD DRIVER with a rule, then click his button. Do the numbers feel right: 30 / 50 / 80 kg hidden, 1.5 kg a bagger, 3 kg without baggers, −10% / −5% / +5% for the ranks, $500 a hand?
- [ ] **v36 money and trade:** play to the 1st: does the monthly ledger popup read well (three tabs, pies), is "Across accounts & not itemised" clear? Finances › Overview › The Books (move money to Luis and back, Luis's draw). Underworld › The Plug › Deal Book (open a sheet, haggle, accept a sell deal, watch it renew on the 1st). Operations › Street › Distribution (open USA → California → Los Angeles) and Drug Prices.
- [ ] **v35 business:** Operations › Catalogue (open a type, a box, BUY with a leader and security), Holdings (found Del Mare: two co-founders, sign the 📜 trust, appoint a Head of Board, buy a warehouse), the trust parchment (does it read well?), the Board Feast the Sunday before the dinner (one popup a month too many with the dinner a week later?), Holdings › Companies.
- [ ] **v34 the powers:** Underworld › Who's Who › Gangs (open a file, click an ally, a rung, a district chip), La Eme's file (refuse the renta, then pay the arrears), Officials (open a rank: approach, blackmail, frame — does the replacement read well?).
- [ ] **v33 social life:** Reputation › Standing & Activities › Activities (six levels), a party with chosen guests and an open one, the dinner popup on the first Sunday (is the talk fun, is one popup a month right, does it pause well?), the to-do list, and the Sunday Mass card bottom left (20 s, never pauses).
- [ ] **v32 people:** open a few cards (Family & Crew › Luis & Family › Who We Know, the family tree, the Crew list): do the 13 skills look right per person, do the icons read well, does TALK / DINNER / FAVOUR / TALK THEM IN feel worth it, do the storylines make sense for each person? Click a name inside a card: it should open on top, and Close should return to the card under it.
- [ ] **LA map feel:** everything that moves now sits on its own layer above the painting (`#mapFx30`) and every moving car is a green dot (owner, Session 11); police cars are still cars. Check that clicking police cars, crew medallions, envelopes and threats on the LA map still works for the owner, and that the green dots read well.
- [ ] **The open page follows the game** (v31): it redraws each new day only while the mouse rests (0.9 s; 1.5 s after the wheel; never while a button is held, text is selected or a hover card is open) and keeps folds and scroll. Check it feels calm while reading and dragging.
- [ ] **Long lists** (v31): sort, "Filter all N rows" and the chips work on every row; 150 shown at a time (Wall 150 faces, Organigram 60 oath cards). Check it reads well.
- [ ] **Trap-house space is enforced** (v31; *since v37 the limit is what the baggers bag*): without baggers Luis's house passes on 3 kg a week (about 4 starter crews); a bagging crew ($2,000) adds ~6 kg. Check the early game does not feel blocked.
- [ ] **Hub shipping** (v31): Underworld › Power › Affiliates › 🏙️ Other cities has a box per city (trucks from LA, AUTO). Check it is clear and the costs feel right.
- [ ] **World map on a real GPU:** in headless Chromium the world map paints slowly for ~1.5 s after switching to it (software drawing; the game's own work is 20 ms). Check on the owner's screens.

**2. Scale and speed (Session 11 measurements)**
- [x] v31: a day at year 20 (20,504 people, 3,614 named crew) 56 → 17 ms (worst 43); Crews 1.9 s → 85 ms, Street Lines 0.15 s → 25 ms, Fill 0.5 s → 60 ms, Recruit ~0.13 s (the slowest page left); maps at ×8 world 60 fps, LA 52–57 fps (a day still costs a frame or two at ×8). Profile again with `node tools/tests/prof31.js <save.json>` (a save from `DUMP=… node sim30.js`).
- [x] v31: the save is packed: 3.3 MB → 0.5 MB at year 20. The biggest parts are the case people (~1 MB plain) and the recruits (~0.7 MB) if it ever grows again.
- [x] **`clickall` Holdings error** — fixed (Session 20): the Projects button called a tab that does not exist.
- [x] **`v40.js` seed flakes** — fixed (Session 20): both checks no longer depend on the seed.
- [ ] **The balance autopilot** got a v25+ strategy (Session 20) but still stalls at ~4 buildings in 5 years. Its findings are balance questions for the owner: rival strike-backs (~50 a year once gangs hate us) take a third or more of the income; Deal Book lots (10–20 kg a month minimum) are too big for a small empire; no clean money before the first front ($270,000+). Decide those first, then make the bot grow.

**3. Numbers to judge after playing (all [PROPOSED])**
- [ ] **v52 (all [PROPOSED], `V52`):** 36 listings, 1–3 months on the market, 40% in LA; kept = staff wages + 0.12% of the price a month; rent = the owner's rent profit; sale 90%; cash share: own heat +1 per $200,000, a money case from $250,000; upgrades 0.8–4% of the price, 7–45 days; caps fed −3 / own −5 a month, meeting −10%, mission −8%, seizure −8%, loyalty +3, trust +2.
- [ ] **v51:** a wedding inside the bloodline Respect +1.
- [ ] **v50 (all [PROPOSED], `V50`):** Soldier at loyalty 50; a promotion +8 loyalty to that organisation, +30 XP; the ambitious passed over −4; the organisation leaks at average loyalty under 40 (3+ members; heat +2 on the 1st); offers 1 + La Cattedrale's name ÷ 30 (at most 3) open at once, 55% each candidate, lapse after 60 days; promise 180 days, kept +10, broken −20 and Bone 17's name −3, he walks below 35; gifts $5,000–$45,000, Underworld name +4–9, an introduction, XP +40–100; Bone 17's name ÷ 10 added to the talk-them-in chance; ambition from the seed (35% none … 3% burning) + Natural leader / Greedy / Vain, − Lazy / Loyal.
- [ ] **v49:** traits ease a boost by one skill point or rule it out (`TB49`); the tips quote the v44 numbers (clash −4, like +3, shared +2 a level).
- [ ] **v43b (all [PROPOSED], `V43B` / `PT43B`):** packages 🪙 $40 a day a person, $0.05/km · 🧳 $110, $0.09 · 🥂 $300, $0.30 · 💎 $900, $0.90 · 👑 $2,500 + private jet $22/km · 🏛️ $8,000 + $45/km; up to 4 / 6 / 10 / 14 / 20 / 30 people; name 1 / 2 / 3 / 5 / 8 / 12; concierge $0 → $100,000; place wealth ×0.55 / 0.75 / 1 / 1.45 / 2.1; join at 55 points, charm pull 3 a point over 5 (cap 30), couple +35; cancel 50% back; spouse angry 30 days (−8 trust, 50%, 25% if trust 90+); something happens 4% a risk point (cap 60%); stand-in +40 xp × (1 + days/7), name +2, trust +3; homes from the PROP22 rows × wealth, upkeep the row's average × wealth, sold at 70%.
- [ ] **v43 (all [PROPOSED], `V43`):** street spaces trap 2 / safe 2 / front 2 / HQ 2 / warehouse 1 / lab 1 / farm 2 / Florence house 2; extra spaces garage $15,000 (7 days), yard $40,000 (14), dock $120,000 (30), airstrip $250,000 (45), 4 extra of each; street: stolen 1.2% / searched 3% a week (heat +2); trips a month 30 ÷ round trip, at most 60; raw cargo loss 1% × heat ★; nights of level 5 / 6 last 2 / 3 days; 🥂 30 days on the map.
- [ ] **v41 (all [PROPOSED], `V41`):** local heat ×0.6 for every rank, federal heat 0 / 0.5 / 1% for ranks 1 / 2 / 3; secrets 85% of those who take money, 65% of the clean ones; blackmail 25% + 12 × material − 7 × rank + 4 per hacker (quiet word +5 with the smallest finding and half price; resign +10; inside man −10, needs 6, free, cases −5 a month, 6% a month it comes out); material −5% price a point (at most −40%); the ledger is material from 6 months (+1 per 6, at most 4); 70 professionals (day rate $200 × ★^1.7, success 30 + 10 × ★, heat pull 0–4, loyalty → talks in a bar (100 − loyalty) ÷ 8 %); searches 5–30 days, $1,500–15,000 base, material +1 to +7; frame base 62% − 7 × rank (+5 per hacker), product −5, paper trail +2 per forger ★, scandal +12 (resign), our cops' sting +15, +2 a material point; a word about the family $5,000, 30% + Fear ÷ 2 − 6 × rank + 3 × material, 120 days free, cases −15; take a relative $20,000 × rank, 60% − 6 × rank + Fear ÷ 4, up to 60 days, cases −25, federal heat +0.05 × rank a day.
- [ ] **v41b (all [PROPOSED], `V41B`):** frame ways: escort +6 (politicians +15, law +5), affair +6 (politicians +12), paper trail 0, money they never asked for 0 (law +6, politicians +4), gun 0 (law +8; Underworld name 150), drunk-driving stop +14 (law +10), tax audit +2, press leak 0 (material ×2), false witness −10; a professional +2% per ★ and 7 days of their rate. Introductions: nights 50%, dinner 20%, Mass 15%, Board Feast 30%, good job 10%, the 1st 35%; best ★ = 1 + name ÷ 120. Family search: a professional 7–14 days, $2,000 + rate × days, their % + 10; one of ours 14 days, $3,000, 25 + 6 × best skill. Family moves: threat $5,000 (35 + Fear ÷ 2 − 5 × rank), take $15,000 × rank (60 − 6 × rank + Fear ÷ 4, 60 days), kill $10,000 × rank (55 − 5 × rank + Fear ÷ 5); 30 days on guard after each.
- [ ] **v42 (all [PROPOSED], `V42`):** material: fitting ×1.5, other ×0.5, +4% a point on witnesses and family threats; dig $2,500 (+ the professional's rate × 12), 5–16 days. Lawyers: retainer $1,500 × ★^1.8, bonus 3 × retainer, −(0.04 + 0.03 × ★)/day (×1.5 in speciality), dig 2% × ★ a day, suppress 20 + 8 × ★ % (+15 connection on payroll), delay 50 + 8 × ★ %, jury 8% × ★ hung, plea $40,000 × (step + 1)², cases at once 1 + ★ ÷ 2. Court needs 30 + 10 × step. Find the links $5,000 × (step + 1); lose evidence $10,000 × (step + 1), 60%; frame a rival $20,000 × (step + 1), 40 + Fear ÷ 4 − 5 × step; a man who confesses $50,000 × (step + 1), 75 − 5 × step. Raids 0.4% a day × step (+0.4% in a crackdown), 5–13 days' warning; losses: the house's product, 3% of dirty cash (5% at HQ / fronts, at most $2M), 40% arrest chance per crew member (2 at most). Taps 1% a day × (1 − 0.3 × anti-bug), +0.12/day, a recording every 20 days; sweep $8,000 + 2 days' rate, 60 + 8 × ★ %; anti-bug $25,000 / $60,000 / $150,000. Rats: trade partners 4% a month. Merge as in DESIGN §29. Buy back 60%.
- [ ] **v40:** ★ level starts at 2; XP to level 3 / 4 / 5 = 150 / 400 / 900 (seats +10 a month each up to 3, best earner +15, missions as before, tasks +30 done / +10 failed, Train $10,000 = +80, Bonus +20, a promotion YES +25); a level adds +1 to the three best skills a level above 2; boost slots = level − 1. Skills in systems: mission risk (team averages, ±12; a medic 7+ −3), heist roles (half the skill), street sales (hustler talk ±1.5% a point from 5, lieutenant intimidation ±1%), laundering (hacking +3% a point above 5 at the fronts he owns or heads), labs (chemistry +2% a point above 5), haggling (Luis's negotiation ±1.5% a point). Boosts: +10% street output, −20% cash-run risk, −5 / −8 / −10 risk on missions, +1 heist role, +15% laundering, +10% lab output, +5% haggling, loyalty floor 60. Tasks: up to 6 new a month (30% per seated person), 2 promotion wants (six months in a seat or the best earner, 60%, again after 120 days); chance 50% + 7 a skill point from 5 + 5 a level; asks expire after 30 days (−2 / −4). Social: Bonus max($5,000, title pay), Donate $10,000, Help his family $3,000, Train $10,000. [PROPOSED]
- [ ] **v39:** a rival crew: level 1–3 by its gang's strength in the district (5 / 7), sells 1.5 kg a week a level; price $12,000 × level × (1 + tier ÷ 5); buy chance 40 + relation ÷ 2 + Underworld ÷ 40 − 5 × level; lean needs street power at half theirs or Fear 25; a no = 30 days. Affiliate sets: 4 men a set, $1,000 a set a month; a war: +4 score a set a week (max 16), 25% a week to lose a man, win +6 / loss −4 loyalty; a hit: a set counts as one in the team, −4 risk a set (max −16), failure: 35% to lose 1–2 men, −4 loyalty. Independents' suppliers: Bloods, Latin Kings, Vineland Boys, Warlocks → Sinaloa; Crips, Gangster Disciples → CJNG; King Kobras → Triads. Drop-off road: same city 1 day, same state 2, US 4, abroad 12; 3% of loads of 4+ days lost.
- [ ] **v38:** costs = building price × weight (0.08–0.25) × 1 / 2 / 3.5; 7 / 14 / 30 days (weight under 0.15: 60%); two jobs at a time; grade ★ 1 / ★★ 8 / ★★★ 20 levels; Hidden walls +25% stock a level, Back rooms +1 room, Scales +20% bagging, Cash hide 25% kept, Fortified −15% run risk, Quiet house −4 heat a level; caps in `CAP38`.
- [ ] **v37:** hidden stock 30 / 50 / 80 kg (safe houses 60%, ⬆ Hidden walls +25% a level); rooms 1 / 1 / 2 (⬆ Back rooms +1 a level); a bagger 1.5 kg a week × skill; hustlers alone 3 kg (safe house 1.5); $500 a hand, $800 a month; ranks −10% / −5% / +5% from 3 crews; cash-run drivers × 1.15 … × 0.6 by driving, no driver once a week × 1.5.
- [ ] **v36:** offers ~1 every 3 days (8 at the start), 90 days, buy price 78–98% of the wholesale tier, sell 95–115%; minimum 4–20 kg (buy) / 2–12 kg (sell), scale ×1.5–3.3; haggle 45% base, +5% per clean month (max +20%), +10% full scale, −6% a round, 5% a round; loyalty −$2,000 / kg after 3 months, bulk −3%; transport $800 / kg outside California; two misses end an order (−10), cancel −3; Luis's draw 0 / 5 / 10 / 20%.
- [ ] **v35:** notary $25,000, Head of Board $25,000 once, Board Feast $1,500 a guest (+2 / +4 trust, Legal +2), leader +5% (labs +2% per science point), heat −1 for HQ / warehouse leaders, security 12% per tier above the minimum, the 10 / 5 split replacing the flat seat salaries.
- [ ] **v34:** tribute $5,000 × tier (+6, protector +2), protector −4 per hit, arrears owed × 1.5 + $100,000, half renta $250,000, blackmail 58% − 6 × rank (a quarter of the price, 4% a month exposure), frame 62% − 7 × rank, promotion 60%, head counts on the rungs outside LA.
- [ ] **v33:** level boundaries ($2,000 / 15,000 / 75,000 / 400,000 / 2M), name per night by level (0–1 … 15–30), 40 a month per side, open party +50%, shared night +5% (max +15%), Mass Legal +1, asks +3 / +1 / −2 over 35 days.
- [ ] **v32:** contact actions (talk weekly +1–3, dinner $500 +4, favour at trust 70 −3, talk them in 5–90% with −4 on a no); storyline help $2,000 × chapter, +15 progress (max +60), trust +3, finished +8.
- [ ] **v31:** hub trucks 900 km a day, $60 a kg, 3% loss, AUTO to 3 weeks (LA keeps 2), 30 days' grace for old saves; quiet autosave every 30 s.
- [ ] **v30 affiliates:** prices (20,000 × strength, hubs 30,000), chances, 0.08 kg a man a week, our 55% cut, 30% of the gang per flip / four sets, growth to twice the size, loyalty (+3 supplied, −6 starved, −3 while their gang is in a coalition against us; a starved set leaves after about five months).
- [ ] **v29:** CEO $25,000 / Padrone $15,000 (15 properties); trap-house space 4.5 / 6 / 7.5 kg a week, safe house 3, seats of 1.5 kg; warehouses 500 / 2,000 / 10,000 kg; auto-route; the 46 conquest cities and their cartels; the price pins. TBA to fill: districts of cities outside Los Angeles, estates outside Los Angeles, Farm Atlas places without buildable land.
- [ ] **v28:** which filters each map level opens with (world = Empire + Logistics, LA = Empire + Street Crews, others = Empire); layer colours; whether "idle" buildings are too noisy in Problems.
- [ ] **v27:** goals (168 steps, + 11 from v30) and rewards; robbery tiers by Underworld name (25 … 900) and loot; contract odds and frequency (the 2nd, up to 3); temptations once a month; seizure glow 60 days.

**4. Older open points (kept from earlier handovers)**

- **Audit (Session 9):** ✔ Bribes & Law fixed in v30 (0.5 → 0.08 s; the hacker discount was O(n²)); ✔ Warehouses / Recruit fixed by lazy menus and 150-row tables (v30); the Upgrades page is gone (v29: a button on every box). ✔ Temptations are gated by stage since v27. Still open: The autopilot still stalls at a few buildings (it overuses fall guys: 475 in 12 years; the bank overdraws without interest) — needs a v25-era strategy before the next balance pass. the v24–v26 systems still have no story beat of their own (v27 envelopes cover some).

- **v26 to judge after playing (all [PROPOSED]):** the merged tabs (which sections belong together); the resting heat (projects 55–62, others ≤ 45 / ≤ 35); police cars from 60 (two from 80); route prices and odds; the first-Sunday dinner tile; the conquest steps per city.

- **v25 to judge after playing (all [PROPOSED]):** the debt ladder pace (a step a week, +10% a week); who starts warm (Adri's Italians 28, Dominicans 22, F13 18, White Fence 10, 18th Street 6) and how cold strangers are; when known gangs start buying (Underworld 150 / 300); order prices; armament prices, protection and heat; the corner test (5% + control ÷ 10 a week); lab purity factors (×0.8–1.3); atlas prices and odds; press payroll prices; the reminder threshold (40 pre-made left).

- **v23 to judge after playing (all [PROPOSED]):** first-contact cost, days and chance; reputation speed (1% of the gap a month, max ±8, event points max +25 a month with diminishing returns); old-age death rates (real life tables) and rival attacks on relatives (0.4% a month per gang at −60 or worse); the night quarter of each month.
- **v24 to judge after playing (all [PROPOSED]):** corners per district and the rival share; the crew split (hustler 12%, dealers 6% each, lookout 4%, driver 5% of the gross inside the doc's 45%), lieutenant 5% / commander 3%; crew levels (8 / 26 weeks, +15% / +30%); deal sizes by name (10 / 25 / 100 / 300 kg) and trust; cartel −20% and bulk; middlemen +15%; pickup risk; 10% a week on overdue debt; loans (8 / 12 / 15% a year; Legal −300 / 150 / 400; earmarked within four months); gang loans 10% a month.
- **Next (owner):** go over the tabs one by one, starting with a finished city (Los Angeles): tweak and optimise it. *(Session 20: a first pass by script is done — every page fast and clean, the map corner fixed; what the owner sees and wants changed is next.)*

- [ ] **Moved from `HANDOVER.md` (Session 71, part 4), still open:** To judge after playing (v125 [PROPOSED]): how many people come and go a month (`V125.ncLA`, `ncCity`, `outMo`), what a meeting costs (`V125.meet` $2,000, `meetHi` $6,000), how often a friend introduces someone (`V125.intro` 35%), how fast the parish grows (`V125.birth`, `wed`, `famMax`). To judge after playing (v118b [PROPOSED]): how often the rivals hit (`V118BB.hits` 6 a month), how fast a loose outfit fills a seat (`V118B.delay`), what FIND OUT costs (`V118B.find`).


## Moved from the handover with v276

- [ ] **v268:** start a new game: is $85,000 for the row house right, and is a trade-in at 90 % fair? Is the start without a trap house too slow (rent $1,400 a month, two months down)?
- [ ] **v264:** every number of `V264` is [PROPOSED]. Play half a year with thirty people below the line: does somebody find out too often (10 to 25 % a month)? Is a street witness (weight 9, two more a rung) worth silencing? Do too few files reach Luis now?
- [ ] **v263:** every number of `V263` is [PROPOSED]. Do ten raids: is the card after the job worth the click, do too many of ours come home hurt? Let one lieutenant handle a month of small attacks: does he settle it too soon or too late? Follow one of their cases to the verdict.

## Moved from the handover with v275

- [ ] **v266:** every number of `V266` is [PROPOSED]. Open ten pages and five pop-ups: is anything still too small, or did something you need disappear?
- [ ] **v265:** every number of `V265` is [PROPOSED]. Send three men on two killings and one on a third: is it worth it to share the blood? Hold one of them twice: does the price feel right? Do talkers show a body too often (every second one who knows of one)?

## Moved from HANDOVER.md in Session 81

- [ ] **The 500 of Los Angeles (v135):** open Family & Crew › Recruiting › ⛲ By Job with WHERE = Los Angeles, and Professionals / Specialists / Lawyers. **My split, say if you want it otherwise [PROPOSED]:** 330 normal jobs · 110 for The Well (five a seat, they want in for certain) · 60 experts (30 professionals, 14 specialists, 16 lawyers); Los Angeles' names 42 % Latino, 24 % white, 14 % Asian, 9 % Black, 6 % Armenian / Slavic, 5 % Italian.
- [ ] **Depth (v134):** open Family & Crew › Bone 17 › 🧰 The Bench, seat a medic, a demolition man, a locksmith and a tech, then plan a heist or a raid and read the risk list (the row of your own man). **My calls, say if you want them otherwise [PROPOSED]:** one of each for the whole house, on one page (the plan said "a medic in a clinic or an HQ"); the medic 5 % a point, the others 1.5 risk a point above 3 (tech 1), at most 10; a past job from 26 years on for about three in ten, its skills one or two under; the years steps (2 / 10 / 20 years); +1 fit a year in the same seat; the list of the 55 jobs and the 100 past jobs. Since v135 every one of the 55 jobs has people.
- [ ] **The Well reads the world (v133):** open Family & Crew › Recruiting › ⛲ By Job — 18 jobs with how many stand there and the floor; pick a job and read its people (the line under the name says why each fits), then open any seat › ⛲ The Well. **My calls, say if you want them otherwise [PROPOSED]:** about one in eight people with a fitting normal job wants in (12 %), ages 18–55, each for three seats; where too few want a job the next most willing are asked until the floor stands; the page's name "By Job"; the picker shows the 20 best (🔄 for a new face).
- [ ] **Los Angeles is thin (v133, measured):** only about 190 ordinary adults of Los Angeles fit a seat, so a seat there reads "50 stand here: 12 in Los Angeles, 38 from other cities". The others come free from inside the country and by ✈️ from abroad. **I recommend** Session 75 puts its people in Los Angeles first.
- [ ] **What you see is what you get (v133):** a recruit's skills in The Well are now his skills after hiring — his card's four numbers, his source's signature (chemists Chemistry 8, hackers Hacking 8, veterans Shooting 7 and Medicine or Explosives 6, smugglers Driving 7; the other sources' in `docs/PEOPLE.md` › 9) and what his job taught him. In an old save the recruits waiting in The Well get their seats re-read once (the three they fit best). **My call:** someone of the world who stands in The Well may also be seated straight from Everyone for the seat he stands for — he wants in; officials, specialists, professionals and lawyers stay refused.

## Moved from HANDOVER.md in Session 82

- [ ] **The split and the first deals (v137):** open Finances › The Plug › Deal Book — a telegram card (− and +, the split) and an offer's sheet (move the kilo bar). **My calls, say if you want them otherwise [PROPOSED]:** a telegram names a lot between 1 and 10 kg and you change it with − and + (ten kilos of cocaine up front is out of a beginner's reach); one kilo of a first lot is handed over on trust while no other buy is open (else a new player buys nothing before the first payday); Vic comes back 21 days after a polite no; Street Talk once in 30 days at most; an opportunity is announced from one hired hand on. **To decide, the split shows it:** under La Eme's renta methamphetamine and crack leave next to nothing a kilo (+$600 / +$1,200 at list price, a loss at a dearer price); the street pays for the cut the crew sells, not for the purity you buy (the stash keeps no purity); a supplier's price climbs up to +60 % when debts are paid late.

## Moved from HANDOVER.md in Session 88

- [x] ~~**Merge v152 to v156**~~ — done in Session 89 on the owner's word (the whole battery three times, two repairs in place; the session note "Session 89, sixth part"); the next versions stand on the work branch again until he says so.
- [ ] **Tests on the real clock miss beside a full battery (tests, not the game; Session 89):** `v108` (the whisper's "standing still"), a section tile's click in `clicks98`, and — on a slow machine — `v89`'s day (18–27 ms alone here, limit 30) pass alone and can fail twice when two heights run side by side. Run the two heights one after the other, or give those tests a clock of their own. **Session 109:** `clicks98` no longer misses — its three causes are found and fixed (the session note "Session 109" › The click test).
- [x] ~~**Merge v145 to v151**~~ — done in Session 88 on the owner's word (the whole battery first; the session note "Session 88, fifth part"); the next versions stand on the work branch again until he says so.
- [x] ~~**Merge v137 to v144**~~ — done in Session 84 on the owner's word; the next versions stand on the work branch again until he says so.
- [x] ~~**Eleven old tests fail on `main` too**~~ — done in v133b (Session 73, part 2): all eleven pass; ten were out of date, two real faults were found and fixed (the Kingpins list cut off; a full trap house that said nothing on the crew's line).
- [x] ~~**The people plan — my three readings**~~ — answered (Session 72): only 100 more normal jobs in all; "older jobs" = past jobs; no fixed 100 — the experts' lists join golden rule 27 and the normal jobs stay the bulk.

## Found in Session 90 (the battery before the merge of v157)
- [ ] **Three old flaws of the tests, seen on v156's file as on v157's (not the game's speed work):** `v133` › "the job is remembered on the hire and what it taught stays" misses about 1 run in 4 (a mechanic: Liam M. Murphy, Kenny Lim — on both files); `v108` › "standing still: the Path's next step" misses 1 run in 2 at 1294 **even alone** (2 runs on each file — so not only beside a battery, as Session 89 thought); `text119` missed once at 1294 and passed again (the seed of that run was not kept, as in Session 89). Each wants a session of its own: find the seed or the clock that makes it miss, then fix the game or the test.


## Moved from HANDOVER.md in Session 106

- [ ] **Italy (v152, v153):** open Europe › Italy › a province › OPEN THE CITY MAP (seven cities). **My calls [PROPOSED]:** each district's wealth, tags and focus; which outfit holds which district; the sisters (Reggio Calabria ↔ Milan, Palermo ↔ New York City, Avellino, Pescara and Florence ↔ Naples, Bari ↔ Tirana, Genoa ↔ Milan); the roads; the family ties. **Yours to overrule:** Bari is poster A (Santo Spirito in the corner). **Said plainly:** streets from open map data, given to the nearest district centre — weakest in Pescara (small quarters, some not official names: the centres are my estimate; Rancitelli is read as San Donato, the airport stands in Fontanelle), in Catona, Vito, Eremo, Gallina and in Avellino's Quattrograna Est, Valle and Bellizzi Irpino. Palermo's city page reads heat and prices from its districts now, the step Bogotá took. **Seen, not changed:** a link that jumps straight to a country from another continent leaves the old continent in the breadcrumb until the map is clicked.
- [ ] **Al Ain, Taunggyi, Cairns, Mount Hagen (v156):** open Asia › United Arab Emirates or Myanmar, Oceania › Australia or Papua New Guinea › the province › OPEN THE CITY MAP. **My calls [PROPOSED]:** wealth, tags and focus a district; the outfits' districts; the sisters (Al Ain ↔ Dubai, Taunggyi ↔ Bangkok, Cairns ↔ Sydney, Mount Hagen ↔ Melbourne); the roads; the family ties. **Said plainly:** Taunggyi (44 of 120) and Mount Hagen (29 of 80) list real named places where the open map has no street, and Taunggyi's streets were given to a ward by the poster's layout; Mount Hagen's outer outlines (Dobel, Ogelbeng, Baisu) were closed by hand; more in the session note (part five).
- [ ] **Manila, Davao, Ipoh (v155):** open Asia › Philippines or Malaysia › the province › OPEN THE CITY MAP. **My calls [PROPOSED]:** wealth, tags and focus a district; the outfits' districts; the sisters (Manila ↔ Hong Kong, Davao ↔ Osaka, Ipoh ↔ Guangzhou); the roads; the family ties. **Said plainly:** Manila's poster has no field and no airport — the Farm Atlas builds Luzon's plantation in **Santa Mesa**, a compromise; the block without a label north of Santa Cruz was read as Santa Cruz.
- [ ] **Tirana, Tangier, Bissau (v154):** open Europe › Albania, Africa › Morocco or Guinea-Bissau › the province › OPEN THE CITY MAP. **My calls [PROPOSED]:** wealth, tags and focus a district; the outfits' districts; the sisters (Tangier ↔ Amsterdam, Bissau ↔ São Paulo; Tirana keeps Bari); the roads (Bissau: Casablanca and Lagos, the nearest cities of the Map); the family ties. **Said plainly:** Bissau is the weakest city — the open map names only 50 streets there, so most districts list real named places of the quarter after their few real streets; the posters set some quarters apart from the real city (Tangier's Iberia and California, Bissau's Quelelé) and the names follow the real quarter; Tirana has no airport district.
- [ ] **The painted cities abroad (v148–v151):** open the country on the world map › the province › OPEN THE CITY MAP (or the city page › ON THE MAP). **My calls [PROPOSED]:** open with the continent (no first-contact talks); the conquest step "A house of your own" counts any building of ours; **only La Cattedrale builds there — decided by the owner (Session 88): Bone 17 is not needed abroad**; each district's wealth, tags and focus; which outfit holds which district. **v151 renamed the street people and relatives v148–v150 had added; nobody older changed (eight seeds).** **Said plainly:** streets from OpenStreetMap data for Culiacán and the six of v150 / v151; in the other three (v148, v149) the district of a street was not checked.
- [ ] **The clarity pass (v133b):** open Underworld › Meeting Rooms › Kingpins (all 97, names readable), Operations › The Flow › Prices, and hover any text that ends in "…". **My calls [PROPOSED]:** a list column 170 px, at most 6 columns; the Path step's new words. **Not checked by the sweep:** popups and files, the map's zoom levels and the map window, late-game pages, the tone of the texts — say if you want a second pass over those.
- [ ] **The job makes the skills (v132):** open a person with a normal job (BY JOB › 👷 Everyday work, or any nurse, mechanic, lawyer) — the skill bars now follow the job. The values a job gives (`JOBSK132`, the list in `docs/PEOPLE.md` › 9) are [PROPOSED]: say which job should give something else. **My calls:** a job only raises a skill, never lowers one; the crew, the family, recruits of The Well and hand-written people (Sal, Adri's circle) keep their own numbers; a chef, a baker, a forger, a curator and a dispatcher give no skill.
- [ ] **A hired hand can carry a prisoner's name (seen in v132, as old as v99):** `hand24` does not know the names of the men in prison (`G.v99.pz`), so about one game in twelve hires a second "Johan Paulino"; a breakout then leaves the freed man idle instead of lying low. Not fixed: a fix changes who is drawn (golden rule 25 — it needs the old-game comparison); the test `v99.js` steps around it.
- [ ] **Lag in a very large game (v157, Session 90):** a heavy day 101 → 47 ms, the 1st 1,755 → 755 ms. **Left as it is, said plainly:** the Registry is still made again every day and after newcomers on the 1st (about 10 ms a day, 40–75 ms a time on the 1st) — making it last longer could change who is drawn (golden rule 25); the first day after loading a heavy save takes about 0.6 s (the Registry and the world fill). `bfOwn39b` of Session 79 no longer shows in the profile. **Seen, not changed:** the 139 pages together take 15.9 s in `lag97`'s game (v116: 9.0 s) and ×1 runs at about 32 fps there — a page pass is its own session. **`v93.js`** still misses about 1 run in 26 (the check after PAY).
- [ ] **The playtester (`tools/tests/pace.js`):** it plays the Path with one hand a step and reports what holds it back; what it measured stands in the session note "Session 77". Next hands when the owner wants it to go on: the steps of chapter 2 (a front business, laundering, control of a district, a cop on the payroll).

## Moved from HANDOVER.md in Session 106 (second part)

- [ ] **A big game (Session 101, v171):** the crash was the test (a year without a pause) — `sim30` now pauses; `mem171` (sim30's 20 years with the pause and the memory measured) ran all 20 years without an error (103 minutes): 17,600 people, 3,600 crew, 521 buildings at year 20; the JS heap after a collection 30 MB at the start, 79 MB in year 10, 98 MB in year 20; the process stayed at 730–900 MB around year 11, where it used to pass 4 GB and die; a day 357 ms in year 10 (v170's run: 621 ms), 517 ms in year 20; every save worked (packed 1.3 MB in year 10, 2.0 MB in year 20). Still heavy at year 20: a save takes up to 2.9 s, the worst day (a 1st) 3.1 s, the world map 10 fps, and the saved state is 11.1 MB — 6.9 MB of it case files (the open cases that never end); the story previews' copies kept alive stay at 7–10 MB **Decide:** an open case grows without end (one holds 1,828 pieces of evidence and 1,485 people at year 9) — cap or split a file? **Open:** a loaded game does not repeat itself exactly (`docs/OPEN_POINTS.md`); the Registry rebuilt daily; the 1st still about 2 s at year 9.

## Moved from HANDOVER.md in Session 108

- [ ] **The cartels (v139):** grow past ten kilos a month from an independent supplier, or set `G.v139.kg["Los Angeles"]={c:60,q:0}` in the console, and open Underworld › Streets › Street War. **My calls, say if you want them otherwise [PROPOSED]:** the steps at 10 · 25 · 50 · 100 · 200 · 400 kg a month; the plaza fee $1,200 a kilo-month; the squeeze +25 % for 30 days; they ask him after 2 days; what he knows by rank (2 · 3 · 4 · 5 places) and the chance he gives it away (85 % less half his loyalty); the ransom $25,000 / $60,000; Queen's Night phases at 0.5 · 5 · 25 · 100 kg sold in a city; word travels inside a state (not "one road away"). **Not built:** the cartel asking for the recipe, a cook as a target, gang moves in a city without districts. HIT THEM FIRST is not tested by a real mission. **v138's calls still to confirm:** the four thresholds, the price (3 %), 30 days of quiet, a move every 7–14 days, the found chances.

## Moved from HANDOVER.md in Session 109

- [ ] **Governments (v162, Session 92):** open a country on the world map (the panel's ▼) or Who's Who › Officials › 🏛️ Governments, click a meter. **My calls [PROPOSED]:** the blocs and their members, the titles, the weights of the meter (`docs/DECISIONS.md`, Session 92).

## Moved from `HANDOVER.md` in Session 112

- [ ] **Governments bite (v163, Session 93):** open a government's popup (Officials › 🏛️ Governments) › ⚖️ What it does to you; the month's world line stands at the top of that box. **My calls [PROPOSED]:** every number of `V163` and the election years (`docs/DECISIONS.md`, Session 93) — the plan left them to the owner.
- [ ] **Start here, the charge picker, the money check (v158–v160, Session 90):** open Missions (it opens on 🧭 Start here) and The Circle › The Council › BRING A CHARGE AGAINST…. **My calls [PROPOSED]:** fifteen cards; 24 names a rank before ＋ more; an associate stands under Bone 17. **Merged without the battery** (the owner's word): only the touched tests and `smoke` ran — run `BOTH=1 node run.js full` once before the next big merge.
- **Solved in Session 113** (the world's seat changes are off in this test, the chance is held for the search, the frame and the threat, the map window is waited for; see the session note). ~~`v41.js` fails by seed about one run in ten~~ *Was:* **(seen in Session 112, also on `main`):** three checks — "the Bribe Ledger: first month and every month", "a search runs, resolves … findings stack", "a word about the family works". Each passes alone on a rerun. The fourth (the Professionals list out of order) was a real bug and is fixed in v188. To do: make the three checks independent of the seed.

## The colourings (v176) — moved from the handover at v205

- [ ] **The colourings (v176, Session 106):** open the map, the panel's 🗺️ FILTERS › 👑 Empire or 💊 Street Crews › 🎨 Colour the map; zoom out and in. **My calls [PROPOSED]:** the tint 0.14 → 0.6; presence = half ground, half market, 0 % with nothing (the owner's rule; the halves are my call); Bone 17's ground = its control share, its market = its crews' kilos; La Cattedrale's ground = its buildings against the district's room, its market = every kilo of ours there, a large deal spread over the client's districts by the client's hold; upwards by people (an open city = 8 districts); kilos = the larger of last month and this month so far; markets outside the 22 hub cities are Los Angeles's by size (designer drugs at half); above a city only areas with something of ours carry a number. **Said plainly:** Bone 17's overlay is empty abroad until v177; a low share is a faint tint on the coloured Los Angeles poster (the number carries it); Bone 17's ground stays small against the gangs (three houses in South Los Angeles are about 3 %); on the United States map California's number stands behind the open panel. **Decide for v177:** when may a Bone 17 chapter open abroad? (my default: once La Cattedrale has a building in that city).

## Real consequences; the rest of the game — ideas given at the end of Session 115 (2026-12-22), not built

The owner asked how to make consequences real ("A feud never costs you a corner, a crew or a man") and how to move the rest of the game ("All of this sits on the street arm"). He takes the lists into a new chat; nothing is chosen yet.

**Real consequences**
- [x] 1. A feud escalates in steps: a beating (a man hurt, off the corner), a shooting (a man can die), a crew war (both crews stop selling); each step raises the district's heat. *(recommended first)*
- [x] 2. The table's rulings take something: the corner goes to the other crew, the hustler is demoted, the crew is broken up, the landlord or guard is replaced, exile to another city. *(recommended first)*
- [x] 3. A wrong ruling has a victim: the man punished wrongly may talk to the police, walk to a rival with his customers, or come for his accuser.
- [x] 4. A jealous dealer who walks takes customers with him and may work for a rival in the district.
- [x] 5. Favouritism splits a city: the other crews stop cooperating; their lieutenant asks to be moved.
- [x] 6. A failing leader costs money: his crews sell less and skim more; ignored, the best crew leaves his district.
- [x] 7. Loyalty has a floor that breaks: below it a crew member skims, informs or deserts.

**The rest of the game**
- [x] La Cattedrale 1. The table hears more: disputes between capos, a made man accused of skimming, a Holdings manager caught stealing. *(recommended)*
- [x] La Cattedrale 2. Underboss and consigliere gain a record: was their advice at the table right?
- [x] La Cattedrale 3. A name in Bone 17 makes a hustler a candidate for made man.
- [x] ~~Holdings 4. A gold or platinum hustler can be given a front job in a branch.~~ **Dropped by the owner (Session 116):** it links Bone 17 to the Holdings for the police, and he earns too much to manage a branch.
- [x] Holdings 5. A league for the branch managers, by profit.
- [x] Holdings 6. ~~Gifts are bought through our own dealerships and jewellers.~~ **Changed by the owner (Session 116):** we have none — a gift is paid with dirty money (more risk with the police) or clean money (less risk).
- [x] Law 7. A beating, a shooting, a crew war and a man who turned leave a trail for the detectives (`trail140`). *(recommended)*
- [x] Law 8. Everyone who sat at a sit-down knows the ruling; arrested later, he can trade it.
- [x] Law 9. A district with no open incident draws less police attention.
- [x] Rivals 10. Rivals feed on our feuds: a better deal for the losing crew, a tip about the winning one, a move on a corner while two crews fight. *(recommended)*
- [x] Rivals 11. Rivals have their own league: a rival gang can have a star crew.
- [x] Rivals 12. A derby across the line in a contested district; the winner takes the corner.

**Session 116:** the ticked ones are built (v223, v224); v225 added the demands and the leaders' quarrels (the owner's idea). Run 2 can use the same deal screen (`deal225`) for capos and branch managers. v227: capo against capo is built; run 2's La Cattedrale 1 keeps the made man who skims and the manager who steals (a `breach227` kind each). Run 2: La Cattedrale 1–3, Holdings 5–6, Rivals 11–12; La Cattedrale 1 goes to ⛪ the table (very important), never to a meeting.

**Run 2 is built (Session 116): v232, v233, v234.** Open: every number of `V232`–`V234` is [PROPOSED] and none was played; in one seed in many a job-seeker abroad who was never met can change his name when a month has run and the game is loaded again (found by `v128.js`, seed GG-mxz6pvw9; the same on `main`).

**Recommended order (Session 115):** consequences 1 + 2 → law 7 + rivals 10 → La Cattedrale 1 + Holdings 4. Before the third: play a year; every number of `V212`–`V222` is [PROPOSED] and none was played.

## Respect points: the idea list (Session 116; ✅ all thirty built in v228, the departments in v229)

**The owner:** "some kind of don's respect pint system that he gatherst automatically by being in command of the cartel/bone 17 but also points for disputes in the holdings and branches so both can be used to settle disputes (points can also be gathered other ways so i need you to make like an idea list".

**Proposal:** two purses, 🎩 Respect (Bone 17, La Cattedrale) and ⚖️ Influence (the Holdings); the don's word (v227) stays the chance that they obey, the points are what he spends. `G.rep.respect` already exists as an old counter: do not reuse its name in code.
**By command:** 1 every month in the chair · 2 per city and district held · 3 per capo, commander, Crown · 4 per branch in profit · 5 per board seat and co-founder · 6 bonus for a quiet month.
**By deeds:** 7 a clean peace · 8 a kept promise · 9 a caught lie · 10 funerals, hospital bills, families of the jailed · 11 gifts, weddings, christenings · 12 a champion crew · 13 a won war · 14 the foundation · 15 a case that collapses · 16 a man who keeps silent in prison · 17 jobs for people of the block · 18 a birthday, an anniversary in service.
**Lost:** 19 a broken promise, a wrong judgement, a snitch, a lost district, unpaid wages, months without a table.
**Spent:** 20 lift one bar (+10) · 21 waive one demand · 22 raise the chance he obeys · 23 cancel a grudge · 24 buy time · 25 make a lie come out · 26 save a man from exile or death · 27 take a case off the table · 28 settle a Holdings quarrel (two managers, a budget, a board seat, a client) · 29 in the other world a point counts half · 30 a ceiling, and a tenth fades each year.

## v209–v219 (moved from the handover with v229)

- [ ] **v219:** every number of `V219` is [PROPOSED].
- [ ] **v218:** every number of `V218` is [PROPOSED]; a promised own crew is founded by hand in the game's dialog.
- [ ] **v217:** every number of `V217` is [PROPOSED].
- [ ] **v216:** every number of `V216` is [PROPOSED]. A leader has no wallet of his own: what he earns through medal crews is paid by the house and shows as loyalty.
- [ ] **v215:** every number of `V215` is [PROPOSED].
- [ ] **v214:** every number of `V214` is [PROPOSED]. No invented flavour text on a size or a pay button (the owner's word).
- [ ] **v213:** every number of `V213` is [PROPOSED]. The six ideas for the leaders were built as v216.
- [ ] **v212:** every number of `V212` is [PROPOSED] (the premium 25/15/10/5 % with the hustler twice, the experience, the loyalty up to +15, the year bonus 5/3/2/1 %, two crews for a league). The champions' group pictures are to paint (the file names stand on the cards and in ⬇ PICTURE PROMPTS).
- [ ] **v211:** `V211.wall` (20) is [PROPOSED]. **Not done:** a legend on Muscle and Experts (no skill icons there — what should it explain?); By Job's legend has no room at height 1294.
- [ ] **v210 / the look-over (Session 115):** look at a large game — the Bone 17 Tree, the Wall, Recruit, Capos, Commanders, The Flow, the Stock Market. The numbers in `V210` are [PROPOSED]. **Not built:** the family tree on one view (it would undo v104's readable zoom — the owner's call), the plain frame of two story popups. **Still open from `docs/AUDIT_SESSION_115.md`:** section 2, the 17 things that repeat (my proposal: the four shared pieces as a version of their own) and the owner's calls listed there. **Not run:** the full battery at both heights (about three hours) — it comes before a merge.
- [ ] **v209:** set an age on ⛪ THE SEAT (Family & Crew › Organigram), give the seat by word, and in a test game let Luis die with and without a grown son. The numbers in `V209` are [PROPOSED]. **My calls:** every council member has the same chance; the Underboss, then the longest capo, is regent without a Consigliere; with no council the best made man sits; no gift by hand during the regency; the same rule for every later head; a son under 18 does not count. **Left:** about 330 lines still say "Luis" for the player (page titles, his own account, `chairs107`, "the man at the top").

## v176–v179 (moved from the handover with v229)

- [ ] **Living buildings (v179, Session 108):** zoom into a district with a few buildings; switch them off in 🏭 Operations. **My calls [PROPOSED]:** the four states and their looks, 🎀 3 days, 📦 2 days; a moment's click opens the file and pays nothing. The marks are as small as the pins on the whole-city view.
- [ ] **Need bubbles (v178, Session 107):** open the map with a few buildings; click a bubble; switch them off in ⚠️ Problems. **My calls [PROPOSED]:** on by default, 26 px, a list for more needs, a bundle lists and does not drill down. A bubble can stand up to 2.5 seconds after its need is met (the needs' cache). **`clicks98` solved (Session 109):** three causes, see the session note.
- [ ] **Bone 17's chapters (v177, Session 106):** put a La Cattedrale building in a painted city abroad (Bogotá), then buy a trap house there and start a line on it. **My calls:** the gate (one La Cattedrale building in the city), no chapter in a city without districts, corners abroad sell from the continent's buildings at the line's own price. **The battery ran (Session 109):** `BOTH=1 node run.js full` passed at both heights for v173–v180 (the session note); v176–v180 merged into `main` on the owner's word (Session 109).
- [ ] **The colourings (v176):** look at 🗺️ FILTERS › 🎨 Colour the map; the numbers are [PROPOSED] — the whole point: `docs/OPEN_POINTS.md` › "The colourings".

## Moved from the handover with the merge of Session 116

- [ ] **v231:** every number of `V231` is [PROPOSED] (divorce, a year of waiting, death at 72–95, 78 for officials and professionals).
- [ ] **v230:** every number of `V230` is [PROPOSED] (18 decides; $20,000 and four years; from 66 a head may go). Professionals, lawyers and specialists age but never stop (their names feed later name lists: rule 25).
- [ ] **v229:** every number of `V229` is [PROPOSED] (prices, gains, 12 in 100 found out, a favour every 180 days, trust fades 1 a month). Not played for a year: with many cities the influence may come in too fast (the purse stops at 150).
- [ ] **v228:** every number of `V228` is [PROPOSED] (150 a purse, a tenth a year, 6 a bar, 8 obeys, 18 to spare a man; a Holdings quarrel 25 in 100 a month).
- [ ] **v227:** every number of `V227` is [PROPOSED] (a story is a lie 25 in 100, a broken promise -15, a let-go breach -12, fines $50,000 / $150,000, promises $40,000 / $90,000).
- [ ] **v226:** every number of `V226` and every row of `ASK226` is [PROPOSED] (15 days, the bar stops at 45 %, $60,000 / $120,000, 15 in 100 a month and city).
- [ ] **v225:** every number of `V225` and `DEM225` is [PROPOSED] (hands at 70 %, a clean peace at 90 %, a leaders' quarrel 30 in 100 a month and city). "An extra corner" is +15 % sales for good for the winner's best crew, not a new crew.
- [ ] **v224:** every number of `V224` is [PROPOSED]; the crew that stops under a failing commander or Crown comes back after 60 days by itself.
- [ ] **v223:** every number of `V223` is [PROPOSED]. A feud left alone climbs by default; the underboss rules only when the select in 🏆 THE LEAGUE says so. What is "very important" (a shooting, a war, exile, a broken crew) is the session's line.
- [ ] **Group 13 (v201):** 705 leaders to paint; 136 leaders share one file with a namesake (a split would rename people, rule 25: the owner's call).
- [ ] **Moment cards (v182, Session 111):** run a month and watch the top of the screen; Menu › 🎞️ MOMENTS. **My calls [PROPOSED]:** which moments get a card, 60 kept, a click goes through the card.
- [ ] **The world (v194):** lobby a city grant, let trust fall and watch the watchdog, open a chapter where you hold an account, answer a relief appeal. **My calls [PROPOSED]:** `V194`, `GRANT194`; a chapter is a line, not a house.
- [ ] **The benefit calendar (v193):** set a soup night, run a month, build a rung, watch knowledge grow a benefit. **My calls [PROPOSED]:** `V193`, `BEN193`, `PRJ193`; reports instead of pop-ups; a patron has no written tie.
- [ ] **Non-Profits (v192):** found the Foundation, open a daughter each way, seat a board, give over the line, grow one. **My calls [PROPOSED]:** `V192`, `TIER192`, `WAY192`; daughters only at home; one board seat a person; the widow is a surname, not a person.
- [ ] **The linking pass (v191):** send money abroad with and without a shell; lend more home than the month's room; open a money man's and a nominee's page; choose a district with a Foundation building on the map; read the line on The Books. **My calls [PROPOSED]:** `V191`; one post a person; no dot on the map; the top bar unchanged. **Left:** the nominee picker is its own pop-up; a weakness comes from the seed; `HOW189` has typed numbers.
- [ ] **Banks Abroad (v190):** reach a country, open an account, carry money there, lend it home, build a project from it. **My calls [PROPOSED]:** every number of `V190` and `BANK190`; no account in the United States; projects only in our districts at home.
- [ ] **Shells & Foundation (v189):** seat the three money men, found a shell and give it a name, send money through, found the Foundation and raise a programme. **My calls [PROPOSED]:** every number of `V189`; the posts on the money page (not The Bench); nominees picked from twelve cards; the gala on 17 October.

## v236–v239 (moved from the handover)

- [ ] **v239:** every number of `V239` and `GD239` is [PROPOSED] (what a speciality brings and costs, the bonus of a good deed); the 770 names and texts are the session's own. Play a year with a few switches on.
- [ ] **v238:** every number is [PROPOSED] (profits, growth of the name, prices of options and switches): play a year with four or five branches and say what feels too fast or too slow. The names of campaigns, options and clients are the session's own.
- [ ] **v236:** the numbers of `V236` (how close the face is cut) are [PROPOSED].

## v240 and v241 (moved from the handover)

- [ ] **v241:** every number of `V241` and `RV241` is [PROPOSED] (how many rivals, how fast they go, what a takeover costs, what a larger building sells): play a year with a push in one city. The 99 brand names are the session's own.
- [ ] **v240:** every number of `V240` is [PROPOSED] (how a speciality grows, the least a place gives, what a stall costs and brings, how many campaigns at a time); the 230 season texts are the session's own. The feasts have the same dates everywhere, also in the southern half of the world.

## v237 and v242 (moved from the handover)

- [ ] **v242:** every number of `V242`, `FT242`, `FO242`, `FC242`, `MK242` is [PROPOSED] (how full a place is, the five locks, what a man, a lookout and a car count, the limits and mouths of the fences): play a few raids of every size. The bill of a very large plan is small beside its haul.
- [ ] **v237:** look at the emblems in the game (Underworld › Streets, all five sections; a gang's file). At 20 pixels in a chip the dark ones are hard to tell apart; the large ones are on the poster.

## Moved from the handover with v246 (Session 118)

- [ ] **v221:** every number of `V221` is [PROPOSED]; the league's costs are counted only from the day v221 loads.
- [ ] **v209–v219:** the numbers are [PROPOSED]; the lines stand in `docs/OPEN_POINTS.md` › "v209–v219 (moved from the handover)".
- [ ] **v176–v179 (the living map):** look at them in the game — `docs/OPEN_POINTS.md` › "v176–v179 (moved from the handover)".
- [ ] **v220:** every number of `V220` is [PROPOSED]; the car is no vehicle in the garage; the derby's measure "kilos" is not built.
- [ ] **v204:** the numbers in `V204` are [PROPOSED]. The source backstory still has Luis from Sicily (v203).
- [ ] **Group 12 revised (51 portraits in):** look at them in the game; Group 15's 120 portraits are not in the game yet.
- [ ] **The tab check (v197–v200, Session 114):** open Operations › The Flow › Prices, Underworld › Streets › Street Gang Rankings (all 100), and in a new game Street War, Prison List, The List, Inside, Street Fame, the ledgers, Dirty Cash, Trade Deals. Also Family & Crew › Recruiting (four tiles, chips) and Missions › Records › Goals. v200: Logistics › Network with a load under way, Missions › Expansion, a ranking after a month. The promised list is done (by tab: the session note "Session 114"); Who We Know and Officials stayed as they are — measured the game's own way they hold about 200 words. **My calls:** one drug open at a time; the smallest ranking card shows the power as a number only; which existing painting stands in which room; each room's GO; Raids & Taps keeps its tables; the tile names Muscle and Experts; a folded goal card shows the branch and "4 ladders". **The five room paintings are in** (`room_inside`, `room_evid`, `room_list`, `room_fame`, `room_queen`; 224 pictures; rows of the picture book through `RX199`).

## Moved from the handover with v252 (Session 118)

- [ ] **v245:** every number of `V245` is [PROPOSED] (the chances of the marks, honour +1, ten minutes between big shows, the witness on a job without 🕊️ and 👁️: 18 in 100 and 6 more a size). Watch ten shows with sound off and say which are too long. The 18 pictures for the new moments: prompts in `docs/ACTION_SHOWS.md`; until they come the shows are drawn by code. Not built: small effects at the button for a sale, a delivery, a finished building.
- [ ] **v244:** every number of `V244` is [PROPOSED] (how fast they come, how strong, what a team adds, the steps of the right, the chances at a sit-down): play half a year with two or three gangs that hate us, once with guards and once without. In my trial with six angry gangs and few guards they came about twenty times in the first year and two to eight times in the second (eight guards a house from the middle of the first year on, the grudges fading).
- [ ] **v243:** every number of `V243` is [PROPOSED] (where respect starts, what a deed counts, how long it lasts, 60 as the line, the chances behind the boss's back): play a few months with two gangs, one raided and one paid. The Underworld name no longer opens a cartel.

## Moved from the handover with v253 (Session 118)

- [ ] **v248:** every number of `V248` is [PROPOSED] (how fast a man tells it on, the prices of silence, the chances). Play three months with two houses that look for us and catch one scout early.
- [ ] **v246:** every number of `V246` is [PROPOSED]: how much a dead man, a gun or a word at the coroner's counts, how often a story cracks, what it costs to mend. Play three loud raids: one with a dead man of theirs, one with only a witness, one with the ghost crew. A well laid scene (two dead, their guns, a neighbour) reaches 95: say whether that is too easy. The culprit of a loud job is a house; since v250 a board names the man.

## Moved from the handover with v255 (Session 118)

- [ ] **v250:** every number of `V250` is [PROPOSED] (what each thing on a dead man counts, the price and the nerves of the coroner, three scenes with one trick). Play two months: lay four dead on one man, and ask one coroner until it breaks.
- [ ] **v249:** every number of `V249` is [PROPOSED] (how well a person fits, who talks, how long to the sentence, the price of a lie, the stain, the informant). Play four months: lay two crimes on two houses, catch one talker and let him go on talking.

## Moved from the handover with v261 (Session 123)

- [x] **v235:** the leaders' own files still tell their old looks. *Answered 2026-12-25: v240 had already done it; 597 of 597 files were read against their prompts and agree. A gang's character has an effect on play since v261.*
- [x] **v222, the comments:** *decided 2026-12-25: out (v261, 577 KB). Every number of `V222` stays [PROPOSED].*
- [x] **v144, the rival charged after a tip:** *built in v261. Still not built: a trial of a gang soldier.*

## Moved from the handover with v263 (Session 123)

- [ ] **v232, v233, v234:** every number of `V232`, `V233`, `V234` is [PROPOSED]: how often somebody steals, the risk of a dirty gift, the derby across the line.
- [ ] **v222:** every number of `V222` is [PROPOSED].

## Moved from the handover with v264 (Session 123)

- [ ] **v260:** every number of `V260` is [PROPOSED] (three in a row for a name, −2 / −4 / −6 risk, the two sets). Play until a crew has three stars: does the name make jobs too safe?
- [ ] **v259:** every number of `V259` is [PROPOSED] (25 to 60 days, 8 days between two, +25 % for a prize that moved, +30 % and +7 % risk for a failed job, contracts at half more, the man inside −8 or −14 %). Play half a year: does too much come back at once, and is going back to a failed job worth it?
- [ ] **v258:** every number of `V258` is [PROPOSED] (6 to 12 days of rest, the sums, 75 days, two kilos for $34,000, what each trick gives). Play half a year: is a knot worth its price, and does the boat make the start too easy?
- [ ] **v257:** every number of `V257` is [PROPOSED] (18 to 40 days, 45 to 90 days, three at a time, the prices). Play half a year: do the roads come back too fast, and is a last word clear enough before you click it?

## Moved from the handover with v265 (Session 123)

- [ ] **v256:** look at the twenty moments in play. `story_table`: the faces are close, not equal (Paolo has hair at the sides, Nonna is younger); a new file under the same name replaces it.
- [ ] **v255:** every number of `V255` is [PROPOSED] (eight a year, what the sums are counted from, what each answer does). Play a year: do they come too often or too seldom, are the sums right for your size? A very small game runs out of events that fit after about seven years.
- [ ] **v254:** every number of `V254` is [PROPOSED] (what each of the 190 cards does, how much work a rank asks, how often a trophy comes). Look at the first cards of your lieutenants: are three enough to choose from?
- [ ] **v253:** every number of `V253` is [PROPOSED] (the auditor's types, the fine, the price of a dinner, how often a partner asks, 5 % in the till). Play half a year with two projects at 100 % dirty: do the letters come often enough, and is a dinner too cheap?

## Moved from the handover with v267 (Session 123)

- [ ] **v262:** every number of `V262` is [PROPOSED]. Plan three raids on big gangs and three heists: are the nerves too high at the start, and do you see them fall as your name grows? Save two teams and use them. Set one corner to 45 % and one to 65 % and look at the loyalty after a month.
- [ ] **v261:** every number of `TM261` and `V261` is [PROPOSED]. Look at five gangs near your corners: does the temper fit the house, and do you feel it when they move? Send one tip and see the case through.

## Moved from the handover with v270 (Session 123)

- [ ] **v252:** every number of `V252` is [PROPOSED] (what raises and lowers the mix, 65 and 30 as its lines, what a reasonable gift is, how often a bad month comes). Play three months with KEEP IT RUNNING and say whether the mix climbs too fast.
- [ ] **v251:** every number of `V251` is [PROPOSED] (the years, the chance of an appeal, how often his people ask, what a warning needs, the five ways out). In my trial with a scene of quality 70 every 45 days about four men a year were sentenced and two questions a year came. Play a year with three men who sit; say whether the questions come too often.
- [ ] **v273, speed:** Underworld › Gangs takes about three times as long to draw as in v265 (0.35 against 0.11 s on the test machine): `FILL79.rk82` of v266 runs twice in one draw, the first time for nothing.

## Moved from the handover with v277

- [ ] **v269:** every number of `V269` is [PROPOSED]. Win one mayor or chief from nothing: are the dinners and gifts too slow or too fast? Pay ten low ranks for a year: do they talk too often (about 0.5 % a month each)? Is the person page calm enough to be the example for all pages?
- [ ] **v267:** every number of `V267` and `MASS267` is [PROPOSED]. Browser zoom at 100 % (Ctrl+0), then the button in the game. Is 12 rows a page right, are the numbers large enough? Play half a year with the house at Mass: does a detective link somebody too often or never? Does opinion climb too slowly (about a year to +91 for a man at loyalty 97 to 100)?
- [ ] **v328:** does Chrome ask once to manage windows on all screens? (moved from the handover, Session 124)
- [ ] **v285, v286:** is a first war (18 Respect) too slow? Is a war of a small player too long? (moved from the handover, Session 124)

## Moved from the handover with v343

- [ ] **v335:** all numbers are [PROPOSED] (`V335`: training, wages, places, the call of a rival).
- [ ] **v331:** how much a fit helps is [PROPOSED] (`V331`).
- [ ] **v330:** a bag holds 0.15 crates (15 kg) [PROPOSED].

## Moved from the handover with v362

- [ ] **v275:** Is any page, pop-up or hover still too small, or one too large? Is $50.1M in the bar enough (the exact sum in the hover)? The two large trees and small raid labels are 19 px: fine?
- [ ] **v362:** the picture `b_dripm.webp` (a medium Drip House) is not made yet; `b_drip` stands in its place.
- [ ] **v327:** big raids are open early: raise the targets?

## v384 — questions of the check of everything (Session 153)

- [x] (v386, 1 January 2027: "ok" — 10 %) **Safe house:** hidden sources are found 35 % a look, four looks: about 40 of 45 hunts end in a death, 4 of 45 without protection. Recommended: about 10 % a look.
- [x] (1 January 2027: "ok" — kept) **Missed pay:** half of the officials walk, the other half work that month unpaid. Recommended: keep.
- [x] (1 January 2027: "ok" — left) **What officials take off the danger of a job** counts on missions; on raids and heists only when the police arrives. Recommended: leave.
- [x] (v386: they take upgrades) **Nonna's two pizzerias and Nonna's Cuts** cannot be upgraded. Recommended: allow, in a later version.
- [x] (v387: "CHOSE" — Fortunato Russo; the daughter is Patricia Dellepiane) **Assunta Russo:** her name is his call. **Maria Dellepiane (14)** has the name of her mother.

## v385 — the ledger (Session 153)

- [x] (v386, 1 January 2027: "yes") **The name of the month:** on the 1st the holdings ledger writes the result under the month that ended, the big ledger under the month that begins (the day the money moves). Same money, one month apart. Recommended: both under the month that ended.

## v386 — the chain (Session 153)

- [x] (v387, 2 January 2027: "YES" — five points a star) **Research points:** one scientist gives 1 to 4 points a month (random, not his stars), a lab has one scientist and a head. Discovery (20 points) takes 5 to 20 months, a whole own product (about 1,000 points) 21 to 83 years with one lab. Recommended: 5 points a star a month, and one kind of stars. The kilos asked (1 to 4 a phase) are fine.
- [x] (v387: "THEY SHOULD SELL EACH DESIGNER DRUG POSSIBLE") **Sets that sell for us** sell every known product except Queens Powder. Meant so?

## v387 — farms, labs, research (Session 153)

- [x] (2 January 2027: "Yes that correct for the farm prices") The farm prices stay.

- [ ] The new prices and the upkeep of the farms are [PROPOSED]: right, or cheaper still?

## v390 — the run of money and goods (Session 153)

- [ ] **Extra product in a lab:** a good crew and the upgrade for purity make a third more Gold Rocks or Liquid Gold from the same kilos of Queens Powder. By design; kept.

## v391 to v393 — the casinos (Session 153)

- [ ] **Eight pictures of the inside** wait: the floor, the salon, the cage, the eye, the top floor, a jackpot, a cheat, the board. Prompts: `docs/CASINO_PLAN.md`, chapter 15. Until then the building stands there.
- [ ] The instalments of a casino still to pay stand in its own window, not as a debt in The Books.
- [ ] The numbers marked [PROPOSED] in `docs/DECISIONS.md` › v391.
