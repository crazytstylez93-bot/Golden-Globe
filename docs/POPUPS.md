# Golden Globe — every popup, by kind (Session 54, v110)

The owner: *"look over the pop ups for everything and list me which types of pop up we have (any, like missions, etc, building, people files etc) so we can work on them"*.

About 188 popups open in `#modal` (two full-screen ones use their own layer: the front page `#paper` and the deal sheet `#deal72`). They come in **four frames**:

| Frame | What it looks like | How many |
|---|---|---|
| **[62]** the v62 frame — `pop62(id,{ic,kick,title,body,foot,w,cls})` | typewriter kicker over a serif title, ✕ top right, gold corners, sticky foot | ~70 |
| **[AL]** the old `.pop.alpop` frame | icon + h3 head, lines below, its own class per popup, no kicker | ~95 |
| **[ART]** the story poster `.pop` with `.art` | a painted poster on top, title and date, choices or a plan below | 8 |
| **[OWN]** its own layout | built for one thing (the person page, the building file …) | 9 |

**Since v111 (Session 55)** every [AL] popup is dressed in the [62] frame when it opens (`frame111`: the kicker, the serif title, the corner ✕, the gold / bordeaux / plain foot), [OWN] layouts keep their head and get the corner ✕, and every popup fits the view by its size (drawn up to 1.3× larger, or down to 0.8×). `tools/tests/pops111.js` opens ~95 of them and measures each. Parts 2 and 3 (v112, v113) rebuild the most-opened files and the money, missions and organisation popups inside the frame.

**Since v112 (Session 56)** the story posters carry their kind in the top-left corner and their own colours (`KIND112`: MAIN STORY, FAMILY, QUEST, TROUBLE; the temptation and the Don's decision boxes their tag too), chips for what every choice gives, seals with a risk ring, faces, the receipt after the choice and 📖 THE STORY SO FAR (`journal112`, 62 `.jr112p`).

**Since v111b (Session 55)** the [ART] popups wear the frame too: the trade screens (`.plan`) and the story posters get the kicker inside the painted title and the corner ✕ (a trade screen: Cancel; a story from a candle: decide later; a story that must be answered: none), and the trade screens the gold / plain foot. The chapter popups are one (`chapOne111b`: `chPop59` and `chapPop43c` in `.ch78p`); the old monthly briefing (`briefOpen13`'s `.brief13`) is removed. **The two building-upgrade windows stay separate on purpose:** `upg29` (a building's grades) and the HQ upgrades in `est52` (an estate's defence / attack / cover). The audit `tools/tests/pops111.js` + `pops111b.js` opens all 141 popups of this catalogue that can still be opened (the older v24 person page, `buyHome43b` and `famOpen22` are no longer popups of their own); the trip ticket `.rv43b` and the old person pages `.pr25` / `.pr24` are own layouts.

**Since v114 (Session 58)** the fifteen most-opened files are built like the person page (`file114`, frame **[FILE]**): the title on top; the picture left (a portrait, a night scene with the place's emblem, or the city's night plan) with two rings at its foot and the facts under it; the numbers and the content in the middle; the actions as large buttons in a rail on the right (gold first), the secondary parts (inventory, cells, history, the full description) as rail buttons that open a panel over the middle (✔ DONE / Esc). Files: building file, pizzerias, lab, city page, holding, buy a business, fleet of a building, guards, guard a city, spouse picker, promote, appoint, specialist, Send for family, the family card. The HQ keeps its own three columns and gains three rings (defence, attack, cover); the trust document is a broadsheet in three columns. Every other popup lays a long list out on one view (columns, tables side by side, newspaper columns) instead of an inner scrollbar.

**Since v115 (Session 59)** 25 more popups wear the [FILE] frame (`SPEC114` rows through `gen115`): money and law (the ledger, the deal sheet, a number card, the name's breakdown, blackmail, frame, a search, risk, the evidence board), missions (a raid plan, an interrogation, the fall guy, a contract, a conquest step, the corner order, a hit, an operation, a body and its disposal — the ways not open yet sit behind 🗝️ in the rail), organisations (an organisation file, an office with its table split in two, a blood order, the Council, a council charge, a council request). Each has the picture or emblem left with rings read from its own numbers, the content in the middle, the buttons in the rail, and fits one view.

"stk" = stacked through `stack32` (◀ BACK in the banner returns to it; Close shuts all).

**Suggested order to work on:** 1 People files · 2 Building & place files · 4 Money & law (the oldest frames) · 3 Missions · 6 Story & news · 7 Family & social · 5 Organisations · 8 Pickers.

## 1. People — 29

| Popup | Function | Frame |
|---|---|---|
| Person page | `prof24` → `pf40` + `lay49` (+ v75, v105, v110) | OWN `.pf40.pf49` stk |
| Person page, older layouts (only with `OLD40`) | `prof24` v25 / v24 | AL `.pr25` / `.pr24` |
| Street / target person file | `pfile17` | AL `.pf17` stk |
| Family member card (now sends to the person page) | `famOpen22` | AL stk · FILE (v114, the old card) |
| Send for family from Italy | `famImpOpen22` | AL · FILE (v114) |
| Background (six sentences) | `bgPop76` | 62 `bgp76` |
| Personal family tree | `ptree75` | 62 `ptp75` |
| Household file | `house62` | 62 `hh62` |
| A new household | `hhPop44` | AL `.hp44` |
| Partner / marry into the family | `partnerPop44` | AL `.pt44` |
| Spouse picker | `spPop53` | AL `.r53.sp53p` · FILE (v114) |
| Proposal answer | `prRes53` | AL `.r53.pr53` |
| A single's card | `single88` | 62 `sg88p` |
| Nonna's matchmaking | `mmPop104` | 62 `mp104` |
| The bone dice (a child is born) | `dicePop44` | AL `.dc44` |
| Promote | `promoPop50` | AL `.pr50` · FILE (v114) |
| Appoint (seats) | `appoint24` | AL `.ap25` stk · FILE (v114) |
| Portrait viewer | `portrait19` | AL `.pw12` |
| Convince | `cvPop100` | 62 `cv100p` |
| Poach ("Turn X") | `poachPop99` | 62 `po99p` |
| Send a scout / the scout is back | `scoutPop99` / `found99` | 62 `sc99p` / `fd99p` |
| A lawyer's prison list | `lawPop99` | 62 `lw99p` |
| Specialist dossier (passport, LAX stamp) | `spPop46` | AL `.sp46` · FILE (v114) |
| What to do with X (a refusal) | `refPop46b` | AL `.ck46` |
| A small-time job | `jobPop46b` | AL `.ck46.jb46b` |
| Icon legend beside a name | `legend32` | AL `.lg32` |
| A new Padrone | `padPick29` | AL |

## 2. Buildings & places — 52

| Popup | Function | Frame |
|---|---|---|
| Building file | `bf39b` (`openLocation` sends here) | OWN `.bf39b` stk · FILE (v114) |
| The pizzerias' front file | `frontFile87` | OWN `.bf39b.ff87` stk · FILE (v114) |
| Location file (old) / estate file (old) | `openLocation` / `estFile29` | ART `.lfile` / OWN `.lf29` |
| Estate · HQ · a listing | `est52` | OWN `.es52` stk |
| Buy an estate / a trap house | `buyEst29` | AL `.bu29` |
| Building upgrades (the HQ upgrades in `est52` are a different window on purpose, v111b) | `upg29` (v38) | AL `.up38m` |
| Vehicle file / buy a vehicle | `fleetPop43` / `pick43` | AL `.fp43` / `.pk43` stk |
| A building's fleet | `fleetPop87` | 62 `fl87p` · FILE (v114) |
| Guards (one building / a city at war) | `guardOne87` / `guardPop87` | 62 `gd87p` / `gc87p` · FILE (v114) |
| Jobs at a front | `jobPop87` | 62 `jb87p` |
| City page | `cityPop90` | 62 `cy90` · FILE (v114) |
| A local | `local91` | 62 `lc91p` |
| The focus (land, sea, air) | `focus91` | 62 `fo91p` |
| Place window | `prjPlaceWindow` | AL |
| Route A → B | `v10RoutePop` | AL |
| Nonna's Cuts / a sit-down with Vincent | `ncFile43` / `ncPop45` | AL `.nc43` / `.nc45` stk |
| Notice to quit / sell a building | `nqPop45` / `sellPop45` | AL `.nq45` / `.sl45` stk |
| Company manager / leaders & security | `lcManagerPop45` / `lcHoldPop45` | AL |
| Choose a location / market filter | `lcEstBuy` / `lcMarketFilter` | AL |
| Labs: the lab, the bench, add a lab, a research node, the farm atlas | `lc56LabPop` · `lc56Bench` · `lc56Buy` · `lc56Node` · `lc57FarmPop` → `lc56Modal` | AL `.lc56modal` · lab: FILE (v114); the atlas in four columns |
| Lab purity / research lab | `purPop83` / `resPop83` | 62 `lb83` / `rb83` |
| Cash driver · where the product comes from · SD crown · SD ledger | `carPop37` · `srcPop37` · `appointment55` · `ledgerSD55` → `pop37` | AL `.pk37` |
| A new crew for a building | `seatPick29` | AL |
| Patrols / restock | `patrol27` / `restock27` | AL |
| Buy a kind of building | `kindPop104` | 62 `kd104` |
| Trust document · holding · buy a business | `trust35` · `holding35` · `buy35` | AL `.doc35` · `.ho35` · `.by35` stk · FILE (v114) · trust: three columns (v114) |
| Build: every building of a kind · one place of a branch (v238) | `kind238` · `loc238` | `pop62` `.kd238` · `.lp238` · the second redraws itself after a click; from the building file: 📣 ACTIVITIES (v239) |
| The city map of a branch and its rivals (v241) | `map241(s,{c,u,pl})` | 62 `.m241` · three columns (choose · map · the quarter) · redraws itself after a click; from the build window, the first step, the page of a branch and a building's file; TAKE OVER goes through the deal sheet |
| The haul room (v242; was the fence list) | `haul242(sel)` (`fence92` leads here) | 62 `.fh242` · left the list, right the fences and their bars · two tabs: the haul, the stamped kilos in our houses · redraws itself after a click |
| The empty house after a raid (v242) | `house242(id,next)` | 62 `.ho242p` · burn, leave or keep; KEEP goes through the deal sheet |
| 📐 What places hold (v242) | `holds242` | 62 · one table, 16 rows, theirs and ours |
| The seats of a car (v242) | `panel242`, open = `CAR242` | a panel on the plan board, not a window: the middle stays in view; Escape or ✔ DONE closes it |
| Between us (v243) | `enemy243(id)` | a block in every organisation's file (`org34`); THE TREE, BRANCHES and 📜 HISTORY open from the file: the tree as its own popup, the other two as panels |
| They come for us (v244) | `POP244.tg(id)` | the raid: who, when, how many, what they carry, what lies there, our defence; SECURITY, MOVE THE GOODS, LAY BAIT, HIT THEM FIRST, SIT-DOWN. Also `POP244.lk(b)` who links a front, `.mv(b)`, `.bt(b,from)`, `.rn(f)` the bait run, `.cs(id)` who did it, `.rg(f)` what they owe us |
| Campaigns of a branch · its specialities (v239) | `camp239` · `spec239` | 62 `.cp239` · `.ss239` · redraw themselves after a click; from the branch page and from every building's window; the specialities have 📍 THE AREA at the left, a gold border on the best there and ★ USE THE BEST (v240); the campaigns open with the season (v240) |
| A building of a branch, ours or to buy (v239) | `file239` · `buy35` | FILE: picture · ledger with the total · 📣 ACTIVITIES, 🏷️ SPECIALITIES … SELL / BUILD, CLOSE / CANCEL low right; also Nonna's Cuts (`ncFile43`) and the family pizzerias |
| Trucks to other cities | `hubRaw82` | 62 `hub82p` |
| Affiliate set | `muscleRaw82` | 62 `ms82p` |
| Contractors · a routes section · World Routes · one route | `pickPop80` · `secPop80` · `worldPop80` · `corrPop80` | 62 `bk80p` · `lg80p` · `wr80p` · `cr80p` |
| A Bone 17 crew / the crew list | `crew81` / `listRaw81` | 62 `cw81` |

## 3. Missions & jobs — 30

| Popup | Function | Frame |
|---|---|---|
| Heist / raid / breakout plan | `open94` | 62 `pl94p` (2,440 px) |
| GO · the chase (two steps) · the haul room · the getaway | `go92` · `chase92` · `fence92` · `getaway92` | 62 |
| Plant the evidence | `plant92` | 62 |
| Old mission planner / action plan | `renderPlanner` / `openActPlan` | ART `.plan` / AL `.plan` |
| Operation on a person / get rid of a body | `opModal17` / `dispModal17` | AL `.op17` / `.disp17` |
| Kill / abduct attempt | `hit25` | AL `.hit25` |
| Pick a contract team | `jPick27` | AL `.jb27` |
| Mission claimed | `claim27` → `pop37` | AL `.pk37` |
| MISSIONS / a reward collected | `ms78` / `rcpt78` | 62 `ms78p` / `rc78` |
| Chapter (one since v111b: the story's and the Path's) / step sealed | `chapOne111b` ← `chapPop43c` · `chPop59` / `show59` | 62 `.ch78p` / AL `.w59` |
| The road up | `openGoals` | AL |
| Conquest | `cqPop79` | 62 `cq79p` |
| Jobs board · Hall of Fame | `jobPop79` · `famePop79` | 62 `jb79p` · `hf79p` |
| Add a crew · training camp · the raiding teams | `addRaw81` · `trainRaw81` · `raidRaw81` | 62 |
| A new corner crew / the crew is full | `crewOpen25` / `spin25` | AL `.nc25` / `.sp25` |
| Epilogue | `epilogue20` | AL `.epi20` |

## 4. Money & law — 41

| Popup | Function | Frame |
|---|---|---|
| The ledger | `ledger36` | AL `.lg36` |
| The deal sheet (bargaining) | `sheet36` → `sheet82` | AL `.ds36.ng82` stk |
| Bought with dirty money (v300) | `list300()` | 62 · a row a buy: when, how much dirty, the chance, COVER IT UP |
| FLIP / Our source / Wants out (v301, one window since v303) | `src301(id)` | 62 · his sketch: four ways, PROTECT · REMIND · LET THEM GO, two fears, the chance and AGREE left, the list in the middle, the ledger right |
| New order (v301) | `newOrd301(kind,scope)` | 62 · one drop-down for the kind, one for the place, the detective, the price a month |
| A cover (v302) | `cover302(id)` | 62 · three numbers, three ways, who takes the blame |
| Protect (v302) | `prot302(id)` | 62 · hunted by, days, chance to live; guards, safe house, another city |
| Send a lie (v302) | `send302(id)` | 62 · trap house, transport, false address, false day; to whom, where; believed, days, traced |
| Threatened, beaten, hunted, the hit failed, safe house hit, killed, disappeared, nobody came (v302) | `show302(e)` | 62 · picture left (`sh285`), person, one line, the numbers right |
| Gifts, bribe, threat, blackmail (v303) | `pick303(id,g)` | 62 · cards to tick, green = chosen, green edge = what they like most; gifts with four tabs, search, two drop-downs, + MORE; DONE |
| Remind (v303) | `rem303(id)` | 62 · three cards, a click does it |
| Let them go (v303) | `free303(id)` | 62 · what they told us, when we can ask again, yes or no |
| Their ledger (v303) | `book303(id)` | 62 · numbered lines, OPEN on each, ten a page, GET MORE INFO |
| Get more info (v303) | `who303(id)` | 62 · portraits of commanders, lieutenants, made men with the days between news |
| The bar clean / dirty in the deal sheet (v300) | `draw300()` in `deal72` | part of `#deal72`: the bar, the chance, the seller +5 / 10 / 15%, the ways to hide it |
| The pay sheet | `deal72` | OWN `#deal72` |
| A number (dirty / clean / heat / people) | `full67` | 62 `f67` |
| A reputation breakdown | `full53` | AL `.r53` stk |
| All numbers | `pop60` | AL |
| Risk & heat · officials | `riskPop62` · `offPop62` | 62 |
| Blackmail · frame · search for material · take a relative | `bmPop41` · `frPop41` · `srchPop41` · `relPop41` | AL `.bm41` · `.sr41` |
| The outcome (blackmail / frame / bribe) | `show51` | AL `.o51` |
| A raid heads-up / the evidence board | `coverPop42` / `board42` | AL `.rd42` / `.bd42` |
| Interrogation | `intPop46` | AL `.in46` |
| A fall guy / a ransom note / a temptation | `fgModal18` / `ransom24` / `tmModal` | AL |
| Trade screens: connections, the cartel sit-down, a shipment, a street line, ship it home | `openConnect` · `openNegotiation` · `openOrder` · `openLineModal` · `openShipHome` | ART `.plan` |
| Project window | `prjWindow88` | 62 `pjw88` |
| Ask a contact · receipts | `askPop59a` · `rcpt62` | 62 |
| Stakes / contacts / log | `listPop59a` → `win59a` | AL `.w59a` |
| Invest · the yearly meeting · a request · the clipping | `inv99` · `meetPop88` · `rqPop88` · `clipPop88` | 62 |
| The Table · ask a deal · a favour · an info chip | `tableRaw82` · `askRaw82` · `favRaw82` · `hiredBind82` | 62 |

## 5. Organisations — 11

| Popup | Function | Frame |
|---|---|---|
| Organisation file / a rung / an office | `org34` / `rank34` / `offRole34` | AL `.org34` stk |
| A crew we know | `crewPop82` | 62 `cw82` |
| City sit-down (the three cartels) | `sit91` | 62 `sd91p` |
| A council request | `rqMeeting` | AL `.council20` |
| The Council · before the Council · X asks | `council46` · `chargePop46` · `ckPop46` | AL `.cl46` · `.ck46` |
| Blood (kill · abduct · torture) | `blood46` | AL `.bl46` |
| Telegram / first contact | `telegraph23` / `talkOpen23` | AL `.tg23` |

## 6. Story & news — 11

| Popup | Function | Frame |
|---|---|---|
| Story event (the opening, quests, choices; kinds since v112) | `popup(o)` → `build112` | ART `.pop.story69.k112` |
| A chapter poster (v113: the objective, four choices) / a city poster (s/7, THE PLAN NOW) | STORY `c113_<i>` / `citystep` → `popup` → `build112` | ART `.pop.story69.k112` |
| Every story poster's flair (v113b: THE SCENE, a quote, ON THE STREET) | `popup` wrapper → `flair113b` | inside `.story`, `.fx113b` |
| An alert / the reports list | `openAlert` / `v9AlertList` | AL |
| Monthly briefing (one since v111b) | `briefOpen13` → `brief64` | 62 `b64` |
| Needs you & reports | `more64` | 62 `m64` |
| The Don's decision / what you decided | `dec68` / `hist68` | 62 `d68` |
| The front page | `gazette25` | OWN `#paper` |
| A tutorial / HOW DO I GET THERE | `tut103` / `how107` | 62 `tu103` / `hw107p` |

## 7. Family & social — 13

| Popup | Function | Frame |
|---|---|---|
| Sunday dinner at Nonna's | `showDinner33` | AL `.din33` |
| Plan an activity / a calendar activity | `plan33` / `calPop43` | AL `.plan33` / `.cal43` |
| The family calendar | `cal81` | 62 `cal81p` |
| An activity / recent nights | `actPop83` / `recentRaw82` | 62 `ac83p` / `rn82` |
| A parish event | `evPop88` | 62 `ev88p` |
| The Board Feast | `showFeast35` | AL `.fe35` |
| An event over / home from a trip | `showFin43` / `show43b` | AL `.fin43` |
| The vacation window / the trip review | `bld43b` → `draw43b` / `rev43b` | OWN `.vb84` / `.rv43b` stk |
| A home abroad | `buyHome43b` | AL `.bh43b` stk |

## 8. Pickers & helpers — 7

| Popup | Function | Frame |
|---|---|---|
| The seat picker | `seat98` | 62 `st98` |
| Fill the seats / auto-fill (old) | `fill98` / `afPop43c` | 62 `fl98p` / AL `.af43c` |
| Are you sure? | `ask98` | 62 |
| Small generic boxes | `pop37` · `pop60` · `lc56Modal` · `win59a` | AL |

Not in `#modal` (hover cards and floating cards, listed for completeness): the Organigram card `#hc45b`, the crew sheet `#hc81`, the HOW light `#hl107b`, the map box `#mb106`, the seal `#fx68`, Mass `#ch33`, the calendar card `#cal43c`, the Path card `#path59`, the MISSIONS chip `#ms78`.

**v143 (Session 83):** `cl143` — the clean-up popup (`cleanPop143`, `pop62`, class `mv138p who140`, 1300 wide): a line of facts, WHO DOES IT (three cards, the chosen one with a gold border), WHAT IS DONE (a table with YES / NO chips), one line with the chance before and after, the day of the report and who may stand in the file; foot: DO IT (the deal sheet), LEAVE IT AS IT IS, Not now. A toggle redraws the popup in place (`noPush`). The person's card (`pfile17`) gets one or two blocks under its lines (`.sh143`): GONE SINCE, PROTECTION with the four FIND buttons.

**v144 (Session 84):** the evidence board (`board42`, its own window `.bd42`) is dressed by `dress144`: cards with an orange ring and ↗ chips, a drawn red cross, stamps; a fourth group "The law on the file" under the witnesses; the legend of the marks; 📂 Open the file in the foot. Two new popups, both `pop62` with class `mv138p who140`, 1300 wide, three cards in a row (`.ob143w`): `lk144` (📰 a leak: three stories, each with its need, its price and LEAK IT) and `tp144` (🎯 a rival's crime: one card a gang of the district with what we know, the relation, the chance and HAND THEM OVER; one line on what it costs when the street learns it). The person's file gets a block ON THE BOARD (`.al144`).

**v173–v175 (Sessions 103–105, overseas logistics; written here in Session 105):** four new `pop62` popups, 1300 wide, in the one design language. `lk173:<id>` — where a building abroad sends (Holds, Sends to, Comes in from, On the road, a grid of target cards `.op173`, ⓘ); `wh173:<cont>` — where the goods are on a continent (a table: every building, the road, what no building holds); `rb175:<id>` — the route builder of a berth, cove or airstrip abroad (Holds, Routes from here with SEND NOW / PAUSE / ✖, then one section a kind — container ship, mother ship, cargo plane — with an end card `[data-mk175]` each: the legs as chips `.lg175`, days, price a run, chance a run is seized, the lock in red; ours marked ✔ and green). Openers: the 🔗 chips, 📦 Where it is, 🧭 on Ports & Landings and on the Sea & Air Routes page. No new `SPEC114` row (none is a file).

**v205–v208 (Session 114; written here with v208):** all `pop62`, in the one design language. v205: the give-a-job sheet (`give205`), the job card (`job205`), the firing sheet (`fire205`), the card of somebody put out (`out205`). v206: no popup of its own — the strip 🌉 THE BRIDGE stands in the case file. v207: `call207` (call in a favour, 1400 wide: the face, what it buys, the chance of a refusal), the ask-the-ear popup (`askPop207`), the rat's card (`ratPop207`). v208: `home208` (the home, 1500 wide: the plate, four facts, the tree under the roof, who moved out, a grown child at home) and `gift208` (buy them a home, 1800 wide: three selects, the kinds, the steps, the reasons, the wills; its button is a `DEAL72` row).

**v209 (Session 115):** one `pop62` popup, `seat209`, 860 wide (`seatPop209`): the kicker LA CATTEDRALE · THE PAPAL SEAT; who sits (gold card; bordeaux when the chair is empty); the line if he dies (three rows, the live one lit; the council as outline pills with each chance); stepping down (− age ＋, SET THE AGE, NO AGE); who sat before; foot: gold 👑 GIVE THE SEAT BY MY WORD (opens the ordinary seat picker), Close.

**v210 (Session 115) — no new popup:** an official's file (`offRole34`) shows only the rows its popup holds (`off210()`), the seats on our payroll first, with a line "Showing N of M seats"; the search finds the others. Your name › Places is a sheet of four columns past 24 places (`plGrid210`). A notice to quit (`.nq45`) closes when the lease is ended from it.

**v212:** `league212(city)` — the league of a city's crews (`pop62`, id `lg212:<city>`, class `lg212p`): place, medal, hustler, district, output of the year, what the medal brings; foot 🏛️ THE HALL OF FAME · Close. Opened by 🏆 THE LEAGUE on the Bone 17 Tree.

**v213:** `bonus213(crew id)` — a bonus by hand (`pop62`, id `bn213:<id>`, class `bn213p`): four size tiles, each a pay button through the deal sheet; opened by 🎁 BONUS in the league's table. `champ213(i)` — a champion crew of the Hall (`pop62`, id `ch213:<i>`, class `ch213p`): the hustler on top, the crew below, 🏠 GIFT A HOME on each (v208's `giftPop208`); opened by a click on a champion card.

- **Session 115, v217–v221 (popups, all `pop62`):** `tb217:<id>` La Cattedrale's table (everyone speaks once, four rulings); `cw218:<id>` the crew's page (👥 in the league: the people, their names, jealousy, MAKE HUSTLER, the answers to a dealer who asks); `gf220:<n>` a gift from Luis; `sy220:<n>` the street remembers; `lg212:<city>` the league is the city's screen with four tabs since v221 (`[data-tb221]` shows `[data-pn221]`; nothing is rebuilt).

- **Session 116, v223–v235 (popups, all `pop62` unless said):** `tb217:<id>` is now a meeting (🤝) or La Cattedrale's table (⛪) with the demands and the bar; `tn223:<id>` a man who may turn; the leaders' quarrels, promises and permissions use one frame (`.dw227p`); `pts228` Respect and Influence (what a name can buy); `tc232:<id>` a sworn man or a manager before the table; `cn232:<id>` a candidate for the oath; `show234(city)` the city's league with the tab The rivals. **v235, no new popup:** the organisation's file (`org34`) has the card of who they are under the picture and the rail panel 🎭 How they look (`lk235`).
- **The big show (v245):** `show245(kind,o)`, no file: a full-screen scene over everything (`#sh245`), closed by a click, Space or Escape; `SC245` has the kinds. Off: Menu › Big shows.
| What will they find? (v246) | `POP246.find(key)` | `pop62` "find246", class `p244 p246`: the ways left, who and what right, the two readers below; LAY IT READY (deal sheet) · QUIET AFTER ALL · ◀ BACK TO THE PLAN |
| The stories we told (v246) | `POP246.list()` | `pop62` "list246": stories with how they stand, the dead we have, the crew that does not exist |
| The family table (v247) | `openingStory()` | the first story poster (`k112`), with the signed paper `.pa247` under the choices; picture `story_table` wide in the band (v256), else `story_open` |
| Who knows (v248) | `POP248.list(id,name)` | `p248`: left the houses that were found, right the chain (five steps), the man with his seven ways, MORE NAMES, the police line |
| The Crime Book (v249) | `POP249.who / carry / put / trap / fi / luis` | `p249`: who did this (six best, the search, the reasons), who carries it (contacts left, five ways and four people right), put something on him, the trap, the informant, Luis at the table |
| The rat (v207, since v249) | `ratPop207()` | `rp207 p249`: the table with its faces, what was said and given away, six decisions |
| The scene board (v250) | `POP250.board(body)` | `p244 p246 p250`: who lies there and what lies on them, who did it, the coroner; two readings with their reasons |
| The coroner's office (v250) | `POP250.cor(file)` | `p250`: three people with face, type and nerves; with a file the five favours |
| Who sits for it (v251) | `POP251.list()` | `p244 p246 p251`: everybody who sits for what we said, ours, what the dead weigh, bodies laid on us |
| An appeal turns, somebody asks, he offers names, he came back, a body on ours (v251) | `POP251.turn / kin / talk / back / rv(id)` | `p251`: the person, the reasons, two to four answers |
| Luis on death row (v251) | `POP251.luis()`, `POP251.sign()` | `p251`: the date, five ways out with their chance and reasons; who signs for it |
| Where shall it go (v252) | `POP252.where()` | `p244 p252`: a sum, four ways with a slider, the mix with its reasons, SEND, KEEP IT RUNNING |
| Give in our name (v252) | `POP252.gift()` | `p251 p252`: five houses, three sums, what is reasonable, our cover, the brass plates |
| The Plaque and the Reporter (v252) | `repPop252(x)` | a story pop-up with four answers |
| Projects that wash (v253) | `POP253.list()` | `p244 p252 p253`: five numbers, a row a project with a slider, the auditors, who can lean on them, Serrano Vista folded |
| Which project takes it (v253) | `POP253.find()` | the sum, how dirty, three orders; LOOK AT IT opens the project window filled in |
| A letter, a partner who asks, the till is short (v253) | `POP253.aud() / pa() / th(id)` | `p251 p253`: the person, the numbers, four or five answers |
| Three cards (v254) | `POP254.draw(n)` | `p244 p254`: three cards, one stays for life |
| Who waits for a card (v254) | `POP254.list()` | a button a person; LET THEM ALL CHOOSE |
| The wall and a trophy (v254) | `POP254.wall(b)`, `POP254.tr(id)` | `p254`: frames; its story, take it down, sell, give, fetch it back |
| A small event (v255) | `POP255.open(id)` | `p251 p255`: a face, the text, what he would do himself, three answers with their effects |
| What came of it, what happened before (v255) | `POP255.end(L) / log()` | `p255`: the result in the same window; the last twelve |
| A road that comes back (v257) | `open257(k)` | the story poster (`k112 thread`, story id `th257`): its picture, a voice, take it / your way / leave it / a last word |
| The book (v257) | `POP257.book(tab)`, `journal112()` | `jr112`: BURNING, 🧵 THREADS and 🎁 WHAT STAYED (v258), BURNING LOW, ROADS WE WENT, OUT, EVERY CHOICE |
| A road (v257) | `POP257.road(k)` | `rd257`: its picture, hint, what you said, whose it is; call it back: table, one of ours, a favour |
| A last word (v257) | `show245("snuff",o)` | the candle that goes out (`m_candle`) and the closing line |
| A thread (v258) | `POP257.thread(k)` | `pt258`: the cord, the scene, one of ours / money / a favour, the pair it lies close to, let go of it |
| The last knot, two threads meet (v258) | `POP257.tend(k)`, `POP257.join(j)` | the story poster (`k112 knot`, `k112 twine`; id `th258`) |
| Something you left lying (v259) | `POP257.back(id)` / `open259(id)` | the story poster (id `bk259`; IT COMES BACK or 💼 A JOB COMES BACK), with PLAN IT or PICK THE TEAM on the receipt |
| What sleeps in a chapter or a city, one matter (v259) | `POP257.grp(g)`, `POP257.see(id)` | `rd257p`: the picture, what you said then, the cards; call it back with a table, one of ours or a favour |
| Crews with a name, one crew (v260) | `POP260.list()`, `POP260.crew(id)` | `p260`: the banner, who they are, what the name does, the last jobs; the player may change the name |
| Tied for good (v258) | `show245("knot",o)` | two cords tie themselves between the faces, and what it left |

**v354 (Session 129):** `board42` draws the new board (`.bd42.bd354`, the whole window, not a paper: it is no longer in `KIND114` and `SPEC114`); `wall354` (`.wl354`) all cases, `drawer354` the closed ones, `info354` (`pop62`, `.p322.p323`) a suspect, the victim, the hidden links, the lawyer; `way323` carries the strip `.sr354` on top. `dress144` is gone.
**v355 (Session 130):** `sec355` the board of a secret account (`.bd354.bd355`), `link355` a link with three ways, `hunter355` the investigator, `din355` a dinner with the banker, `find355` a lawyer or official to hire in place (all `pop62` + `stack32`); `night355` is no pop-up but a layer of its own (`#ln355`) that waits for a choice.
**v356 (Session 130):** `wall356` the wall against a rival (`.bd354.wl354.wr356`), `info356` a polaroid on it, `pick356` HANG PROOF (`.p322.hg356`).
**v357 (Session 131):** `kills357` KILLS of a person (ALL, PRINCIPAL, ACCOMPLICE), `dead357` one of the dead, `list357` ADD A CREW, `save357` SAVE CHANGES or SAVE AS NEW (all `pop62` + `stack32`).

**v358 (Session 132):** `trip358` a journey from the album, `phase358` one phase of a project large (both `pop62`).

**v360 (Session 134):** `rise360(id)` an official wants more · `sac360(sid)` sacraments · `san360(sid)` sanctuary · `fam360(sid,fid)` a family of the parish · `sell360(id)` sell what we know · `eve360(n)` an evening. All `pop62` with the portrait left (`dn269 w269`). The gift window has drop-downs for quality and for whom, and ENGRAVED; the dinner window BRING; the bribe window AS and THROUGH; the frame window AFTER, HOW and LOOKS LIKE.
- **v362:** `ai318:<artist>` with the tab CALENDAR (`calD362`), `sg362` the signing session (`signP362`).
- **v363:** `led363` the ledger of a holding or of all.
- **v364:** the events and the talk shows of an artist, the nominees, the bill, the podcast of a house. **v365:** `ac365` in one of our houses, `wl365` the whole label.
- **v366:** `tm335` the teams, `pd366` the podcast table, `dr366` the directors, the contract of a director, `sw335` the people of a team or "no room".
- **v367:** `cv367:<artist>` the convoy, `sh367` the car shop and our garage.
- **v368:** `upg29` (two lists), the table of all upgrades `all368`, `spec239` / `loc238` / `camp239` as tables with two tabs, `tours368` the tours of Golden Ear Talent.
- **v369:** `vi369:<artist>` storyboard and shoot, `vr369:<song>` the result, the tab VIDEO of a song, the wall with three tabs, the story of the day on the set. **v370:** the comfort line in `to292`, the table COMFORT in `tl293`.
- **v372:** `jb372:<name>` the job of a person of show business: THE DESK, THE LESSONS, THE CAMPAIGNS, THE SET, THE STUDIO, THE SHOW, DEMOS, TOGETHER; in the colour of the trade.
- **v373:** `tr373:<name>` the skill tree of a person of show business, `trs373` everybody of ours with their points; START OVER pays through the deal sheet.
- **v376:** `fp43` the buy window and the file of a vehicle of ours; `op376` its options (AGREE pays through the deal sheet for a vehicle of ours, else the ticks wait for BUY); `cars376:<job>|<car>` the whole car list of a job.
- **v380:** `st380` SONGS & RELEASES of a streaming building (a switch with the podcast page); BOOK opens the calendar, `#pok362` pays through the deal sheet.
- **v381:** `al381:<name>` PUSH ALBUM: no price (the recording stands in the month of the artist); a click opens the calendar with the booth days.
- **v382:** `gs382` GROUPS (OUR OWN, CASTING, SIGN A GROUP); `gp382:<name>` the page of a group; an offer with money in it goes through the deal sheet.
- **v383:** the stage in `gs382` and `gp382`; `bd383:<artist>` LIVE BAND; `pt383` a place for a musician; START, MAKE THE SWITCH and a new scout pay through the deal sheet.
- **v377:** `ve377:<p|t|f>:<id>` the vehicles of a plan, a running tour or a saved fleet (four tabs; BUY WHAT IS MISSING pays through the deal sheet); `fl377` the fleets and every tour vehicle.
- **v375:** `op375` the options of a car (AGREE pays through the deal sheet, BACK throws the ticks away); `cv375:<song>` the cover of a song or album.
