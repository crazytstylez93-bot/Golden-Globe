# Golden Globe — decisions, what the owner loves, story hooks, sources

Dated decisions are appended to section 2 (newest last). Never silently delete a decided rule: supersede it with a new dated line.
Tags: **[DECIDED]** owner said so · **[PROPOSED]** my default · **[MISSING]** owner must supply.

## 1. What the owner loves (add to it, never remove)

- **The vintage dark LA district map** (`docs/reference/la_map_style_reference.png`): muted colour blocks, cream borders, gold highways, serif labels, sunset skyline. "The map is how I like it." (2026-11-30)
- **The Godfather mood:** mafia style, less bright colours, its own legend and crest.
- **Growing from small to huge:** street corners → districts → cities → huge chunks of the USA → competing with the world's major syndicates.
- **Things moving on the map:** cargo planes (S/M/L), ships with speedboats offloading along coasts, trucks on the roads.
- **Automatic play:** advance time with play and speed buttons; missions sent with teams; reports arrive on their own.
- **Missions that lead to more missions,** expansion and story choices (A/B safe, C dangerous, D extreme, plus persistent story paths).
- **Story tone** (from the old chapters): cinematic and dark, family warmth at the pizzeria, Catholic-noir Italian flavour, crew banter and roasting, consequences remembered.
- **Deals with others:** hiring biker clubs, letting gangs work for us, buying bulk from the syndicates in our territory, reputation systems.
- **The fictional drug Queen's Night** and its full chain: farm → powder → labs → hidden-compartment transport.

## 2. Decisions log (append, newest last)

- 2026-11-30: **La Cattedrale** is the cartel; **Bone 17** is the street arm, separate but under La Cattedrale. [DECIDED]
- 2026-11-30: **Start from zero:** we own only **two pizzerias in South LA**. The La Cattedrale buildings in the files are examples or a catalogue. [DECIDED]
- 2026-11-30: The crew does not exist yet and can turn out different from the files; the family is known but mostly not in the business. [DECIDED]
- 2026-11-30: The US DISTRIBUTION TAB, BUSINESS, CONNECTIONS, GANGS (whole USA) and ORGANIZED CRIME (world players) are **core info** for the game. [DECIDED]
- 2026-11-30: Gang and syndicate power must be ranked and linked; hitting them lowers their power. [DECIDED]
- 2026-11-30: Raids and scouting run as **missions sent with teams** (automatic); the loot system may be updated. [DECIDED]
- 2026-11-30: STORY files are tone reference: missions and advancement should give more missions, expansion and story prompts. [DECIDED]
- 2026-11-30: **Time controls:** play and ×2/×4/×8 at the lower left; the date at the upper right advances day by day; story pop-ups pause, reports do not. [DECIDED]
- 2026-11-30: **Maps:** dynamic, with clickable districts showing the strongest power, its patron, Bone 17's share and later La Cattedrale's power. The style is the owner's vintage LA map, more Godfather, with its own legend. [DECIDED]
- 2026-11-30: **Every building kind is buildable on the map.** Drill-down World → Country/State → City → Region shows where plantations, labs, warehouses etc. fit (for example Brazil → Manaus → Amazon outskirts). The same applies to the USA. [DECIDED]
- 2026-11-30: Maps built by us as embedded SVG (public-domain outlines plus hand-drawn districts); AI images only for decoration. [PROPOSED, the owner agreed with the direction]
- 2026-11-30: Owner: "defaults are okay". DECIDED: file `GOLDEN_GLOBE.html`; second pizzeria on Florence Ave east of Vermont; the pizzerias are the family's business (no profit to Luis at the start; making them fronts is an early story mission); start date 1 November 2025; about 2 s per day at x1; patrons Armenian Power + Vineland -> Bratva, Bloods/Crips/GD/Vice Lords/Latin Kings/King Kobras independent; data conflicts fixed as in DESIGN 17; no explicit sexual content, minors never in crime; Queen's Night unlocked by story; logistics placeholders OK. [DECIDED]
- 2026-11-30: The tab layout is approved (10 main tabs with sub-tabs, DESIGN 15); the game opens on the Map, zoomed on South LA, with the opening story pop-up for a new game. [DECIDED]
- 2026-11-30: Map colour code: **yellow** farms, **gold** labs, **blue** transport lines, **red** for most buildings. A gold ring marks our own buildings; the outline colour shows the owner. [DECIDED]
- 2026-11-30: Moving things on the map:
  - transport lines with the vehicle travelling along them as time progresses;
  - location dots placed by the game per district;
  - zoomed into a district: hustler dots on the corners and cars running between safe houses, trap houses and crews;
  - ship or plane drops, then speedboats, trucks or vans take over to the warehouses and safe houses.
  [DECIDED]
- 2026-11-30: Transport is chosen in Logistics, and every capacity is calculated (a crew on a bike cannot move a plane's load). Small vehicles were added: runner on a bike (2 kg), moped (5 kg), stock car (10 kg). [DECIDED]
- 2026-11-30: Bribes cover police, judges, prosecution, military and dock employees, and all of them become available through unlock conditions. Federal agents, airport, border and political contacts were added as well. [DECIDED]
- 2026-11-30: An Italian mob style for the art (the owner's references: the Al Capone poster with red sky, black skyline and gold silhouettes; the crime-board wall with red strings), drawn as our own SVG. [DECIDED]
- 2026-11-30: **No rival dots, crews, cars or lines on the map**; only Bone 17 and La Cattedrale. Rival info lives in the district panel. [DECIDED]
- 2026-11-30: District panel: gangs by control %; a gang opens its hierarchy and locations (???? until unlocked). A person gives meeting, kidnap or kill; a location gives scout, raid, burn down or drive-by, which put it out of work for a while. The risk meter depends on the crew; leaders give buffs and intel lowers the risk. [DECIDED]
- 2026-11-30: Control % = each gang's power in the district (working assets: safe 1, trap 0.5, front 1; living leaders: crown 2, commander 1, lieutenant 0.33; minus drive-by damage) divided by the total, Bone 17 included. A raid takes 40% of the cash as the crew cut. [PROPOSED]
- 2026-11-30: **Use the owner's painted LA map as the game map** and build over it like Project Zomboid: the painting sits in `images/` next to the HTML and ships in a zip. [DECIDED]
- 2026-11-30: Map filters: a Bone 17 and a La Cattedrale filter, with their building types from the gang and cartel power templates. [DECIDED]
- 2026-11-30: The speed buttons go left of the date and time in the top right. [DECIDED]
- 2026-11-30: Alerts are small square tiles on top of the map (Stellaris style). Left click opens the report, right click removes it. They disappear by themselves, except the important ones (monthly crew earnings, police, raids, kills …), which stay and are red. [DECIDED]
- 2026-11-30: **No phone layout needed.** Optimise for two 2560×1440 monitors: the map opens in its own linked window, both windows can go full screen, and the second screen is the management screen. [DECIDED]
- 2026-11-30: The owner said the borders were wrong in many places and that unnamed districts should not exist. Re-measured: every painted patch now belongs to one of the 24 named districts. [DECIDED]
- 2026-11-30: Clicking a location opens a real pop-up with inventory, vehicles, crew, history and all important info. [DECIDED]
- 2026-11-30: Use the icons from the Word files for each building type and specialisation (legend, build menu, map). [DECIDED]
- 2026-11-30: Build tab layout: Bone 17 and La Cattedrale sections, every building with its icon, a fits/no tag, an ⓘ with the doc text, a description from OPERATION STRUCTURE, and a green/red BUY button. [DECIDED]
- 2026-11-30: Small print becomes ⓘ info icons; gamey, dynamic, mafia-like. [DECIDED]
- 2026-11-30: World map and state maps like Project Zomboid in the mob theme. States unlock with power; continents unlock by sending people to search for connections. Bulk deals and farms go through negotiation pop-ups (negotiator skill plus global and regional reputation), and we handle the transport. [DECIDED]
- 2026-11-30: The owner said "Okay good do all of these" to the three ideas per tab (map, operations, missions) and the readability tips. Built in v5. [DECIDED]
- 2026-11-30: The owner said "Do all the not build yet": production, region maps abroad and a balance pass. Built in v6. [DECIDED]
- 2026-12-01: Bribery becomes a payroll of about 1,000 generated people, filtered by map level, in four columns (political, military, law, working class), each with a price and heat/federal/seizure/intel effects. Built in v7. [DECIDED]
- 2026-12-01: Prices, rank locks, the 12% honest share and the payroll-missed penalty. [PROPOSED]
- 2026-12-01: The story engine and the empire ladder (gang T1–T5 → cartel T1–T5 → global T6–T15). This supersedes the 12 goals of v5. [DECIDED]
- 2026-12-01: `GOLDEN_RULES.md` is the first file to read. [DECIDED]
- 2026-12-01: The owner said "do the 5 ideas": story candles, rival counter-moves, heat weather, front pages and city chains. Built in v8. [DECIDED]
- 2026-12-01: Activities are tied to reputation by place (district → city → state → continent → world), with invited powers, rising prices and gang/cartel/fun categories. There are 102 activities. Built in v8. [DECIDED]
- 2026-12-01: Prices, reward sizes, standing effects and counter-move odds. [PROPOSED]
- 2026-12-01: The owner said "push and merge": v5–v8 are merged into `main`. [DECIDED]
- 2026-12-01: "VIP parties with escorts" is written as models and paid hostesses, implied and never shown (Hard rule 6). [DECIDED]
- 2026-12-01: Text from the source files that breaks Hard rule 6 (explicit text, children in crime) is filtered out when it is extracted. [DECIDED]
- 2026-11-30: Hand-made detail for LA, California, the 21 US hub cities and the origin countries; template-generated regions elsewhere. [PROPOSED]
- 2026-12-01: The layout pass follows the Finances › Bribes & Law pattern: filters on top, summary cards, columns by category, sortable sticky tables, ⓘ instead of small print, green/red buttons. The owner asked for the 5 starred fixes plus bugs; built in v9. [DECIDED]
- 2026-12-01: Normal speed is 4 s a day at ×1. This supersedes the 2 s of 2026-11-30. [DECIDED]
- 2026-12-01: Crews and cars are dots on the map: corner crews stay around their corner, and a supply car runs stash → trap house → corner. [DECIDED]
- 2026-12-01: Logistics gets a distribution map from plantation to the corner, with filters. [DECIDED]
- 2026-12-01: Recruits come from sources (streets, prison, overseas Italian connections and more), each with pros and cons; crews are made from recruits, with crew types from the docs. [DECIDED] Sources, numbers and crew bonuses: [PROPOSED].
- 2026-12-01: The owner said "push and merge": v9 is merged into `main`. [DECIDED]
- 2026-12-01: Vehicles are bought (≥30 cars/vans/SUVs, 8 trucks, 8 boats, 8 planes), each with price, crew seats, monthly cost, cargo, heat ★1–5; trucks need truckers, planes pilots; garages scale with building size. Built in v10. [DECIDED] Numbers [PROPOSED].
- 2026-12-01: Operations gets Farms, Labs and Warehouses tabs to build and link; buildings have a build timer; travel time is calculated. Build times [PROPOSED] (the files have none). [DECIDED]
- 2026-12-01: Diplomacy holds monthly trade deals (buy or sell X kg at a price). [DECIDED]
- 2026-12-01: Drug demand per city comes from the docs (CALIFORNIA file); other hub cities scaled by population [PROPOSED]. Queen's Night is always in the Codex. [DECIDED]
- 2026-12-01: v10 merged into `main` with the owner's OK. [DECIDED]
- 2026-12-01: Every page gets one tutorial ⓘ (what, how, tip); grey small print goes into ⓘ or folds away. [DECIDED]
- 2026-12-01: Map and management screens link both ways (📍 on management, buttons back from the district panel and location files). [DECIDED]
- 2026-12-01: A projects system (dirty money into legal projects with clean returns: housing, shopping, mixed zoning, apartments, parks, storage boxes, parking…) is wanted; design in DESIGN 16b. [PROPOSED, waits for the owner's OK]
- 2026-12-01: v11 merged into `main` with the owner's OK. [DECIDED]
- 2026-12-01: Projects follow the Vespara model: derived and seeded, five phases, positions, real-world numbers (millions to billions, 1–10 years), legal and political contacts, the organiser likes you as you pay your share, Legal reputation from projects; many types and sizes that unlock as the empire grows. Built in v12. [DECIDED] Numbers [PROPOSED].
- 2026-12-01: A ★ Reputation tab next to Underworld with a Legal and an Underworld bar from −100 to +100, each with what gives the number. Built in v12. [DECIDED]
- 2026-12-01: Pictures are saved in the browser's picture store (IndexedDB) so the save is never blocked by the localStorage size limit; Export save carries them. [DECIDED]
- 2026-12-01: The docs follow the owner's Vespara style: a short HANDOVER, session notes in `docs/SESSION_NOTES.md`, CLAUDE.md with architecture, invariants, verification and standing rules. [DECIDED]
- 2026-12-01: The owner said "merge": v12 is merged into `main`. The genre-research ideas (A) and the per-tab tips (B) in HANDOVER › Next are the list for the next chat. [DECIDED]
- 2026-12-01: The briefing is monthly, not daily: a pop-up on the 1st (can be turned off) plus a 📋 alert tile that stays. Built in v13. [DECIDED]
- 2026-12-01: Lieutenants: a made man runs Laundering, Street, Crews or Scouting with a standing order and reports in the Log; 2% cut, loyalty sets reliability. Built in v13; numbers [PROPOSED]. [DECIDED]
- 2026-12-01: v13 also adds the map overview corner and the Operations "Empire health" card (from list B). The rest of list A/B follows in v14–v18 in the order of HANDOVER › Next. [PROPOSED]
- 2026-12-01: The owner asked for v14 and v15 before committing. v14: cash vans, the crackdown meter, moving street prices and the money chart. v15: heists with a planning board, the investigation ladder and suggested targets. All numbers [PROPOSED]. [DECIDED]
- 2026-12-01: RICO never ends the game: it is a four-choice pop-up that drops the case back down the ladder. [PROPOSED]
- 2026-12-01: Street prices outside LA are derived from the seed (never stored); only LA's index (which the player moves) is stored. [DECIDED]
- 2026-12-01: Family Firewall refined by the owner: children of targets may be mentioned as an implied threat in text only; they never appear in the game and no action can target them. Adult relatives can be taken. [DECIDED]
- 2026-12-01: Cases replace the single investigation ladder: one file per crime, people with profiles (★ major witnesses), scouting, bribes, threats, kidnap and questioning (night / week / month), turning, killing with 38 disposal methods tied to the player's companies, guards that rise after a miss, media posts with 54 ways to play on them, police briefings. Built in v17. [DECIDED]
- 2026-12-01: Rival gangs play (weekly moves, wars, alliances, coalitions), framing with gang colours with a backlash pop-up, a news ticker with known facts only, a war overlay with district marks only. Built in v16. [DECIDED]
- 2026-12-01: Fall guys and the prison system are v18; the earlier v17/v18 list moves to v19/v20. [DECIDED]
- 2026-12-01: The owner said "merge": v13–v17 are merged into `main`. [DECIDED]
- 2026-12-01: v18 fall guys and prisons and v19 quests, building upgrades, the home ladder and badges are built (owner: "do v18 and 19"). Numbers [PROPOSED]. [DECIDED]
- 2026-12-01: The home is family only: no business, no prisoners, no bodies there (Family Firewall); the family pizzerias and Nonna's Cuts are never used for disposal. [DECIDED]
- 2026-12-01: v20 built: stock market (16 companies + a Virelli IPO), weekly temptations (12 kinds), 41 achievements and a Hall of Fame, the epilogue (four endings), the Fleet diagram, chapter bars in the Dossier, every ⓘ opens Codex › Guide. [DECIDED]
- 2026-12-01: Capos (owner's request): a made man runs a district on his own but only does business (lines, recruits, building crews, buildings on free ground). Against other gangs he only asks: approve / deny / another proposal for taking corners; a council meeting of the High Command for blood (drive-by, kidnap, hit, war, anything during a crackdown or against La Eme's sets). System lieutenants never touch other gangs either. Built in v20c. [DECIDED]
- 2026-12-01: Fixed: warehouses (kind "wh") never counted for the "Own a warehouse" and "cartel buildings" goals or for cartel power, so the ladder could not pass Plaza Control. [DECIDED]
- 2026-12-01: Balance from three 20-year autopilot runs (v20b), all [PROPOSED]: own and federal heat capped 0–100 with a faster own-heat cool-down; scares add Fear one time in four and +1 heat; crackdown meter — violence ×0.6, lines count by square root, the city forgets faster, −30 after a crackdown and 60 calm days; laundering adds a third of the own heat; cases can only reach a grand jury with 10+ buildings and RICO with an HQ; cheaper fall guys; quest steps 60 days; temptation checks cut the catch by 30% (not half) and laundering bonuses from deals cap at +30%; the save prunes old case people, closed cases, building histories and departed recruits. [DECIDED]
- 2026-12-01: The game always opens on the world map. Drill-down: world → continent (countries) → United States (states) → state (cities) → Los Angeles (districts). Continents, countries, states and cities stay locked until the player has contacts there; countries have no regions of their own yet; only Los Angeles has a city map. Built in v21. [DECIDED]
- 2026-12-01: World and state borders come from Natural Earth (public domain), drawn in the game's own style; the painted LA map stays the only painting. [DECIDED]
- 2026-12-01: Bodies sent abroad are tracked on the world map until they disappear. 164 more news texts so stories do not repeat. Built in v21/v21b. [DECIDED]
- 2026-12-01 (Session 6): Family Firewall for adults (supersedes "the family stays out"): adults can be brought in by choice. Legal roles — holding owner on paper (Nonna too), estate manager, boss of a company — cost no family trust: that is how the family gets high legal positions. The crew or a Bone 17 rank splits the family (some like the life, some do not) and Nonna reacts in a story. Minors stay family background until 18, then they are adults like the rest. [DECIDED]
- 2026-12-01 (Session 6): The family grows by itself: children are born, cousins marry, relatives arrive from Italy; you can also send for a relative, a family friend or a spouse from Italy. Built in v22. [DECIDED; rates PROPOSED]
- 2026-12-01 (Session 6): Members tracker and a recruit pool shown as "x of y": y grows with the empire, new faces on the 1st, people who waited too long move on (rival gangs, straight jobs). [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 6): Operations starts with Holdings (Vespara "Branches & Holdings" for the mob): every legal business sits in a holding company of its branch with an owner on paper (adult relative or made man) and a boss per company; Estate (safe and trap houses, rental properties from the owner's property table, estate managers) is separate. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 6): Two master plans tracked by themselves in Dossier › Master Plans: Los Angeles (14 steps written, titled 15) and La Cattedrale Ascends (10 steps written, titled 12). The step lists add up to 13 safe houses, 30 trap houses and 28 fronts while the final tally says 6 / 10 / 11 — tracked as written until the owner says otherwise. [DECIDED; readings PROPOSED]
- 2026-12-01 (Session 6): Warehouses fit every LA district (2 slots outside industrial land); labs too (1 slot, small and medium; large labs need industrial land). San Diego, San Jose, San Francisco, San Bernardino, Fresno and Santa Ana (Orange County) are build places for La Cattedrale (plus a Bone 17 fallback safe house in San Bernardino and Santa Ana); Apulia and Campania added for the Italian groves. [DECIDED; slots PROPOSED]
- 2026-12-01 (Session 6): The owner's personal monthly arrangements (Watch Commander, City Narcotics Liaison, Senator Function, Judicial Override, White Glove, Governor's staffer, border, harbor, airstrip, Caribbean customs) are on the payroll with their own envelopes; Finances › Arrangements runs the flow (courier, dual ledger, quarterly perks and check-ins, insurance). Biker clubs sign routes in Logistics › Contractors. The Queen's Night lore is in the Codex, written without explicit content. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 6, v23): The family can die — old age (real-life tables), in action, or targeted by rivals (adults outside the business only). [DECIDED; rates PROPOSED]
- 2026-12-01 (Session 6, v23): Reputation is −1,000…+1,000 and earned slowly (many years); old saves start at their old value × 3. Supersedes the −100…+100 bars of v12 (the old numbers remain as "deserved" and as the lock scale = earned ÷ 10). [DECIDED; pace PROPOSED]
- 2026-12-01 (Session 6, v23): Every country has its own map with provinces (Natural Earth admin-1); a hub opens only by first contact (a high-ranking man meets the clans); state maps show hub cities only. [DECIDED; cost, days and chance PROPOSED]
- 2026-12-01 (Session 6, v23): The Queen's Night resin is a farm product with a price, never sold on the street; only La Cattedrale can refine it into Queens Powder, Gold Rocks and Liquid Gold; no street prices for them until the story discovers them. [DECIDED]
- 2026-12-01 (Session 6, v23): Night is the last quarter of each in-game month (dusk over two days, dawn on the 1st). [DECIDED]
- 2026-12-01 (Session 6, v23): Logistics opens on the world map with everything that moves and a logistics panel. [DECIDED]
- 2026-12-01 (Session 6, v24): Luis's rented house is the first trap house (supersedes "only the two pizzerias" in Hard rule 1). [DECIDED]
- 2026-12-01 (Session 6, v24): Deals start at 1–10 kg and grow with the Underworld name and payments; cartels only through the gangs that buy from them (buying direct costs relation with those gangs) or through met contacts; the boss of a cartel shows only at 80% intel and relation 70+; unpaid debts escalate hurt → taken → killed (own people in the business only). Offers leave the map panel. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 6, v24): Street crews of 4 dealers, a lookout and a hustler, a driver per five crews per district; three levels; lieutenants per district and commanders over a few; a monthly best earner; scouting and raid crews (max ten raid crews). [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 6, for v25): A single deal is paid by the end of the next month; unpaid debts keep growing with interest and keep bringing threats, lost reputation, hurt, taken and killed men until paid. Strangers start with negative relations; gangs known through contacts supply first and later buy from us. Every background is 8 sentences; a large pre-made recruit supply from our connections, with a reminder to the owner when it runs low. Crews: leader picked, rest auto-filled; product required; start locations; four armament tiers; pickup crews. Labs need scientists (science skill → purity). [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 6, v24): Every name opens a profile (the owner's sketch); titles pay a stipend and loyalty. Loans from banks (medium and large earmarked for the legal business) and gangs. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 7): The owner likes screens compact and boxed as a drill-down (Holdings: CEO → his holdings + holdings to add → one holding's full info). Ideas must also plan long-term on a world scale (e.g. farms: ~20 world locations, the cartels tied to each, the ways to get them). Added to GOLDEN_RULES §3. [DECIDED]

## 3. Story hooks (from the old chapters; used or left)

- **Used (v7):** the viral video (The Clip), the pizzeria hit (Glass on the Floor), Adri's warehouse, the broker's price, hidden compartments (Wax and Bibles), the war by proxy, the crypt council (The Crypt), the 9 Latin Kings raid targets (named spots with high loot).
- **Left, from Chapter 1 and 2:**
  - the viral video with Valentina (Baby Ray's sister) → the Latin Kings war;
  - 18th Street jumps Sal at the pizzeria;
  - Zancudo (18th lieutenant) as an intel broker;
  - the liquor store hit, then Flaco's capture and interrogation;
  - the war by proxy (Kings vs 18th);
  - the burned Civic;
  - the nine LK targets in the seven raid files (Reina's Wings, Clean Fade Laundry, FixRite Auto, Mariposa Garden Flats, Normandie Ink Spot, Silver Ivy Rooms, Eucalyptus Lane Cookhouse, Polvo Palace, Hooper Villa "Crown Vault");
  - the blood oath in the crypt;
  - the Villa Belardi legal meetings (Virelli Cultural Holdings equity);
  - the San Diego 10-step expansion.

## 4. Source material digest (folder → game system)

| Folder | What is in it | Feeds |
|---|---|---|
| `US DISTRIBUTION TAB/` | California demand per city and drug; the Queen's Night designer drug (plant, powder, rocks, liquid); lab and farm monthly output; product prices by purity and profit per crew; the 21 top US hub cities (13 states) | Economy, products, US map data |
| `BUSINESS/⛪️ LA CATTEDRAL/` | Crew tables (street, cooking, prepping, division, security); Blood Rules; the financials template; location generation template; gang turf tiers; cartel power (assets, enforcers, La Plana Mayor); gang power and leadership ⚡; the council (roles, Italian crew); location tables (costs); operation structure (labs, plantations, warehouses with hidden compartments, safe and trap houses, fronts, HQs); California tiers 1–15 and the resin table; LA safe and trap examples | Buildings catalogue, power system, crews, costs |
| `BUSINESS/ESTATE/`, `INVESTMENTS/` | Real-estate table (10 types × 5 wealth levels); visitation templates; Luis's rented Florence house; Project Serrano Vista | Laundering, real estate, late game |
| `CONNECTIONS/` | Character Tables (Virelli family, Mexican-American, Dominican and Italian crews, neutrals, trust scores); Character Tables 2.0 (High Command roles); Luis's sheet and finance tab ($400 cash, $640 bank, 2009 Civic) | Cast, trust, starting state |
| `GANGS/` | LA gang power (20 gangs, tiers, allies, enemies, protection); US gang presence (~55 gangs × 21 cities); LA gangs explained; gang creator template; councils with district crowns and scouted locations: Bloods, Crips, GD, MS-13, Playboys, Vice Lords, White Fence, F13, Latin Kings, Sureños, 18th Street, Armenian Power | Rivals, LA district powers, rankings |
| `ORGANIZED CRIME/` | Top 14 world syndicates on tiers T3–T15; their origin stories; top 10 US biker clubs with tiers and city presence; Warlocks MC California chapters | World map rivals, biker contracts |
| `SCOUTING AND LOOTING/` | Intel report and post-loot template (threat 🚨1–4, loot 💰1–5); seven LA raids on Latin Kings spots | Mission and raid system, opening chain |
| `STORY/` | Chapters 1–2 (RP prose); story compacted; the interactive choice system (A/B/C/D + 10 paths); the San Diego expansion plan; things-to-do activities; master story prompt; dialogue style guides (family, gang, cartel, biker, High Table, legal, interrogation, parties) | Tone, story engine, events, sit-downs |

Reading tip: convert with `pandoc -t gfm --wrap=none` into the scratchpad and grep; most tables survive.
- 2026-12-01 (Session 7, v25): Deals are fronted and paid by the end of next month (single) or the next drop (recurring); late debts grow 10% a week and the ladder (warned, shamed, hurt, taken, killed) repeats until paid — own people in the business only. Supersedes v24's "a single deal is paid at the drop" and "after a killing the deal ends". [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 7, v25): The gangs we know through our contacts supply first (Adri's Italians, the Dominican crew, F13, White Fence, 18th Street); strangers start cold; from Underworld 150 + own product they buy from us. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 7, v25): Every background is 8 sentences; a large pre-made recruit supply (216, tools/build_recruits25.py) with a reminder under 40; paid recruits from gangs and cartels delivered on the 1st. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 7, v25): Street crews: leader only, seats auto-fill from the pool, a start house, product first, four armament tiers (plain is free). No 2-person lines. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 7, v25): Labs need a science skill (1–4★ → 25–100% purity); farms get an overseer and local guards; the Farm Atlas (22 places, four ways in); the Press Room with named reporters and bylines. [DECIDED; numbers PROPOSED]
- 2026-12-01 (Session 7, v25d): Corner crews sell from the stash: best earners served first, leftovers to the weakest crew of that product unless there is more than two weeks' worth (then it stays for the Plug). [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 8, v26): Compact tabs: 84 sub-tabs → 39; merged pages with brass section tiles and red badges. Supersedes the one-page-per-sub-tab layout. [DECIDED]
- 2026-12-02 (Session 8, v26): All ten Session 7 ideas built: board, pipeline, wall, ticker, conquest plans, rival cards, Sunday dinner, world supply routes (+ tiles and badges). [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 8, v26): La Cattedrale's hierarchy and the family are portrait trees on old paper — only these two. [DECIDED]
- 2026-12-02 (Session 8, v26): 716 pre-made recruits (230 undocumented, 112 Mexican; Mexican workers always in the early pool). LA heat lower: the projects rest at ~60, the rest well below. Police cars drive districts at 60+ heat; no helicopters. Supersedes v8's "helicopters circle hot districts". [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 9, v26f): Audit fixes: hostility must be earned before rivals strike (supersedes the v2/v16 "relation −20 / −10" lines for cold-start relations); the rented house pays no building upkeep; a taste can open the first corner; map-window crew and profile actions go through commands; world map pins pulse on hover only. [DECIDED — bug fixes]
- 2026-12-02 (Session 9, v27): Heists and robberies unlock by the Underworld name (earned −1000…1000), not by the Respect trait. Supersedes the v15 "respect lock" on heists. 102 robberies in ten tiers; three offers a month of your tier, one easier, one harder. [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 9, v27): Goals are ladders by type (fronts per holding branch, labs, warehouses, farms, product, crews, scouts, raids, people), 168 steps; a front ladder starts only when a CEO holds that branch; rewards fit the type (money, product, legal/street name, contacts, hostages, killing a rival's ranking man, intel, recruits, cars, scientists). "A month" goals pay every 1st you hold them. [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 9, v27): Milestone envelopes and a contract board (contracts on the 2nd); teams are visible on the LA map. Temptations come once a month, filtered by stage. [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 9, v27): One idea per tab built: clickable police cars, folded building lists, pipeline restock, convoys and red corridors, the mood wall, The Table, reputation stamps, the money pipe, ribbon-cutting, the chapter book, Codex search. [DECIDED]
- 2026-12-02 (Session 10, v28): Top bar: money with last month's result in brackets; Legal and Underworld names (worldwide) replace Empire and Heat; no goal chip. Supersedes the v2 "heat in the top bar". [DECIDED]
- 2026-12-02 (Session 10, v28): Map filters: seven boxes in the map panel (Logistics, Operations, Empire, Street Crews, Missions, Heat, Problems) with a drop-down to the left; above the city items are bundled in seals per next level, in LA each item on its own with a crown for every district's top earner; hover cards; filters remembered per level. They replace the LA "Bone 17 / La Cattedrale / Filters" buttons. Warehouses blue, labs green, farms yellow. [DECIDED; colours and the 12-icon cap PROPOSED]
- 2026-12-02 (Session 10, v29): Operations = Holdings · Estate · Farms · Labs · Street · Stock; Board, Buildings, Upgrades, Expansion removed (supersedes the v26 Empire sub-tab). Conquest moves to Missions (46 cities, one HQ city per continent; supersedes the v26 twenty-city plan). [DECIDED; city list PROPOSED]
- 2026-12-02 (Session 10, v29): Holdings = CEO ($25,000 once) → store managers → buildings. Estate = Padroni (up to 15 properties, $15,000 once) over trap houses, safe houses and estates, with a place filter and TBA. Upgrades from a button on every building box; the building file is compact and shows them. [DECIDED; fees PROPOSED]
- 2026-12-02 (Session 10, v29): Trap-house space in kg a week (4.5 / 6 / 7.5, safe house 3, +1.5 per Volume tier) and seats of 1.5 kg; warehouses 500 / 2,000 / 10,000 kg (+50% per Volume tier). Auto-route on the 1st. Farm Atlas is a map filter (red / pulsing yellow). [PROPOSED]
- 2026-12-02 (Session 11, v30): Gang sets can be flipped into affiliates that deal for us under their own colours (buy or lean; 30% of the gang there per flip, up to four sets; men × 0.08 kg a week; our cut 55%; crowns per district; loyalty and defection). [DECIDED; numbers PROPOSED]
- 2026-12-02 (Session 11, v30): Big lists: menus fill on open, tables show 150 rows at a time, the open page redraws itself each new day (throttled), the clock redraws Finances / Logistics at most every 1.5 s. Dead code from replaced pages removed. [DECIDED]

