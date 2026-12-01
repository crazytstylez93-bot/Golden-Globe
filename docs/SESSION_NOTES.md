# Golden Globe — session notes (archive)

Per-version notes, newest last. Append a `## Session N` entry here after every request that changes the game (next free: **4**).
Do not read the whole file at the start of a chat; search it by version (`v9`, `v12`) or by system name.

## Session 1 (30 Nov – 1 Dec 2026): v1–v8

*1 December 2026, session 2 (v11). v5–v11 are merged into `main`.*
**Version 1 is built: `GOLDEN_GLOBE.html`** (repo root, about 130 KB, one file, works offline from `file://`).

What it has:
- Godfather theme with the top bar (dirty and clean cash, empire, heat, date) and all 10 tabs with their sub-tabs.
- Time controls bottom left (▶, ×1, ×2, ×4, ×8; 2 s per day at ×1, adjustable in Menu); the Log bottom right (filters, does not pause).
- The opening story pop-up (Capone-style poster art, A/B/C/D choices, pauses the game).
- The LA map: 24 hand-drawn districts after the owner's style map, highways with shields, sea, pier, compass; zoom, pan and pinch; overlays (Districts, Control, Heat, Wealth, Bone 17); layers (Spots, Crews, Transport, Highways); a legend.
- The district panel: Overview, Powers, Build (suitability, slots, costs; building itself opens in v2) and Missions (v3).
- Rival spots placed by the game (red shapes, owner colour as the outline); hustler dots on the corners and cars running safe → trap → corner when zoomed in.
- Rival shipments in blue: ship → port → box trucks; mother ship → speedboats → marina → vans; plane → LAX → vans. The number of vehicles is calculated from the load and the capacity.
- The Logistics Transport Planner; the Finances bribe catalogue (police, federal, judges, prosecution, military, docks, airport, border, politics), all locked with unlock conditions.
- The Underworld connections board with red threads from gang to patron.
- Monthly wage and costs; daily street talk, law sweeps and shipment notes; autosave every week, plus export and import.

Tested in headless Chromium (desktop and Pixel 7): no page errors, no sideways scrolling on the phone.

**v2 (same day): targets and missions.** The map now shows only Bone 17 and La Cattedrale (our spots, our teams).
- **Control panel:** clicking a district lists its gangs by control %, highest first. Clicking a gang opens its hierarchy (District Crown, Set Commanders, Lieutenants) and its locations, shown as ???? until uncovered.
- **Targets:**
  - a person: Meeting, Kidnap or Kill;
  - a location: Scout, Raid, Burn down or Drive-by (hit spots are out of work for 10, 14 or 45 days).
- **Mission planner:** pick the team and a leader, and a risk meter shows the breakdown (base, guards, gang strength, police heat, team skill, leader buff, intel).
- **Missions on the map:** teams travel as gold dots on a gold dashed line.
- **Results:** reports go to the Log and to Missions › Reports. Prisoners can be interrogated, ransomed, released or made to disappear. Product from raids goes to the stash, which can be sold to a fence. Gangs you hurt can retaliate.
- **Recruiting:** Contacts can be met ($100) and recruited (trust 75+; the Italian crew needs Adri or Respect 3; Adri himself needs Respect 10). Each recruit has skills (combat, stealth, driving, talk) and maybe a leader buff.

**v3 (same day): the painted map, two screens, alerts.**
- **The map is the owner's painting** (`images/maps/los_angeles.webp`, 1122×1402). The 24 district outlines were measured on it (`tools/measure_districts.py` → `data/la_districts.json`, embedded in the HTML as `MEASURED`). Our crest is drawn over the painted city seal.
- **Map filters from the templates:**
  - 🦴 Bone 17 = gang template (safe, trap, front);
  - ⛪ La Cattedrale = cartel template (HQ, warehouse, lab, farm);
  - plus Teams and Transport.
- **Top bar:** the speed buttons sit left of the date and time (the time of day is shown).
- **Alert tiles:** Stellaris-style square tiles at the top of the map. Left click opens the report, right click (or a long press) removes it. Normal tiles fade after 25 s; important ones stay and are red: monthly earnings, police, raids, kills, kidnaps, retaliation, casualties.
- **Two screens (2560×1440):**
  - ⧉ Map window opens `GOLDEN_GLOBE.html#map` in its own window; the main window is the management screen. They talk with postMessage.
  - The main window owns the game: clock, saves and story. It sends the whole state every second and the clock every 50 ms.
  - The map window sends commands back: play, pause, speed, missions, removing alerts.
  - ⛶ makes either window full screen.
  - Wide screens (1900 px+) get a zoomed-up interface.
- **The clock** runs on its own 100 ms timer, so it keeps going when a window is covered.
- **Download:** `python3 tools/pack.py` → `dist/GoldenGlobe.zip` (GOLDEN_GLOBE.html, images/, README). `dist/` is git-ignored.

**v4 (same day): correct borders, building, location files, world and states, connections.**
- **District outlines re-measured (v2 method, `tools/measure_districts.py`).**
  - The painting is split into patches by its cream borders (top-hat line filter) and the highways.
  - Seeded patches belong to their district; every other patch (highway pieces, unnamed painted zones) joins the neighbour with the closest colour.
  - 3 manual cut lines cover places where the painted border is too faint (Marina | Inglewood | LAX, Hawthorne | Gardena).
  - No unnamed districts remain.
- **Building icons from the templates:**
  - 🏩 safe, 💣 trap, 🏪 front; 🧠 HQ, 🏦 warehouse, ⚗️ lab, 🌾 farm;
  - specialisations: 🍕🥩✝️💀💋🎶🏨 / 🧵🖋🕊🏨 / 🧊🍄📦🫒🧀🍾🍷 / 🦆🐓🐐🐷🐄;
  - shown on map markers and in the legend.
- **Build tab:**
  - Sections: 🦴 Bone 17 (safe and trap: apartment, row house or duplex priced by wealth; 7 fronts) and ⛪ La Cattedrale (4 HQs, 7 warehouses, 5 labs, 3 farms).
  - Each row has its icon, a fits/no tag with ⓘ (the reason plus the doc text), 📜 for the full description, the price, the monthly figures, its ⚡, and BUY in green or red.
  - Buying is real: clean money is spent first; dirty money raises heat.
  - The monthly report adds building revenue minus overhead and security.
  - Bone 17 buildings count in the control %.
- **Descriptions:** `data/buildings_text.json`, extracted from the OPERATION STRUCTURE docs. Six buildings without doc text got our own short descriptions (marked). Prices for Silk Vice, Éclypse Hotels, Monarch Hotel, SuiteSupply and Notte Bianca are our proposal (marked).
- **Location files (pop-up):** core data on the left; inventory, vehicles, people and history on the right. They open for our spots (map click) and for rival spots (📂 in the panel), with action buttons.
- **World and USA maps:** continent and state shapes come from the owner's Project Zomboid map data (`data/geo_world_usa.json`). Breadcrumbs: World › United States › California › Los Angeles.
  - **Continents:** North America is open. The others open with **🔎 Send people to search for connections** (team talk skill plus respect decide it; costs money and days).
  - **Offers per continent:** bulk deals, plantation land, routes.
  - **Negotiation pop-up:** pick the negotiator and the approach (respectful / hard bargain / intimidate). The chance depends on talk, respect and regional reputation.
  - **ORDER shipments:** choose the amount and the transport. The number of trips is calculated, the receiving building is required, and there is a seizure risk. The shipment is animated on the world map.
  - **States:** ★ marks the hub cities (`data/us_hubs.json`, gangs and bikers per city). Opening a state needs empire ⚡ (10, then +10 per extra state) plus $50,000.
- **ⓘ icons** replace the page intro text; money changes float up from the top bar.

**v5 (same day): the owner said "do all of these" to the nine tab ideas plus the tips.**
- **Map**
  - **Street lines:** 💊 on your own trap house: product, purity, starter or solid, and 2–3 crew on the corner. Net income per CREW_LINES is paid daily into dirty cash. 20% renta goes to La Eme when the strongest gang is Sureño. Lines add heat and 0.5⚡ of Bone 17 power. Gold hustlers sit at the corner and a gold car runs safe house → trap → corner.
  - **District action bar:** 🔍 scout, 🏩 cheapest safe house, 💊 line, 📍 zoom, ⚙️ manage (opens the management screen).
  - **🧭 Plan mode:** pauses the game; districts are tinted by risk, with labels for free slots, heat, risk and your ⚡.
- **Operations**
  - **Empire table:** sortable, net per month in green or red, 📍 per row, click opens the location file.
  - **Production chain:** farms → labs → warehouses → trap houses → street lines, with the bottleneck in red. Warehouse storage of 500 / 2,000 / 10,000 kg is [PROPOSED].
  - **Street Lines list:** close a line to free its crew.
- **Finances › Laundering:** a slider per front, up to its monthly revenue, with a 10% fee and heat for big washes.
- **Missions**
  - **Crime wall:** the Intel tab pins known spots and people under their gang and district with red strings, showing raid risk and loot.
  - **Opportunities:** about a 16% chance per day of a timed offer (an easy target with −20% risk, a name and a habit with −15%, or a buyer paying +30% for the stash). Shown under Missions › Offers and as an alert tile.
  - **Crew levels:** XP per mission; each level adds +1 to the skill used (at most +3). From level 3 a crew member is a veteran: their leader buff is 5% stronger. Levels are shown as ⭐.
- **Tips**
  - Green or red numbers, 📍 show-on-map everywhere (with the map window open, it focuses that window).
  - An ACQUIRED / LINE OPEN / SOLD / GOAL COMPLETE stamp.
  - **🎯 Goal chip in the top bar:** 12 goals in a row (click for the list), each with a reputation reward.

**v6 (same day): the owner said "do all the not built yet".**
- **Region maps abroad.** The world map projection is fitted on the continent outlines: x = 2.596·lon + 480.7, y = 249.9 − 2.965·lat.
  - 37 regions in total: Mexico & the Caribbean (incl. the Florida Everglades), South America, Europe (Calabria, Liguria, Tuscany, Abruzzo, Naples, Rotterdam, Antwerp, Galicia), Asia (incl. the Dubai bio-domes), Africa and Oceania.
  - Opened from the world panel (🗺️) or by double-clicking an open continent. Breadcrumbs: World › Continent › Region.
  - Region markers carry type icons and your buildings.
- **Building abroad.** Only La Cattedrale builds abroad: HQ, warehouse, lab, farm. Farms need plantation land rights on that continent (a land deal) plus the Queen's Night. Dubai bio-dome farms cost +50%.
- **New offers:** NA has Sinaloa cocaine and Dominican land; Africa and Oceania each get land.
- **Queen's Night discovery:** the first land deal triggers the story pop-up "The Golden Resin" (A–D choices), which unlocks QN products, farms, and Gold Rocks / Liquid Gold in labs.
- **Production (1st of the month):**
  - Farms: resin → pure Queens Powder, stored on that continent (80 / 270 / 630 kg).
  - Labs (LAB OUTPUT doc capacities) cook meth, fentanyl, crack, Gold Rocks or Liquid Gold; choose in the lab's location file.
  - Inputs: precursors $1,500/kg meth and $6,000/kg fentanyl [PROPOSED]; crack uses cocaine ÷0.75; GR/LG use Queens Powder 1:1.
  - Labs abroad use the continent's stock; LA labs use the LA stash.
  - A 🏭 production report arrives as an alert.
- **🚢 Ship home:** product goes from the continent's stock to LA. You pick the transport; trips are calculated, a receiving building is required, and there is a seizure risk.
- **Selling (Operations › Stash):**
  - Fence: 50% of wholesale.
  - Wholesale buyer: 80%, needs Respect 8.
  - Market saturation: the price falls as you sell more in a month, against LA monthly demand (minimum 30%), and resets on the 1st.
  - Own product sells at the 75–90% price.
- **Balance pass [PROPOSED]:**
  - Bone 17 safe and trap houses pay 30% of their security tier (local muscle instead of hired firms); a safe house costs about $9–10k a month instead of $28k.
  - Market saturation keeps farm money from exploding.
  - Raid risk was eased earlier (base 45, guards ×4).
  - Lines lose 30% above heat 70.

**v7 (1 December 2026): payroll, unused source material, the story engine, the empire ladder, the golden rules.**
- **Payroll (Finances › Bribes & Law).**
  - About 1,100 people are generated from the seed when a game starts (`genBribes`); only who is on the payroll is saved (`G.payroll`).
  - Filter by World / continent / state / city / district, or "📍 use the map's district".
  - Four columns, left to right: 🏛️ Political, 🎖️ Military, ⚖️ Law enforcement, ⚓ Working class. Highest rank is at the top.
  - Every person shows a monthly price and effects: −local heat %, −federal heat %, −seizure %, −mission risk %.
  - Locks by rank: R1 is free; R2 needs Respect 3; R3 Respect 6; R4 Respect 10 and Image 5; R5 an HQ and Respect 15; R6 Respect 22 and 2 states. Places abroad need connections; states need to be open.
  - About 12% are honest. Approaching one raises heat and they stay "clean".
  - The payroll is paid on the 1st. If you can't pay it, half the people quit and federal heat rises.
- **🦅 Federal heat** (`G.heatFed`), shown next to heat in the top bar.
  - Rises with: kills, drive-bys, kidnaps, seized shipments, story choices.
  - Raises mission risk and shipment seizure.
  - The federal payroll cools it every day.
- **Unused source material now in the game** (`data/lore.json`, made by `tools/extract_lore.py`):
  - 137 named rival spots from the gang councils, with "what the street says" in the location file;
  - the 8 Latin Kings raid-file targets (higher loot);
  - histories of the 20 LA gangs (ⓘ in Underworld › Gangs), the 14 syndicates and the 10 biker clubs;
  - Family & Crew › **Luis** (backstory, look, personality);
  - Family & Crew › **Activities**: 20 street activities and 30 Knock Knock Entertainment activities (these need a club, lounge or hotel front). They raise trust and cred or image, once a week each;
  - estate perks in the files of your safe and trap houses;
  - **Project Serrano Vista** in Finances › Real Estate & Investments: 5 phases, clean or dark money, a long lock-up and a clean payout.
- **Hard rule 6 filter:** the "At a party" section of Luis's file (explicit) and two spot notes that put children in crime are filtered out by the extractor.
- **Story engine** (`STORY` in the v7 script):
  - Each event has a condition, a priority, follow-ups (`next: [id, days]`) and A–D choices with effects.
  - One event at most every 3 days; follow-ups come first. It runs on the main window only, pauses the game and writes to the journal.
  - 21 events:
    - Chapter 1 chain: The Clip → Glass on the Floor → Adri's Warehouse → The Broker's Price → Wax and Bibles → War by Proxy;
    - family: Nonna Notices, Angelo Wants In (kept out = Family Firewall), Paolo's Offer (pizzeria catering washes money monthly);
    - street: The Renta Collector → Payback, Street Talk (repeats), Out of Chino (Machete), Destiny's Invitation;
    - law: A Detective Sniffing, The Federal File;
    - empire: The Crypt (choose the Underboss), Across the State Line, A Voice from Abroad, They Came to the Pizzeria (when a gang hates you), A New Name (each tier-up).
- **The empire ladder** replaces the 12 goals: 20 tiers and 52 goals.
  - Bone 17 turf: Corner Crew → Block Hold → District Edge → Power Play → Full City Lock (GANG POWER counts 1/1 → 2/3/2 → 3/6/4 → 4/8/7 → 6/10/11).
  - La Cattedrale: Plaza Scout 13⚡ → Plaza Control 36 → Regional Boss 56 → City Kingpin 86 → State Cartel 100.
  - Global T6–T15: Multi-State → … → Sovereign World Order.
  - The empire title in the top bar is the last finished tier. Click the goal chip for the whole road.
  - Old saves catch up quietly (no double rewards).
- **`GOLDEN_RULES.md`** (new): the most important rules and how the owner likes the file. `CLAUDE.md` points to it first.

**v8 (1 December 2026): the map tells the story, activities build standing.**
- **Story candles.**
  - A story event no longer opens at once: a 🕯️ candle appears on the district plus a red alert tile.
  - Clicking either pauses the game, zooms the map in and opens the pop-up. It opens by itself after 2 days.
  - With the map window open, the map window zooms and the main window shows the pop-up.
  - City-chain events have a candle on the US map.
- **Rival counter-moves.**
  - After you hit a gang (35% a day for 12 days), or when a gang's relation is −20 or lower (10% a day), that gang plans a strike on one of your LA buildings in 4–7 days.
  - The district pulses red with a ⚠️ marker (click it to open the district).
  - A successful raid, drive-by, kidnap, kill or burn against that gang in that district stops it (Fear +1). Otherwise they take dirty cash and 20% of the stash, raise heat, and may hurt a crew member.
- **Heat weather.** Helicopters with searchlights circle the 4 hottest districts (heat ≥ 60). Federal heat darkens the map edges (fog from 🦅 10 to 80).
- **Front pages.**
  - Big events drop a newspaper on screen ("Los Angeles Evening Herald"); click it to dismiss, or it fades after 9 s.
  - Triggers: C and D story choices, tier-ups, kills, drive-bys, arson and kidnaps (60%), seized shipments, counter-move strikes, big activities and city-chain milestones.
  - Archive: Dossier › Front Pages.
- **City chains.**
  - Opening a state starts the San Diego 10-step plan as a story chain in that state's first hub city: soft entry → connections → houses → corners → labs → border or port → routes → cartel partner → air and road → political shield.
  - Each step costs $7.5k–$295k (A/B/C/D) and adds monthly dirty income and ⚡. Steps 6, 8 and 10 have extras (seizure −2%, Sinaloa +8, federal heat −10).
  - Progress: Operations › Expansion.
- **Activities (Family & Crew › Activities): 102 events.**
  - 20 street activities and 30 Knock Knock activities from THINGS TO DO, plus 52 new ones: 15 gang, 21 cartel and 16 extravagant fun.
  - Sizes: 📍 district, 🏙️ city, 🗺️ state, 🌍 continent, 👑 world. You pick the place; you can only pick places that are open.
  - Focus events let you invite gangs or syndicates, for example "Villa Dinner with Cartel Leaders" with up to 6 syndicates.
  - Price: +25% for every time the same event was held in the last 30 days, and +40% for every extra guest.
  - Rewards (seeded random): ⭐ standing in that place; reputation (gang: cred, fear, respect; cartel: respect, image, honour; fun: image, cred, respect); crew trust; relation +6 to +17 with every guest (and intel on them in a district); 🔎 intel (reveals spots in LA, or −federal heat elsewhere); 📇 contacts (meet a contact, or a payroll person who is introduced: −25% and never refuses); ⏳ opportunities (a weak target or a stash buyer).
  - Continent events also raise your reputation on that continent; world and continent events give +1 global respect.
- **Standing** (`G.stand`, per place, 0–100) lowers bribe prices there (up to −30%; a city counts half for its districts, a state a quarter) and mission risk in LA (up to −10%).
- **Bug fixes**
  - The frame loop started a new 100 ms timer on every animation frame, so the game slowed down the longer it ran. The clock timer now starts once.
  - Fixed a v7 bug: counter-moves did not record the last hit (`tgt.f`).

## Session 2 (1 Dec 2026): v9–v11

**v9 (1 December 2026, session 2): crews on the map, recruits, distribution, the layout pass.**
- **Normal speed is 4 seconds a day** at ×1 (Menu: 2/3/4/6/8 s). Old saves on the old 2 s default move to 4 s once.
- **Corner crews and the supply car (map).**
  - Each street line shows its crew as gold dots that stay around their corner (a ring marks the corner), plus a dashed run route.
  - A car dot does a two-day run: stash (safe house, else warehouse, else the Florence house) → trap house (📦 pick-up) → corner (🤝 hand-over; the crew walks up to the car) → back with the cash (💵).
  - People on a building crew walk around that building as small dots. Hover any dot for the name.
- **Family & Crew › Recruit** (10 sources, new faces every week, seeded).
  - Sources: 🏚️ the streets, ⛓️ the prison yard, 🇮🇹 Italian connections, 🇩🇴 Dominican connections, 🎖️ military veterans, 🔄 rival defectors, 🧪 chemists & students, 🌾 local farmhands, 🏍️ biker prospects, ⛪ parish & community (adults only).
  - Each source has its pros and cons in the game: skill ranges, loyalty, fee, monthly wage, arrival time, locks, and effects. Examples: prison gives Fear +1, federal heat +1 and −5 with one gang; Italians give Honour +1, start at level 2 and take 21 days; defectors reveal 2 spots but 1 in 5 is a plant; street recruits get −5% risk in their home district; parish people never do violence.
  - Recruits join the crew, so they work lines, missions and building crews. Wages are paid on the 1st; missed wages cost loyalty and people leave. Low-loyalty corner workers can talk when district heat is over 60.
- **Family & Crew › Crews:** building crews from the docs (CREWS STREET AND BLOCK COVERAGE, OPERATION STRUCTURE). Numbers are [PROPOSED].
  - Division crew at a trap house: +10% line income.
  - Security crew at a safe house: up to 60% chance to drive off a rival strike.
  - Warehouse crew: −1% seizure per full crew (max −5%).
  - Cooking crew in a lab: +15% output.
  - Plantation teams: +15% harvest.
  - Front manager: laundering fee 7%.
  - Council overseer at an HQ: +5% on every crew.
- **Logistics › Distribution:** the chain plantation → lab → stock abroad → in transit → warehouses/stash → trap houses → corners, with animated product flows.
  - Filters: product, stage on/off, abroad/LA, district.
  - Summary cards on top, and a "corner demand vs. supply" table.
  - Logistics › Routes lists every leg.
- **Layout pass (the 5 starred fixes):**
  - Every long table has sticky headers and click-to-sort columns; a filter box appears above tables of 14+ rows.
  - Crew and Contacts get status chips.
  - Alert tiles are grouped by kind with a counter; a group opens as a list ("Remove all").
  - Mission planner and line pop-up fit the screen, with the crew in a grid sorted by the skill the job uses.
  - Activities is a board with one column per size, cheapest first.
  - Finances › Monthly Overview is a dashboard: clean in, dirty in, costs, net, expected per month and this month so far.
- **Bug fixes:**
  - The "till NaN" crew status.
  - Dirty Cash now shows the real amount and its sources.
  - The monthly-earnings headline counts the buildings.
  - Routes and Contractors show live status.
  - Diplomacy shows the real relations (enemies first), with renta to La Eme.
  - The "version 4/6" placeholders are gone; the Menu shows v9.
  - The money float no longer covers the top bar.
  - The world breadcrumb is right.

**v10 (1 December 2026, session 2): vehicles and fleet, build timers, links, trade deals, city demand, recruit ideas, round-2 layout fixes.**
- **Vehicles (Logistics › Fleet):** 57 vehicles: 33 cars/vans/SUVs (incl. bike, moped, motorcycle), 8 trucks (12 ft box → double semi), 8 boats (jet skis → coastal freighter), 8 planes (ultralight → light jet; low-flying small planes). Each has price, crew seats, cost per month (upkeep + hired crew), cargo, hidden compartment, heat ★1–5, speed and range. All numbers [PROPOSED].
  - Crew: every vehicle needs its people (runner/driver, trucker, captain, pilot). They are hired automatically and paid monthly; seat your own crew to save the wage. New recruit roles: trucker, pilot, captain.
  - Garages are calculated from buildings: safe 2 cars; trap 1; front 2–4 cars + 0–2 trucks; HQ 4–10 cars + 0–2 trucks; warehouse S/M/L 4/8/12 cars + 2/5/10 trucks (+ boats on the coast, planes at LAX or abroad); lab 2 cars + 1–3 trucks; farm 2 cars + 1–4 trucks + 1–3 planes (airstrip).
  - Your own planes, boats and trucks become shipping options next to the hired ones; trips and seizure risk follow the fleet (heat stars, crewed seats, smugglers).
- **Travel time:** calculated from real distances (LA districts, US hub cities, regions abroad) ÷ the vehicle's speed + loading. Shown on links, Routes and a route pop-up (click a line on the distribution map).
- **Build timers [PROPOSED; the files only give the 7-month harvest]:** safe/trap 10 days; fronts 21/35/45; HQ 30/45/60; warehouses 21/35/50; labs 28/42/60; plantations 210 days (the first harvest). No revenue, output, power or garage until ready; 🏗️ on the map and in the files. Old buildings count as ready.
- **Operations › Farms, Labs, Warehouses:** build anywhere it fits (LA or abroad), choose what a lab cooks, link farm → lab → warehouse → trap house. Linked output abroad ships home on your own fleet on the 1st. Buildings is split Bone 17 | La Cattedrale with crew status; Security is an ⓘ; Stash is product cards with SELL buttons and stock abroad with Ship home.
- **Trade deals (Underworld › Diplomacy):** 5 syndicate offers (they sell to you) and 5 gang offers (they buy from you) each month: kg, price, months. Paid/delivered on the 1st; two missed deliveries end a deal (−10). Cancel costs −8. 🤝 Meet buttons open a meeting.
- **City demand:** California cities from the CALIFORNIA file; the other 15 hub cities [PROPOSED] (California per head × population, ×1.6 for the city's major drugs, Queen's Night half strength). Codex › Markets.
- **Queen's Night in the Codex:** always shown (marked "not discovered" until the story); product cards with purity ladders.
- **Recruit ideas built:** 6 new sources (halfway houses, ex-cops, hackers & accountants, smugglers' families, poached rivals, family through the story — "Frankie Asks", adults only), 8 traits, a training camp (30 days, $5,000, +1 skill, max +2), the blood oath ($10,000, loyalty +20) and 11 High Command posts with effects, loyalty events ("A word in private"), compare up to 3 candidates.
- **Round-2 layout fixes:** Missions › Now (teams, offers, rival strikes) and report cards with chips; Luis profile card; ⚡ Fill crew buttons; Gangs one-line cards; Syndicates and Biker Clubs in tier columns; Laundering table with Wash all; Real Estate cards; 6-month income/cost chart; Journal timeline; Front Pages clippings; The Ledger; Codex search, Markets and a new How to Play; plan mode one badge per district; bigger crew/car dots; wider crime-wall notes; themed inputs.

**v11 (1 December 2026, session 2): speed check, clutter pass, map ↔ management links.**
- **Speed:** the file opens in about 0.15 s (also with a big save), a game day costs about 1 ms, the map runs at 60 fps. No slow spots found.
- **Tutorial ⓘ on every page:** every sub-tab has one ⓘ next to its title with a short how-to (what it is, how to use it, a tip). The tooltip is wider for it.
- **Clutter removed:**
  - the line price reference folds away (▸);
  - small print on Production and the Connections Board moved into ⓘ;
  - story paths no longer repeat on Missions › Now;
  - stale texts fixed (Codex › Buildings, How to Play counts).
- **Transport Planner rebuilt:** load, vehicle (all 57) and from → to (your buildings, hub cities, continents). It shows distance, one-way time, trips, the whole move and heat, the fewest-trip vehicles in that class, and a range warning.
- **Map ↔ management:**
  - The district panel's Info tab lists what you own there (status, crew, vehicles, lines), with buttons to Operations, Crews, Fleet, Distribution and the district's payroll.
  - Location files show the building crew, the garage and the link, with buttons to Crews, Fleet and Link.
  - Buildings you link in LA are drawn on the map as blue transport lines with a moving van.
  - Everything works from the map window through commands.
- **Golden Rules updated:** the page pattern, tutorial ⓘ, map ↔ management, time and people, [PROPOSED] numbers, how the file grows, speed.
- **Projects system:** written as a proposal in DESIGN section 16b (not built; waits for the owner's OK).

### Session log (sessions 1–2, as it was kept in HANDOVER)

- **2026-11-30, session 1:**
  - The owner's content was on `main`; brought it onto the work branch.
  - Read all source files folder by folder and summarised what each gives the game.
  - The owner clarified the start state, factions, time controls, map wishes and building drill-down.
  - Re-verified the Queen's Night chain, the gang → syndicate links (partial in the files) and the LA district coverage (16 of 24 districts have gang data).
  - Wrote DESIGN.md v0.1, CLAUDE.md and HANDOVER.md, and saved the map style reference.
  - Committed and pushed the docs (repo setting asks for it).
  - The owner approved the defaults and the tab layout; added colour rules, moving transport, bribe categories and the mob art style.
  - Built version 1 of GOLDEN_GLOBE.html and tested it on desktop and phone.
- **2026-11-30, session 1 (continued):**
  - v3: the painted map, two screens, alert tiles, the zip.
  - v4: re-measured borders, building and buying, location files, world and US maps, connections, negotiations and shipments. Merged into main with the owner's OK.
  - v5: street lines, plan mode, action bar, empire table, production chain, laundering, crime wall, opportunities, crew levels, goals. On the work branch; merging into main waits for the owner's OK.
  - Note: this session built the HTML from part files in the scratchpad. From now on, edit `GOLDEN_GLOBE.html` directly (exact-string patches); the data lines come from `data/*.json`.
  - v6: region maps abroad (37 regions), building abroad with land rights, the Queen's Night discovery, monthly production in labs and farms, ship home, selling with market saturation, the balance pass. On the work branch; merging into main waits for the owner's OK.
  - v7 (1 Dec): the payroll of about 1,100 people with map filters, federal heat, named rival spots and lore, Activities, Luis's file, Serrano Vista, the story engine (21 events), the empire ladder T1–T15 and GOLDEN_RULES.md. On the work branch; merging into main waits for the owner's OK.
  - v8 (1 Dec): story candles, counter-moves, heat weather, front pages, city chains, 102 activities with standing, and the clock-timer fix. v5–v8 merged into main with the owner's OK.
- **2026-12-01, session 2 (v9):**
  - Layout and readability review of every tab: screenshots at 2560×1440, a list per tab, 5 starred fixes.
  - Built v9: 4 s days, corner crews and the supply car, Recruit (10 sources) and Crews (building crews from the docs), Logistics › Distribution and Routes, the 5 starred layout fixes and the bugs from the review.
  - Tested in headless Chromium (main and map window, old-save upgrade): no page errors. Pushed and merged into `main` with the owner's OK.
  - v10 (same session): vehicles and fleet (57), garages, travel times, build timers, Farms/Labs/Warehouses tabs with links, trade deals, city demand, Queen's Night codex, the 10 recruit ideas and the round-2 per-tab fixes. Tested (main + map window, old save): no page errors. Merged into `main`.
  - v11 (same session): speed check, tutorial ⓘ on every page, clutter pass, Transport Planner on the real fleet, map ↔ management links, blue link lines, Golden Rules updated, projects proposal (DESIGN 16b). Tested (main + map window): no page errors. Merged into `main`.

## Session 3 (1 Dec 2026): v12 — Projects, Legal & Underworld reputation, pictures, docs in the Vespara style

- **Projects (new main tab 🏗️ Projects, after Finances)**, modelled on the owner's Vespara "Planetary Projects" (Session 463):
  - Every project is derived and seeded from its place and birth month, never stored (`prjGen`, `prjOf`, `prjAll`); only YOUR stakes, contacts, rewards, favours and log are stored (`G.proj`).
  - Places: the 24 LA districts, the hub cities of the states you opened, the regions on continents with connections (`prjPlaces`). Each place has 2–6 project slots; a slot gives a new project every 30–90 months.
  - 38 project types in 6 groups (Housing, Trade & Money, Storage & Logistics, Life & Community, Leisure & Culture, Power & Works) and 5 sizes with real-world numbers [PROPOSED]: small $5–25M / 12–18 months, medium $25–150M / 2–3 years, large $150–800M / 3–5 years, huge $0.8–3B / 5–8 years, mega $3–12B / 8–10 years.
  - Growth levels 0–4 (`prjLevel`: empire ⚡, buildings, states, continents and Legal reputation) unlock the sizes and the rarer types; each new level leaves one ★ founders' project at −15%. Huge needs Legal 40, mega Legal 65; nobody takes your money below Legal −30.
  - Five phases (Proposal → Planning & permits → Groundwork → Construction → Operating); the price of a position rises ×1 / 1.15 / 1.35 / 1.7 while other backers take positions.
  - Joining: 25% down, the rest in monthly calls on the 1st; any share can be dirty money (slider) — that raises the audit risk (dirty share × (0.3 + federal heat)). A judge/DA/AG on the payroll, a Private bank or a Civic centre project make audits rarer. Three missed calls cut the stake to what was paid.
  - Open projects pay a yield (2–12% a year by type) in clean money every month, plus a perk: washing cash takings, standing, Image, local heat down, stash protection, parking garages for the Fleet, seizure risk down, cheaper Activities, fewer audits, Honour, extra contacts.
  - Contacts: the organiser (starts at +25 and likes you more with every call you pay) and 1–4 co-investors (bankers, lawyers, councilmen, judges, senators, congressmen — higher ranks on bigger projects). At relation 50+ a contact does a favour every 180 days: federal file (political only), fast-track permits (−3 months), lose an audit.
  - Discounts: standing in the place, contacts there and elsewhere, finished projects there, founders' offers (max 35%).
  - Pages: Map (LA district map coloured by controller, project dots, filters SHOW / SIZE / GROUP, place panel with families, offer list and EVERYTHING BEHIND IT ▸), Places (cards for every place), My stakes, Contacts (with favours), Log. The project window shows the picture, the phase timeline, the numbers with a discount ⓘ, the people you would meet and the JOIN box.
- **Pictures:** every project can get a picture (✎ ADD / EDIT IMAGE → IMAGE / FIT / FILL / RESET / REMOVE / DONE, drag to move, wheel to zoom, drop a file). Pictures are compressed to WebP (max 1,600 px) and kept in IndexedDB `gg-pictures-v1` (`GGPics`), never in the localStorage save, so the 5 MB limit is never hit; the frame lives in `G.pics`. Save now confirms them; Export save packs them into the file (`__pics`), Import save restores them.
- **Reputation (new main tab ★ Reputation, next to Underworld):** ⚖️ Legal and ☠ Underworld reputation, each −100 to +100, with seven stages and the rows that give the number (what adds / what costs, each with an ⓘ on how it is counted) — after Vespara's Standing / Notoriety bars. The five traits sit underneath. Underworld › Reputation is gone (old links fall back to Rankings).
- **Docs in the owner's Vespara style:** HANDOVER is short (files table, after-each-request checklist, open points, text for a new chat); version notes live here; dated decisions in `docs/DECISIONS.md`; CLAUDE.md has Master file rule, Architecture (by name), Invariants, Verification and Standing rules.
- Tested in headless Chromium (main + map window, a 400-day run with three stakes, picture upload, reload, export): no page errors.
