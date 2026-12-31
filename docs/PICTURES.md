# Golden Globe — the banner pictures (v181, v182)

**Portraits of our own people (v345):** Save now or Export save in the Menu gives `golden-globe-portraits-day<N>.txt`: a prompt and the file place for everybody of ours without a picture. Unpack what comes back into the game folder and press Save now again: the game finds them; `tools/pictures.py` and `tools/faces.js` make it lasting in the repo.

The game shows a painted picture where one is in the folder `images/banners/`, and draws the scene itself where none is. This file is the list of what to paint: **206 pictures** — all in the folder since Session 112. **What comes after them (13 more banners and the people's portraits, v185): `docs/PICTURES_2.md` and the checklist `docs/PICTURE_TRACKER_2.md`.** The same list, always up to date, is in the game: **Menu › Pictures › ⬇ THE LIST**.

## How

1. **One format for every picture:** 1920×1080 (16:9), the subject in the middle third, no text in the picture. Save as **WebP** under the file name of the list (small letters, as written).
2. Put the file in `images/banners/` next to `GOLDEN_GLOBE.html`.
3. In the game: **Menu › Pictures › 🔍 LOOK AGAIN**. (In the repo: `python3 tools/pictures.py` writes the folder's list `images/banners/pictures.js`, which the game reads at the start.)

## The style (paste this before every picture)

> Set in the present day, the year 2026. Paint it as a realistic, finely detailed cinematic oil painting, like a still from an expensive new crime series: crisp modern detail, deep shadow, warm light with a little cold city light, in dark espresso brown, bordeaux red and antique gold. Cars, phones, clothes, haircuts, lamps and buildings are all of 2026; nothing retro, no fedora hats, no sepia, no faded film-poster look. Wide 16:9 format, 1920×1080. Keep the main subject in the middle third, with darker, emptier edges. No text, letters, numbers, logos, watermark or flags; screens show only soft unreadable shapes. No border around the picture, no recognisable real people, adults only, nothing gory.

*(2026-12-28, golden rule 11: this line replaces the old one, which asked for a 1970s film poster.)*

## Where a picture shows

- **A building's file** (every building: Bone 17's houses, La Cattedrale's buildings, the fronts and branches of the holdings, ports and airstrips): the picture fills the picture box on the left and lies dimmed behind the whole file. The game looks for the building's own picture (`b_…`), then the picture of its kind and size (`k_…_s/m/l`), then of its kind (`k_…`). **The ten pictures of group 1 dress every building at once.**
- **A holding's file:** `h_…`.
- **A story poster:** the picture stands in the art band (taller where the screen has room) and dimmed behind the poster: the story's own picture (`story_…`), else by mood (`mood_…`), else by kind (`kind_…`).
- **Every other file or popup of group 7:** dimmed behind it (`pop_…`).
- **A click on a picture** opens it large.
- **Groups 8 and 9 (ranks and moments)** show as **moment cards** (v182): a card with the picture slides in at the top of the screen when the moment happens, and Menu › 🎞️ Moments keeps the last 60. A row marked *(no card yet)* can be painted now; its card comes later.

## 1 · A picture for each kind of building (make these first — every building shows one at once)

| File | What it is | What to paint |
|---|---|---|
| `k_trap.webp` | Trap house | a run-down house on a South Los Angeles block at night, barred windows with a dim light behind them, a lookout on the porch, a car idling at the kerb |
| `k_safe.webp` | Safe house | a plain, quiet house on a sleepy street, curtains drawn, one lamp on, a single car in the drive — nothing to see |
| `k_front.webp` | Front business | a small family shop front at night with a warm lit window, the street wet, a man counting cash in the back room seen through a half-open door |
| `k_hq.webp` | Headquarters | a grand dark-wood office, a long table with leather chairs, a crucifix and oil portraits on the wall, cigar smoke under a green lamp |
| `k_wh.webp` | Warehouse | a big warehouse interior at night, rows of crates and pallets, a truck backed up to the open dock, men unloading under hanging lamps |
| `k_lab.webp` | Laboratory | a hidden drug laboratory inside a farm building, steel tables, glassware and barrels, masked workers under harsh white light |
| `k_farm.webp` | Plantation | a hidden plantation in green hills at dawn, rows of plants under camouflage nets, a watchman with a rifle on a ridge |
| `k_dock.webp` | Port | a container port at night, cranes and stacked containers, a freighter at the quay, a foreman with a clipboard under a floodlight |
| `k_strip.webp` | Airstrip | a remote airstrip at dusk, a small propeller cargo plane, oil drums and a pickup truck, men carrying bales |
| `k_drop.webp` | Drop point at sea | open sea at night, a dark mother ship, fast speedboats taking bales on board under a low moon |
| `k_front_s.webp` | Front business · small | a small family shop front at night with a warm lit window, the street wet, a man counting cash in the back room seen through a half-open door — small and modest |
| `k_front_m.webp` | Front business · medium | a small family shop front at night with a warm lit window, the street wet, a man counting cash in the back room seen through a half-open door — medium-sized, busy |
| `k_front_l.webp` | Front business · large | a small family shop front at night with a warm lit window, the street wet, a man counting cash in the back room seen through a half-open door — large and impressive |
| `k_hq_s.webp` | Headquarters · small | a grand dark-wood office, a long table with leather chairs, a crucifix and oil portraits on the wall, cigar smoke under a green lamp — small and modest |
| `k_hq_m.webp` | Headquarters · medium | a grand dark-wood office, a long table with leather chairs, a crucifix and oil portraits on the wall, cigar smoke under a green lamp — medium-sized, busy |
| `k_hq_l.webp` | Headquarters · large | a grand dark-wood office, a long table with leather chairs, a crucifix and oil portraits on the wall, cigar smoke under a green lamp — large and impressive |
| `k_wh_s.webp` | Warehouse · small | a big warehouse interior at night, rows of crates and pallets, a truck backed up to the open dock, men unloading under hanging lamps — small and modest |
| `k_wh_m.webp` | Warehouse · medium | a big warehouse interior at night, rows of crates and pallets, a truck backed up to the open dock, men unloading under hanging lamps — medium-sized, busy |
| `k_wh_l.webp` | Warehouse · large | a big warehouse interior at night, rows of crates and pallets, a truck backed up to the open dock, men unloading under hanging lamps — large and impressive |
| `k_lab_s.webp` | Laboratory · small | a hidden drug laboratory inside a farm building, steel tables, glassware and barrels, masked workers under harsh white light — small and modest |
| `k_lab_m.webp` | Laboratory · medium | a hidden drug laboratory inside a farm building, steel tables, glassware and barrels, masked workers under harsh white light — medium-sized, busy |
| `k_lab_l.webp` | Laboratory · large | a hidden drug laboratory inside a farm building, steel tables, glassware and barrels, masked workers under harsh white light — large and impressive |
| `k_farm_s.webp` | Plantation · small | a hidden plantation in green hills at dawn, rows of plants under camouflage nets, a watchman with a rifle on a ridge — small and modest |
| `k_farm_m.webp` | Plantation · medium | a hidden plantation in green hills at dawn, rows of plants under camouflage nets, a watchman with a rifle on a ridge — medium-sized, busy |
| `k_farm_l.webp` | Plantation · large | a hidden plantation in green hills at dawn, rows of plants under camouflage nets, a watchman with a rifle on a ridge — large and impressive |
| `k_dock_s.webp` | Port · small | a container port at night, cranes and stacked containers, a freighter at the quay, a foreman with a clipboard under a floodlight — small and modest |
| `k_dock_m.webp` | Port · medium | a container port at night, cranes and stacked containers, a freighter at the quay, a foreman with a clipboard under a floodlight — medium-sized, busy |
| `k_strip_s.webp` | Airstrip · small | a remote airstrip at dusk, a small propeller cargo plane, oil drums and a pickup truck, men carrying bales — small and modest |
| `k_strip_m.webp` | Airstrip · medium | a remote airstrip at dusk, a small propeller cargo plane, oil drums and a pickup truck, men carrying bales — medium-sized, busy |
| `k_drop_s.webp` | Drop point at sea · small | open sea at night, a dark mother ship, fast speedboats taking bales on board under a low moon — small and modest |

## 2 · Each building its own picture

| File | What it is | What to paint |
|---|---|---|
| `b_apt.webp` | Apartment (safe house) | a small apartment in a tired stucco block, a mattress, a table, a duffel bag — a place to lie low |
| `b_row.webp` | Row house (safe house) | a narrow row house on a working street, blinds closed, a quiet place for the crew to sleep |
| `b_dup.webp` | Duplex (2 units) (safe house) | a two-unit duplex with two front doors, one lit, one dark |
| `b_tapt.webp` | Apartment (trap house) | a trap apartment: a cramped kitchen with scales, small bags and a money counter, a lookout at the window |
| `b_trow.webp` | Row house (trap house) | a trap row house on a South LA street at night, people coming and going at the side door, a lookout on the steps |
| `b_tdup.webp` | Duplex (2 units) (trap house) | a trap duplex: one door for buyers, one for the crew, bars on the windows, a pit bull behind the fence |
| `b_piz.webp` | Virelli Pizzerias | the Virelli family pizzeria: red-check tablecloths, a brick oven glowing, family photographs on the wall, the back office door ajar |
| `b_cuts.webp` | Nonna’s Cuts | Nonna's Cuts, an old-fashioned barber shop: chrome chairs, a striped pole, men talking low in the mirror |
| `b_saints.webp` | Saints & Statues | Saints & Statues, a shop of religious statues and candles, plaster saints on shelves, crates in the back |
| `b_pace.webp` | La Pace Eternal | La Pace Eternal, a funeral home: polished coffins, lilies, a hearse at the side door at night |
| `b_silk.webp` | Silk Vice | Silk Vice, a velvet-and-neon gentlemen's club entrance at night, a doorman, a line of cars (no nudity) |
| `b_club.webp` | Club Santo Nero | Club Santo Nero, a packed nightclub: a balcony table over the dance floor, bottles, bodyguards |
| `b_hotel.webp` | Éclypse Hotels | an Éclypse hotel: a marble lobby with a chandelier, a bellboy, a man in a suite doorway |
| `b_atel.webp` | Atelier di Giacomo e Figli | Atelier di Giacomo e Figli, a master tailor's workshop: bolts of cloth, a suit on a mannequin, a hidden door behind the mirror |
| `b_merid.webp` | Meridiana Law Offices | Meridiana Law Offices: dark wood, shelves of law books, a brass sundial, a lawyer closing a folder |
| `b_church.webp` | San Sepolcro Church | San Sepolcro Church: a candle-lit nave at night, a priest, men in dark coats in the back pews |
| `b_monarch.webp` | The Monarch Hotel | The Monarch Hotel: a grand old hotel front at night, a penthouse light, limousines under the awning |
| `b_linea.webp` | Linea Bianca Cold Storage | Linea Bianca Cold Storage: a refrigerated warehouse, breath in the cold air, white crates on steel racks |
| `b_truffo.webp` | Truffo Nero Imports | Truffo Nero Imports: a delicatessen importer's store room, wooden crates stamped (no letters), truffles and oil jars |
| `b_suite.webp` | SuiteSupply Co. | SuiteSupply Co.: a hotel-supply warehouse, linen carts and sealed boxes, a van loading |
| `b_oliva.webp` | Oliva Blu Logistics | Oliva Blu Logistics: a logistics yard, blue trucks in a row, olive-oil drums on pallets |
| `b_formag.webp` | Formaggio Credente Co. | Formaggio Credente Co.: a cheese ageing cellar, great wheels on wooden shelves, a hidden hatch in the floor |
| `b_notte.webp` | Notte Bianca Distributors | Notte Bianca Distributors: a night distribution depot, vans leaving in the dark, a dispatcher's lit window |
| `b_fedele.webp` | Fedele Wines | Fedele Wines: a vast wine cellar of barrels under stone vaults, a tasting table, crates ready to ship |
| `b_anatra.webp` | Anatra Lago Ponds | Anatra Lago Ponds: a duck farm by a pond at dusk, a low shed with a light on and a faint chemical haze |
| `b_gallina.webp` | Gallina Interna Poultry | Gallina Interna Poultry: a poultry barn, and behind a false wall a small lab with glassware |
| `b_capra.webp` | Capra Nera Farms | Capra Nera Farms: a goat farm in dry hills, black goats, a barn with blacked-out windows and a generator |
| `b_porco.webp` | Porco Vero Feed Yards | Porco Vero Feed Yards: feed silos and pig yards at night, tanker trucks, a guarded mixing shed |
| `b_terra.webp` | Terra Gorda Cattle Range | Terra Gorda Cattle Range: a huge cattle ranch under a wide sky, a long modern shed far from the road, a private track |
| `b_farms.webp` | Small hidden plantation | a small hidden plantation: a clearing in the hills, a few rows under camouflage nets, one tin hut |
| `b_farmm.webp` | Medium hidden plantation | a medium hidden plantation on terraced slopes, drying racks, workers, a mule track |
| `b_farml.webp` | Large hidden plantation | a large hidden plantation filling a valley, drying sheds, armed watchmen, trucks under the trees |
| `b_tblk.webp` | Apartment block (the whole block) (trap house) | a whole apartment block held by the crew, lookouts on the roof and the stairwells, a courtyard lit by one lamp |
| `b_berths.webp` | Port berth (rented) | a small rented berth in a working harbour at night, one coaster tied up, a crane, a customs hut with a light on |
| `b_berthm.webp` | Container berth (rented) | a container berth: a big container ship under gantry cranes, stacks of containers, floodlights and rain |
| `b_coves.webp` | Cove landing | a hidden cove under cliffs at night, speedboats on the sand, men carrying bales by torchlight |
| `b_strips.webp` | Dirt airstrip | a dirt airstrip cut into scrubland, a small plane landing in dust at dusk, a pickup with its lights on |
| `b_stripm.webp` | Paved airstrip with hangar | a paved private airstrip with a hangar, a twin-engine cargo plane, fuel truck and guards |
| `b_drops.webp` | Drop point at sea | a drop point at sea: bales floating with marker lights, a mother ship moving off, speedboats closing in |

## 3 · The holdings

| File | What it is | What to paint |
|---|---|---|
| `h_vch.webp` | Virelli Cultural Holdings | the head office of Virelli Cultural Holdings (Fronts — nightlife, food, hotels): a brass plate without letters by a heavy door, a lit office window above |
| `h_vat.webp` | Virelli Administrative Trust | the head office of Virelli Administrative Trust (HQs — legal, religious, hospitality): a brass plate without letters by a heavy door, a lit office window above |
| `h_dmi.webp` | Del Mare Import Group | the head office of Del Mare Import Group (Warehouses — logistics & distribution): a brass plate without letters by a heavy door, a lit office window above |
| `h_sva.webp` | Sangue Verde Agrotek | the head office of Sangue Verde Agrotek (Labs — pharma & designer processing): a brass plate without letters by a heavy door, a lit office window above |
| `h_vcn.webp` | Virelli Construction | the head office of Virelli Construction (Assets and projects — the estate (the Padroni are its landlords) and Projects (Luis looks over them)): a brass plate without letters by a heavy door, a lit office window above |

## 4 · The Path — one for each chapter

| File | What it is | What to paint |
|---|---|---|
| `story_c113_0.webp` | Chapter 1 · Corner Crew | Bone 17 · Act I · The Street. Put a corner crew on a South LA corner and sell your first kilo. |
| `story_c113_1.webp` | Chapter 2 · Block Hold | Bone 17 · Act I · The Street. Hold the block: a lieutenant, a raid on a rival spot, kilos every month. |
| `story_c113_2.webp` | Chapter 3 · District Edge | Bone 17 · Act I · The Street. Push into a second district and wash the first money. |
| `story_c113_3.webp` | Chapter 4 · Power Play | Bone 17 · Act I · The Street. Two lieutenants, five crews, real weight — and the first heist. |
| `story_c113_4.webp` | Chapter 5 · Full City Lock | Bone 17 · Act I · The Street. One Set Commander over Los Angeles, eight crews, forty kilos a month. |
| `story_c113_5.webp` | Chapter 6 · The Crypt | La Cattedrale · Act II · The Cartel. Found La Cattedrale: an HQ, the first chairs of the Council, made men. |
| `story_c113_6.webp` | Chapter 7 · The Seed | La Cattedrale · Act II · The Cartel. A connection abroad offers land: a plantation, a warehouse, Il Vettore. |
| `story_c113_7.webp` | Chapter 8 · The Alchemist | La Cattedrale · Act II · The Cartel. Our own drug: a research lab, a scientist, L'Alchimista and the first discovery. |
| `story_c113_8.webp` | Chapter 9 · A Second State | La Cattedrale · Act II · The Cartel. California is not enough: a second state, a Capo over California, our drug on the street. |
| `story_c113_9.webp` | Chapter 10 · State Cartel | La Cattedrale · Act II · The Cartel. Become the State Cartel: a state official, a rival cartel's depot, a governor. |
| `story_c113_10.webp` | Chapter 11 · Multi-State | Global · Act III · The States. Three states, fifteen cartel buildings, a city of our own and the signature drug. |
| `story_c113_11.webp` | Chapter 12 · National | Global · Act III · The States. Six states, a member of Congress, Los Angeles and California sealed. |
| `story_c113_12.webp` | Chapter 13 · Multi-National | Global · Act III · The States. Across the water: two continents, our drug in bulk, three capos, five holdings. |
| `story_c113_13.webp` | Chapter 14 · Continental | Global · Act III · The States. Three continents, two hundred of power, the three designer drugs. |
| `story_c113_14.webp` | Chapter 15 · Global | Global · Act III · The States. Five continents, ten million washed, a large heist. |
| `story_c113_15.webp` | Chapter 16 · Hyper-Cartel | Global · Act IV · The World. Forty cartel buildings, a general, ten cities. |
| `story_c113_16.webp` | Chapter 17 · Shadow Empire | Global · Act IV · The World. The federal bench, fifty million washed, two hundred kilos of our drug a month. |
| `story_c113_17.webp` | Chapter 18 · Phantom State | Global · Act IV · The World. Ministers on three continents, twenty cities, the three signatures. |
| `story_c113_18.webp` | Chapter 19 · Cartel Dominion | Global · Act IV · The World. Three hundred of power, five continents, thirty-five cities. |
| `story_c113_19.webp` | Chapter 20 · Sovereign World Order | Global · Act IV · The World. Every continent, five hundred of power, fifty cities. |

## 5 · The stories

| File | What it is | What to paint |
|---|---|---|
| `story_clip.webp` | The Clip | a group of young people on a South Los Angeles street corner all looking at one glowing phone, one of them laughing, a spray-painted wall behind them |
| `story_window.webp` | Glass on the Floor | the family pizzeria at two in the morning, its front window smashed, a brick among the broken glass on the checked floor, an old man in a vest holding a broom |
| `story_adri.webp` | Adri's Warehouse | a warehouse of orange crates and diesel drums, a heavy man sitting on a crate with a ledger on his knee who does not stand up, a young man led in by a driver |
| `story_price.webp` | The Broker's Price | a diner table, a coffee cup lifted to show a number scribbled on the napkin under it (not readable), two men leaning in |
| `story_wax.webp` | Wax and Bibles | a mechanic's garage, a car bumper with a hollow inside, an open box of church candles and bibles on the workbench, a mechanic holding one candle up to the lamp |
| `story_proxy.webp` | War by Proxy | two groups of young men facing each other across a South Los Angeles street at dusk, a funeral wreath on a fence between them |
| `story_nonna.webp` | Nonna Notices | a small kitchen, a grandmother holding on to a plate of gnocchi she has just set down, looking hard at a young man in new shoes |
| `story_angelo.webp` | Angelo Wants In | a delivery van behind a pizzeria at night, a young man leaning on it with his arms folded, another facing him under the back-door lamp |
| `story_paolo.webp` | Paolo's Offer | a pizzeria after closing, chairs on the tables, an uncle sliding the cash-book across the counter beside the open register |
| `story_renta.webp` | The Renta Collector | a man in a pressed shirt standing calmly on the porch of a run-down house, two silent men behind him at the kerb, the crew watching from inside |
| `story_payback.webp` | Payback | two cars rolling slowly past a house at night with their windows down, a photograph pinned to the front door |
| `story_tip.webp` | Street Talk | a laundromat at night, a woman folding a sheet without looking up, through the window a van parked behind a tyre shop |
| `story_machete.webp` | Out of Chino | a prison gate in hard morning light, a broad man walking out with a paper bag, an old car waiting far down the road |
| `story_destiny.webp` | Destiny's Invitation | a velvet rope outside a Hollywood club at night, a young woman holding it open, rich guests behind her, two unsmiling men in suits who do not dance |
| `story_detective.webp` | A Detective Sniffing | a detective in a raincoat eating a slice at the pizzeria counter, a waitress pouring coffee, a business card left under his plate |
| `story_feds.webp` | The Federal File | a woman in a street phone booth at night speaking low into the receiver, a courthouse with lit windows behind her, a thick folder under her arm |
| `story_crypt.webp` | The Crypt | a crypt under a chapel: twelve high-backed chairs and one empty throne of black wood, a young man lighting the candles himself |
| `story_state1.webp` | Across the State Line | a single truck crossing a desert state line at night, its headlights on an empty highway, a signpost without letters |
| `story_abroad.webp` | A Voice from Abroad | a man alone in a dark office holding a telephone receiver, a world map on the wall behind him, a cigar burning in the ashtray |
| `story_war.webp` | They Came to the Pizzeria | the pizzeria at closing time, a man pulling the steel shutter down as a car stops outside, sparks on the metal |
| `story_tierup.webp` | A New Name | a young man in a new suit stepping out of a car in front of a restaurant, the men at the door taking their hats off to him |
| `story_citystep.webp` | A new step in a city | a rooftop at night over a strange city, three men looking down at the lit streets, one pointing |
| `story_cousin.webp` | Frankie Asks | a thin young man waiting behind the pizzeria with his cap in his hands as if at a funeral |
| `story_loyal.webp` | A word in private | a trusted man asking for more, face to face with his boss in the back room, one lamp between them, the door closed |
| `story_nonna22.webp` | Nonna Knows | Sunday dinner, the grandmother putting down the ladle before the sauce reaches the plates, the whole table gone silent |
| `story_mlupa23.webp` | The Last Sunday of Mamma Lupa | a long line of women in black outside a church, a closed butcher shop with a wreath on its door |
| `story_tgt23.webp` | They Came for one of ours | a young man with stitches on his brow sitting on the front steps at night, a fresh mark sprayed on the wall across the street (no letters) |
| `story_aff44.webp` | Whispers at the Table | a Sunday family table, one chair pushed back, two people at the far ends who will not look at each other, the sauce untouched |

## 6 · Any story with no picture of its own (by mood, then by kind)

| File | What it is | What to paint |
|---|---|---|
| `mood_rain.webp` | Any story · rain | heavy rain on a night street, reflections of neon, a man under an umbrella |
| `mood_cops.webp` | Any story · cops | a street lit by blue police lights, an unmarked car, two detectives |
| `mood_church.webp` | Any story · church | a church interior full of candles, an old woman praying |
| `mood_sea.webp` | Any story · sea | a harbour at night, waves against the quay, a ship's lamp |
| `mood_smoke.webp` | Any story · smoke | a back room thick with cigar smoke, cards and glasses on the table |
| `mood_night.webp` | Any story · night | a quiet city street at night, lit windows, a parked car |
| `mood_fire.webp` | Any story · fire | a building burning at night, figures watching from across the street |
| `kind_main.webp` | Main story | the Don at a window over the night city, his back to us |
| `kind_fam.webp` | Family story | a Sunday family table, the grandmother at its head, children's chairs empty |
| `kind_quest.webp` | A quest | a messenger waiting in a doorway with a folded note |
| `kind_trouble.webp` | Trouble | a threatening letter pinned to a door with a knife |
| `kind_tempt.webp` | A temptation | a hand hovering over a stack of money and a glass of whisky |
| `kind_don.webp` | The Don decides | a ringed hand on the arm of a leather chair, a signet ring catching the light |

## 7 · The other files and popups (shown behind them)

| File | What it is | What to paint |
|---|---|---|
| `pop_holding.webp` | A holding's papers | a lawyer's desk with company papers, a brass seal and a fountain pen under a green lamp |
| `pop_buy.webp` | Buying a property | an estate agent handing over a ring of keys on a dark street, a For Sale board without letters |
| `pop_fleet.webp` | The vehicles | a garage at night: vans, a truck and two dark saloons in a row, a mechanic wiping his hands |
| `pop_guards.webp` | The guards | armed guards at an iron gate at night, one with a dog, a guard hut with a lamp |
| `pop_cityguards.webp` | Guards of a city | a line of men in dark coats on a rooftop over a lit city |
| `pop_city.webp` | A city | a wide night skyline seen from a hill, a river of car lights, the first neon coming on |
| `pop_spouse.webp` | A marriage | a wedding photograph in a silver frame on a mantelpiece, two rings and a rosary beside it |
| `pop_promote.webp` | A promotion | a hand laid on a young man's shoulder at a long table, the others watching |
| `pop_appoint.webp` | An appointment | an empty high-backed chair at the head of a table, a glass of wine poured for whoever takes it |
| `pop_spec.webp` | A specialist | a specialist's workshop: tools laid out in order, a safe door open, blueprints on the wall |
| `pop_famcard.webp` | The family | a wall of family photographs in old frames, a candle under them |
| `pop_ledger.webp` | The books | an open ledger, stacks of banknotes in rubber bands, an adding machine and an ashtray |
| `pop_deal.webp` | A deal | two men shaking hands over an open briefcase in the back of a restaurant |
| `pop_board.webp` | The detective's board | a police cork board with photographs joined by red string, a detective's shadow across it |
| `pop_raid.webp` | A police raid | police breaking down a door at dawn, torches, blue lights on wet asphalt |
| `pop_intg.webp` | An interrogation | a bare interrogation room, a steel table, one lamp, a man waiting |
| `pop_fall.webp` | A fall guy | a man in handcuffs taking the blame on courthouse steps, cameras flashing |
| `pop_contract.webp` | A contract | a photograph face down and a thick envelope on a kitchen table, a hand reaching for it |
| `pop_conq.webp` | Taking a city | a city map on a table with pins and a knife stuck in one district, men leaning over it |
| `pop_corner.webp` | A corner crew | a street corner at night under one lamp, three young men, a car slowing down |
| `pop_hit.webp` | A hit | an alley at night, a muzzle flash reflected in a puddle, a figure running |
| `pop_op.webp` | An operation | a plan spread on a table: a floor plan, wristwatches, masks and gloves |
| `pop_body.webp` | Getting rid of it | a car with its boot open at the edge of the desert at night, a shovel |
| `pop_office.webp` | An official's office | a public official's office, a flag stand without flag detail, a fat envelope sliding across the desk |
| `pop_blood.webp` | The blood oath | cupped hands holding a burning saint's card, a pricked finger, candles and a dagger on the table |
| `pop_council.webp` | The Council | the Council's long table by candlelight in a crypt, high-backed chairs, faces in shadow |
| `pop_creq.webp` | Before the Council | one man standing before the seated Council, hat in hand |

## 8 · Ranks — the moment someone rises (a moment card)

| File | What it is | What to paint |
|---|---|---|
| `rank_b_0.webp` | Bone 17 · Runner | a boy running a paper bag down an alley at dusk |
| `rank_b_1.webp` | Bone 17 · Soldier | a young man being handed a pistol wrapped in cloth by an older one |
| `rank_b_2.webp` | Bone 17 · Hustler | a young man standing over his own corner, his crew behind him, counting his first big roll |
| `rank_b_3.webp` | Bone 17 · Lieutenant | a man given the keys of a trap house, the crew lined up on the steps |
| `rank_b_4.webp` | Bone 17 · Set Commander | a man at a table over a city map, lieutenants standing around him |
| `rank_b_5.webp` | Bone 17 · City Crown | a gold crown-shaped ring put on a finger, the city skyline behind |
| `rank_c_0.webp` | La Cattedrale · Associate | a first handshake with the family in a restaurant back room |
| `rank_c_1.webp` | La Cattedrale · Made man | the blood oath: a burning saint's card in his cupped hands, the family around him in candlelight |
| `rank_c_2.webp` | La Cattedrale · Capo | a man taking his own chair at the long table, the others raising their glasses |
| `rank_c_3.webp` | La Cattedrale · High Command | three men at the head of the Council table beside the Don's chair |
| `rank_h_0.webp` | Holdings · Staff | a new worker tying an apron in a shop at opening time |
| `rank_h_1.webp` | Holdings · Manager | a manager handed the keys and the cash-book of a branch |
| `rank_h_2.webp` | Holdings · Head of Board | a board room, a man taking the chair at the head of a polished table |
| `rank_h_3.webp` | Holdings · Co-founder | two signatures on a trust deed, a wax seal pressed into it |

## 9 · Moments (a moment card)

| File | What it is | What to paint |
|---|---|---|
| `m_crewmonth.webp` | Crew of the month | the best hustler of the month: his crew lifting him on their shoulders in front of the trap house, a gold chain put round his neck |
| `m_firstcorner.webp` | The first corner | the very first corner crew: three young men under a street lamp at 54th and Normandie |
| `m_district.webp` | A district is ours | a whole neighbourhood at night with our lookouts on every corner, seen from a rooftop |
| `m_city.webp` | A new city opens | arriving in a new city at night: a car on a bridge, the skyline ahead |
| `m_state.webp` | A new state | a highway sign shape without letters at a state line, a convoy of dark cars crossing at dawn |
| `m_country.webp` | A new country *(no card yet)* | a small plane landing on a foreign strip, a local boss waiting with his men |
| `m_dinner.webp` | The family dinner | the Sunday family dinner: a long table, pasta, wine, the whole family talking at once |
| `m_feast.webp` | The feast *(no card yet)* | a street feast with strings of lights, a saint's statue carried through the crowd |
| `m_mass.webp` | Sunday Mass | the church seen from above, the family in the front benches, candles |
| `m_briefing.webp` | The monthly briefing | the Consigliere laying the month's papers on the Don's desk |
| `m_paper.webp` | The front page *(no card yet)* | a newspaper thrown on a doorstep at dawn (no readable text) |
| `m_newgame.webp` | Where it begins *(no card yet)* | a young man in an apron locking up the family pizzeria at night, looking down the street |
| `m_heist_win.webp` | A heist goes right | a crew laughing in a van, bags of money open |
| `m_heist_lost.webp` | A heist goes wrong | a getaway car with a door open, alarm lights, a mask on the ground |
| `m_raid_win.webp` | A raid on a rival | our men walking out of a rival's house with crates, the door hanging off |
| `m_raid_lost.webp` | A raid beaten back | our crew retreating down a street under fire |
| `m_arrest.webp` | An arrest | one of ours in handcuffs pushed into a police car, the block watching |
| `m_release.webp` | Out of prison | a prison gate at dawn, a man with a paper bag, a car waiting |
| `m_trial_won.webp` | Not guilty | a courtroom, the accused embracing his lawyer |
| `m_trial_lost.webp` | Guilty | a courtroom, a man led away, a woman in black weeping |
| `m_bust.webp` | A lab is raided | police in masks carrying glassware out of a barn |
| `m_seized.webp` | A shipment lost | customs officers cutting open a container, bales on the quay |
| `m_landed.webp` | A shipment lands | bales stacked high in a warehouse, the boss nodding |
| `m_war.webp` | War | a rival's car burning in the street at night |
| `m_peace.webp` | A sit-down | two bosses at a restaurant table, bodyguards at the walls, a truce |
| `m_funeral.webp` | A funeral | black umbrellas round a grave in the rain |
| `m_wedding.webp` | A wedding | a wedding on church steps, rice in the air |
| `m_birth.webp` | A child is born | a newborn in a christening gown held by the grandmother |
| `m_bribe.webp` | Bought | an envelope passed under a table to a man in uniform |
| `m_gameover.webp` | The end *(no card yet)* | an empty chair at the head of the table, a hat left on it |

## The pictures of the shows (v245, Session 118)

**All 24 are in the game since v256** (the owner made them; the prompts: `docs/PICTURE_PROMPTS_SHOWS.md`). Twenty are the scene of their show (`P256`, `R256`); `story_table` lies over the band of the opening, `m_talk` behind the questioning, `story_reporter252` on its pop-up, `m_cards` beside the name when a talent card is chosen. A new picture under the same name replaces the old one: WebP, 16:9, into `images/banners/`; if its light or its empty side is somewhere else, its `P256` row follows.

## The opening (v247, Session 118)

One picture: `images/banners/story_table.webp`, 1920 × 1080: the family table. The prompt and the five reference portraits stand in `docs/PICTURE_PROMPT_TABLE.md`. In the game since v256.
- `m_last.webp` (v248, 1920 × 1080): the moment NOBODY KNOWS THIS HOUSE. In the game since v256.
- `m_sent.webp` (v249, 1920 × 1080): the moment SENT AWAY, a cell door closing. In the game since v256.
- `m_doom.webp` (v251, 1920 × 1080): the moment THE SENTENCE (death). Prompt: an empty wooden chair under a single hanging lamp in a bare concrete room, a round clock on the wall shortly before midnight, nobody in the picture. In the game since v256.
- `m_candle.webp` (v251, 1920 × 1080): the moment AT MIDNIGHT. Prompt: one candle burning down in a dark church window at night, rain on the glass, the first thread of smoke, nobody in the picture. In the game since v256.
- `story_reporter252.webp` (v252): THE PLAQUE AND THE REPORTER. Prompt: a new brass plate on a stone wall beside a church door in morning light, a reporter in a raincoat copying it into a notebook, a man in a dark suit waiting two steps behind. In the game since v256.
- `m_trophy.webp` (v254, 1920 × 1080): the moment FOR THE WALL. Prompt: an empty gilded picture frame half covered by a fallen dark red cloth on an old plaster wall, one small brass lamp above it, nobody in the picture. In the game since v256.
- `m_back.webp` (v254, 1920 × 1080): the moment HE IS BACK. Prompt: a match just struck in a dark doorway, the small flame lights a wet coat collar and a hat brim, the face in shadow. In the game since v256.

## The pictures of v353 and v354 (Session 129)

In `images/banners/`, square or 16:9 as he made them: `biz_` 36 (the holdings and their big days), `hom_` 43 (homes, projects), `voy_` 30 (voyages), `case_` and `jury_` (the backs of the case boards and the grand jury, `CP354`), `ev_` 26 (the proof on a polaroid, `TH354`). `act_` 162 (activities) and `trv_` 50 (trips) since v357; prompts in `docs/PICTURE_PROMPTS_TRIPS_ACTIVITIES_HOMES.md`. A new file under its name, then `python3 tools/pictures.py`.

**Project phases (v358):** `prj_<type>_<1-5>.webp`, square, 16 types and 5 phases = 80, prompts in `docs/PROJECT_PHASE_PROMPTS.html`; none is in yet, the window shows a ＋ for his own. The last 34 portraits of Los Angeles: `docs/LA_PORTRAIT_PROMPTS.html`. Since the renaming, Roland Carter, Edoardo Lombardo and Enzo Lombardo keep the file names of their old names (`marcus_carter`, `ciro_lombardo`, `salvatore_lombardo`).
