# Golden Globe — what changed, piece by piece (v63 → v100)

For a new chat: one list per piece of the game, newest last. Details by version in `docs/SESSION_NOTES.md`, decisions in `docs/DECISIONS.md`, names of functions in `CLAUDE.md`. Everything here was merged into `main` on 6 Dec 2026 (Session 32, the owner's word); the work branch is `claude/loving-allen-inb1wy`.

## Main screen and frame
- v64: the row **Needs you** replaces the alert tiles; the monthly briefing opens on the 1st.
- v67: top bar shows Heat and People again; every top number has a hover card and a click breakdown.
- v68: the Don's decision once a month (20 questions); money counts up, stamps, a gold flash.
- v71: **no page scrolls** — tabs for blocks, pages for lists, drawings scaled; 🔍 Find anything (`/`, Ctrl+K).
- v72: the **deal sheet** before any payment; wax seal; small eye-catchers (ink line, smoke, candle).
- v75: the **map window** has the same frame as the main map (golden rule 13).
- v77: **one toolbar line on every page** (📊 NUMBERS drop-down panel, filters as drop-downs, search) instead of rows of boxes and chips; the **Path card** sits between the Needs-you row and the info bar, ✕ folds it to a seal; Sunday Mass sits in the bottom strip; a stuck hover card lets a click through.
- v78: the **Path card in gold, directly left of DIRTY** (a click opens the current chapter: ✔ Completed · 🎁 REWARD · GO); the small **🎯 MISSIONS** tab with a number (every reward that waits, COLLECT ALL); the green ＋ carries a number; **no page numbers anywhere** — a long list becomes name boxes on the same view.
- v79: **the lag and the lost clicks are gone** (the open page was rebuilt seven times a second; now only when it is drawn); the rail reads Map · Missions · **The Circle** · Operations …; no hover menu on the Map icon (a click on it while the map is open shows the levels).
- v81: the **date box** right of the crests (weekday, day, month, year) opens **the calendar** as a popup; **a main tab always opens on its first sub-tab**; the 🎯 MISSIONS popup opens with QUESTS & ASKS on top and its chip counts them (📜 n); the open sub-tab's red count stands beside its title.
- v98: **clicks land** — the invisible front page that ate clicks at the top centre is gone, a click on the shown front page goes through, a click survives a redraw under the mouse, New game asks in the game; **no pull to the map** on a popup; the Needs-you cards are **small squares** (text in the hover), the Path card a seal; ▶ is **❚❚ pause only**, ×1–×8 start the game.

## Map
- v66: district card on hover, pinned on click; the Officials layer.
- v75: the second window equals the main map; a page picked there opens on the main screen.
- v76: **kilos a month on the supply lines** at every level and in both windows; cash only on corner lines.
- v85: **cash runs as lines** — a dashed green line from every trap house with cash waiting to where its van goes (lit while a van drives); the map levels checked without errors.
- Open: anything else the owner still misses on the pinned cards.
- v91: **the city page** has a night plan (streets as lights, our buildings gold, locals as pins) and seven tabs (Control · Build · Officials · Jobs · Projects · Estates · People); the cities' headlines run on the ticker.
- v98: heist and raid pins only on their own city or state map.

- v107: **the Organigram by tiers** (Pope · Council · Capos per state · Made men · Branches, − / ＋), **the Bone 17 tree** (crown → commander → lieutenants → crews, by region and city), **Sit-downs** (list · four chairs · the table).
- v106: **one map box** top left — the place row (🌍 The World or the path), the view row, the panel; the pinned district card inside the panel; filters four a row.

## The world (v91)
- Twelve **locals** in every city, on its own streets, with names of the country, a job, the official they know, six sentences and 🍷 MEET; friends ease the city's police.
- **Officials for every country** abroad; a job away from LA names the local who knows the street.
- **Sit-downs:** 3 buildings in a city → its cartel; 10 in a state or country → the three strongest cartels; a partner takes a cut, warms its gangs and people (the street most, the top least), cools the others, sends better deals, and its wars reach our buildings.
- **Focus** for a warehouse or lab: land, sea (a hidden dock), air (a hidden hangar), S / M / L.
- v97: the partner's cut by building size ($750 · $2,400 · $6,500 a month); opinion both ways (a local thing felt most on the street, a deal most at the top); 50 / 500 kg a month call the sit-downs; two of our crews or sets make a gang a partner; the city's gang arrives 7–30 days after an opening; gold and red rings on the glow; 17 more cities (65 in all).

## Operations
- v69: five sub-tabs; empty pages show the next step.
- v70: honest street books, dry crews in Needs you, the corner order, HOW boxes on the Path.
- v73: the product chain I → V on Farms, Labs, Research; research as two chains.
- v74: order = Business · The Flow · Estate · Farms & Labs · Stock; **Production and Stash removed**; Stock = **Cargo** (the left-to-right chart) · Warehouses.
- v76: Holdings ladder folds (− / ＋); the LA stash card shows the **storage runway** (⏳ days); every Cargo box says where goods come in from and go out to.
- v78: Holdings on one view (the ＋ BUY box under the branch, no second page; with many buildings their names stand as boxes above the open rows).
- v79: **Open Projects side by side** — the chosen project left, every project of the city as small boxes right, NEXT; a co-founder on Holdings is one line; the Cargo ＋ boxes are tested to give way by themselves.
- v85: **Open Projects by type** — 16 types and 205 kinds; the page opens on a grid of type boxes (on the board · ours · locked, budget, sizes, perks, kinds, ⓘ); a click opens the type (card left, boxes right, SHOW and SIZE); **the board of twelve** (6 at the start, at most 2 new a quarter, ✕ REMOVE FROM THE BOARD, never larger than the growth level + 1); most projects locked with what to open; **people who fit** the type named on the card and 1% off each (max 4%); organisers and contacts with titles of the type. Labs: **Faster cook I–II** (research idea 4). The rest of Operations checked page by page.
- v83: **Labs** — production labs and research labs side by side; a production lab's card shows its **purity and kilos**, a click opens **LAB PURITY OUTPUT** (25 / 50 / 75 / 100% with YES / NO; the purer, the fewer kilos; ★2 / ★3 / ★4 cook for the top rows); the purity of what we hold sets what buyers pay, how much they want and how warm they get; a research lab shows **Y / N** and opens its own popup (researcher, research to pick). **Research** without purity: Discovery, Expertise, Better cut, Yield, Cheaper ingredients, Packing, Smell-proof packing, Brand stamp, Lab safety, Signature drug (one go or up to three phases).

- v88: **the project window** (title, eight sentences, phases with x / x shares, three sentences on the phase, the organiser and investors of rank, BUY SHARES; shares by size 10–20 … 500+), **Current Projects** from My stakes, the **yearly investor meeting**, **requests** solved through connections, the **clipping** when the doors open; **🔔 Parish Families**, **👵 Nonna's list**, **🇮🇹 cousins in Sicily**, the parish's **events on the calendar** with their popups.
- v87b: **hidden loads** capped by the room at the destination, **labs store tons**, **rounds of trap houses** from a warehouse, **guards by name** from our people and the recruitment list, **jobs by the branch's size** (5 · 9 · 13) with researched titles.
- v87: **the building files** — the HQ popup keeps the estate's tabs, wider, with the **upgrades as a column on the right** (the Upgrades tab, Rental properties and Building upgrades are gone); every file has rows by kind: 🚚 **Fleet** (popup: room, vehicles with heat / driver / load, destinations green or red with kg a month; escape cars at a safe house) and 🚨 **EMERGENCY**, 🛡️ **Guards** (men + gear, PAY first) and 🏙️ **GUARD ALL** per city (priority, STAND DOWN; Street War, district card, Needs you at war, ⚔️ AT WAR seal), 💼 **Jobs** at every legal business (a ladder of four per branch up to the Operational Manager, salaries on the 1st, promotions); the **family pizzerias** open a real file.
- v86: **estates are HQs** — Operations › Estate opens on **HQs** (a card per HQ: QUIET / UNDER THREAT / DAMAGED / LET, 🛡️ defence ⚔️ attack 🕵️ cover, teams, ⓘ; the panel COMING FOR US with ⚔️ STRIKE FIRST and LATELY); **HQ Market** and **Our HQs** (renamed); the HQ popup gains **🛡️ Security** (12 teams to hire, a stance, a Head of Security, the threats) and the **Upgrades grouped** Defence · Attack · Cover · The business (42 upgrades, 12 new). Gangs plan drive-bys and raids, the police search; the strongest LA HQ answers attacks on our spots and lowers the risk of violent missions.
- v97: fronts earn like real shops of their kind (pizzeria 10% net, the law office 25%, farms 6–10%); the revenue and what a front washes are unchanged.
- v98: **The Flow** — 📥 Drop point / warehouse (the word stash gone everywhere); four arrows a set with live kilos (under way, waiting, bagged %, on the street) and moving dots; the bottleneck red with its reason; one summary line a set; empty seats in one box; a colour a product; smaller boxes. Fill automatically asks: the best recruits or one of ours.

## Logistics
- v69: `row60` on Fleet.
- v80: **five sub-tabs** — Map · Fleet Shop · Cash Runs · Cargo Runs · Routes; the Map page lost its five link buttons; **heat in 🔥 (1–5) from price and looks**, right behind the vehicle; your vehicles by job moved to **Cargo Runs** (＋ Buy for this job, the same popup); **Contractors**: biker clubs ride a road for a **cut of the cargo** (routes used / total, kg a run, fires, the chance to be pulled over — lower for a strong club and for payroll in the states on the road); hired trucks answer to the same road; **Routes** = Distribution with four boxes that open popups (Transport Planner, Routes, Shipments, World Routes → a small corridor popup).
- Open: the owner's answer on the [PROPOSED] numbers `V80`.

## Finances
- v67: The Books · Loans & Stocks · Law · Cases; the Reputation tab removed (its pages moved).
- v73: the Budget with costs and earnings **side by side**, chips against the period before, this month's bar.
- v77: the section tiles (The Books · The Budget · …) sit in the header like every other tab.
- v78: **WASH ALL** washes through every front at once (one report, one redraw; it took minutes in a big game).
- v82: a new sub-tab **The Plug** right of The Books — **The Plug** (the cartels: bulk 15 kg → 5 tons, rung by rung, with a box that explains it) · **Deal Book** (gangs and motor clubs: a 1 kg taste first; SHOW All / Buy / Sell and a product filter) · **Trade Deals** (the old Diplomacy). **Every deal has an end date**; when it ends they come back to a table (popup, Needs card) and the deal sheet bargains price, kilos and the end date with bars. Others buy only our designer drug, after its research.
- v85: the rest of Finances checked page by page: Arrangements' name boxes with the same name now carry the post ("Ana Russo — LAPD Watch Commander"); an empty table says "Nothing here yet."; the menus inside cards no longer stick out.

## Family & Crew, people
- v65: Family · Organisation · People (roster) · Recruiting · Social life; slower dinner and feast rhythm (v65b).
- v75: **drawn portraits** for everyone; person page reworked (history ◀ ▶, spouse box, fitted family box, stacked buttons); the **personal family tree**; − / ＋ on every tree (golden rule 14).
- v76: portraits with more detail; **scars only where earned** (golden rule 17); a **six-sentence background** for everyone behind 📜 BACKGROUND (rule 15) with **clickable names, organisations and places** (rule 16); portraits and a rank badge on the roster cards.
- v77: **Recruit** = source tiles left (open first, locked dimmed), compact candidate cards right, pages with ◀ ▶.
- v78: Recruit without pages (the cards get denser); the **family tree** whole in its box, no scrollbar.
- v81: **six sub-tabs** — Family · La Cattedrale · Bone 17 · People · Recruiting · Social life. The **tree by generation** with ⛶ FULL SCREEN, Luis with his ＋ PARTNER box; **Dinner** as a table with the whole family around it; **Church Mass** as the nave from above (benches, people, candles that flicker, statues, stations, windows) with the **collection plate** (six amounts a Sunday, effects every paid Sunday, ten thanks by total given and by Sundays in a row); **Hearts** in six lanes of pair boxes; the **Organigram** to the bottom of the page, MADE MEN only with − / ＋ and ⬆ CAPO; **Street Crews** as twelve rows by crew type with a hover sheet, chips and ＋ ADD (the Crews page is gone; "Bagging crew" is the one name); **People by rank** (tiles left, cards right, ranks close and open); **the calendar** as a real month grid with COMING UP for 1 / 3 / 6 months.
- v82: **Recruiting** = Recruit · **Affiliates** (the muscle: street wars, hits, dirty jobs; the smallest gangs first) · **Gang Crews** (a Boss and his crew on our corners, keeping 35% where ours keep 45%) · Lawyers · Specialists · Professionals; **your recruits by place** (USA › states › cities); **Everyone / Hired** and small info chips on the three hire pages; **Activities** as level tiles and cards with one popup; **People**: the law, politics and business as rank boxes (left) with their people (right); **Ambitious** in Family behind Hearts.
- v83: **Activities** — an ⓘ with the flair at the right of every card; a click opens the night: six sentences, chips, 📋 PLAN / GO.
- v84: **Vacations** — one window (package · days · who comes · bill · picks); six sentences on every package, an ⓘ on every pick, flight, boat and cabin; Luis goes alone until ＋ adds green people or wins yellow ones round.
- v85: **portraits carry a prop for the job** (a judge's gavel, a patrol officer's badge, a doctor's stethoscope …); **hand-written backgrounds** for the rival street people (three sentences per faction and per rank, the rest generated); the v84 groups confirmed (Family = partner and children · Friends = the wider family, family friends, our people · Contacts = met outside).
- Open: hand-written backgrounds for more chosen groups (the owner names them).
- v98: **one seat picker** for every position — Family (green fits best, orange holds a seat, red doesn't want it) · Our people · the ten best Recruits (🔄, AUTO-FILL) · Connections (friends of the family by want and fit); the family tree zooms with the wheel and moves with a drag; a new corner crew picks its car and, with nobody free, asks for a leader.
- v99: **recruitment** — word of mouth (a loyal man brings someone onto **The List**), **the try-out month** (skills as ranges for 30 days), **send a scout** (3–5 names: recruit now or add to the list), **the prison list** from a lawyer (wait, bail or break out), **poaching** rival lieutenants, commanders and crowns.
- v99b: a 🪑 beside every people drop-down (heist places, the Organigram, front jobs) and 🪑 ADD A GUARD BY NAME open the one seat picker.
- v100: the seat picker stamps who is **ON THE JOB** (sorted last) and shows risk / escape per name; family and connections are 🟢 interested or 🟠 needs convincing → **🤝 CONVINCE** (talk, gift, promise); the blood oath needs no level; the **Organigram reads left to right**; failed asks come back after 21 days.

- v107: **how do I get there** on every blocked action (what is missing, ways with GO ➜ and the thing lit, TRACK IT); the seat picker opens on **Everyone**.
- v111: **one frame for every popup** — the ~60 old boxes wear the v62 head (a kicker over a serif title), one ✕ in the corner and gold / bordeaux / plain feet with Close last; small popups are really drawn larger and tall ones smaller (v105's zoom never showed); no text under 12 px; the map window's briefing is the v64 one; `tools/tests/pops111.js` opens ~95 popups and measures each.
- v111b: **Part 1 finished** — the trade screens and the story posters in the frame (kicker, corner ✕, gold / plain foot; a story from a candle can be put off), one chapter popup, the old monthly briefing removed, the two upgrade windows kept apart (written down), the audit reaches all 141 popups (`pops111b.js`); golden rule 22 (check every promise before the report).
- v112: **the story posters** — a kind tag in the corner and its own colours (Main Story, Family, Quest, Trouble, Temptation, the Don's decision), larger book type, **every choice shows what it gives** (money, kilos, names, heat, people with their faces, 🎲 odds, where it leads), wax seals with a risk ring, locked choices with ❓ HOW, the people of the story as portraits, a stamp and a receipt with your goal now, a living poster, the chapter and 📖 the story so far.
- v114: **popups part 2** — the story text runs on with no box (the quote as a sentence, THE OBJECTIVE last); fifteen files built like the person page (picture and two rings left, content in the middle, a rail of large buttons right, secondary parts as panels with ✔ DONE): building file, pizzerias, lab, city page, holding, buy a business, fleet, guards, guard a city, spouse picker, promote, appoint, specialist, Send for family, the family card; the HQ gains three rings; the trust document is a broadsheet in three columns; no popup scrolls inside any more (lists in columns, tables side by side, newspaper columns).
- v110: **the person page tightened** (the picture 500 × 600 with the spouse under it, the rail full height), **a gold 🗣️ SOCIAL button**, **Close shuts every card at once** (◀ BACK steps one; ◀ ▶ walk through the people opened before), **the family tree in job colours** with the job at the bottom of every box; `docs/POPUPS.md`, the catalogue of every popup.
- v109: **the portraits in style D** (ink, flat colour, hatching, the city at night; no teal rim) for every face; **a full background for everyone in Recruiting** (lawyers, specialists, professionals, the List, the Prison List, the pre-made recruits as he / she) with 📜 next to every name.
- v108: **the Consigliere's whisper** — one quiet line of guidance in the bottom strip (a page's first words, where to start, mistakes, the Path, the same lock twice, tricks), strict limits, Menu › Comfort Normal · Quiet · Off, Codex › Start here › Tips & Tricks.
- v107b: **❓ HOW everywhere** — every lock on every tab, sub-tab and popup (boxes, 🔒 tiles and chips, `.lk` rows, switched-off buttons, a locked research node), ten more kinds of need, a fallback for any other; `how107.js` checks it.
- v106: **the seat picker on every drop-down of people**, larger (20 a page, NEXT 20), people with a job last, SORT / SHOW, a job tag in every box (La Cattedrale red, Bone 17 purple, holdings blue, No Job Listed); Hire baggers no longer leaves an empty screen; four portrait styles mocked up.

## Underworld
- v66: Streets · Who's Who · Relations · The Plug; streets by district; the roster of organisations.
- v72: Rankings with the size ladder and sort chips; three meters in a gang's file.
- v74: three **meeting rooms** first in Relations — 🍷 The Table (syndicates, La Eme) · 👑 Kingpins (gangs) · 🏍️ Motor Clubs: list left, the table in the middle, actions right, the title opens the file.
- v77: the meeting rooms no longer cut their last row.
- v78: the meeting rooms show their whole list; Officials no longer cut their rows.
- v82: **Streets · Meeting Rooms.** Three rankings in one card layout (Criminal Organisation Ranking · Street Gang Rankings for the USA or Los Angeles · Motor Club Rankings) with OPEN PROFILE and SIT-DOWN on every card; the **organisation file looks different by kind** and links to the right pages; the **Connections Board** with the cartel list at the left; the **meeting rooms** open a person on a click and carry the moves at the right (warm the table · ask a favour or a monthly deal · turn cold, up to a war). Who's Who, Relations and the Underworld's Plug tab are gone (old links redirect).

## Missions
- v63: every met Path step passes in one go.
- v70: Path rewards tuned.
- v76: heists and job offers are **cards with a risk ring**; the Council shows its **twelve chairs**.
- v78: **rewards are collected** (Path steps, plan steps and lines, chapters, goals; the Consigliere collects after 30 days); **Master Plans** with every step on one row and a reward on every line; **Chapters** explained, with progress per page and a reward per chapter.
- v79: **eight sub-tabs** (The Path · Chapters · Conquest · Master Plans · Goals · Hall of Fame · The Ledger · Jobs); The Path and Chapters in one look; a Conquest city as a popup; Jobs = Board · Heists (Intel and Reports as popups); **the Hall of Fame by house** with plaques per city, holding and branch, people's plaques, rewards to collect; **The Circle** left Missions for its own tab (The Council · Sit-downs · Cells with the prisoners).
- v81: **Quests** is the fifth sub-tab, right of Master Plans (the capos' quests and Asks & Tasks on one tab); The Circle › **Sit-downs** has a third table, Motor Clubs — a good sit-down opens that club's talks three days later without the $10,000.

## Codex
- v62: A–Z with coloured edges per kind (already there; nothing changed since).
- v71: the search index covers every page.
- v85: checked page by page (Encyclopedia, Story, Codex search): no errors, no empty pages.

## Speed and the file
- v79: the open page fits only when it changed (the lag and the lost clicks).
- v89: the speed pass — a memo per read-only job, the top bar only on change, alerts once a day, the tree measured once; 93 KB of double code removed (`dup.js`, `reach.js`). A heavy day 44 → 19 ms.
- v97b: the lag pass over the whole file — a heavy day 30 → 10 ms, the 1st 117 → 50 ms (a seat index instead of scanning thousands of seats; the ready buildings once a moment); Finances and Logistics no longer freeze every 1.5 s while the clock runs; Street Crews 1.1 → 0.2 s, Hearts and Laundering about half. Profile: `tools/tests/lag97.js`.

## Places
- v89: `docs/GENERATION.md` — what to generate when a continent, a country or US state, or a city and its districts opens; sizes; the place engine.
- v90: the place engine — one place table, district cities and open cities, a place to build in every conquest city, 357 officials with stable ids, heat / cover / crackdowns / contracts / heists / projects / estates in every city, the glowing city and its city page, the gap seal on a locked place; `place.js` lists the gaps (must say 0).
- v90: golden rule 18 holds the opening template; every new chat starts with the reminder (with or without districts?).

## Golden rules added in these versions
9 (one view, v71; nothing floats over a button, v77; no page numbers and no inner scrollbar, v78) · rewards are collected and seen from the map (v78) · the page pattern: one toolbar line, never rows of boxes (v77) · 13 the map window is the same map · 14 every tree folds · 15 every person has a background · 16 names in a text are links · 17 scars are earned. Rule 10 (popups layer; a hover card sticks after 3 seconds) confirmed in Session 31. · 18 every new place is opened from the checklist (v89)
- v98: rule 20, one seat picker for every fillable position.

## Quests and contracts
- v19 a quest for every made man; v93: 62 hand-written personal quests for made men (again and again), the holdings' co-founders and the branches' people, list and detail in Missions › Quests; v27 contracts, v93 44 more by Underworld name (64); v32 storylines, v93 16 more; v93 hand-written backgrounds by recruit source.
- v96: Contracts left Jobs and are a chip in Missions › Quests (list and detail, ASSIGN BEST, PICK THE TEAM).

## Heists
- v94: raids against gangs, motor clubs and cartels (≈359 targets) with allies, framing, the gang's chase and THEY KNOW; Heists and Raids share one page (list · target · our jobs) and a plan window with FILL THE REST; the Board is called Contracts.
- v95: the NEXT STEP button on the target card, the risk or escape of each name in the drop-downs, 👥 LAST CREW, a lead from a clean heist (a bigger target with a free intel step), raids that cost an enemy its district and RAID OUR ENEMIES on Street War, a pin on the map for every planned job; Contracts as one line each with ASSIGN BEST, the ones ending soon in Needs you.
- v15 the planning board; v27 the 102 robberies by Underworld name; v92c: intel 1–10 with cards, job vehicles, weapons and heat, evidence kept and planted (Evidence Ledger); v92 rebuilt: 152 hand-written targets from a pawnshop to the Federal Reserve, intel in phases, ?? jobs, weapons, disguises, the getaway, the chase, the one who talks, the haul room and the fences.
- v96: the list turns its pages under the last row; raids filter by organisation; the chase has 13 moves a way that light up when they combine; the board's side boxes grow when few, the cards stand top right; a raid on an enemy at war costs money and men only.
- v99: **Jail Breakout** — a third kind of job beside Raids and Heists: break out a man from the prison list or one of ours, planned like a heist.
- v100: the plan window: **a column of boxes on the right** (red · orange · green, with the %) instead of the tabs and the step chips; each opens a panel. Same roles side by side; owned getaway measures count by themselves; closing a plan really closes it. Legal from goals and tasks counts 40%.

- v102: **the frame** — two fixed tab rows (sub-tabs, sections), a word under every rail icon and every Needs-you square, one MISSIONS number, Legal / Underworld as stage + bar (no more "Unknown"), Sunday Mass by itself with a seal, long text behind an ⓘ, locked buttons grey, sparse pages drawn larger (golden rule 21), Menu › Text size.
- v103: **the tabs regrouped** — Missions in five groups (Contracts under Quests), Business gains Open Projects, one Prices, Logistics' Network and Runs, Recruiting = Recruit (The List / Prison List chips) · Muscle · Experts · Poaching, People = Roster + Wall, Law with VIEW and one Ledgers, Press Room in Codex › Story, Codex › Start here, Menu › Comfort (reduced motion, replay the tutorials), the hidden rail entries gone; old names redirect.
- v104: **the pages** — the map's breadcrumb, START HERE · Los Angeles and the locked places' hover card; the Path's stamps fade; Jobs opens on ✅ Can do now by organisation; the Circle's GO box and dimmed icon; the Catalogue in seven cards with BUY and 🎯 PATH STEP; Routes' STAGES drop-down; Recruit's locked sources folded; the tree opens on Luis; Nonna in Needs you; the Organigram only 🪑; ranking cards with WANTS / GIVES; The Books' cards in 📊 NUMBERS.
- v105: **the owner's four pictures and the popup pass** — the breadcrumb inline beside 🌍▾ (hidden on the world map, "…" for the middle); the person page without Old profile / Full card / Family card, STORY with the goal and its bar, FAMILY TREE with the little tree, the best matches for a single; Holdings cards with branch icons instead of pillars; no 📜 Full file; small popups drawn larger, no popup text under 12 px; story and quest popups as big posters with moving choices; the Don's decision in A–D colours; the front page as newsprint.
- v101: the family tree **stays where you drag it**; the tree's header is one calm line (− % ＋ ⤢ ⛶); the Organigram **fills its panel** with large seats, made men in two columns (＋N for the rest).
## Tests
One test per version in `tools/tests/` (`v63` … `v105`), plus the battery, `dup.js` (must say 0) and `place.js` (must say gaps 0). `v88` checks the project window, shares by size, Current Projects, the meeting, a request paid and one late, the clipping, the parish families, Nonna's list, the cousins, the events and WE'LL BE THERE, the old save and the map window. `v87` checks the HQ popup's upgrade column and the HQ page's buttons, the job ladder (PLACE, the skill gate, salaries, promotions, the Operational Manager), the pizzerias' file, guards and GUARD ALL (priority, short money, STAND DOWN per city), war (seal, Needs you, Street War, district card, wages, the war cut), the fleet popup, EMERGENCY, escape cars, every file in view, an old save and the map window. `v86` checks the HQ names, the HQ page, the Security tab (hire, send home, stance, head), the grouped upgrades, gang threats repelled and hit, STRIKE FIRST, police searches with and without a warning, wages, the quick reaction force, the mission risk, Needs you, letting an HQ, an old save and the map window. `v85` checks the type grid, the board over many quarters (never above 12, at most 2 new a quarter), REMOVE, locked projects, people who fit, the faster cook, job props, backgrounds, the cash lines, an old save and the map window; `v59` and `v79` brought in line. `v82` checks the new tabs and every old link, the three rankings, the file by kind, the board, tastes / end dates / the come-back / the bars, the two deal pages, the meeting-room moves, Affiliates and a dirty job by a set, Gang Crews from hire to The Flow, People's rank boxes, recruits by place, the Hired tabs and chips, Activities, an old save and the map window. `v81` checks the new sub-tabs, the first-sub-tab rule, club sit-downs, the tree, the dinner table, the nave and the plate, the lanes, People by rank, the calendar (box, popup, page), the made-men row, Street Crews, the quests in the MISSIONS popup, that every Family & Crew and Missions page fits one view, an old save and the map window. `v80` checks the Logistics tabs, every vehicle's heat, the biker cut and the chance to be pulled over (payroll included), and the Routes popups. `v79` checks that an idle page is not rebuilt, that slow clicks arrive and that no button lies under another element on any page. `v77` audits all 120 pages (no loose box rows, no chip runs, none scrolls); `v78` audits them for page numbers and inner scrollbars. Brought in line along the way: `v29`, `v47`, `v49`, `v54`, `v64`, `v69`, `v75`, `link30`; with v78: `v43c`, `v59`, `v62`, `v63`, `v64`, `v68`, `v71`, `v74`, `v77`.
- v98: `v98.js` (49 checks); `clicks98.js` clicks every tab, sub-tab and section at a human's speed while the game runs (`HEAVY=1` for a big game), finds ghost layers and spilled text, opens the main popups.
- v99: `v99.js` (55 checks); no `confirm(` or `prompt(` left in the code.
- v100: `v100.js` (33 checks); `v43c`, `v75`, `v92` brought in line.
- v101: `v101.js` (21 checks); `v79`, `v81`, `v98` brought in line.
- v102: `v102.js` (39 checks, also `H=1294`); `v77`, `v78`, `v81`, `v98`, `clicks98` brought in line.
- v103: `v103.js` (46 checks, also `H=1294`); `clicks98`, `v59`, `v65`, `v67`, `v79`, `v81`, `v82`, `v99` brought in line.
- v104: `v104.js` (47 checks, also `H=1294`).
- v105: `v105.js` (39 checks, also `H=1294`); `v39b`, `v40`, `v49`, `v104` brought in line.
- v113: `v113.js` (43 checks, also `H=1294`); `v43c` (seven-step city plan), `v59` and `v78` (the opening's trap house passes two steps), `v70` (the first buying step), `v108` (diagnostics) brought in line. v112's dry run records a headline in its own key (`N.hl112`).
- v113b: `v113.js` (55 checks, also `H=1294`); `v68` (the decision waits, nobody answers for us), `v79` and `v105` (diagnostics) brought in line.
- v114: `v114.js` (79 checks, also `H=1294`); `v113` (the flair reads as running text); `dup.js` 0 (six old superseded bodies emptied).
