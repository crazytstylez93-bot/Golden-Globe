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

## Session 4 (1 Dec 2026): v13 — Lieutenants, the monthly briefing, map overview corner, Empire health

- **The owner changed A2:** a *monthly* briefing instead of a morning one (the days are too fast). It arrives on the 1st as a pop-up (the clock stands still while it is open) and always as a 📋 alert tile; a checkbox turns the pop-up off (tile only). The map window opens it from the tile.
  - 3–5 items, each with a button: up to 2 **Needs you** (a planned rival strike, buildings without a full crew, dirty cash above the fronts' monthly capacity, systems without a lieutenant, a man ready for the oath, trap houses without a line), **Earned most** (best line, building or open project, a month), **Biggest threat** (planned strike, federal heat 25+, district heat 40+ where you work, own heat 30+), **For your eyes** (what the lieutenants did last month). On top: last month's income, costs, net (from `G.mhist`) and dirty cash now.
- **Lieutenants (Family & Crew › Lieutenants, after Organigram):** a made man runs one system with a standing order; one man per system; ON/OFF per order; reports in the Log (Jobs) and in a Reports table with filter chips.
  - 🧼 Laundering, every day: washes dirty cash above a limit (default $25,000) through the fronts with room.
  - 💊 Street, every day (one line a day): opens a starter line (chosen product, 2 idle people) at every ready trap house that has none, within a monthly budget (default $50,000).
  - 👥 Crews, Mondays: fills building crews from idle people (`v10FillCrew`).
  - 🔭 Scouting, Mondays: $3,000 a run from a monthly budget (default $12,000): +15% intel on the gang you know least, reveals one of its locations, +1 heat there.
  - He keeps 2% of the money he handles; loyalty sets how often he gets to it (55% + loyalty × 0.45%: loyalty 70 → 87%). Lieutenants are not used as corner or building crew. All numbers [PROPOSED].
  - The HANDOVER ideas "keep lines stocked" and "re-buy when a building falls" became Street and Crews: lines use no stock and buildings never fall in the game today.
- **Map overview corner** (bottom left, city level): 🔔 important alerts · ⚠️ threats · 🏗️ being built · ✅ ready this week · 💤 idle people · 📋 last briefing; each is clickable.
- **Operations › Empire health** card on top of every Operations sub-page: empire net a month (in / out), the bottleneck (trap house → people → laundering → links abroad → crews) with a Go button, and buildings losing money (support buildings excluded) with file buttons.
- Code: one new `<script>` block (v13) before the data block; `quiet13()` runs the normal game functions for a lieutenant without their pop-ups, stamps and toasts. State: `G.lt`, `G.ltm`, `G.ltmPrev`, `G.ltlog`, `G.brief`, `G.ui.briefOff`; defaults in `newState` and `upgrade`.
- Tested in headless Chromium at 2560×1440: every tab and sub-tab, a 40-day run with all four lieutenants, the briefing on the real clock (×8, the clock stops), the map window (corner + briefing from the tile), an old save without v13 fields: no page errors. 40 days ≈ 60 ms.

### Session 4, part 2: v14 — cash vans, crackdown meter, street prices, money chart

- **Cash vans (Logistics › Cash Runs):** street-line money now waits at its trap house as cash in bags. A van drives it to the nearest front with laundering room (else a safe house or HQ, else home) when the trap house holds the minimum ($5,000) and the interval has passed (every 3 days); SEND NOW sends one at once. Only on arrival is it dirty cash. Green vans drive on the map.
  - Risk per run = 2% + district heat ÷ 20 + strongest rival's control % ÷ 12 + 1% per $50,000 (max +6), +4% in a crackdown; guards at the trap house cut it by up to half, an escort ($400 a run) halves it, the Watchfather takes a quarter off; max 40%. Robbed by the strongest rival, or stopped by the LAPD in a crackdown (seized cash becomes evidence). Rivals who strike a trap house also take the cash waiting there. [PROPOSED]
- **Crackdown meter (the city's anger, 0–100):** card on Finances › Bribes & Law (meter, 60-day line, the rows that move it) and a chip on the map corner. Up: lines on the corners, police heat across LA, own heat, violence, robbed vans and heists. Down: time, public image, politicians on the payroll, open community projects. 50+ Pressure (lines −10%, missions +3%); 75+ a 21-day Crackdown (lines −30%, each line 1.5% a night to be busted with its crew in custody 10–20 days, missions +8%, vans stopped, street prices rise), then −15. [PROPOSED]
- **Street prices (Operations › Street Prices):** an index per drug and city (1.00 = normal). LA reacts to you (your sales push it down, busts and the crackdown up, shipments landing down) and is stored for 120 days; the other 20 hub cities move with seeded market news (derived, never stored). The LA index changes what fences and wholesale buyers pay and half of a line's income. 90-day chart with city and drug chips, a table of every city with the 7-day change, and today's index on the Stash page. [PROPOSED]
- **Where did my money go (Finances › Monthly Overview):** a bar chart of every outflow this month or last month in 20 categories (buildings, upkeep, payroll, wages, fleet, start-ups, projects, laundering fees, robbed & lost, lieutenants' cut, heists, law…), booked by wrapping the spending functions.
- Briefing and map corner: the crackdown, cash piling up at trap houses and the city's mood show up there too.

### Session 4, part 3: v15 — heists, the investigation ladder, suggested targets

- **Heists (Missions › Heists):** three offers a month (derived from the seed), six kinds: armoured truck, pharma warehouse, jewellery exchange (fence 40%), port container (coke into the stash; needs a warehouse), airport cargo, casino vault (needs a made man); locked by Respect. Roles: driver (driving), muscle (combat), hacker (hacker recruits 5, others stealth), inside man (talk), lookout (stealth). Three prep steps each (money + days; lower risk or raise loot). Dock or airport workers on the payroll lower the risk and halve the port's crane step. GO resolves on its own: clean, half (someone hurt) or failed (an arrest, evidence +20, federal heat +5). Max two on the board. Crew cut 30% of cash. [PROPOSED]
  - **The planning board:** a cork board with the target polaroid in the middle (✎ photo uses the picture store), role cards with initials badges, three index cards for the steps, red strings that turn bright when a role is filled or a step done, a yellow note with the job, and the risk with every row.
- **Investigation ladder (Finances › Investigation):** Nobody → a detective → a task force (missions +5%, vans +3%) → a grand jury (subpoenas monthly for loyalty < 60, laundering capacity −20%) → RICO. Evidence: busts, seized vans, failed heists, violence that goes wrong or is seen, informants (loyalty < 35). Each open piece adds weight × 0.02 a day, federal heat 1% of itself; law enforcement on the payroll and federal cover push back; with no evidence the file drops 0.5 a day and slips a step below 0. Per piece: BRIBE (weight × $1,000 × (stage + 1)), SCARE (witnesses, informants, busts; 30% backfire), FRAME a rival (30% intel there, $10,000, 25% discovered). Stage actions: pay off the lead investigator (30 days still) and lawyers (−20 from the grand jury). RICO at 100 is a story pop-up with four endings (plea 25%, defence $500k, witness disappears, buy the federal judge); it never ends the game and drops the case back to a task force or a detective. [PROPOSED]
- **Suggested targets (Missions › Now):** scouted rival spots ranked by expected loot ÷ risk for your four best fighters, with PLAN RAID opening the normal planner.
- Tested in headless Chromium at 2560×1440 (main + map window): every tab and sub-tab, a heist from plan to report, the investigation up a step and RICO with its choices, bribe/scare, suggested targets, cash vans and a forced crackdown over 70 days, old saves without v13–v15 fields: no page errors. Open ≈ 0.2 s; a day ≈ 1 ms.

### Session 4, part 4: v16 — rivals that play, framing with gang colours, the wire, the war overlay

- **Rival AI:** every LA gang makes one move a week by its character (🔥 aggressive, 🗺️ expanding, 💼 business, 🛡️ defensive [PROPOSED]): start a war with an enemy next door, push into a neighbouring district, open corners, make or break an alliance, come for you, get busted in a crackdown. Allies and enemies at the start come from GANGS/FULL GANGS & POWER/LOS ANGELES GANGS POWER.docx. Power = map power × (1 + the AI's multiplier) + pushes into new districts; both drift back slowly.
  - Wars (max 3): a weekly score from both sides' strength there (plus allies, patrons who send soldiers when losing), casualties, heat; leaders can die (a 14-day succession fight). The end gives turf to the winner or a truce. Alliances last 4–7 months (max 10).
  - A coalition of the gangs that hate you forms when Bone 17 holds 20% of LA: 60 days of strikes three times as often.
  - Underworld › Street War: wars (sell guns to a side, broker a truce at Respect 12, back a side for a share of the turf), the gangs (character, power, trend, at war with, allies, mood), coalition buy-outs, splitting an alliance (30% intel), the wire archive.
- **Framing:** the mission planner has WEAR THE COLOURS OF (20% intel on that gang). The victims, the street and the police blame the framed gang; 70% of your relation loss is spared. Found-out chance 5–75% (witnesses, whether the framed gang belongs there, your intel, a made man, a failed job), checked 3–14 days later. If found: a pop-up with their demand (tribute, the shooter, a cut, a favour, or war) and four answers: pay, give one of yours (85% believed if he was on the job, 45% if not), blame a third gang (50%), or deny and fight.
- **The wire:** a newspaper ticker along the bottom of the map with only what is known (📰 police & press, 🗣️ street talk). A frame reads "men in Bloods colours"; your own unframed jobs read "unknown gunmen". Click a headline to show it on the map; hover pauses it.
- **War overlay (⚔️ Wars on the map's layer bar):** contested districts hatched in both gangs' colours with a pulsing ⚔️ and a hover card. District marks only (Hard rule 8).
- Backtest (two in-game years, a scripted player, 70–80 jobs, half of them framed): 2–3 wars at a time, about 10 alliances, no gang collapses or runs away, the city's anger 20–75 from the player's own violence. Rival AI ≈ 0.5 ms a day.

### Session 4, part 5: v17 — cases, people, bodies and the media

- **Case files (Finances › Cases, replaces Investigation):** each crime with a trace opens its own file — 💊 drug (busts, seized vans → rats, arrested crew who may talk), 🩸 murder (kills, drive-bys, found bodies → witnesses), 🔥 violent (arson, kidnap, failed raids), 💰 robbery (heists), 🧾 money, 📁 the old file (v15 evidence moved over). A file climbs on its own: patrol report → detective → task force → grand jury → RICO; mistakes make it climb faster. Every step brings a stronger lead investigator (from the payroll pool: if he is on your payroll the file goes back). At the grand jury star witnesses get protective custody.
  - The file moves with evidence (fades over 8 months), witnesses and rats willing to talk (testimony fades over 6 months), media attention and the lead; payroll law and federal cover push back; a frame makes them look at the framed gang. Stage-0 files close when nothing feeds them. [PROPOSED]
- **People:** each has a card (★ major witness, guards 🛡️, status) and a file: where they live and work, when and how they are involved, the family (adults by name; children only as a count and only in threat text — never touched), what happens if they disappear and if it goes wrong. ???? until scouted.
  - Actions: scout ($1,000, a day: who → home → work → what they know → family), scout the family, bribe, scare (needs the home; the family helps), take an adult relative, kidnap, kill. Kidnap → questioning for a night (a name or two), a week (everything, where the copies are) or a month (and −15 on the file; may not survive). Then let them go scared, turn them (an investigator turned stalls the file 60 days) or make them disappear. Missing people make the news after 3 days.
  - A missed job raises the target's guards +2 and everyone else's in the case +1, adds evidence and attention, and can get one of your men arrested (he becomes a rat in that case). Killing an investigator after questioning burns the copies (−50); killing blind brings a successor (+20) and a missing-officer case.
- **Bodies:** 38 ways to make one disappear, tied to what you own: the feed yards (Porco Vero), the poultry plant, the cattle range, the duck ponds, lab drums, the crematorium (La Pace Eternal), the crypt (San Sepolcro), a plaster saint to Mexico (Saints & Statues), cold storage, wine barrels and import crates abroad, warehouse incinerators, hotel laundry, the club's furnace, a safe-house floor, a plantation abroad, wet concrete at your building site or project, a freeway pillar, the landfill, someone else's grave, the car crusher, overboard, sharks, the deep Pacific, a container with paid officials abroad, the cartel's tunnel, staged crash / overdose / suicide / robbery / rival hit, the desert, a mine shaft, Joshua Tree, the Salton Sea, the forest, the LA River, or left as a message. Where several companies offer the same way you choose which. The chance it is found shows its rows (heat, crackdown, the case step, a missing officer, days waiting +3% each, payroll cover). The body rides on the map (⚰️) to its place and disappears in a puff; a found body opens a murder case and makes the papers. A body left waiting can be found on its own.
- **The media:** posts at attention 25/50/75, at a new step, a body, a missing person or a failed attempt; police briefings every 2–3 weeks from the detective step ("we have several witnesses", "a task force is involved") — the authorities say as little as they can. Each post shows what it tells you and offers three of 54 ways to play on it that fit the case (leak, frame, discredit a witness, stall, buy the reporter's notes…), each with a cost and a backfire chance.
- RICO per case (four endings, never game over). Pronouns in case texts are neutral (generated people can be women).
- Backtest with cases: a violent player who never touches the law ends two years with ~35 files, most patrol-level, several at detective or higher and a few at RICO; files close when nothing feeds them. A plain day late in the run ≈ 2 ms.

## Session 5 (1 Dec 2026): v18 — fall guys and prisons; v19 — personal quests, building upgrades, the home ladder, badges

- **Fall guys (Finances › Cases → 🙋 SOMEONE TAKES THE BLAME):** one of your own (free or already arrested) or a soldier from a gang at relation 40+ (paid to the gang: $15,000 × tier) confesses. Believed: 85% if he was on the job (`c.team`), 55% for one of yours who was not, 45% for an ally; −5% per step, +10% with one witness or none still talking. Believed → the case closes; not believed → 1–2 years for obstruction and the file only drops 15. [PROPOSED]
  - Sentence by case kind (drug 2–6 years … murder 15–30) × (1 + 0.2 per step) × the lawyer (public defender ×1, a good firm $50k ×0.75, the best in California $250k ×0.55). Prison by sentence and by whether the case went federal (task force or higher): Men's Central Jail, California Men's Colony, Wasco, Lancaster, Pelican Bay; FCI Terminal Island, USP Victorville, ADX Florence. Time served 50% (state), 60% (county), 85% (federal).
  - Money: to the family $1,500 + $600 × security a month; on release years × $20,000 × (1 + 0.25 × security). A missed month: loyalty −15. Yard attacks by prison danger (protection $1,000 × security a month cuts it to a fifth); rare deaths. Under loyalty 30: 25% a month he flips — the case reopens (+30) and he becomes a ★ rat under heavy guard.
  - Every 90 days (60%) he introduces an inmate who gets out soon — tougher recruits from harder prisons (hire within 30 days). On release he comes back with Combat +1 and Talk +1 and Respect +2 if paid; if you cannot pay you owe him. Lieutenants in prison do not work.
  - Family & Crew › Inside: who is inside, sentence, progress to release, loyalty, visits ($2,000, +8), envelopes ($5,000, +5), yard protection, appeals ($100,000, 50%: −30% of what is left), recruits on offer, debts, history.
- **Personal quests (Family & Crew › Quests):** every made man gets one of eight quests a week after the oath (Old blood, A crew of his own, The missing brother, An old debt, A clean name, His father's honour, A promise to the Saint, The old block), seeded on a gang and a district. Three steps that check themselves (intel, jobs he leads, jobs against a gang, what you own, money, staying idle, Bone 17 control), 45 days each; the last step is a four-choice pop-up with a perk (combat/talk +1, −5% risk when he leads, a lieutenant who never misses, turf, money, a monthly book, Honour, Image, a slower case file, −1% laundering fee). Loyalty then locks at 100. A missed deadline costs 10 loyalty; two and the quest fails (−20). [PROPOSED]
- **Building upgrades (Operations › Upgrades):** each kind has two branches, three tiers (25% / 50% / 100% of the building's price; 7 / 14 / 30 days). Trap: Fortified (van risk −15%/tier) or Volume (takings +15%/tier). Safe house: Panic room (strikes here take 20%/tier less) or Armoury (missions here −2%/tier). Front: Cash business (laundering +25%/tier) or Respectable (fee −1%/tier, Image +1/tier). Lab: Purity (its product +4%/tier) or Output (+15%/tier). Farm: Irrigation (+15%/tier) or Hidden fields (seizure −1%/tier). Warehouse: Cold room (stash losses −10%/tier) or Fleet bay (garage). HQ: Chapel (made men +1 loyalty a month/tier) or War room (missions −1%/tier). ★ on the map. [PROPOSED]
- **Luis's home ladder (Family & Crew › Home):** the Florence house → an apartment in Koreatown ($350k) → a house in Culver City ($1.4M) → a villa in Beverly Hills ($6.5M) → an estate in Palos Verdes ($22M), locked by Respect and Image, with a monthly cost, Image, safer meetings, garage space, family trust, made-men loyalty and more federal attention. Cash in the purchase opens a money case. Eight family events (Nonna will not move, the housewarming, a reporter at the gate, the neighbours, a wedding in the garden, Mateo's birthday, a car across the street, Paolo asks the question) — family only, no business inside. 🏡 on the map. [PROPOSED]
- **Badges:** every crew name on the Family & Crew pages gets a round badge with initials (or an uploaded portrait — click it; the picture store), a loyalty ring (green 70+, gold 40+, red), and marks: 🩸 made, 🎖️ lieutenant, 🚑 hurt, 🚓 custody, ⛓️ prison, 🔒 quest settled.
- Tested in headless Chromium at 2560×1440: a fall guy from plea to release, a flip, an inmate hire, a quest to its choice and a failed one, upgrades and their effects, two home moves with the Nonna event, the portrait window, every tab, the map window, an old save; all v13–v17 tests and the two-year backtest again: no page errors; a day ≈ 2 ms late in the game.

### Session 5, part 2: v20 — stock market, temptations, achievements, epilogue, tab tweaks; v20c — capos and the council; v20b — balance from 3 × 20-year backtests

- **v20:** Finances › Stock Market (16 companies, 12 sectors; prices from the seed plus shocks from your actions; dividends; shorts; insider trading → money case; Virelli Cultural Holdings IPO). Weekly temptations (12 kinds; check it out to see and cut the catch). Dossier › Hall of Fame (41 achievements, records) and › Epilogue (four endings at the Sovereign World Order). Fleet diagram, chapter bars on every Dossier page, every ⓘ opens Codex › Guide on its entry.
- **Fixed (old bug):** warehouses are kind "wh" but the goals "Own a warehouse", "Own 15/40 cartel buildings" and cartel power looked for "warehouse" — the ladder could never pass Plaza Control.
- **v20c (owner's request): capos and the council.** Family & Crew › Capos: a made man runs a district on his own but only does business (lines at your trap houses, recruits when corners need hands, building crews, buildings on free ground within a monthly budget). He never moves against a gang alone: taking corners (raid, burn) is a request you approve, deny or answer with another proposal; blood (drive-by, kidnap, a hit, joining a war, anything during a crackdown or against La Eme's sets) goes to a council meeting where every High Command member gives his view and vote; you decide. System lieutenants never touch gangs either.
- **The backtest:** `tools/backtest.js` runs `tools/autopilot.js` — a scripted player that meets contacts, recruits, buys, opens lines, launders (lieutenants), pays the payroll, raids/burns/kills in its focus districts, frames, answers capo requests, handles cases (scout, bribe, scare, stall, fall guys, bodies), takes temptations, buys shares, upgrades, moves home, opens states and continents. Three games of 20 in-game years each, logged yearly.
- **What the backtests found and what changed (v20b, all [PROPOSED]):**
  - Own heat had no ceiling (500+) → own and federal heat 0–100, own heat cools faster the higher it is; scares +1 heat and Fear only one time in four (Fear had reached 478); laundering adds a tenth of the own heat it did (a busy laundry pinned own heat at 100).
  - Crackdowns every two months (332 in one run) → violence ×0.6, street lines count by square root, the city forgets faster, −30 after a crackdown and 60 calm days.
  - RICO hit four-building gangs → a case reaches a grand jury only with 10+ buildings and RICO only with an HQ.
  - Fall guys ruined small crews → $1,000 + $400 × security a month and years × $15,000 × (1 + 0.2 × security) on release. Quest steps 60 days.
  - Temptations: a check cut the catch in half (nearly always safe) → 30%; laundering bonuses from deals stacked without end → capped at +30%.
  - **The 40% South LA wall:** every building slot in South LA belongs to rival spots that never leave, so control stalled near 27% in every run. → **Taking corners:** a successful raid or burn on a rival spot in a district where Bone 17 is at least as strong as that gang takes it for good and frees its slot.
  - The save grew to 3.4 MB in 8 years (old case people, building histories with 2,000 lines, 1,000 departed recruits) → monthly pruning; saves now 0.8–1.8 MB after 20 years.
- **Final runs (after all fixes), year 20:**
  - Run 1 (violent focus): Plaza Scout, 126 buildings, income $71M / costs $59M a year, 61 lines, 12 states, 94 crackdowns in 20 years, 47 open cases (none above a task force), 26 achievements.
  - Run 2: Regional Boss, 352 buildings, income $216M / costs $183M, 70 lines, 12 states, 3 continents, 28 crackdowns, 24 achievements.
  - Run 3: Regional Boss, 722 buildings, income $259M / costs $255M, $1.2B in shares after the IPO, 190 lines, 31 crackdowns, home at the villa, 29 achievements.
  - All runs: no page errors, no autopilot errors; a game day costs 4–10 ms in the middle game and up to 50 ms with 700+ buildings.
- **Still for the owner to judge (open points in HANDOVER):** a violent style still sees ~5 crackdowns a year; own heat sits high in big empires; costs track income closely late (lots of upkeep and payroll); clean money can go negative; the autopilot never finishes quests or many heists (that is the autopilot, not the game); very large empires (700 buildings) make a day slow.

### Session 5, part 3: v21 — the world first; bodies on the world map; 164 more news texts

- **The game opens on the world map** (every start, both windows). The chain: 🌍 World (177 countries with real borders, coloured by continent; locked continents dimmed with 🔒) → a continent (its countries; locked countries say "no contacts yet — regions locked"; when the continent is open, the regions abroad show as gold dots and lead to the existing region map) → 🇺🇸 United States (the states map) → a state (its outline, capitals and biggest cities, ★ hub cities from the US DISTRIBUTION files; locked until the state is opened) → Los Angeles (the painted city map with its districts). Only Los Angeles has a city map; other cities say "the city map comes later". Breadcrumbs follow the chain.
- **Borders:** Natural Earth (public domain) through world-atlas 2.0.2 (countries, 110m) and us-atlas 3.0.1 (states, 10m), simplified by `tools/build_world.js` into `data/world21.json` (≈340 KB, lon/lat) and embedded as `GEO21`. Drawn with the game's own `proj()` so they line up with the continents, regions and Los Angeles. Points east of 180° wrap to the other side.
- **Bodies abroad on the world map:** a body sent by plane (deep Pacific), container (ports in Colombia, Ecuador, Nigeria, the Philippines, Thailand, Brazil), the cartel's tunnel (Sinaloa), wine barrels (Gioia Tauro), import crates (Genoa, Valencia, Rotterdam, Porto) or to a plantation abroad (its region) travels along a red dotted arc from Los Angeles with a ⚰️ marker on the world and continent maps, then disappears in a puff.
- **164 more news texts** (written fresh): 25 case openings, 10 step headlines, 20 attention stories, 15 police briefings, 10 body discoveries, 8 failed attempts, 6 missing-person stories, and 70 lines for the wire (wars, expansion, alliances, splits, busts, leaders, patrons, coalitions, rival strikes on your buildings — now posted —, frames and unknown gunmen). Police and prosecutors never name a suspect; victims are written neutrally.
- Tested in headless Chromium at 2560×1440: the full chain world → North America → USA → California → Los Angeles by clicks, a locked continent (Europe), a locked state (Texas), a body by container on the world map, every tab, the map window (opens on the world), a reload (opens on the world), all v13–v20 tests: no page errors. Opening the file ≈ 0.23 s.

## Session 6 (1 Dec 2026): v22 — members and the recruit pool, the family tree, Holdings and Estate, the two master plans, arrangements, biker contracts, the Queen's Night codex

- **Tab guide:** `docs/TABS_GUIDE.md` — every tab and sub-tab described (state at v22).
- **Members and the recruit pool (v22a):** a members card on every Family & Crew page (members, Bone 17, La Cattedrale, made men, family in the business, inside, pool x / y, new and left last month). The pool is stored (`G.pool22`): it grows with Street Cred, Respect, Bone 17 districts, open states and Bone 17 ranks (max 150); on the 1st new faces arrive and people who waited 20+ days may move on (joined a rival gang, a straight job, back to Mexico…). Recruit › Comings and goings. The v10 traits still apply (the pool is fed through the v9 cache).
- **The family tree (v22a):** Family & Crew › Family is a tree from Nonna and Aunt Lucia (parentage from CONNECTIONS/00. Character Tables; Danny and Nina are now two people). Each card: age, ring colour = how they feel about the life, roles, trust; minors greyed with 🔒 until 18. A file per adult: holding owner on paper / estate manager / company boss (no trust cost) or bring into the crew (the family splits by feeling; Nonna's story "Nonna Knows" with A–D; Nonna herself can take a chair). Births, weddings, relatives from Italy; 🇮🇹 send for a relative, a family friend or a spouse. Family log and filters. Home has a link to the tree.
- **Bone 17 street ranks (v22a):** the Organigram's placeholder table is now real: City Crown (pool +5, Street Cred +1 a month), 3 Set Commanders (pool +4 each), 6 Lieutenants (+1 new recruit a month each). A relative in a rank splits the family by half.
- **Holdings (v22b, Operations › Holdings, first sub-tab):** after the Vespara "Branches & Holdings" page: owner cards, specialist skills, per-owner holding companies with company boxes (boss, move), ADD COMPANY, all legal businesses table. The two family pizzerias start in Virelli Pizza Holding under Uncle Paolo (bosses Paolo and Elena). New buildings go into an owner's holding when it has room in that branch.
- **Estate (v22b, Operations › Estate):** street houses, rental properties (the owner's table; one wealth level per district; beach houses on the coast, penthouses in centres, ranches in the Valley and the hills), estate managers; rent is clean money on the 1st. Shown under Finances › Real Estate & Investments too.
- **Warehouses and labs all over LA; California cities (v22b):** warehouses fit every district, labs too (large only on industrial land). San Diego, San Jose, San Francisco, San Bernardino, Fresno and Santa Ana (Orange County) can be built in from the California state map (labs there feed the LA stash). Apulia and Campania regions added.
- **Master plans (v22c, Dossier › Master Plans, first sub-tab):** both of the owner's plans, each line checked against the game every week; a step done gives a tile and a stamp; GO buttons. LA neighbourhoods outside the 24 districts use the nearest one (NB22).
- **Arrangements (v22c, Finances › Arrangements):** the owner's named officials added to the payroll roster (ids `x22…`, appended after the seeded 1,100 so old payroll ids stay valid) and the monthly flow: courier, dual ledger, quarterly perks and check-ins, insurance anchors, loyalty (an uninsured man under 25 may walk).
- **Contractors (v22c, Logistics › Contractors):** biker clubs: open talks ($10,000, Respect 6, 14 days), up to 4 routes each (monthly fee by tier, −0.5% seizure per route, max −6%).
- **Codex › Queen's Night:** the plant, the farms and the three products, rewritten without explicit content (locked until the golden resin is discovered).
- **Fixed:** the Menu showed "v12" — `BUILD_ID` is now v22.
- Tested in headless Chromium at 2560×1440: every tab and sub-tab (new game, rich game, after 400 days), buying in LA and San Diego (also from the map window), the family roles and the Nonna story, imports from Italy, holdings and estate, arrangements and bikers, a v21 save upgrading by itself, a 5-year autopilot backtest (no page or bot errors; saves ≈ 560 KB; a day ≈ 2–7 ms).

### Session 6, part 2: v23 — family deaths, reputation on a 1,000 scale, one drill-down for every country, back / forward, favourites, first contact, the Logistics map, the ten visual ideas

- **Balance check (v22 numbers kept):** 20 years of a game left alone: the family grows from 20 to ~39 (≈12 births, 7 weddings, 3 arrivals from Italy, 3 deaths). A 10-year autopilot game: no page or bot errors, saves ≈1 MB, a day ≈5–10 ms. Reputation rose too fast at first (Underworld 210 in year 1, 790 in year 10) → slowed (1% of the gap a month, max ±8, event points max +25 a month): Feared Boss (600) takes about nine years.
- **Family deaths (v23a):** old age by real-life tables (0.5% a year at 50, 4% at 72, 8% at 80, 20% at 90), in action (a relative in the crew who dies), targeted by rivals at relation −60 or worse (0.4% a month per gang; adults outside the business only; guards −70%). Funerals free their seats; the tree keeps them with ✝ and their years. Stories: "They Came for …" (A–D) and "The Last Sunday of Mamma Lupa" when Nonna dies.
- **Reputation 1,000 (v23a):** Legal and Underworld are earned (−1,000…+1,000): each month 1% of the way towards what the empire deserves (the old rows × 10, shown as ◆), plus that month's jobs, kills, takeovers, deals, states, hubs, made men, projects, image and cases with diminishing returns. `repLegal().total` = earned ÷ 10, so every old lock still works but now takes years. Old saves start at their old value × 3. Places get their own Legal / Underworld (buildings, hubs, standing).
- **Maps (v23b):** world → continent (countries: one lock in the middle; circles only for LA, opened hubs and places with your buildings) → country (its provinces from Natural Earth admin-1, 175 countries; the USA keeps its state map) → province (its places, a build card in the panel) or state (hub cities only — Fort Worth and the other non-hub cities are gone) → city. The old Mexico-and-Caribbean dot map now leads into the country maps.
- **The panel:** no Status rows; reputation bars here; Who rules here with power and money bars; folding lists (closed by default); a state shows reputation, population and the market per drug (a month, yours x / y, wholesale; the Queen's Night products are a new market with no price until the story finds them; the resin is a farm product).
- **First contact:** a locked hub shows name, status and needs; OPEN sends a made man or High Command member (7 days in California, 12 elsewhere; $25,000, or $50,000 in a new state; 30% + 8 × Talk + Respect × 0.4 + 10 for High Command − 10 in a new state). Yes opens the city and its state, +10 with its three biggest gangs; no costs the money and 30 days. San Diego, San Jose, San Francisco, San Bernardino, Fresno and Santa Ana need first contact before La Cattedrale builds there.
- **Navigation:** ◀ ▶ in the top bar (tabs, sub-tabs and map levels); ☆ top right of every map; Favourites in the world panel and brass pins along the map edge.
- **The ten ideas:** brass shine headers, heat pulses on hubs, moving routes (red when risky) on the Logistics map, gold / red ink, wax seal when a city opens, telegraph talks with a candle, chip bars, hover cards (polaroid, three numbers, one button), a monthly night (the last quarter of the month), brass bookmarks.
- **Logistics › Map (first sub-tab):** the world map of farms, labs, warehouses and HQs abroad, their routes home, stock per continent, ships moving in real time, the bikers on the I-5; a logistics panel (on the way, stock abroad with SHIP HOME, buildings abroad, fleet, biker routes, shortcuts).
- **Street Prices** hide the Queen's Night products until the story discovers them.
- Tested in headless Chromium at 2560×1440: every tab and sub-tab, every map level (world, North America, Mexico, Sinaloa, Italy, USA, California), back / forward, favourites, first contact from both windows and a purchase in San Diego from the map window, the telegram and the seal, a v21 save, 20 years of the family, a 10-year autopilot game. Opening the file ≈0.26 s (the file is now ≈2.5 MB with the province borders).

### Session 6, part 3: v24 — map fixes, a profile for every name, street crews, Luis's house as the first trap house, the Plug, loans

- **Map fixes:** whole continents on the world map (no inner borders, the whole continent lights up), thinner and smaller continent labels; the red ink only shows syndicates you know, as dark ink blots with a hover card and a legend chip; every fold-out list is closed; no offers on the map panel (they live in Underworld › The Plug); tooltips and hover cards open top-right of the cursor; the LA corner counters stack vertically, the breadcrumb sits lower; the favourites pins moved under the ☆ (no tab over the filters); the district header is the title, then the tags (no quick buttons); a gang's relation is a reputation bar; other people's shipments go to the log, not the tiles; the district Info tab lists every drug with the month's market and your share.
- **Profiles (the owner's sketch):** every name in the pages and panels is clickable: a picture (the picture store) with ADD PICTURE, loyalty bar, background, rank and level icons, skills, titles, and the buttons that fit — Gift, Appoint to a position (Bone 17 ranks, High Command posts, holding owner / CEO, asset landlord), Bribe (officials), Meet, Scout, Abduct and Kill attempt (rivals, through the mission planner). Titles pay a stipend (City Crown $5,000, Set Commander $3,000, Lieutenant $2,000, High Command $10,000 a month) and +2 loyalty a month.
- **Street crews:** each district has corners (3 + 2 × population, +3 poor, +2 nightlife); rivals hold their share by control; Build › Street crews shows open corners x / y and every crew. A crew: a hustler you choose, four dealers and a lookout from the block ($500 each), a driver with a car for every five crews in a district (or BUY A CAR). It runs as a street line (the doc's 45% crew share), levels up with finished weeks (3 levels: +0 / +15 / +30% without more heat), earns differently every week (the hustler, rivals pushing, customers, the driver, the heat, events), and the best earner gets a monthly bonus. Family & Crew › Street Crews: crew cards (photo, stars, members, shares), lieutenants (5%) and commanders (3%), drivers, scouting crews (spread outward under 30% risk), raid crews (up to ten, three for a big target), transport crews and seats per vehicle.
- **Luis's rented house** on Florence Ave is the first trap house (also added to old saves). Hard rule 1 superseded with a dated line.
- **The Plug (Underworld):** deal size by your Underworld name (10 / 25 / 100 / 300 kg / anything) and each supplier's trust; a taste first, or a supplier who wants you to pull weight; middlemen first (Adri for the gangs, the Dominicans for Sinaloa, +15%); cartels 20% cheaper but in bulk, reachable only through a gang that buys from them (relation 50+; buying direct costs −10 with all of them) or a met contact; 126 cartel contacts derived from the seed (the boss hidden until 80% intel and relation 70+); single deals paid at the drop, recurring deals fronted; a missed payment: a man hurt and 10% a week, then a man taken (a cut-out ransom note: PAY / GET HIM BACK / TALK), then killed and the bridge burned; drop points with a pickup car and guns by its seats (rip-off or sting risk); word on the street (% paid on time) shrinks deals and raises prices; the brass scale (cash owed against product held), the debt clock in the top bar, the collector circling your trap house. The old Diplomacy trade deals follow the same caps and cartel rule.
- **Loans (Finances):** small, medium and large bank loans (8 / 12 / 15% a year; Legal −300 / 150 / 400; medium and large must go into fronts, offices, warehouses or vehicles within four months or the bank calls them) and gang loans (relation 30+, 10% a month, collected the old way).
- Tested in headless Chromium: every tab and sub-tab, a crew from creation to level 2 and a best-earner bonus, scouts finding spots, a deal from offer to drop, an unpaid fronted deal through hurt → taken → killed → burned, a bank loan, the profile, the map levels, a v21 save; an autopilot run.

## Session 7 (1 Dec 2026): v25 — deals that keep their dates, the gangs we know first, profiles like the sketch, the Recruit Well, crews with auto-fill and armament, buildings by best fit, the Farm Atlas, the Lab Bench, the Press Room

Three blocks: **v25a** (the Plug, relations, story, map, Connections), **v25b** (profiles, backgrounds, Recruit Well, street crews), **v25c** (building crews, Holdings, Farm Atlas, Lab Bench, Press Room). All state in `G.v25`. New data in the data block: `PRE25` (data/recruits25.json, built by tools/build_recruits25.py), `BIO25` (data/bios25.json), `W25` (data/world25.json). All numbers [PROPOSED].

- **The Plug (Underworld):** offers are telegrams with the product stamped on them and the total cost; you need the cash to take a buy deal. Every drop is fronted: a single deal is paid by the end of next month, a recurring one by the next drop. Late: +10% a week and a weekly ladder — WARNED (a note), SHAMED (Underworld −20, relation −10), HURT, TAKEN (ransom note), KILLED — and it keeps going (hurt / killed alternately) until paid; only own people in the business (`victim24`). Running deals are cards in **The Ledger** (redder with every miss, pulsing wax seal with the days left, the stamp of the last step), with PAY, CANCEL (relation −8, trust −15; a debt stays) and the reason a drop failed (sting: the district's heat; rip-off: who rode along). Dates fixed: no "next drop" once a deal has no drops left (the 2053 bug). Pickup crews: choose a raid or corner crew; men = the car's seats − 1; risk down 1.5 a man and 2.5 per armament tier, up with the deal size. Replaces `offers24`, `drop24`, `plugDaily24`, `pickupRisk24`, `plugPage24`, `miss24`.
- **Who supplies first:** Adri's Italians (`xita`) and the Dominican crew (`xdom`) are new connection crews (relation in `G.v25.cr`), plus Florencia 13, White Fence and 18th Street; their offers come first. Strangers start cold (gangs −10…−30, cartels −20…−40, La Eme −15; only where the relation was still 0). From Underworld 150 and your own product (a lab or farm, or 3 kg) the known gangs buy from you; from 300 new gangs too.
- **Connections (Underworld):** a box per known gang with a brass relation needle, the contacts, what they sell and the arrow (⬅ supply / ➡ they buy, pulsing). Click → the file, the flip checklist, GIFT ($5,000, +4 once a month), The Plug, Order recruits.
- **Story:** the renta man comes only where the trap house sits on La Eme's turf, you sell there, after day 45, and in 45% of games. A buyer only comes with product in the stash, Underworld 60 and a contact who knows buyers met (Dru, Ren, Emilio, Art, Zari, Vic), and names the product and the kilos; only that product is sold.
- **Map:** favourite pins moved below the zoom buttons; on the Build tab hovering fits / no (and BUY) explains why, with free slots and cost.
- **Contacts:** Diego “Little Saint” Morales, Isaías “Sía” Torres, Renzo “Ren” Alvarez, Claudia Bellucci and Rosaria “Zari” Vitti added from the Character Tables.
- **Profiles (the owner's sketch):** big picture with a gold-foil frame + ADD PICTURE, the loyalty ring under it (pulses under 40); the rank / level box and the skill list with metal stars (and 🔬 Science 1–4) beside it; a column of buttons on the right; the 8-sentence background under it all. Hand-written for the 50 people in the files (`BIO25`), pre-made for the 216 recruits, built from details for everyone else (officials, rivals, reporters, family births, generated recruits). Abduct / Kill → a pop-up for HOW (5 / 4 ways, risk and heat) and WHERE (home, bar, road, gym; better with intel), then the team in the planner. Appoint → three boxes (Bone 17, La Cattedrale, Legal) where vacant seats glow.
- **Recruit Well (Family & Crew):** 216 pre-made people from our connections (Florence Ave friends, Dominicans, Adri's Italians, the old country, the market, Dru's door, the parish, the yard, vets, bikers, chemists, undocumented workers), each with a connection (`via`) and an 8-sentence background. The pool draws from them first every 1st; under 40 left an alert "The well runs dry" asks for a new batch (`python3 tools/build_recruits25.py`, then replace the `PRE25` line). Order men from a gang or cartel: gangs $1,500 + $750 a tier, the Dominicans $4,000, Adri's Italians $6,000, cartels $8,000 + $800 a tier; at most 1 + relation ÷ 20 a month (max 6); delivered on the 1st, loyalty −10. New sources: Florence Ave friends, Adri's Italians, the market & the cold room, Dru's door, undocumented workers (Mexican first; other nationalities with Underworld 200, a hub in their country or the Dominicans at 20), lent men. Immigration raid: 3% a month per trap house or warehouse with undocumented staff.
- **Street crews:** pick only the leader, a start house (any ready trap or stash house in LA; the line works the chosen district's corner), the product (1 kg from the stash = no start-up; or a running deal = start-up as before; neither = no crew) and the armament. Dealers, lookout and driver come from the pool — best fit for the seat, highest loyalty first, no fee, paid by the crew's 45% (from the block if the pool is empty); a slot-machine reel shows them. Plain is free; Low $2,000 / Medium $8,000 / Heavy $25,000 / Very heavy $60,000 (protection 15 / 35 / 55 / 75 / 90%, heat +0 / .03 / .06 / .12 / .2 a day). Each week a rival may test a corner (5% + its control ÷ 10); protection decides: drive them off (relation −2) or a dealer hurt and the week −30%. Raid crews can be armed too (mission risk −3 a tier). Crew cards: 👥 x/6, armament, change the leader, fill seats, arm, move a dealer to a crew with a free seat. The old "open a line" dialog opens the new crew dialog in LA (no more 2-person lines).
- **Building crews:** every assign list is sorted by fit for the seat (★ best) with loyalty; ⚡ Fill picks the best. Farms: one overseer seat (one of ours, +10% harvest, farmhands +1 loyalty a month) and 🪖 local guards ($1,500 a month). Trap houses: undocumented workers fit the bagging table best. Labs: purity from the best cook's science — none 25% (×0.8), 1★ 25% (×0.9), 2★ 50% (×1), 3★ 75% (×1.15), 4★ 100% (×1.3).
- **Lab Bench (Operations › Labs):** a bubbling flask per lab and 12 scientists to headhunt (fee, wage, trouble %: Sinaloa or Bratva relation −15, or heat +4).
- **Holdings:** the CEO boxes → his companies and "＋ companies you can add" (one click) → one company's file (where, revenue, washing, owner, crew, boss, move). The full table folds away.
- **Farm Atlas (Operations):** 22 places (Colombia, Bolivia, Peru, the Amazon, Paraguay, Sinaloa, Michoacán, Guerrero, Tamaulipas, Petén, the Dominican cordillera, Jamaica, Calabria, Sicily, Campania, Albania, the Rif, Shan State, Mindanao, the Cameron Highlands, the Everglades, a UAE bio-dome) with climate, cover, local power and the tied cartel. Four ways in: front (Legal 100; $0.5 / 1.25 / 3M by size), partner (relation 40 or a met contact; they take 20%), bribe ($0.3 / 0.75 / 1.8M, fed heat +3, 70%), force (8 free men, fear +3, fed heat +8, relation −40, 60%). Secured: plantations in that country −25% to build and +10% harvest. Pulsing yellow pins on the world map.
- **Press Room (Dossier):** 20 named reporters (`W25.press`) across eight papers; every front page now carries a byline (by beat and hostility) and opens bigger (900 px, spinning in, a halftone photo, a reporter card with INVESTIGATE). Investigate +25% a week ($4,000) reveals home, source, weakness, a full file; feed a story about a rival ($8,000: their district heat +6); payroll ($3,000 + $700 per 10 hostility a month; hostile ones need 50% known): their crime stories add "Sources close to the family deny everything." and your heat −1 a month each; watch → their stories in the Log.
- **v25d — crews sell from the stash (owner's yes):** every week each corner crew takes its week of product (its monthly out × 7 / 30; fentanyl 10,000 pills a kg), the best earners first; leftovers go to the weakest crew of that product (up to +50%) unless there is more than two weeks of the crews' need — then it stays for the Plug. No product = no money that week (📦 DRY on the card, an alert). Old saves with crews get 30 days' grace.
- Tested in headless Chromium at 2560×1440: every tab and sub-tab, the map window, 105 days of play with deals, a full crew, orders, a scientist, two atlas places and the press; an old save without `G.v25` upgraded itself. Open ~0.3 s, ~2 ms a day (same as v24).

## Session 8 (2 Dec 2026): v26 — compact tabs, the ten ideas, two trees, 500 more recruits, lower heat and police cars

Five blocks, all state in `G.v26`. All numbers [PROPOSED].
- **v26a — compact tabs:** `MERGE26` folds 84 sub-tabs into 39 (map in TABS_GUIDE). A merged page = brass tiles (`tiles26`, live numbers from `TILE26`, red pulse when it needs you) + the chosen section, which is the old page untouched (`ORIG26.pages`/`ORIG26.bind`; the chosen section in `G.ui.sec26`). `manage(tab, an old sub-tab)` still works (`resolve26`). Sub-tab buttons get a red badge with the count of red tiles (`subBar`). Activities moved to Reputation › Standing & Activities.
- **v26b:** the **Board** (Operations › Empire): every building as a box by place, coloured by kind, crew bar, filters (Bone 17, La Cattedrale, in a holding, street houses, being built, thin crews); click = its file. The **product pipeline** on top of every Operations page: farms → labs → warehouses → stash → crews → street, with kilos flowing; a node glows red where it starves. The **Wall** (Family & Crew › People): every face; drag a free one onto an empty seat (building crew, corner crew, Bone 17 rank, High Command post); double-click = profile. The **ticker** in the tab bar: debts due and late, the next drops, burned bridges, dry crews, the recruit supply; click = the page.
- **v26c:** **Conquest** (Operations › Empire): 20 cities (San Diego … Sydney), the gangs and the cartel behind them, five steps read from the game (first contact, a plug, a house, the payroll, a name). **Cards** (Underworld › Who's Who): every gang, cartel and club as a card with power, relation needle, patron and motto; click flips it (council, regions, districts, spots and people you know). **Dinner** (Family & Crew › Luis & Family): money, crews, heat, family on four plates, each a button; an alert tile every first Sunday. **World Routes** (Logistics › Routes): 20 corridors farm → port → city, each port held by a cartel; secure it with a shipping front (Legal 150), a customs bribe (75%, fed heat +4), a partnership (relation 40) or force (55%, relation −40); each secured route −1% seizure risk (max −10%), gold dashed lines on the world map.
- **v26d — two trees:** La Cattedrale's hierarchy (The Organisation › Organigram) as a portrait tree on old paper: the Pope on top, Underboss ⇄ Consigliere, three divisions (Product, Flow & smuggling, Security & money) with their posts (the selects still appoint), the capos, Bone 17's City Crown, and a row of made men and soldiers. The family tree gets the same paper and portrait frames (the player's pictures; the ring colour stays the feeling about the life). Nothing else became a tree.
- **v26e:** 500 more pre-made recruits (716 in all; 230 undocumented, 112 Mexican) — `tools/build_recruits25.py` batch 2. At least three undocumented workers wait in the pool every month (Mexican first). **Heat:** LA's resting heat is lower — the projects (poor, wealth 1: South LA, Watts, Compton, East LA, Sun Valley) rest at 55–62, other poor districts at most 45, the rest at most 35; old saves drop once on load. **Police cars** drive loops in every district at 60+ heat (two from 80), with flashing light bars; the helicopters are gone.
- Tested in headless Chromium at 2560×1440: every merged page and every section, the map window, a 105-day run, the stash supply, an old save without `G.v25`/`G.v26` (heat lowered, everything upgraded). Open ~0.3 s, ~2 ms a day.

## Session 9 (2 Dec 2026): audit — speed, every tab and linked mechanic, story and missions; v26f fixes

**Speed (headless Chromium, 2560×1440):** opens in ~0.3 s; a game day ~1.8 ms early, ~9 ms with 345 buildings / 47 corner crews / 368 people; save 24 KB early, 418 KB heavy (6 ms). Pages render in < 35 ms early; in the heavy state the long lists take 0.1–0.3 s (Bribes & Law 0.3–0.8 s: the 1,100-person table and its prices, older code). World map 60 fps (was 17); LA map 60 fps normal, ~43–54 fps heavy.
**Checks:** 91 pages and sections × every button = 1,857 clicks without an error; the map window; a two-year run with the story on; an old save without `G.v25`/`G.v26`.
**v26f fixes:**
- World map 17 → 60 fps: the 22 Farm Atlas pins pulsed all the time and the heat pulse made the ink filter redraw every frame. Pins pulse on hover only; the heat pulse stands still when 5+ ink blots are on the map.
- The ink showed every cartel from day one (the cold v25 start relation counted as "known"): only a relation that moved from its start, a deal, a met contact or an open continent counts.
- Retaliation and rival strikes ran on the cold start relation: every gang and cartel "hit back" every few weeks (1,370 important alerts in two years, relations spiralling from −23 to −100 while the player did nothing). Now only earned hostility counts (15 below the start, or −50), and a cartel only once it is burned (`earnedFoe26`, `cold26` around `dailyV2`, `threatsDaily`; `hitYou16`).
- Luis's rented house (v24) paid the full upkeep of a trap house ($18,015 a month against $1,450 of pizzeria shifts): every new game was broke on day 30. It pays no building upkeep now (its rent is in the monthly costs). A new game earns ~$14,000 a month from the pizzerias and holdings.
- A taste (under 1 kg) can open the first corner: the first package is what is in the stash, the rest of the start-up is bought.
- The map window: a new corner crew and the profile actions (gift, meet, scout) go through commands (they were lost, and the main window got a one-man line); appoint and bribe open the profile on the management screen.
- The Crews page fills each seat's list when you open it (it built every free person into every empty seat). Police cars: the five hottest districts, a second car from 85.
- tools/autopilot.js plays the Plug (buys product for its crews, pays its debts, sells a surplus).
**Story and missions review:** the opening chain (The Clip → Glass on the Floor → Adri's Warehouse → The Broker's Price → Wax and Bibles → War by Proxy) runs in ~5 weeks; after that the story waits on conditions (money, buildings, respect, heat, an HQ, states). None of the v24–v26 systems (the Plug, corner crews, the Recruit Well, labs, the Farm Atlas, conquest, routes, the press) has a story beat or a mission. Temptations come every week and are not gated by stage (a nobody is offered a tonne of cocaine or an exclusive Sinaloa deal). Missions are all started by the player; tips are random. Ideas in HANDOVER › Open points.

## Session 9b (2 Dec 2026): v27 — goals by type, the robbery ladder, contracts and envelopes, one idea per tab

**v27a — Goals (Missions › Goals, 9 sections, 63 ladders, 168 steps):** fronts per holding branch (2 in a district, 5 in a city, 10 in a state, earn $50k / $250k / $1M a month), starting only when a CEO holds that branch; labs, warehouses (build, import, ship abroad — products add up), farms (count, size, harvest a month), product (sell a month, product types), corner crews (count, same district, same city, top hustlers in different districts, kg a month, levels), scouting crews, raid crews and people. Rewards depend on the type: fronts give legal name and political or law contacts (25% off, no refusal); crews and raids give street name, hostages and the killing of a rival's ranking man (their lieutenant, commander or crown); labs and farms give product and scientists; plus money, cars, armament, cartel intel, recruits, loyalty. "A month" goals pay every 1st you hold them, with a streak. The two family pizzerias don't count towards the earnings goals.
**v27b — the robbery ladder:** 102 new robberies in ten tiers (corner-store till → central bank gold), unlocked by the Underworld name (`repUnder().earned`: 25, 75, 150, 250, 350, 450, 600, 750, 900); the six old heists sit in tiers 6–10. Every month three offers of your tier, one easier, one harder. Respect (one of Luis's five traits, Family & Crew › Luis) no longer locks heists.
**v27b — contracts and envelopes (Missions › Board › Contracts):** nine milestone envelopes (The First Package, Hold the Corner, The Collector's Visit, The Chemist Who Talks, Land Rights, The Customs Man, The Sit-Down, A Lieutenant Is Born, The Story That Must Not Run) arrive when you reach the step; contracts arrive on the 2nd from contacts, friendly gangs and capos (pickup run, cash-van escort, rescue a hostage, sabotage a rival lab, border run, scouting abroad, debt, envelope, lean on, move a car, watch). Pick a team, see the risk, send it; teams walk across the LA map as small portraits and come back with a report card. Temptations: once a month (first Monday), filtered by stage, five new small ones for the early game.
**v27c — one idea per tab:** Map: click a police car → heat and the law officers who could cool it (APPROACH). Operations: building lists of 16+ fold by place; a red Stash / Crews node in the pipeline offers a one-click restock from the Plug. Logistics: convoys move on secured world routes; a corridor glows red 60 days after a seizure from its continent. Family & Crew: on the Wall, faces under 40 loyalty pulse red, faces ready for the oath glow gold. Underworld: The Table (Connections) — every gang a seat, empty chairs for gangs never met. Reputation: a stamp and a front page when a name stage changes. Finances: the money pipe (dirty → laundering → clean → projects) on every page; Bribes & Law prices are cached per render. Projects: a ribbon is cut (stamp + front page) at every opening. Dossier: Chapters — the story as six chapters with wax seals. Codex: Search over every tutorial, product, building, vehicle, gang, contact, heist and goal.
**Tests:** 41 sub-tabs and all sections render clean; 2,019 clicks without an error; old save without `G.v25`/`v26`/`v27` upgrades; map window sends claims and contracts through `CMDS`; open 0.27 s, 2.2 ms a day, world map 60 fps.

## Session 10 (2 Dec 2026): v28 — the top bar and the map filters

**v28a — top bar:** GOLDEN GLOBE is centred over LA CATTEDRALE · BONE 17. Dirty and clean money show last month's result in brackets, green or red ("so far" until the first month closes). Empire rank and Heat are replaced by the Legal and Underworld names, worldwide: the earned number (−1,000 … +1,000, as in the map panel) and the stage name. The goal chip is gone (goals live in Missions › Goals); heat lives on the map (police cars, the Heat filter) and in Finances.
**v28b — map filters:** seven boxes in the map panel on every level (under Favourites on the world map): 🚚 Logistics, 🏭 Operations, 👑 Empire, 💊 Street Crews, 🎯 Missions, 🔥 Heat, ⚠️ Problems. A box turns its layer on and opens a drop-down to its left; ON / OFF switches the layer.
- **Logistics:** ✈️ air (gold dashed), 🚢 ships (blue dotted), 🚛 trucks (warehouse → trap house, amber), 🚐 cars & vans (Plug pickup → trap house, ivory dashed), 💊 trap house → corner (blue). Secured world routes, cargo on its real position along the way, your own links; a route glows red 60 days after a seizure. Up to 12 moving icons per map.
- **Operations:** warehouses blue, labs green, farms yellow (the city map colours too), filtered by type and by working / idle / being built.
- **Empire:** pick ⛪ La Cattedrale (HQs, warehouses, labs, farms) and/or 🦴 Bone 17 (trap houses, safe houses, estates, holdings/fronts) — the same groups as Operations. In LA the old Bone 17 / La Cattedrale buttons are replaced by these boxes.
- **Street Crews:** the full list grouped by district, a tick per crew; in LA every crew is a medallion on its corner and the best earner of every district (last month) wears a crown with name and money; "Top earners only".
- **Missions:** only what runs now — teams out, envelopes, heists, scouting and raids.
- **Heat:** red rings above the city, the district fill in LA. **Problems:** only the trouble stays: crews without product, idle labs, empty buildings, unpaid Plug debts, seized routes.
- **Bundles:** above the city every item is bundled in a numbered seal per next step down (world → continent, continent → country, country → province / state, state → city); a seal has a ring per layer and a crown when a top earner is inside; click goes in. In LA everything stands on its own.
- **Hover card** (top right of the cursor) with the basics and buttons to manage or open the file; click keeps it open. **Live legend** shows only what is on. **Each map level remembers its own filters** (in `G.ui`, so the map window keeps its own).
**Tests:** 41 pages; 2,025 clicks without an error; old save without `G.v28` / `G.ui.f28`; the map window (all seven boxes, every level); open 0.33 s, 2.8 ms a day, world map 60 fps; with 574 buildings a redraw takes ~5 ms and the panel ~1 ms.

**v29 (Session 10, same day) — Operations compact, Conquest in Missions, the world map cleaned up:**
- **World map:** the Farm Atlas is a filter box (🌾, under Heat): pins red and still, yellow and pulsing where you own a plantation; no Los Angeles label or dot on the world map; the numbered seals step aside (with a thin pointer line) so they never cover a label, a star, a pin or another seal.
- **Operations sub-tabs:** Holdings · Estate · Farms · Labs · Street · Stock. Board, Buildings, Upgrades and Expansion are gone (old links land on Holdings / Estate / Missions › Conquest). No Empire health on these pages.
- **Holdings:** CEO → store managers → buildings, drawn as a chain; a CEO costs $25,000 once (lawyers, filings) plus the salary; "boss" is now "store manager".
- **Estate:** Padroni (an estate owner of many estates, up to 15 properties each, $15,000 once + the old manager pay); trap houses, safe houses and estates as tiles; filter by continent › country › city › district with locked/unlocked; TBA where the map has no detail (districts outside LA, estates outside LA). ＋ Buy asks which Padrone runs it (one with room, or a new one).
- **Upgrades:** a ⬆ ★☆☆ button top right of every building box (Holdings, Estate, Farms, Labs, Warehouses, Stock, Street) opens a small upgrade window; bought tiers show as brass badges in the building file.
- **The building file:** compact — a slim header, a strip of the basics (monthly, value, security, crew, space, Padrone / CEO, store manager), upgrades on top, Features / Garage / History folded. The rented house shows "rent share in the monthly costs · no upkeep" (it said −$18,015). Estates got a file.
- **Farms:** built at the 22 Farm Atlas places (at the nearest buildable place; TBA if none). **Labs / Warehouses:** built through the place picker. ＋ Buy asks which CEO holds it (one with room, or a new one).
- **Street Lines:** a flow per trap or safe house: source (linked warehouse or lab, Plug pickup, or the stash) → the house with its space (kg a week: apartment 4.5, row house 6, house 7.5, safe house 3; +1.5 per Volume upgrade) → its corner crews and empty seats (1.5 kg a week each); an empty seat opens a new crew in a district you pick (nearest first). Auto-route: on the 1st a free LA warehouse feeds the nearest trap house without a source.
- **Street Prices:** ranges All time · 10 y · 5 y · 1 y · 6 m · 1 m · Day (they open as the game gets older) and pins for what moved the market (seizures, wars, sweeps, new suppliers); the "every city today" table is gone.
- **Stock:** Warehouses and Trap & safe houses first, each with space / used / going out and a ＋ to buy (then the CEO or Padrone).
- **Missions › Conquest:** 46 cities in six continent sections — Los Angeles, the 21 US hubs, Toronto, Mexico City, Tijuana, Guadalajara; Medellín, Bogotá, São Paulo, Lima, Buenos Aires; Naples, Palermo, London, Madrid, Amsterdam, Moscow; Lagos, Johannesburg, Casablanca; Hong Kong, Tokyo, Bangkok, Dubai; Sydney, Melbourne, Auckland. One HQ city per continent (LA, Medellín, Naples, Lagos, Hong Kong, Sydney) needs a La Cattedrale HQ. US hubs show their 10-step city story (the old Expansion). Brass rings on the map (Missions box › 🏴 Conquest cities).
**Tests:** 43 pages; 1,883 clicks without an error; old save without `G.v29`; the map window; open 0.33 s, 3.6 ms a day, 60 fps; a redraw with 574 buildings ~4 ms.

## Session 11 (2 Dec 2026): v30 — speed for a big empire, auto-updating pages, dead code out, gang sets that join us, a 20-year run

**Speed audit (heavy game: 401 buildings, 737 people, 68 corner crews; every page and section, 2,600 clicks):** pages median 27 ms, clicks median 10 ms. Fixed in v30a:
- Long drop-down menus fill when you open them (Warehouses carried 21,452 hidden options: 582 → 95 ms; Organigram 7,201: 244 → 65 ms; Street Crews, Crews).
- Tables over 200 rows show 150 with "Show 150 more / Show all" (Crew 219 → 70 ms; Recruit 372 → 90 ms).
- The LA map dropped to 20–40 fps in a big empire: the logistics lines are one path per kind with at most 4 moving discs, the corner dots are 2 per crew for 30 corners, everything that moves (cars, cash vans, police cars, heat effects, teams, the crew and set markers) sits on its own top layer above the painting (`#mapFx30`), and every moving car is a green dot (owner) → 55–60 fps. With 120+ buildings zoomed out, building icons are plain discs (emoji back when you zoom in).
- Finances and Logistics redraw on the clock at most every 1.5 s (only the clock's own redraw; clicks are never throttled).
**Linking audit (16 checks):** a building bought on one page shows in Estate, Stock, Holdings, Goals, the map boxes and the map window; a new crew in Street, the map and Goals; month end updates the top bar, crowns and monthly goals; CEO / Padrone / upgrades show on the box and the file. New: the open page follows the game — every new day it redraws by itself (every 2 s or more for heavy pages), keeping your scroll, and never while you type, pick from a menu or read a pop-up.
**Dead code removed (about 21 KB):** 13 functions nothing called any more (old Board, Conquest, Upgrades and Buildings pages, the Expansion page, the v1 shipment drawing and helpers) and the registrations that served only them; the old Holdings / Estate / Buildings builders are one-line stubs. No function is declared twice; the only repeated CSS lines are animation keyframe steps.
**v30b — gang sets join us (Underworld › Power › Affiliates):** flip a set of a rival gang in a district of Los Angeles or an opened US hub city — buy it (money; chance from your relation with the gang and your Underworld name) or lean on it (your street power there at 60% of theirs, or Fear 30). The set keeps its colours and its shot-caller but deals for us: every week it carries men × 0.08 kg (+20% a level) from our stash and pays us 55% of what it sells; the best set of every district wears a crown (also on the map, in its gang's colour). Each flip takes 30% of what that gang has left in the district (up to four sets) and the strength becomes Bone 17's; the gang's rival card says how many sets it lost. Loyalty rises when supplied, falls when starved or when their gang joins a coalition against us; under 20 the set goes back. Two goal ladders: flip 1 → 100 sets; 100 → 12,000 people under us.
**20-year run:** a scripted empire (money topped up once, $20M; the stash stocked six weeks ahead) grew to 12,514 people in year 3 and settled at 19,430 by year 20 — 3,060 named crew and 16,370 men in 185 flipped sets (they grow to twice their size), 521 buildings. No errors in 20 years. A game day cost 5 ms in year 1, 13 ms at 12,000 people, 39 ms at year 20 (worst day 126 ms, a month end); saves always worked (3.0 MB, 47 ms at year 20); the heavy pages stayed between 0.1 and 0.26 s; the world map ran at 60 fps. The LA map fell to 32 fps at that size: every moving thing made the painted map redraw. Fixed: everything that moves sits on its own top layer (mapFx30) above the painting, and the moving cars are green dots (owner) → 55–58 fps in a heavy game. Also fixed on the way: the payroll price function counted hackers against the whole crew on every price (Bribes & Law 0.5 → 0.08 s), and the set loyalty rule (only a gang in a coalition against us pulls its sets back; well-supplied sets gain loyalty).
**Handover (end of Session 11):** HANDOVER.md now opens with "Start here" and "Open points — check these first" (in-game checks, scale, numbers to judge, older points); the Playwright test battery and the dead-code tools moved into `tools/tests/`; the next version is v31, written straight into the HTML.

