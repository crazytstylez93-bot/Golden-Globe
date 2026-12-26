# GOLDEN GLOBE — Game Design Document

Working title: **Golden Globe** (repo name) [PROPOSED]. Status tags used below:
**[DECIDED]** the owner said so · **[PROPOSED]** my default, not confirmed yet · **[MISSING]** the owner still has to supply it.

Version 0.1 — 30 November 2026. Source data: the Word files in this repo (see `HANDOVER.md` section 7 for the folder digest).

---

## 1. Pitch

A single-file HTML crime-empire management game. You play **Luis Virelli**, a 22-year-old Sicilian-American from Florence Avenue, South Los Angeles, who starts with almost nothing and builds:

- **Bone 17**: the street arm (corners, crews, safe houses, trap houses, district control).
- **La Cattedrale**: the cartel above it (HQs, warehouses, labs, plantations, smuggling, global expansion).
- **Virelli Cultural Holdings**: the legitimate face (fronts, real estate, investments, politics).

You grow from two South LA pizzerias to a district, then a city, a state, the USA and the world, competing with the real-world gangs and crime syndicates from the source files. Bone 17 answers to La Cattedrale, but they are separate organisations. [DECIDED]

Feel: **The Godfather** in muted vintage colours: family dinners, Catholic noir, quiet sit-downs, sudden violence, long memory.

---

## 2. Starting state  [DECIDED unless tagged]

| Item | Value | Source |
|---|---|---|
| Owned buildings | **Two Virelli Pizzerias in South LA** and nothing else | owner |
| Pizzeria #1 | Virelli Family Pizzeria, Florence & Hoover, South LA | LOS ANGELES.docx |
| Pizzeria #2 | location [MISSING] — default: Florence Ave east of Vermont, South LA [PROPOSED] | — |
| Luis cash | $400 on hand | LUIS VIRELLI FINANCIAL TAB |
| Luis bank | $640 (South L.A. Credit Union) | same |
| Vehicle | 2009 Honda Civic, faded silver ($3,200) | same |
| Home | Rented 3BR house, Florence & Hoover (Luis, Marco, Sal) | RENTED TEMP |
| Crew | **None.** Bone 17 does not exist yet. | owner |
| La Cattedrale | Does not exist yet. All HQs, labs, warehouses and farms in the files are a **catalogue**, not owned. | owner |
| Family | Known, warm, mostly **not** in the business. Members join one at a time through events and trust. | owner |
| Start date | 1 November 2025 [PROPOSED] (the finance tabs use November 2025) | — |

Pizzeria ownership [PROPOSED]: the pizzerias belong to the family (Uncle Paolo runs them). Luis uses them as home base. Turning them into laundering fronts is one of the first story missions, so the game does not start with free clean income. **Superseded on 2026-12-23 (v247):** the family signs Virelli Cultural Holdings at the table on the first evening, and from then on the shops can wash what their books explain.

---

## 3. Time and controls  [DECIDED]

- **Lower left:** Pause / Play and speed buttons **×1, ×2, ×4, ×8**.
- **Upper right:** the date, advancing **day by day** automatically while playing.
- **Story pop-ups pause the game** (choices, sit-downs, family events, betrayals).
- **Reports do not pause.** Raid reports, earnings, arrivals and seizures go into the **Log**, with a small toast. You can pause yourself at any time.
- Tick model [PROPOSED]: **one tick = one in-game day**. Movement, missions and heat run daily. Crew profits, overhead, rent, bribes and the renta tax are paid **monthly** on the 1st (matching the source tables, which are monthly).
- At ×1, one day takes 4 seconds of real time [DECIDED 2026-12-01; was 2 s].

---

## 4. Map system

### 4.1 Levels  [DECIDED]

*(2026-12-01, v23)* World → continent (countries) → country (provinces / US states) → province or state (places, hub cities) → city. One lock per locked country; circles only for presence, open hubs and active deals. Hubs open by first contact. ◀ ▶ history and ☆ favourites on every map. Night is the last quarter of each month.

- **Since v21 (2026-12-01):** the game opens on the **world** map. World (countries, by continent) → **continent** (countries; regions abroad when open) → **United States** (states) → **state** (cities; ★ hub cities) → **Los Angeles** (districts). Everything without contacts is locked; countries have no regions yet; only Los Angeles has a city map. Borders: Natural Earth via `tools/build_world.js` → `GEO21`.
**World → Country (USA: State) → City → District / Region.** Every level is clickable:

- **Hover** lights the border.
- **Click** opens the info panel (who rules it, what can be built, your share).
- **Double-click** zooms one level down.
- Locked areas show a **LOCKED** pop-up with the unlock condition.

Example: World → **Brazil** → **Manaus** → *Amazon outskirts* → "🌾 Plantation ✅ · ⚗️ Lab ✅ · 🏦 Warehouse ❌".

### 4.2 Who draws the maps  [PROPOSED, owner agreed with the direction]
- We build the maps ourselves as **embedded SVG**. Then every district is clickable, recolours with control, and vehicles can move along the roads and coasts.
- World and US outlines come from **public-domain data** (Natural Earth, US Census), simplified and embedded so the game works offline from `file://`.
- City districts (LA first) are **drawn by us** following the layout of the owner's reference map. It is a style and layout reference only; we do not trace it.
- AI images (ChatGPT) are optional and **only for decoration**: skyline banners, parchment textures, the compass rose, the legend frame, district portrait cards.

### 4.3 Look  [DECIDED: "the map is how I like it"]
Reference: `docs/reference/la_map_style_reference.png`.
- Night-time vintage map: a sunset sky banner with palms and the skyline at the top, and a dark sea.
- Districts filled in **muted colour blocks** (olive, oxblood, ochre, teal, plum, slate) with a faint street grid inside.
- **Cream/parchment borders** with a soft outer glow.
- **Gold highways** with shield labels (405, 101, 5, 10, 110).
- Large **serif labels** in parchment colour with a dark shadow.
- **Our own crest** (La Cattedrale) in place of the city seal. **Our own legend** box (control colours, building icons, vehicle icons, heat).
- Compass and scale bar bottom left, the decorative pier/ferris wheel corner, "Pacific Ocean" in italic script.
- **Control overlay:** a district's fill stays its own colour. Control is shown by a coloured inner border plus the controller's sigil, and Bone 17's share is shown as a gold hatched band. [PROPOSED]

### 4.4 Moving things on the map  [DECIDED, details PROPOSED]
- Trucks along highways, planes on arcs between airstrips/airports, mother ships along sea lanes, speedboats from ship to cove, crews (small markers) moving to mission targets.
- Rival convoys and police interceptions are visible too.
- Animation uses only transform and opacity, and respects reduced motion.

### 4.5 Region data (every region at the lowest level)  [PROPOSED]
```
id, name, parent, polygon
type: one or more of  urban-poor | urban-mid | urban-rich | nightlife | commercial |
      industrial | port | airport | rural-agri | tropical-jungle | mountain | desert | border | coast
wealth: 1-5   (Low, Mid, High, Luxury, Extreme — the real-estate tables' five levels)
population: 1-5
slots: { safe, trap, front, hq, warehouse, lab, plantation, estate }   (max buildings per kind)
heat: 0-100, lawTier (who is investigating)
powers: [ { faction, ⚡, assets, leader, patron } ]   (ranked; the top one "controls")
bone17Share: 0-100 %   ·   cattedrale⚡
demand: kg per month per product (from the US DISTRIBUTION TAB tables)
locked: true/false, unlockRule
```

### 4.6 Detail plan (scope)  [PROPOSED]
- **Hand-made detail (layer 1):** LA's 24 districts; the 6 California cities (LA, San Diego, San Jose, San Bernardino, San Francisco, Fresno); the 21 US hub cities and their 13 states; origin and transit countries (Mexico, Colombia, Brazil, Dominican Republic, Cuba, Jamaica, Italy, Netherlands, Malaysia, Philippines).
- **Generated regions (layer 2):** every other country and city gets 4–8 regions built from the region types above, with seeded names and stats. It is opened as the empire reaches that level.

---

### 4.5 Map filters  [DECIDED 2026-12-02, built in v28; colours PROPOSED]
- Seven boxes in the map panel on every level: Logistics, Operations, Empire, Street Crews, Missions, Heat, Problems. Click = layer on + a drop-down to the left; ON / OFF switches. Remembered per map level.
- Above the city: one numbered seal per next level down (world → continent → country → province / state → city), a coloured ring per layer, a crown when a district's top earner is inside; click goes in. In LA: every item on its own.
- Logistics: air gold dashed, ships blue dotted, trucks amber (warehouse → trap house), cars & vans ivory dashed (Plug pickup → trap house), trap house → corner blue; red after a seizure (60 days); at most 12 moving icons per map.
- Operations colours: warehouses #4a8fe0, labs #4fae5a, farms #f0d43a. Empire: La Cattedrale gold, Bone 17 ivory.
- Hover card top right of the cursor (basics + manage / open the file); click keeps it open. A live legend lists only what is on.

### 4.6 Operations and Conquest (v29)  [DECIDED 2026-12-02; numbers PROPOSED]
- Operations: Holdings (CEO $25,000 once → store managers → buildings) · Estate (Padroni, 15 properties each, $15,000 once; trap / safe / estates; continent › country › city › district, TBA where there is no detail) · Farms (built at Farm Atlas places) · Labs · (since v173 every farm, lab and warehouse abroad holds its own goods and its 🔗 link sends them by truck to a building on the same continent; the continent total `G.stock[cont]` is the sum; since v174 berths, coves and airstrips abroad hold goods too, a berth opens only with a port official on the payroll, and a drop point at sea lists the coves and berths within 150 km; since v175 routes carry the goods leg by leg — container ship, mother ship with speedboats, cargo plane, a van home — with a chance of seizure a leg) · Street (the flow source → house → crews, seats of 1.5 kg a week) · Stock (warehouses and houses with space / used / out, ＋ to buy).
- Every building: one ⬆ button (upgrades) and one compact file.
- Conquest in Missions: 46 cities, six continent sections, one HQ city per continent; five steps; US hubs carry their 10-step city story.

### 4.7 Affiliates — gang sets that deal for us  [DECIDED 2026-12-02, built in v30; numbers PROPOSED]
- Flip a set of a gang in an LA district or an opened US hub: buy (price 20,000 × their strength × (1 + 0.5 × sets already taken); hub 30,000 × strength) or lean (street power ≥ 60% of theirs or Fear 30). A no: one month before that set can be tried again.
- A flip takes 30% of what the gang has left there (max four sets); that strength counts for Bone 17. Men: strength × 30% × 15 (hub: strength × 18).
- Every week a set carries men × 0.08 kg (+20% a level, five levels) from the stash and pays us 55%; supplied sets grow up to twice their size. Crowned: the best set of each district each month.
- Loyalty: +2 a month supplied, −6 starved, −3 while their gang is in a coalition against us; under 20 they go back and the gang regains the share.
- **Hub sets need shipping (v31, supersedes "from the LA stash"):** a set in a US hub city sells from that city's stock. Trucks from the LA stash: 900 km a day (road = straight line × 1.2), $60 a kg, 3% lost at highway stops. AUTO (on for a new hub set) tops the city up to 3 weeks of need every Sunday when it is half a week short, and always leaves the LA street 2 weeks. Manual: ship 1 / 2 / 4 weeks. Old saves: 30 days' grace from the LA stash. [DECIDED 2026-12-02; numbers PROPOSED]

### 4.8 Trap-house space and the screens (v31)  [DECIDED 2026-12-02; numbers PROPOSED]
- Trap-house space is enforced: a house passes on at most its space a week (trap 4.5 / 6 / 7.5 kg by estate, safe house 3, +1.5 per Volume tier). When its crews need more, each crew sells the same share (space ÷ need); the crew row says "▼ the trap house is full — sells X%", Street Lines "⚠ full — corners sell X%", and the 1st of the month lists full houses.
- Screens: the open page redraws only while the owner is idle and keeps folds and scroll; long tables sort, filter and chip on every row before showing 150; the Wall shows 150 faces and the Organigram 60 oath cards (by loyalty) with "Show more / Show all".
- The save is gzip-packed (~6.5×) with the plain save kept as the closing save; the quiet in-day autosave runs at most every 30 s.

### 4.9 Trap houses and The Flow (v37)  [DECIDED 2026-12-03, Session 18; numbers PROPOSED]
- **A building is a building:** a trap house hides a fixed stock by its type — apartment 30 kg, row house 50 kg, duplex 80 kg; safe houses 60% of that; +25% per Volume tier. The stash is shared over the houses by what their corners sell, up to what each hides; every house lists its kilos per product.
- **Bagging rooms:** one room (a duplex two; +1 per Volume tier, max 3 tiers), four hands a room. A bagger bags 1.5 kg a week × (0.7 + 0.15 × street skill, 0.85–1.6). Without baggers the hustlers bag 3 kg a week (safe house 1.5). What the baggers bag is what the corners can sell (supersedes the v31 weekly space by estate). HIRE = four cheap hands (undocumented workers first) for $500 each, $800 a month; FILL = your own free people; ✕ frees a room. Old saves: every trap house that already runs crews gets one bagging crew for free.
- **Ranks:** one commander for the city (all crews, +3% cut) and one lieutenant per set (+5% cut). A set of 3+ crews sells 10% less without a lieutenant and 5% less without a commander; with both it sells 5% more.
- **Runners:** one for every five crews of a district, bought in the row (a car + a driver from the pool).
- **Cash runs:** a driver per house with his own car and rule (every 1 / 3 / 7 days, on the 1st, or at $100k / $500k / $1M); his driving skill turns the risk × 1.15 … × 0.6. Houses without a driver: a borrowed car at most once a week, × 1.5 risk.

### 4.10 Upgrades (v38)  [DECIDED 2026-12-03, Session 18; numbers PROPOSED]
- **Ten per type, six per branch:** trap house, safe house, front, lab, farm, warehouse and HQ each have ten upgrades; each of the 23 holding branches adds six of its own written from its description (the pizzeria's wood-fired ovens, the funeral home's heavy caskets, Fedele's hollow casks, Porco Vero's smell). Three levels each.
- **Trap and safe houses (spacing):** Hidden walls +25% hidden stock a level; Back rooms +1 bagging room a level (needs Hidden walls); Scales & sealers +20% bagging a level; Cash hide 25% of the waiting cash survives a strike; Fortified −15% cash-run risk; Lookouts / Cameras drive off strikes; Quiet house −4 district heat; Volume / Night shift / Drop slot sell or take more.
- **Others:** washing capacity and fee, revenue and upkeep, output, harvest, street price, storage, garage cars and trucks, seizure protection, mission risk, made-men loyalty, federal heat, Image and the legal / underworld name.
- **Building:** cost = the building's price × the upgrade's weight (0.08–0.25) × 1 / 2 / 3.5; 7 / 14 / 30 days (small jobs 60%); two work crews per building. Grade ★ / ★★ / ★★★ at 1 / 8 / 20 levels (map stars, the achievement). Caps per effect (`CAP38`).
- **Old saves:** the v19 tier (A or B, 0–3) becomes the level of the matching new upgrade; a trap or safe house's old B tier also becomes Hidden walls and Back rooms, so its v37 space is unchanged.

### 4.11 The Underworld (v39)  [DECIDED 2026-12-03, Session 18; numbers PROPOSED]
- **Order:** Underworld › Power opens on Rankings, then Affiliates, then Street Crews (Street War and the Board after).
- **Street Crews:** one rival crew per rival corner in every LA district (a boss, four dealers, a lookout); level 1–3 by the gang's strength there. Flip it — BUY (money, chance by relation and Underworld name) or LEAN (street power at half theirs, or Fear 25) — and the boss leads a new corner crew of ours in an open seat of one of our trap or safe houses; the gang has one corner less (stored per district and gang, `G.v39.fl`). A no: 30 days.
- **Affiliates:** a set's men count in sets of four (20 men = 5 sets); a retainer of $1,000 a set a month; the card shows its district. Free LA sets go to a war (for the side we back: score, losses, loyalty) or along on a hit (the mission planner: each set counts as one in the team and lowers the risk); a busy set carries half its load.
- **Connections:** cartels, gangs and biker clubs in three tables of the same layout; "Buys from" is the patron, or for an independent the cartel that supplies it (proposed: Bloods, Latin Kings, Vineland Boys, Warlocks → Sinaloa; Crips, Gangster Disciples → CJNG; King Kobras → Triads), and Bone 17 once they buy from us. The Board is smaller and draws the same.
- **Drop-off point:** a buy in the Deal Book can be delivered to the LA stash (at once) or to one of our buildings or a hub city's stock; the road takes 1 / 2 / 4 / 12 days (same city / state / US / abroad); 3% of long trips are stopped.

## 5. Los Angeles — the first city map

24 districts, as on the owner's map. **Powers** are taken from the gang council files (crowns and set leads per territory). *Italics* marks districts the files barely cover; these will be filled by the turf-tier rules. **Patron** = who the main power answers to (section 9.3).

| # | District | Type / wealth [PROPOSED] | Known powers from the files (strongest first, my reading) | Notes |
|---|---|---|---|---|
| 1 | San Fernando Valley | urban-mid, industrial · 💰💰 | Sureños (Valley Crown, Julián "Taxas" Portíllo), F13 (Valley), Armenian Power (Varo V), Gangster Disciples | Fentanyl logistics, cold storage |
| 2 | Sun Valley | industrial, urban-poor · 💰 | Vineland Boys (under AP protection), Sureños (Crescenta) | Logistics crew turf |
| 3 | Burbank | urban-rich, commercial · 💰💰💰 | Armenian Power (Hovo BitShift) | Dark-web and laundering nodes |
| 4 | Glendale | urban-mid/rich · 💰💰💰 | Armenian Power (Azat the Quiet), Toonerville Rifa, Sureños | AP heartland |
| 5 | West Los Angeles | urban-rich · 💰💰💰💰 | F13 (Westside), Playboys, MS-13 (Westside), Bloods (Westside) | Contested, rich buyers |
| 6 | Hollywood | nightlife, urban-mid · 💰💰💰 | 18th Street (Risueño), Bloods (Red Carpet Dre), Latin Kings (Rey Daga), AP (Arto the Wolf), King Kobras (clubs) | Club market |
| 7 | Beverly Hills | urban-rich · 💰💰💰💰💰 | AP (Wilshire/Fairfax, Levon Blacktie), no street gangs | Luxury real estate, HQ site |
| 8 | Downtown LA | commercial, urban-poor (Skid Row) · 💰–💰💰💰💰 | 10 gangs: F13 (Central+Downtown), 18th (Callejón), MS-13, Latin Kings (Rey Santo), White Fence (Toker), Bloods, Crips, Vice Lords, GD, AP (Sarkis Chrome) | Most contested district |
| 9 | Koreatown | nightlife, urban-poor/mid · 💰💰 | 18th Street (Viejo Lince, Cenizo), MS-13 (Central), Latin Kings (Rey Sombra), Wah Ching, King Kobras | 18th heartland |
| 10 | *Santa Monica* | urban-rich, coast · 💰💰💰💰 | none in the files → Playboys pocket [PROPOSED] | Beach, pier, rich demand |
| 11 | Culver City | urban-mid · 💰💰💰 | Bloods (Westside), MS-13 (Westside), Playboys | |
| 12 | Mid City | urban-poor/mid · 💰💰 | F13, Bloods (Central, Big Trigga G), Latin Kings (Rey León), Vice Lords (Crenshaw, Leimert) | |
| 13 | East Los Angeles | urban-poor · 💰 | Sureños (Eastside, Knyfehand ⚡⚡⚡⚡), MS-13 (Eastside, most militarised), White Fence (Spook), 18th (Pelón 18), Latin Kings (Rey Sangre), Dogtown, Avenues | Sureño fortress |
| 14 | Venice | coast, urban-rich · 💰💰💰💰 | Playboys (Westside), Bloods, Sureños | Beach drug tourism |
| 15 | **South Los Angeles** | urban-poor · 💰 | F13 (Southside, Salvito ⚡⚡⚡⚡), Bloods (Southside, OG Tank Loc ⚡⚡⚡⚡), Crips (Crown deceased), 18th (Carbón), Latin Kings (Baby Ray — jailed), Vice Lords, MS-13, Warlocks MC | **Luis's home; both pizzerias here** |
| 16 | *Marina del Rey* | coast, urban-rich · 💰💰💰💰💰 | none in the files | **Marina: speedboat landing site** |
| 17 | *Inglewood* | urban-poor/mid · 💰💰 | Vice Lords (from the gangs-explained file) + Bloods [PROPOSED] | |
| 18 | *LAX* | airport · — | none | **Air-cargo hub** (planes) |
| 19 | Watts | urban-poor · 💰 | Bloods (Watts), Crips (Grape Street, Jordan Downs) | |
| 20 | *El Segundo* | industrial · 💰💰💰 | none | Refineries, warehouses |
| 21 | *Hawthorne* | industrial, urban-mid · 💰💰 | none → Crips/Bloods sets [PROPOSED] | |
| 22 | *Gardena* | urban-mid · 💰💰 | none → Asian Boyz/TRG pocket [PROPOSED] | |
| 23 | *Compton* | urban-poor · 💰 | Crips (Rollin' 60s front "Cut & Connect Barbers") | |
| 24 | Carson / Harbor | port, industrial · 💰💰 | F13 (Harbor, ⚡⚡⚡), Sureños (Harbor), Latin Kings (Rey Frío), 18th, Warlocks MC (Long Beach) | **Port: ships, warehouses** |

District info panel [DECIDED content]: who is strongest there, who they answer to (organised crime), how much Bone 17 holds and can still take (free slots), La Cattedrale's power there later, heat, demand, and free building slots.

---

## 6. Buildings — everything is buildable on the map  [DECIDED]

Every building kind in the files can be built in any region that **suits** it and has a free **slot**. The named businesses in the files (Fedele Wines, Terra Gorda…) are **brand choices** when building, not owned assets.

### 6.1 Suitability rules  [PROPOSED, from the files]
| Building | Suitable region types | Notes from the files |
|---|---|---|
| 🏩 Safe house | any residential (urban-poor/mid/rich) | Apartment, row house, duplex; occupied by unaware elderly tenants or loyal family; property price from the real-estate tables |
| 🕵️ Trap house | residential, poor–mid preferred | Bait-and-stash design; Mid-Level Protection |
| 🕴️ Front (S/M/L) | commercial, nightlife, urban | Pizzeria, butcher, religious goods (S); funeral home (M); nightclub, lounge, hotel (L); type follows wealth |
| 🧠 HQ (S/M/L) | urban-mid/rich, commercial | Atelier (S), law office (M), church with crypt council (L); Monarch Hotel [variant] |
| 🏦 Warehouse (S/M/L, L customs-bonded) | industrial, port, airport | Wine distributor, cold storage, liquor distributor, linen supply |
| ⚗️ Lab (S/M/L) | rural-agri (livestock-farm front), industrial (fallback, more heat) | Duck ponds, poultry (S); goats, pigs (M); cattle ranch (L) |
| 🌾 Plantation (S/M/L) | tropical-jungle, humid rural; mountain (Italian terraces) | Caribbean, Italy, Brazilian Amazon, Colombian cloud forest, Malaysian highlands, Philippine lowlands, Florida Everglades; UAE bio-dome = expensive special build |
| 🏠 Real estate (laundering) | by wealth: townhouse → villa, beach house, penthouse, ranch | 10 property types × 5 wealth levels, monthly clean rent |
| 🛬 Airstrip / 🛥️ Marina berth / 🚇 Tunnel | rural/desert · coast · border | Logistics buildings [PROPOSED] (section 10) |

### 6.2 Costs (from ⛪ LOCATION TABLES)  [DECIDED data]
| Kind | Tier | Example brand | Property | Setup | Security needed | Overhead/mo | Revenue/mo (clean) |
|---|---|---|---|---|---|---|---|
| Front | S | Virelli Pizzerias | $200k | $75k | none | $22k | $55k |
| Front | S | Nonna's Cuts | $250k | $90k | none | $18k | $60k |
| Front | S | Saints & Statues | $190k | $80k | none | $20k | $40k |
| Front | M | La Pace Eternal (funeral) | $700k | $260k | none | $52k | $120k |
| Front | L | Club Santo Nero | $1.9M | $520k | Mid-Level | $72k | $240k |
| HQ | S | Atelier di Giacomo e Figli | $600k | $250k | Mid-Level | $22k | $90k |
| HQ | M | Studio Legale Meridiana | $1.2M | $500k | High-Security | $80k | $180k |
| HQ | L | Chiesa dei Santi Sepolcri | $3.6M | $1.2M | Military-Grade | $145k | $340k |
| Warehouse | S | Bianco Line / Truffo Nero | $450–650k | $90–110k | Basic Guard | $24–35k | $100k |
| Warehouse | M | Oliva Blu / Formaggio Credente | $1.55–1.7M | $370–470k | Mid-Level | $85k | $180k |
| Warehouse | L | Vino Fedele & Sons | $2.6M | $650k | High-Security | $110k | $290k |
| Lab | S | Duck ponds / poultry | $380–590k | $85–125k | Mid-Level | $45k | $130k |
| Lab | M | Goat co-op / pig feed yards | $1.28–1.78M | $320–650k | High-Security | $140k | $240k |
| Lab | L | Terra Gorda Cattle Range | $3.5M | $1.64M | Military-Grade | $520k | $770k |
| Plantation | S/M/L | location chosen on the map | $0.8 / 2.25 / 5.5M | $0.5 / 1.1 / 2.6M | Military-Grade | $140 / 310 / 720k | 80 / 270 / 630 kg resin |
| Safe / Trap | — | apartment / row house / duplex | real-estate table | real-estate table | Basic / Mid-Level | real-estate | — |

Security tiers (CREWS doc): Basic Guard ($21k staff + $6.5k overhead), Mid-Level ($42k + $15.75k), High-Security ($66k + $32k), Military-Grade ($132k + $48k) per month.

---

## 7. Products and economy

### 7.1 Products  [DECIDED data: PRODUCTION INFO]
Cocaine, heroin, meth, fentanyl (pills), crack, plus the fictional **Queen's Night** line: Queens Powder, Gold Rocks, Liquid Gold. Each has 4 purity tiers (25–50 / 50–75 / 75–90 / 90–100%) with wholesale price, street price and a cut multiplier. Crack has a single tier.

### 7.2 The Queen's Night chain  [DECIDED data, verified 30 Nov 2026]
1. **Plant:** *Cestrum nocturnum*, selectively bred for golden resin. 4–6 months to bloom, moonlight harvest, 6–8 months per full cycle, humidity boosts yield.
2. **Plantation** (S/M/L ≈ 15/50/120 acres) → **80 / 270 / 630 kg resin per month**. Disguised as jasmine or herbal exporters (Caribbean) or old terraces, caves and monasteries (Italy).
3. **Queens Powder** is made **at the plantation**: 1 kg resin → 1 kg pure powder. Cutting multiplies the amount: ×4 at 25%, ×3 at 50%, ×2 at 75%, ×1 pure.
4. **Labs** cook powder into **Gold Rocks** (72 / 270 / 630 kg) or dissolve it into **Liquid Gold** (27 / 112.5 / 270 L), with a 1.0 volume factor (no weight loss). Lab staff: 1+2 / 4+8 / 12+24 scientists and assistants.
5. **Concealment:** labs hide under livestock-farm fronts. Product leaves as butter packs, offal tubs, salt shakers and amber vials in probiotic crates, in beef haulers and dairy trucks. Plantations ship as herbal remedies, incense, bath salts and tea tins, and Italian farms use rock tunnels and pack animals.
6. **Street prices:** Queens Powder up to $330/g, Gold Rocks up to $208/g, Liquid Gold up to $375/ml. California demand per city is in the CALIFORNIA table (for example LA 720 kg Queens Powder, 921.6 kg Golden Rocks, 480 L Liquid Gold).
7. Name: use **Gold Rocks** everywhere ("Golden Rocks" in one table) [PROPOSED].
8. [PROPOSED] New product discovery: Queen's Night is unknown at the start. It is unlocked by a story chain (an underground botanist, the first Caribbean contact).

### 7.3 Money
- **Dirty cash** (street profit, raids, deals) vs **clean cash** (fronts, rent, investments). Dirty money is laundered through fronts, real estate and later shell companies and crypto. Laundering capacity is limited per front (its monthly revenue) [PROPOSED].
- **Abroad and the prosecutor (v190; numbers [PROPOSED]).** Money leaves the country only where we already stand: an account a country, each with its secrecy, fee and days; invoices ride on the sea and air routes; the account lends back to the Holdings or pays for the Foundation's buildings. A hostile government or a clampdown freezes an account, a seized load exposes its invoice, and at the grand jury the prosecutor writes to every bank. With v188 and v189 this is the whole chain: till → shells and the Foundation → abroad → home as debt and as buildings.
- **The money plan is one ladder (v191).** Dirty cash → a front's till (cheap, small, watched by the inspector and the teller) → the shell chain (dearer, larger, needs names on paper; its invoices stand on the fronts' month) → a bank abroad (the chain's fee plus the bank's; out of every American file until a prosecutor writes) → the loan back (2%, but only as much a month as the paper trail explains). No rung is cheaper and safer than the one below it. Everybody in it is a person with a page, and what needs the player stands in Needs you.
- **The Foundation's tree (v192; numbers [PROPOSED]).** The mother (v189) has daughters, each a cause, a district, a size and a board. A non-profit has two columns: real donors (clean; our cut comes home, the rest is real work that lifts the image) and anonymous gifts (dirty; explained by the size's floor plus last month's real donors, back as grants on the 1st). So the way to wash more is to raise more honestly — size, trust and a board — and a greedy cut or a gift over the line costs the trust that everything else stands on. Plan: `docs/NONPROFIT_PLAN.md` (part 2 the benefit calendar and knowledge, part 3 lobbying, the watchdog and the world).
- **The benefit calendar (v193; numbers [PROPOSED]).** The owner sets a benefit once (kind, district, rhythm) and it comes back by itself. What a benefit raises is a first one's sum × knowledge × rhythm, held by the non-profit's size — so size, knowledge and projects feed each other: projects raise the size and the knowledge a benefit leaves, benefits raise knowledge and win patrons, patrons give every month. Asking more often raises less each time.
- **The non-profits' world (v194; numbers [PROPOSED]).** Lobbying turns officials already on the payroll into clean money with an end date; the watchdog is the one risk meter of a non-profit (trust decides, in three steps the owner can see coming); chapters tie the tree to the bank accounts abroad, and the world calendar's storms become appeals — the one moment a great deal of cash moves at once. The top is not money but standing: governments and banks abroad.
- **Shells and the money men (v189; numbers [PROPOSED]).** Behind the fronts: up to three shell companies, each with a parish name on its paper, carry dirty money to the Holdings for a fee and days a hop and widen the paper trail; the Virelli Foundation does real charity with clean money and takes anonymous gifts up to what that charity explains; an accountant, a notary and a corporate lawyer make all of it cheaper and safer. People are the weak point: a nominee grows afraid while a money file is open, a detective leans on a money man, a journalist counts the chairs at the gala.
- **The wash leaves a trail (v188; numbers [PROPOSED]).** A front's books explain only a part of its revenue (60 %; more with a charity plate, a sponsored feast, a manager, a wide paper trail). Washing over that marks the books; marked books bring the bank teller's form, the tax inspector and at last a money file. The chain to come — shells, the Foundation, banks abroad — is `docs/MONEY_PLAN.md`.
- **Street lines** (CREWS doc): Starter 💊 → Solid 💊💊 crews per product and purity. Startup cost, monthly output, street price, crew payout 45%, net profit. Lines have no extra staff cost.
- **Production crews:** cooking, pill-press prepping, division (bagging) and security, each with staff and overhead costs.
- **Bribes:** LAPD patrol duo $7.5k, Vice/Gang detective $22.5k, District Sergeant $35k, City Narcotics Liaison $65k, DEA field agent $95k per month. Border agents $15–30k (San Diego plan).
- **Renta:** whoever is the patron of the district taxes your street business. The La Eme cut from the files is 20% of line profit and 50% of big deals. It can be negotiated, refused (war) or ended by taking the district [PROPOSED].
- **Late game:** Project Serrano Vista ($4.4B, 5 phases, clean and dark money tiers).

---

## 8. Crew, family and characters

- **Bone 17 street hierarchy:** City Crown → Set Commanders (safe houses / trap houses) → Lieutenants → hustlers, pushers and runners.
- **La Cattedrale High Command:** Gino il Seduto (Luis, "the Pope"), Underboss, Consigliere, Flow Bishop, Watchfather, and later roles: Il Notaio, Il Vettore delle Origini, L'Alchimista, Il Corvo d'Oro, Stash Saint, Brick Saint, Sanctum Keeper.
- **The crew does not exist yet** [DECIDED]. The Italian crew from the files (Adri, Vic, Silk, Lex, Red Jack, Dante, Ghost, Doni, Knives, Bricks) and the F13/Dominican contacts are a **pool of people you can meet**, each with a 🧷 trust score. The final crew can turn out completely different.
- **Family:** the Virelli family tree (Nonna, Paolo, Sofia, Carmela, cousins…) is known from day 1 and appears in events. Members can be drawn in one by one when trust and story allow. The **Family Firewall** from Chapter 2 applies: no open crime talk in front of the family.
- **Minors** (Gianna 17, Danny 14, Nina 13, Mateo 5) are family background only and never take part in crime [PROPOSED].
- **The family tree** [DECIDED 2026-12-01, built in v22, numbers PROPOSED]: Family & Crew › Family shows the tree from Nonna and Aunt Lucia down. Ages advance; at 18 a minor becomes an adult. Adults take legal roles (holding owner on paper, estate manager, company boss — no trust cost) or join the crew / a Bone 17 rank (each relative's feeling about the life, −2…+2, moves their trust; parents and partners feel it more; Nonna reacts). Births 1.2% a month per couple 20–44, weddings 0.6% a month per unmarried cousin 21–40, relatives from Italy 2% a month (4% with Europe open), or sent for ($8,000–$15,000; 21 days with an escort, 45 without).
- **Members and the recruit pool** [DECIDED 2026-12-01, built in v22, numbers PROPOSED]: a members card on every Family & Crew page; the pool is "x of y" with y = 20 + Street Cred + Respect ÷ 2 + 2 per Bone 17 district + 5 per open state + Bone 17 ranks (max 150); on the 1st 30% new faces, and 22% of those who waited 20+ days move on.
- **Holdings and Estate** [DECIDED 2026-12-01, built in v22, numbers PROPOSED]: Operations › Holdings (7 branches, each with its holding company; an owner on paper holds up to 30 companies in 2 branches, the second after 5; salary $5,000 + $500 per company; skills Clean Books, Offshore Man, Old Name, Friend at City Hall; a boss per company: +5% revenue, −1% laundering fee). Operations › Estate (street houses; rental properties from the owner's table of 10 types × 5 wealth levels; managers: 15 properties each, +10% rent, −10% upkeep, $3,000 + 2% of rent).
- **Role perks (automation):** each filled High Command role automates a system (section 13, tip 1).
- **Personal quests, building upgrades, the home ladder, badges** [DECIDED 2026-12-01, built in v19, numbers PROPOSED]: eight quest kinds for made men (three self-checking steps, a final choice, loyalty locked at 100); two branches × three tiers per building kind; five homes from the Florence house to Palos Verdes with family events; badges with loyalty rings and portraits. See SESSION_NOTES Session 5.
- **Lieutenants** [DECIDED 2026-12-01, built in v13, numbers PROPOSED]: a made man runs one system with a standing order (Family & Crew › Lieutenants): 🧼 Laundering (wash dirty cash above a limit, daily), 💊 Street (a starter line at every empty trap house, daily, monthly budget), 👥 Crews (fill building crews, Mondays), 🔭 Scouting ($3,000 a run on the gang you know least, Mondays). Cut 2% of what he handles; he acts on 55% + loyalty × 0.45% of the days. Reports go to the Log and the page's Reports table.
- **Monthly briefing** [DECIDED 2026-12-01, built in v13]: on the 1st a pop-up (optional) and a 📋 alert tile with last month's income/costs/net and 3–5 items with buttons: what needs you, what earned most, the biggest threat, what the lieutenants did.
  - *(2026-12-06, v64 — supersedes the v13 popup)* **The calm main screen** [DECIDED; numbers PROPOSED]: on the 1st one `pop62` briefing (month kicker, net result, three number cards profit · heat · name, at most three "Needs you" with GO, one rival line, a fold with the ledger's columns); the ledger popup no longer opens by itself. The alert row is "Needs you": at most three action cards (urgent first) and ＋ for the other needs and every report; right click = later (7 days). `needsAll64`, `brief64`, `more64`, `G.v64`.
- **Recruits and crews** [DECIDED 2026-12-01, numbers PROPOSED, built in v9]:
  - People come from 10 sources (streets, prison yard, Italian and Dominican connections, veterans, rival defectors, chemists, farmhands, biker prospects, parish). Each source has its own skills, loyalty, fee, wage, arrival time, locks and pros/cons.
  - Building crews follow the docs: division crews (baggers, weigher), cooking crews (lead cook, assistants), prepping crews (pill press), security crews (guards, surveillance), plantation day/night teams and sentries, plus front managers and a council overseer. A staffed building runs better (Family & Crew › Crews).
- **Blood Rules I–VI** drive loyalty events: a betrayal must be answered by the sponsor; a fallen member is replaced within 7 days; debts are eternal (section 12).

---

## 9. Power, rankings and the link between gangs and syndicates

- **Rivals that play** [DECIDED 2026-12-01, built in v16, numbers PROPOSED]: weekly moves by character, wars over shared or neighbouring districts, alliances, patrons, successions, a coalition against you at 20% of LA; framing with gang colours and backlash; the wire (known facts only); ⚔️ war overlay (district marks only); Underworld › Street War.

### 9.1 Gang power, per city  [DECIDED data, GANG POWER TEMPLATE]
- **Assets:** safe house 1⚡, trap house 0.5⚡, front 1⚡.
- **Turf tiers:** T1 Foothold (1 safe, 1 trap) → T2 Block Hold (7 assets) → T3 District Edge (13) → T4 Power Play (21) → T5 Full City Lock (27).
- **Leadership:** 20⚡ per city. District Crown 2⚡, Set Commander 1⚡, Lieutenant 0.33⚡ on kill.
- Conflict to fix: the asset table sums to 22⚡ but is labelled 20⚡ [PROPOSED: keep the per-building values; the city total is simply 22⚡].

### 9.2 Cartel / syndicate power, per state and world
- **Assets (100⚡ per state):** HQ 5/7/10, Warehouse 3/5/6, Lab 2/4/6, Farm 3/4/6 for S/M/L. Tiers: T1 Plaza Scout 13⚡ → T2 Plaza Control 36 → T3 Regional Boss 56 → T4 City Kingpin 86 → T5 State Cartel 100.
- **Enforcers (100⚡):** sicario cells 5⚡ ×10, smuggler escorts 3⚡ ×10, enforcement commanders 6⚡ ×5, port security 4⚡ ×5, rapid response 5⚡ ×4.
- **Leadership "La Plana Mayor" (100⚡):** El Fundador 20 down to El Cardenal del Corte 5 (12 roles).
- **Global ladder T6–T15:** Multi-State → National → Multi-National → Continental → Global → Hyper-Cartel → Shadow Empire → Phantom State → Cartel Dominion → Sovereign World Order. There is a cumulative asset count per tier and a resin-supply table (CALIFORNIA (⛪) doc).
- **World rivals** on that same ladder: 'Ndrangheta T15, Sinaloa T14, CJNG T13, Bratva T12, Triads T11, Yakuza T10, Camorra T9, Albanian Mafia T8, Beltrán Leyva T7, PCC T6, Gulf Cartel T5, Serbian Mafia T4, Black Axe T3, Cosa Nostra T3.
- Biker clubs: Hells Angels and Bandidos T5, Outlaws, Mongols and Pagans T4, Vagos and Sons of Silence T3, Warlocks and Highwaymen T2, Iron Horsemen T1, each with city presence.

### 9.3 Linking gangs to syndicates (patrons)  [files + PROPOSED gaps]
From the files:
- **La Eme** (Mexican Mafia; prison-based) is the patron of all **Sureño** sets: Sureños, F13, 18th Street, White Fence, Avenues, Toonerville, Playboys, Dogtown. La Eme is tied to **Sinaloa**: F13 is "one of Sinaloa's top urban proxies", and they move loads for Sinaloa, CJNG and Beltrán-Leyva remnants.
- **CJNG:** MS-13 (runs fentanyl and extortion for CJNG), Asian Boyz and Tiny Rascals (source from CJNG intermediaries).
- **Triads:** Wah Ching.

Gaps, my proposal:
- **La Eme** is added as a US power broker (California, T5 equivalent) that sits between the Sureño gangs and Sinaloa.
- **Armenian Power + Vineland Boys** → **Bratva** (AP's heritage includes Russian and Eastern European members).
- **Bloods, Crips, Gangster Disciples, Vice Lords, Latin Kings, King Kobras** → **independent**. They buy wholesale from whoever supplies the city. These "free" gangs are the natural first clients and allies of Bone 17.
- **Nuestra Familia / Norteños** (Northern California) are La Eme's rivals.

### 9.4 How hits flow upward  [PROPOSED]
- Taking a trap house removes its ⚡ from the gang (gang power in that city).
- **Patron share:** each client gang pays tribute; a patron's "street power" in a state is 25% of the summed ⚡ of its client gangs there. Weakening a client gang therefore also lowers its patron.
- Killing a patron's plaza figures (La Plana Mayor) or enforcers lowers the patron directly. When a patron's state power drops below T2, its client gangs lose protection: they can be flipped, taxed by you, or swallowed by rivals.
- **Rankings tab:** live power lists per district, city, state, country and world, with arrows for daily change.
- The AI rivals also expand, retaliate, form alliances and fight each other (a Sinaloa vs CJNG war creates openings).

---

## 10. Logistics — moving product  [DECIDED concept, numbers PROPOSED placeholders]

- **Cash vans** [DECIDED 2026-12-01, built in v14]: line money waits at the trap house and is driven to a front / safe house; vans can be robbed or seized (Logistics › Cash Runs).
- **Street prices** [DECIDED 2026-12-01, built in v14]: an index per drug and city; LA reacts to sales, busts, crackdowns and shipments and changes fence prices and half of line income (Operations › Street Prices).

- **v10 fleet** [DECIDED 2026-12-01, numbers PROPOSED]: 57 buyable vehicles (cars/vans/SUVs, trucks, boats, planes) with crew seats (driver, trucker, captain, pilot), monthly cost, cargo, hidden compartment, heat ★1–5, speed and range. Garages per building size. Travel time = great-circle distance (×1.3 road, ×1.25 sea) ÷ speed + loading. Build timers per building kind and size; plantations 7 months. The table below is the older catalogue.


| Vehicle | Size | Capacity | Needs | Speed | Base interception risk |
|---|---|---|---|---|---|
| Runner on a bike / moped / stock car | XS | 2 / 5 / 10 kg | — | street | very low per run |
| Car with hidden compartment | S | 20 kg | — | road | low per run, many runs |
| Box truck | M | 500 kg | warehouse | road | medium |
| Semi (front-branded: wine, cold chain, liquor, linen) | L | 5,000 kg | warehouse + front brand | road | low with cover, high without |
| Single-prop plane | S | 400 kg | airstrip | fast | medium |
| Twin turboprop (King Air/Caravan class) | M | 1,500 kg | airstrip + bribes | fast | medium |
| Cargo jet slot | L | 15,000 kg | airport (LAX) + customs bribes | fastest | high without inside people |
| Go-fast speedboat | S | 1,000 kg | coast cove / marina | fast | medium |
| Fishing trawler | M | 5,000 kg | port or marina | slow | low–medium |
| Container ship (mother ship) | L | 50,000 kg | port + customs-bonded warehouse | slow | low per kg, huge loss if seized |
| Border tunnel | — | unlimited per week | border region; $80k/month rent or own build | — | very low until discovered |

- **Hidden compartments** are building and vehicle upgrades, taken from the warehouse files: wine crates and hollow bottles, meat pallets with cloned GPS, hydraulic truck compartments, linen drop-floors. Each upgrade lowers the risk.
- **Routes** are drawn on the map. Each shipment is an animated unit; interceptions, ambushes and seizures happen live and go to the Log.
- **Mother ship + speedboats:** a ship waits offshore and speedboats ferry loads to coves or marinas (Marina del Rey, Carson/Harbor).
- **Escorts:** your own security, or hired biker clubs (section 11).

---

## 11. Deals, allies and reputation  [DECIDED concept, details PROPOSED]

- **Hire biker clubs** as transport and escort: a fee per run; their reliability follows their tier and your relation with them.
- **Franchise to gangs:** a gang sells your product on its corners and pays you a cut. Possible with independent gangs or flipped clients.
- **Buy bulk** from the syndicate that rules the territory (wholesale price + their tax), or from your own farms and labs later.
- **Renta and protection:** pay, negotiate or refuse.
- **Sit-downs:** diplomacy meetings with dialogue choices, styled after the files' dialogue prompts (High Table, cartel table, gang sit-down, biker meeting).
- **Reputation axes:** Fear, Respect, Honour (keeping your word) and Street Cred, plus a **relation of −100 to +100** with every faction, and a **public image** for Virelli Cultural Holdings, which unlocks politics and big investments.
- **Trust** (0–100) per character, from the Character Tables.

---

## 12. Heat, law and the favour ledger  [PROPOSED]

- **Crackdown meter** [DECIDED 2026-12-01, built in v14, numbers PROPOSED]: the city's anger 0–100 (Finances › Bribes & Law); 50 Pressure, 75 a 21-day Crackdown with line busts. See SESSION_NOTES Session 4.
- **Investigation ladder** [DECIDED 2026-12-01, built in v15, numbers PROPOSED]: detective → task force → grand jury → RICO; evidence pieces with bribe / scare / frame (Finances › Investigation). RICO is a four-choice pop-up and never ends the game.
- **Cases** [DECIDED 2026-12-01, built in v17, supersedes the single ladder; numbers PROPOSED]: one file per crime (drug, murder, violent, robbery, money); patrol report → detective → task force → grand jury → RICO; people with profiles, ★ major witnesses, ???? until scouted; scout / bribe / scare / take an adult relative / kidnap → question (night, week, month) → release, turn or kill; 38 disposal methods tied to owned companies, vehicles and contacts, tracked on the map; guards rise after a miss; media posts and police briefings with 54 ways to play on them (Finances › Cases). Children of targets: words only, never acted on.
- **Fall guys and prisons** [DECIDED 2026-12-01, built in v18, numbers PROPOSED — see SESSION_NOTES Session 5]: someone takes the blame for monthly money, a release payout by years × prison security, lawyers; inmates become recruits; missed payments make them flip.

- **Heat** per district, city and state (0–100). The law escalates: LAPD patrol → Vice/Gang detectives → Sergeant → City Narcotics → DEA → FBI → RICO case. Each step brings raids on your buildings, arrests and seizures.
- **Bribes** (section 7.3) lower heat and give warnings before raids.
- **Family Firewall:** when heat reaches the family, story events trigger.
- **The Ledger (favours and debts):** "Il Debito è Eterno". A judge, a dock foreman or a gang leader owes you, and you call it in at the right moment. Debts also pass to heirs.

---

### 12.1 The payroll  [DECIDED concept 2026-12-01, numbers PROPOSED, built in v7]
- About 1,100 seeded people: per LA district (council member, patrol, detective, sergeant, bartender, concierge); per hub city (council, deputy mayor, mayor, captain, chief, deputy DA, DA, judges, clerk, National Guard sergeant, airport cargo, plus dock, crane and foreman in port cities); per state (assembly, senate, lt. governor, governor, base logistics officer, Coast Guard, air base commander, sheriff, attorney general, DEA, customs, weigh station, dispatchers, plus Border Patrol in border states); national (Congress, Senate, Navy captain, general, FBI, federal judges, US attorneys); per continent (parliament, port minister, interior minister, colonel, navy commander, police commander, prosecutor general, Interpol, port clerks, cargo pilots, customs chief).
- Ranks R1–R6, each with its own unlock: Respect 0/3/6/10/15/22, plus public image, HQ and states.
- Effects: local heat cut (district, or the whole city/state), federal heat cut, shipment seizure cut, mission risk cut (intel). Paid monthly.
- Federal heat 🦅 is its own meter. It adds to mission risk and seizure risk.

## 13. Missions, raids and story

### 13.1 Missions are sent, not played  [DECIDED — built in v2, 2026-11-30]

- **Heists** [DECIDED 2026-12-01, built in v15, numbers PROPOSED]: six kinds, three offers a month, roles (driver, muscle, hacker, inside man, lookout), three prep steps, a cork planning board with red strings; GO resolves on its own (Missions › Heists). **Suggested targets** on Missions › Now rank scouted spots by loot ÷ risk.
Only our own things are drawn on the map. Rivals are reached through the district panel: control % → gang → hierarchy and locations (???? until scouted or interrogated) → actions (person: meeting, kidnap, kill; location: scout, raid, burn down, drive-by). The planner picks a team and a leader and shows a risk meter; leader buffs and intel lower the risk.

Choose a target → choose a team → it travels on the map → the mission auto-resolves → a report goes to the Log.

- **Types:** Scout, Raid, Hit (leadership), Ambush (convoy/enforcers), Sit-down, Bribe, Recruit, Expand (claim a corner or district), Build, Escort shipment, Interrogation, Clean-up (lower heat), Family event.
- **Scouting → intel → raid** uses the SCOUTING template: threat 🚨1–4, loot 💰1–5 ($25k → $15M+), and a post-loot report (entry, resistance, casualties, loot table).
- **Loot update** [PROPOSED]: loot follows the target's real stock. A rival trap house holds the products of its city's drug profile and purity mix. Extra drops: **intel** (new targets), **prisoners** (→ Interrogation → more intel) and **ledgers** (rival money flows).
- **Missions breed missions** [DECIDED]: every result can spawn follow-ups (retaliation, new leads, expansion offers, promotions, betrayals).
- The 7 Latin Kings raids from the files (Reina's Wings → Hooper Villa "Crown Vault") form the opening mission chain [PROPOSED].

### 13.2 Story system  [DECIDED, from INTERACTIVE STORY PATH SYSTEM]
- Story pop-ups pause the game. Each offers choices: 🟩 **A** and 🟩 **B** (safe), 🟧 **C** (dangerous), 🟥 **D** (extreme).
- Up to **10 persistent Story Paths** (🟦) carry earlier threads, people and promises forward with dates. They evolve over time and can be dismissed.
- **Chapter 1** ("Home Is Where The Dough Rises") and **Chapter 2** ("The Italian Foundation") show the tone and serve as the backbone of the opening. In-game text is written fresh; we do not paste the RP chapters.
- **City expansion playbook:** the San Diego 10-step plan (soft entry → first connections → safe, trap and front houses → claim corners → labs → border corruption → tunnels → cartel partnership → overland and air routes → political shield) becomes the generic mission chain for opening any new city.

### 13.2b Story engine  [DECIDED 2026-12-01, built in v7]
- An event = condition + priority + text + four choices (fx + optional follow-up event after N days). `once` events fire one time; others (Street Talk, A New Name) repeat.
- Daily check on the main window: queued follow-ups first, then the highest-priority event whose condition holds. At most one every 3 days.
- Triggers come from the game state: buildings owned, heat, federal heat, gang relations, tiers, states, continents, story paths.
- To add an event: push an object into `STORY` with an `id`, `pri`, `cond`, `title`, `text` and `choices` (`A_`, `B_`, `C_`, `D_` helpers). Nothing else needs changing.

### 13.2c The map tells the story  [DECIDED 2026-12-01, built in v8]
- Story events wait as a 🕯️ candle on the district (or on the US map for city chains) plus a red alert tile. A click zooms in and opens the event; it opens by itself after 2 days.
- Rival counter-moves: the district pulses red before a strike, and hitting that gang first in that district stops it.
- Heat weather: helicopters over hot districts; federal heat darkens the map edges.
- Front pages: a newspaper drops after big events. The archive is in Dossier › Front Pages.
- City chains: the San Diego 10-step plan runs as a story chain in every new state's first hub city (Operations › Expansion).

### 13.2d Activities and standing  [DECIDED 2026-12-01, numbers PROPOSED, built in v8]
- 102 activities in three kinds (🔪 gang, ⛪ cartel, 🥂 extravagant) and five sizes (district, city, state, continent, world).
- You choose the place, and for focus events the invited gangs or syndicates. The price rises with repeats (30 days) and with extra guests.
- Rewards are seeded random: standing in the place, reputation, crew trust, relations with the guests, intel, contacts (including payroll introductions) and opportunities.
- Standing lowers bribe prices and LA mission risk in that place.

### 13.3 Tone  [DECIDED, what the owner likes]
- Cinematic, layered and dark, but warm inside the family.
- Italian flavour: Catholic noir, saints' candles, the crypt council, Italian mottos.
- Crew banter and roasting, natural dialogue rather than speeches, parties and street life.
- Consequences are remembered.
- In the game: **no explicit sexual content** [PROPOSED]. Romance and parties are implied, not shown.

---

### 13.4 Goals, the robbery ladder and contracts  [DECIDED 2026-12-02, built in v27, numbers PROPOSED]
- **Goals:** ladders by type — fronts per holding branch (2 in a district / 5 in a city / 10 in a state; earn $50k / $250k / $1M a month; they start when a CEO holds that branch; the two family pizzerias don't count towards earnings), labs (build, one per state, three on a continent, kg a month, staff), warehouses (build, import, ship abroad — products add up), farms (1/2/5/10, large ones, harvest a month), product (sell 10 → 5,000 kg a month, product types), crews (1 → 30, 3 in a district, 5/10 in a city, top hustlers in 1/3/5/10 districts, kg a month, crew levels), scouting crews (crews, reports), raid crews (crews, raids won), people (members, made men, loyalty). Rewards fit the type. "A month" goals pay every 1st you hold them.
- **Robbery ladder:** ten tiers opened by the Underworld name earned: 0, 25, 75, 150, 250, 350, 450, 600, 750, 900. 102 robberies (tiers 1–10) and the six original heists (tiers 6–10). Monthly offers: three of your tier, one lower, one higher.
- **Contracts:** milestone envelopes at a step; contracts on the 2nd (up to 3, from contacts, friendly gangs, capos); 20 job kinds; a team of 2–6, risk from the team's skills, the gang's strength and heat; win → the type's reward, lose → a man hurt (10 days) or arrested (20 days) and less goodwill.

## 14. Progression and unlocks  [PROPOSED; the v7 empire ladder implements it, 2026-12-01]

The ladder: Bone 17 turf T1–T5 (GANG POWER template counts) → La Cattedrale T1–T5 (CARTEL POWER ⚡: 13/36/56/86/100) → global T6–T15. Each tier = 1–5 goals (missions, buildings, payroll, control, laundering); each tier-up = a story event.

1. **South LA**, with corners only: earn, recruit and form Bone 17.
2. **District Tier 1–5** per district (turf-tier assets), and LA city control as districts fall.
3. **LA city Tier 5**: the California map opens, and La Cattedrale is founded (first HQ).
4. **State cartel Tiers 1–5**: California, then the neighbouring states (Nevada, Arizona) on the US map.
5. **Cartel Tier 6+** (multi-state): the full USA, then the world map and the origin countries (plantations).
6. **Tiers 10–15**: compete directly with Sinaloa and 'Ndrangheta for the world crown.

---

## 14b. Late game and automation  [DECIDED 2026-12-01, built in v20/v20c, numbers PROPOSED]

- **Stock market** (Finances › Stock Market): 16 companies in 12 sectors, prices derived from the seed plus shocks from your actions (casino heist → gaming shares, crackdown → security); dividends quarterly; shorts up to 50,000 shares; insider trading can open a money case; Virelli Cultural Holdings IPO (Legal 40, City Kingpin, enough fronts) raises 30% of the companies' value in clean money.
- **Weekly temptations**: one of 12 offers every Monday for 3 days; check it out ($2,000) to see and cut the catch; take it or walk away.
- **Achievements**: 41 in bronze, silver and gold (Dossier › Hall of Fame) plus records.
- **Epilogue**: at the Sovereign World Order, four endings by Legal and Underworld reputation (The Pope, The Senator, The King, The Ghost); the game goes on.
- **Capos and the council**: see DECISIONS 2026-12-01.
- **Tab tweaks**: Fleet diagram (garage → vehicle → job), chapter bars on every Dossier page, every ⓘ opens Codex › Guide on its entry.

## 15. Screens  [DECIDED 2026-11-30 — built in v1]

The game opens on the **Map**, zoomed on South LA. A new game opens with the opening story pop-up.
Main tabs → sub-tabs:
- **Map** (district panel: Overview · Powers · Build · Missions)
- **Operations:** Buildings · Street Lines · Production · Stash & Inventory · Security
- **Missions:** Offers · Active · Intel · Reports · Prisoners
- **Logistics:** Fleet · Transport Planner · Routes · Shipments · Contractors
- **Family & Crew:** Organigram · Crew · Family · Contacts
- **Underworld:** Rankings · Connections Board · Gangs · Syndicates · Biker Clubs · Diplomacy · Reputation
- **Finances:** Monthly Overview · Dirty Cash · Laundering · Real Estate & Investments · Bribes & Law
- **Dossier:** Story Paths · Journal · The Ledger · Blood Rules
- **Codex:** Products · Buildings · Vehicles · Factions · People · How to Play
- **Menu:** save, export and import, settings, new game

**Map colour code [DECIDED]:** yellow farms, gold labs, blue transport, red for most buildings; a gold ring marks our own buildings.

**Bribe categories [DECIDED]:** Police, Federal, Judges, Prosecution, Military, Ports & docks, Airport, Border, Politics. Each contact has an unlock condition (data in `BRIBES` in the HTML).

Older screen notes:

- **Top bar:** crest, dirty and clean cash, the empire tier, heat, and the date (right).
- **Bottom left:** time controls. **Bottom right:** the Log feed (reports) with filters.
- **Main tabs:** Map · Operations (buildings, crews, lines) · Logistics · Family & Crew (organigram, trust) · Rivals (rankings, relations) · Finances (dirty, clean, laundering, bribes) · Dossier (story paths, ledger of favours) · Codex (products, buildings, factions, people).
- **Pop-ups:** a Godfather look, with a parchment card, a wax seal, typewriter reports and a candle flicker (light motion only).

---

## 16. Technical rules  [PROPOSED, adapted from the owner's other project]

- One self-contained HTML file in the repo root. Name `GOLDEN_GLOBE.html` [DECIDED 2026-11-30]. It works offline from `file://`, and the maps are embedded SVG.
- Saves: autosave to localStorage (try/catch) plus Export/Import JSON. Old saves must keep working as the file grows.
- **Seeded randomness** (`frac(seed)`) for everything reproducible: loot, reports, events, region generation.
- Numbers stay numbers; one money-formatting helper.
- Animate only transform and opacity; respect `prefers-reduced-motion`.
- English only.

---

## 16b. Projects — dirty money into legal returns  [DECIDED 2026-12-01, built in v12; numbers PROPOSED]

**As built (v12, after the owner's Vespara Planetary Projects):** projects are derived and seeded per place and birth month; 38 types in 6 groups (Housing, Trade & Money, Storage & Logistics, Life & Community, Leisure & Culture, Power & Works); 5 sizes — small $5–25M / 12–18 months, medium $25–150M / 2–3 years, large $150–800M / 3–5 years, huge $0.8–3B / 5–8 years, mega $3–12B / 8–10 years; growth levels 0–4 unlock sizes and types; five phases with rising position prices; 25% down and monthly calls; clean yield and a perk when open; audits on the dirty share; legal and political contacts with favours at 50+; founders' reward projects at each growth level. The first proposal below is kept for reference.

**Reputation (v12):** ⚖️ Legal and ☠ Underworld, each −100…+100, seven stages, built from rows (image, projects, contacts, fronts, clean money, standing, community projects vs. federal heat, heat, violence, audits, bad press, missed calls; and fear, respect, cred, honour, turf, lines, made men, friendly gangs, deals vs. hostile gangs, failed jobs, strikes, looking too legal). Weights [PROPOSED].

### The first proposal (kept)

The owner wants a way to spend illegal money on big legal projects that pay back clean money (the incentive to keep the empire growing). This builds on Project Serrano Vista (BUSINESS/INVESTMENTS) and the real-estate table (10 types × 5 wealth levels).

**How a project works**
1. Pick a project type and a size, then a place (an LA district, a hub city, a region abroad). Wealth, zoning and your ⭐ standing there change the price and the return.
2. Fund it with a mix of clean and dirty money. Dirty money is cheaper (it is your only use for it) but every dirty dollar raises 🦅 federal heat and the chance of an audit. A Front manager, Il Notaio and hackers lower that risk.
3. It is built in phases (permits → groundwork → construction → opening), each a few weeks to months. Each phase can trigger an event: a councilman wants a favour, a rival burns the site, a journalist digs, the union strikes. A–D choices, as in the story.
4. When it opens it pays **clean** money every month and gives a perk: laundering capacity, Image, standing, garage or storage space, recruits, or heat cover.
5. Projects can be sold later for a clean lump sum (a great late-game way to clean a fortune).

**Project catalogue (sizes: medium / large / huge)**
| Project | What it gives besides clean rent |
|---|---|
| 🏘️ Housing (townhouses → apartment blocks → a whole neighbourhood) | Safe-house slots in that district; standing; recruits from the residents |
| 🏢 Multiple apartment buildings | Steady rent; launders through "tenants"; hiding places for people on the run |
| 🛍️ Shopping (strip mall → mall → outlet city) | Big laundering capacity (cash businesses); Image |
| 🏙️ Mixed zoning (shops below, flats above; a full mixed-use quarter) | Rent + laundering + Image; lowers district heat (police see "redevelopment") |
| 🌳 Park areas and community centres | Standing and Image; Family Firewall friendly; lowers recruitment of rival gangs there |
| 📦 Self-storage box parks (small → large → regional) | Hidden stash space (extra kg storage outside the warehouses); laundering |
| 🅿️ Large parking structures | Garage space for fleets (cars and trucks); laundering through cash parking |
| 🏗️ Construction company (your own builder) | Every later project −15% cost and −20% build time; hides money as "materials" |
| 🚛 Logistics park near the port or LAX | Truck and container space; seizure risk −2% |
| 🏨 Hotel and casino resort (huge) | Highest Image; very high laundering; events (Activities) there cost less |
| ⛪ Church restoration / San Sepolcro | Honour; the crypt for blood oaths; nobody searches a church |
| 🏥 Clinic or rehab centre | Recruits from the halfway-house source with better loyalty; Image |
| 🍷 Vineyard / olive estate abroad | A legal export brand: shipments with that brand get −seizure risk |

**Incentives that make it fun**
- **Returns scale with the city's growth:** projects in districts you control and keep calm pay more (+10% per ⭐ standing tier). War in the district lowers rent.
- **Synergy bonuses:** housing + park + shopping in one district = "Virelli Quarter" (+25% on all three and a story event).
- **A city skyline that grows:** finished projects appear on the map as gold outlines; the empire title moves from "Corner Crew" to "Developer" to "Kingmaker".
- **Milestones on the ladder:** "Wash $10M through projects", "Own a whole neighbourhood", "Open the resort" become goals.
- **Risk you can see:** an audit meter per project (dirty share × federal heat). An audit can freeze a project's income for a month unless you pay a lawyer or a judge from the payroll.
- **Prices (first proposal):** medium $2–5M, 6–9 months, 6–9% a year; large $10–25M, 12–18 months, 8–11%; huge $50–150M, 24–36 months, 10–14% plus the perk.

## 17. Data conflicts to settle  [PROPOSED fix in brackets]

1. Crack street value: $30k/kg (Production Info, Financials) vs $55k/kg (CREWS) [use $30k].
2. Crew startup costs differ between PRODUCTION INFO and CREWS STREET AND BLOCK COVERAGE [use the CREWS table: it is the newer street model].
3. Gang tiers differ between the LA list and the US list (Latin Kings and MS-13 are T4 in LA but T5 nationally; Armenian Power T3 vs T4) [the LA list for city power, the US list for national presence].
4. Cartel tier tables: three versions [the CALIFORNIA (⛪) 15-tier asset ladder for counting, the CARTEL POWER TEMPLATE ⚡ values for strength].
5. Building names differ between files (Anatra Lago vs Laguna delle Anatre, Linea Bianca vs Bianco Line, Gallina vs Gallo, Capra Nera vs Nero) [use the Operation Structure names: they have the full descriptions].
6. Gold Rocks lab output: 24 kg (cooking crew) vs 72 kg (small lab) [72 kg: a small lab runs 3 crews].
7. Gang asset power is 22⚡ vs the label 20⚡ [22⚡].
8. Luis's age: 22 (Character Tables) vs 23 (finance tab) [22 at the start].

---

## 18. Build phases  [PROPOSED]

1. **Frame:** the HTML shell, Godfather theme, time controls, save/load, the LA map with 24 clickable districts and info panels, starting state.
2. **Street economy:** recruit, street lines, safe and trap houses, monthly cycle, dirty and clean money, renta, heat, bribes.
3. **Missions:** teams, scout, raid and hit, reports, power changes, rankings, follow-up missions, the opening LK chain.
4. **Story engine:** A/B/C/D pop-ups, story paths, family events, the ledger.
5. **California and the US:** state and city maps, the building catalogue with suitability, the cartel tiers, trucks.
6. **Logistics and world:** planes, ships and boats, the world map, origin countries, plantations, Queen's Night, AI syndicates.
7. **Late game:** politics, Serrano Vista, global tiers 10–15.

## 19. v25 — deals, people supply, crews, buildings, the atlas, the press  [DECIDED 2026-12-01, built in v25; numbers PROPOSED]
- **Deals (the Plug):** cost up front; fronted product; single deals paid by the end of next month; late = +10% a week and the weekly ladder WARNED → SHAMED → HURT → TAKEN → KILLED, repeating until paid (own people in the business only); CANCEL (relation −8); every failed drop says why; pickup crews by the car's seats and armament. Known gangs supply first and later buy from us (Underworld 150 + own product; new gangs at 300).
- **Relations:** strangers start cold (gangs −10…−30, cartels −20…−40); where we know people it starts warm (Adri's Italians 28, the Dominicans 22, F13 18, White Fence 10, 18th Street 6).
- **People:** every background 8 sentences (hand-written for the file people, pre-made for the recruit supply, built from details for the rest). A large pre-made recruit supply from our connections with a reminder under 40 left; paid recruits from gangs and cartels on the 1st; undocumented workers (Mexican first) with a 3% monthly immigration-raid risk.
- **Crews:** leader only; seats fill from the pool by fit and loyalty; a start house; no product → no crew; armament Plain / Low / Medium / Heavy / Very heavy ($0 / 2k / 8k / 25k / 60k; protection 15–90%; heat 0–0.2 a day).
- **Buildings:** assign by best fit; farm overseer (+10%) and local guards; lab purity from science (×0.8…1.3); the Lab Bench headhunt; Holdings as a CEO → companies → file drill-down.
- **Farm Atlas:** 22 places tied to cartels; front / partner (20% cut) / bribe / force; secured land −25% build cost, +10% harvest in that country.
- **Press:** 20 named reporters, bylines on every front page, investigate / feed / payroll / watch.
Details and every number: docs/SESSION_NOTES.md › Session 7.

## 20. v26 — compact tabs, the ten ideas, two trees, heat  [DECIDED 2026-12-02, built in v26; numbers PROPOSED]
- **Compact tabs:** 39 sub-tabs; each merged page shows brass section tiles (live number, red pulse) and the sub-tab buttons a red badge. The full map is in docs/TABS_GUIDE.md.
- **New pages:** Board, Conquest (20 cities × 5 steps), Wall (drag to assign), Cards (flip), Dinner (four plates + a first-Sunday tile), World Routes (20 corridors, −1% seizure each, max −10%); the product pipeline on top of Operations; the ticker in the tab bar.
- **Trees:** La Cattedrale (Pope → Underboss ⇄ Consigliere → divisions → posts; capos; Bone 17; made men and soldiers) and the family, on old paper with portrait frames.
- **Heat:** resting heat — projects 55–62, other poor districts ≤ 45, the rest ≤ 35. Police cars patrol districts at 60+ (two from 80); helicopters removed (supersedes 13.2c).
- **Recruits:** 716 pre-made; ≥ 3 undocumented workers in the pool every month.
Details: docs/SESSION_NOTES.md › Session 8.

## 21. v32 — people  [DECIDED 2026-12-02, built in v32; numbers PROPOSED]

- **Skills:** 13 skills 1–10 for every person (Charisma, Negotiation, Intimidation, Strength, Melee, Shooting, Sneaking, Lockpicking, Explosives, Driving, Hacking, Chemistry, Medicine). Base stats map onto them (combat → strength, melee, shooting, intimidation; stealth → sneaking, lockpicking; driving; talk → charisma, negotiation); chemistry from lab science; the role, job and background add what fits; randoms 2–4. Later versions (v33 activities, v34 framing and blackmail) read `sk32(n)`.
- **People:** the dossier's 21 contacts and 12 family members (households and icons), with eight-sentence backgrounds.
- **Contact card:** talk, dinner, favour, talk them into the business (Luis's charisma).
- **Storylines:** goal / want / need / beef for the family's adults and the inner circle; the goal reads the real game; help once a month; chapters.
- **Who We Know:** place → organisation → rank; ??? for the unmet.
- **Popups stack:** a name inside a popup opens on top; Close returns to the previous one.

## 22. v33 — social life  [DECIDED 2026-12-03, built in v33; numbers PROPOSED]

- **Activities:** six price levels as folds with a count; 60 new nights out plus the 102 old events; solo / random company / chosen guests / party (open parties bring strangers); rewards grow with the level (Legal or Underworld name, or names, cooler streets, cash, standing, family trust), capped at 40 name points a month per side.
- **Friends:** shared nights make a neutral friend easier to talk into the business.
- **The dinner:** a monthly popup with rumours and small talk (expansion, contacts, Italy, the Italian cartels, the street), a useful slip now and then, and the family's to-do list. Backlog: `docs/DINNER_TODO.md`.
- **Sunday Mass:** a small non-pausing card every Sunday; Luis can go too.

## 23. v34 — the powers  [DECIDED 2026-12-03, built in v34; numbers PROPOSED]

- **Organisation files:** every gang, syndicate, club and La Eme; allies, enemies, protection as chips; hierarchy rungs with how many and where; branches by district and hub city; buttons wired to meet, tribute, map, war, trade, The Plug, biker talks and routes, asking around.
- **La Eme's renta:** a monthly tax line; refusing it starts a war (a weekly green light) until the arrears are paid; a cut to 10% can be bought.
- **Officials:** 13 agencies as rank ladders on the payroll's price and effects; approach, blackmail, frame; every seat is filled again from below or from another state.

## 24. v35 — business  [DECIDED 2026-12-03, built in v35; numbers PROPOSED]

- **Catalogue:** the first Operations tab; types as folds of boxes; the buy window sets up place, crew, leader, security, link and shows missing transport.
- **Holdings:** five holdings (80 / 10 / 10), the trust document with the dossier's clauses and signatures (📜), a Head of Board and a manager per branch (a branch opens only with a Head), 10 / 5 / 85 profit split, succession through the board.
- **Board Feast:** monthly, a week before the family dinner: profits per holding and per branch, appointments sworn in, trust and Legal name.
- **Leaders and security** on HQs, warehouses, labs and plantations; farms link to labs and warehouses.

## 25. v36 — money and trade  [DECIDED 2026-12-03, built in v36; numbers PROPOSED]

- **Accounts:** La Cattedrale offshore (dirty), the Holdings (clean), Luis (own). Transfers Holdings ⇄ Luis, Holdings → offshore; offshore → Holdings only by laundering; Luis's monthly draw.
- **Books:** every month per account (income by kind, costs by kind, washing, transfers, "across accounts" for the rest); the monthly ledger popup on the 1st; Finances › Overview › The Books with pies, tables and the history.
- **Deal Book:** self-filling offers (max 30, high → low, 90 days), the dossier's deal sheet, haggling, standing monthly orders that renew themselves, misses and cancelling.
- **Distribution and Drug Prices** in Operations › Street: USA → state → city → district with totals and TBA; tiers, price gaps between cities, the profit matrix, the Crew Progression Tracker and the summary snapshot.

## 26. v39b — the building file  [DECIDED 2026-12-03, built in v39b]

- **One popup per owned building** (the owner's sketch): header with the type's animated icon, name, grade stars and level; five stat buttons (Monthly, Value, Level, Crew, Space), each opening a small + / − popup; the ID card left (type, business, district / city, bought, power, head, an open case, description); rows of boxes right, each with ➕; the inventory at the bottom (product, stock, out, left), refreshed once a week.
- **Per type:** trap house (red, flickering bulb): Upgrades · Crews · Bagging rooms · Street · Garage. Safe house (navy, a safe dial): Upgrades · Guests · Hidden (drawer compartments) · Street · Garage. Warehouse (olive with hazard stripes, a truck rolling in): Upgrades · Crew · Loading bays (pallet bar) · Links. Lab (green, bubbles): Upgrades · Chemists · Production (batch rings) · Garage. Farm (brown, swaying crops): Upgrades · Pickers · Fields (plots) · Garage. Fronts, HQs and the rest: Upgrades · Crew · Garage.
- **Rules:** ⬆ and every ➕ open the existing windows; Close brings the file back. "📜 Full file" opens the old file. Movement uses only transform / opacity and stops under reduced motion.

## 27. v40 — the profile  [DECIDED 2026-12-03, built in v40; numbers PROPOSED]

- **Layout (sketch 2):** picture (★ level top left, ADD PICTURE top right, street rep and loyalty badges at the bottom); name and title on top; skills with "best used as" and four boost slots; twelve social actions; three boxes Holding · Bone 17 · La Cattedrale with positions and actions; the background along the bottom.
- **Levels:** start at 2, up to 5; XP 150 / 400 / 900 from seats, best earners, missions, tasks, training; each level above 2 adds +1 to the three best skills and opens a boost slot (slots = level − 1).
- **Social actions:** three sets of twelve (our own people, legal people, other gangs' people) and a family set for children; green possible, red not ready or unwilling (why + what makes them willing), grey impossible.
- **Every skill is used:** mission risk, heist roles, street sales, cash runs, laundering, labs, haggling.
- **Tasks and promotions:** every position can bring a task on the 1st (accept, pay, days, success by skill); people six months in a seat or the best earner of a district ask to move up (YES / LATER / NO); ignored asks cost loyalty. Family & Crew › The Organisation › Asks & Tasks.

## 28. v41 — law & politics  [DECIDED 2026-12-03, built in v41; numbers PROPOSED]

- **Who can be bought:** every official takes envelopes or not, and has secrets or not (four kinds: both, envelopes only, secrets only, untouchable). Unknown until you approach or dig; known per seat holder.
- **Material:** findings from searches plus the ledger (six months of envelopes = one point, at most four). Blackmail needs material, not loyalty; every point lowers the bribe price 5% (at most 40%); findings stack. A failed blackmail burns the material.
- **Blackmail (four choices):** a quiet word (half price), the envelope (a quarter), resign or else (the seat is filled again), the inside man (free; the cases in their area lose ground every month; 6% a month it comes out). **Frame (four ways):** product in the car, a paper trail (a forger), a staged scandal (resign), a sting by our own cops (prison).
- **Professionals:** 70 in ten kinds (detective, photographer, hacker, forensic accountant, wiretap technician, ex-cop, journalist, records insider, the charmer, forger) from all over the world; 1–5 ★, day rate, loyalty (a disloyal one talks in a bar), heat pull (unknown until used), success %. **Ten searches** with days, price and a quality colour: grey nothing, green small, blue good, purple strong, gold jackpot.
- **The Bribe Ledger:** fills itself on the first month and every 1st; per person, per month and every envelope.
- **Bribes & Law:** place filters that turn red TBA where nothing is below; agencies as blocks ranked high → low; local heat ×0.6; federal heat 0 / 0.5 / 1% on ranks 1–3.
- **Prosecutors:** a seeded family (spouse, children, a parent — derived, never stored). A word about the family (free work for 120 days, cases −15) or take an adult relative (free while held, up to 60 days, cases −25, federal heat each day). Children are named only and never touched (Family Firewall).
- **Fix:** the Plug's "sting at a drop" cases were filed with their words swapped and froze; new ones file correctly and old saves are repaired.

## 28b. v41b — twelve ways to frame, professionals you meet, a family for everyone  [DECIDED 2026-12-03, built in v41b; numbers PROPOSED]

- **Frame — twelve ways:** product in the car, a paper trail (forger), a staged scandal, a sting by our own cops, the escort at the Biltmore (charmer; politicians +15, law +5), the secret affair (photographer or detective; politicians +12), money they never asked for (forensic accountant), a gun with a history (Underworld name 150; law +8), the drunk-driving stop (a law officer on the payroll nearby; law +10), the tax audit (accountant or forger), a leak to the press (journalist; material counts double), a false witness (−10). Each names its need, its %, its cost and its result (prison or a resignation). A professional adds 2% per ★ and seven days of their rate. The escort and the affair are implied only (no explicit content).
- **Professionals — 100 (30 more):** you start knowing one small name per kind; the rest you meet: at your nights (50%), the Sunday dinner (20%), Mass (15%), the Board Feast (30%, legal kinds), after a job that went well (10%, street kinds) and as word gets around on the 1st (35%). The best ★ you can meet = 1 + Legal name ÷ 120 (accountants, journalists, records insiders, photographers) or Underworld name ÷ 120 (the others), at most 5. The page shows who is still out there by ★. Lawyers follow the same rule in v42.
- **A family for everyone:** every person outside our own family tree (officials, gang people, contacts, professionals, recruits) has a family derived from the seed (never stored): spouse, children, a parent, a sibling — each with age, job, **city and country**. Hidden until found: a detective, ex-cop, journalist, records insider or hacker you know (7–14 days, $2,000 + their rate × days, their success % + 10) or one of our own (14 days, $3,000, 25 + 6 × best of sneaking, hacking, charisma). Adults only: 😠 a threat through them ($5,000; officials work for nothing 120 days and cases −15; others are far easier to convince for 120 days), 🚐 take them ($15,000 × rank; up to 60 days, federal heat each day; ✋ let go), 🗡️ kill them ($10,000 × rank; a murder case; officials break or go to the FBI; gangs want blood). 💍 marrying them in comes with v44. Children are named only and never touched (Family Firewall). The prosecutors' threat and abduct wait for the family to be found.

## 29. v42 — cases & court  [DECIDED 2026-12-03, built in v42; numbers PROPOSED]

- **Material you hold (owner, mid-v42):** every finding is an item with a kind — 💋 affairs & escorts, 💵 money trail, 🎲 vice, 🔪 old crimes, 📋 misconduct, 👪 family secrets — and a weight. In every move against a person (blackmail, frame, a threat through the family, bribing or scaring a witness) you click the items to use and stack them; one that fits the move counts ×1.5, others ×0.5. Whatever you use is used up, win or lose (the ledger too: its months start again). Nothing picked = no blackmail. Officials keep the v41 searches; anyone else: 🔎 dig for dirt in their profile (a professional you know — their kind decides what they find — or one of ours). A found family is a 👪 item. The profile shows what you hold.
- **How a case is built:** 46 sources (neighbours' complaints, an undercover buy, a trash pull, a K-9 sniff, a port scan, a power-bill spike, an aerial survey, a pole camera, a wiretap, a bank's report, structuring, an IRS audit, a casino report, an accountant who talks, shell filings, gunshot sensors, CCTV, cell towers, ballistics, a dye pack, a getaway plate, a pawn shop, a rival's tip, a crew member with a grudge, a task-force sweep …), each with the way to cut it (a person, paper, physical evidence, a device). Sources tie a case to a building of the right type; every month your buildings and their heat can start a case by themselves.
- **Most cases come from what happened, not from a building** (owner, 2026-12-03): the event picks the source — a corner crew picked up (the arrested man sits in the file as a possible rat), a body found, a disappearance or kidnapping (a missing-person report: 40% even when the kidnap went well [PROPOSED]), threats and attacks on a family (an assault report), a drive-by (gunshot sensors), a shootout or someone who saw it (a witness at the scene), a fire (an arson investigator: 50% even when it went well [PROPOSED]), a cash van stopped, crew talking to a detective, a man who flipped in prison, a fence, unusual share trading (an SEC alert). Six of the 46 sources (corner, missing, assault, arson, cash van, SEC) only ever follow an event; the other 40 can also start a case on their own. A case is tied to a building only when its source naturally belongs to one (a K-9 sniff at a warehouse, neighbours of a trap house). There is no beat-up action yet; when one comes it opens an assault report.
- **Suspects:** several per case (who was on the job, the crews at the tied building, Luis from the grand jury). Links: witnesses and rats, evidence, the investigators — known only once found (a lawyer digs, someone inside, 🔎 find the links). Cut a link (bribe / scare, lose evidence through a cop on the payroll, a motion) or frame someone into the spot: a known rival nearby (40% + Fear ÷ 4 − 5 × step) or a man who confesses (75% − 5 × step).
- **Lawyers:** 200 (1–5 ★, six specialities, firm, city, win %, retainer $1,500 × ★^1.8, bonus 3 × retainer, 60% with a connection to a judge or prosecutor). Three small ones at the start; the rest met like the professionals (best ★ = 1 + Legal ÷ 120, or Underworld ÷ 240). On a case: −(0.04 + 0.03 × ★)/day (×1.5 in their speciality), digs links (2% × ★ a day); motions: suppress (20 + 8 × ★ %, +15 if their connection is yours), delay 30 days, pick the jury (grand jury on), plea deal ($40,000 × (step + 1)²). A win pays the bonus.
- **Court:** at RICO the evidence (open evidence + willing witnesses) must reach 30 + 10 × step, or the case is dismissed; a picked jury can hang (8% × ★).
- **Only proven buildings:** frozen (no income) while a case they are proven in (known evidence ≥ 8) is at the grand jury or above; seized when a court convicts; bought back at the auction for 60% of the price.
- **Raids:** a case at the detective step or higher tied to a building can bring a raid (0.4% a day × step). Law officers on the payroll in the district or city warn you: a popup with the covers for that type (50: trap 9, safe 8, warehouse 9, lab 8, HQ & fronts 8, farm 8), three at most, each with its days and cost; product and cash kept, arrests and evidence cut combine; 60% evidence cut = nothing found (the case −10).
- **Wiretaps:** from the task force, drug / money cases can tap your building type, the holdings' lines or a suspect (+0.12/day, a recording every 20 days). A wiretap technician you know or a federal man on the payroll tells you; a sweep pulls them; anti-bug upgrades per building type (burner phones, a white-noise room, a sweep crew) make taps rarer and weaker and sweep by themselves.
- **Rats:** how close (one of ours 🔴 / a partner's man 🟠 / a contact of a contact 🟡) and who told them; grill the one of ours at the end (plugs the leak, the rat's weight halves). Trade partners' men can start talking (4% a month each).
- **Merge %:** 5 + 20 per shared suspect + 10 same district + 10 same kind − 4 per person inside (bribed, turned, scared; a lead on the payroll counts 2), at most 80; rolled monthly at half. People inside tell you what links them.
- **The board, the map, the Books:** the evidence board (corkboard, red string for the links you know), 📁 seals on the LA map per district with open files, legal costs as ⚖️ Law & lawyers in The Books.

## 30. v49 — the person page  [DECIDED 2026-12-03, built in v49]

- One page per person on parchment (owner's sketch): picture (add, download, background; a click = every social action), name (social actions), title (the seat's page), ◀ ▶, spouse, skills with the traits column, Family / Relations, and seven buttons whose panels lay over the page (✕ / Esc close only the panel). The v40 card stays one click away.
- **Traits:** round SVG icons (red bad, green good, green with gold maxed), a three-sentence hover text each; good traits make one boost a skill point easier, bad traits rule one boost out (`TB49`); the opinions are v44's. [DECIDED]

## 31. v50 — made men, promotions, ambition  [DECIDED 2026-12-03, built in v50; numbers PROPOSED]

- **Ladders:** Bone 17 Runner → Soldier → Hustler → Lieutenant → Set Commander → City Crown; La Cattedrale Associate → Made man → Capo → High Command; Holdings Staff → Manager → Head of Board → Co-founder. The rung comes from the seats; Soldier and Staff are stored. Needs: Soldier loyalty 50; Hustler ★2; Lieutenant ★3 + loyalty 55; Set Commander ★4 + 65; City Crown ★5 + 75; Made man the blood oath; Capo ★3; High Command ★4 + 70; Manager and up negotiation or charisma 4. [PROPOSED]
- **Loyalty per organisation** = their loyalty + promotions (+8) − passed over (−4, the ambitious only) ± promises + 3 a rung (+8 for a made man in La Cattedrale). **Name per organisation** (0–100) from the Underworld name, crews, seats and made men. Bone 17's name ÷ 10 adds to talking people in; an average under 40 leaks (heat +2 on the 1st). [PROPOSED]
- **Ambition** 0–5 from the seed and the traits (Natural leader, Greedy, Vain up; Lazy, Loyal down). Ambitious contacts (3+) come forward on the 1st (more as La Cattedrale's name grows, up to 3 open), with a gift, asking for a rung within 180 days: kept +10 loyalty; broken −20, Bone 17's name −3, he walks below 35. [PROPOSED]

## 32. v51 — the bloodline and outcome popups  [DECIDED 2026-12-04, built in v51; numbers PROPOSED]

- **Marriage:** the forbidden line is ancestors either way, a shared parent (half-siblings too) and Nonna's sister (`close51`); cousins, uncles / aunts and nieces / nephews may marry; adults only, implied. A wedding inside the line: Respect +1.
- **Outcome popups:** blackmail, frame and an accepted bribe write six sentences — the opening (per way or per seat category), the reaction (ok / no; for a bribe low or high rank), the turn (per way), the result (half · quarter · mole · resign · prison · fail · bribe), the findings line (per kind: sex, money, vice, crime, work, family, quoting the finding) and the close. Without material the lines are random. Stamp, the findings used as chips, the effects; through `stack32`, Close goes back to the popup underneath.

## 33. v52 — the estate market  [DECIDED 2026-12-04, built in v52; numbers PROPOSED]

- **Market:** 36 listings from the owner's 43 rows, random places (LA 40%, the fifty v43b places), the tier from the place's wealth (±1), the price inside the total range, 1–3 months on the market; turnkey only. Filters Where / Wealth / Type, summary cards, four featured cards, a sortable table.
- **Each listing (derived, never stored):** features (200), rooms with descriptions, areas inside / outside, beds / baths / units, staff and a head of staff, an 8-sentence description from the visitation templates (Low, Mid, High & Luxury, Ultra), textures, neighbours, terms.
- **Owning:** BUY (clean first; cash = heat, money case from $250,000), Keep (wages + 0.12% a month) or Rent out (rent on the 1st), SELL 90% (upgrades add nothing), ✎ a picture per estate, PLAN A STAY for an estate abroad (v43b), 📍 on the map for LA.
- **30 criminal upgrades:** price share 0.8–4% (minimum), days, minimum tier, some only on a beach house / ranch / villa; effects heat, risks, seizure, loyalty, trust, Fear / Respect once, a cell (The Circle); totals capped; let estates give nothing.
- **Home:** only an LA estate, kept; the tier sets the old home level (perks, events, `homeLock`); BACK TO FLORENCE; old saves: the old home becomes an LA estate (Koreatown apartment, Culver City house, Beverly Hills villa, Palos Verdes villa).

## 34. v53 — the map zooms through its levels, the world panel, the number card, the family tree  [DECIDED 2026-12-04, built in v53; numbers PROPOSED]

- **Zoom:** the wheel zooms the world SVG; past `V53.drill` (×2.5) over a target of the level (`T53`) the next level opens and animates in from the place's box; zooming out below ×1 climbs to the parent (`UP53`) and animates out from the child's box. LA: the old LA zoom runs as before; at full size a wheel-out goes to California. Locked places: the wax seal (`#seal53`) with the lock text, a small bounce, no drill. The ladder `#lad53` (World · Continent · Country · State · City · District) shows where you are.
- **The world panel:** the oval sits 22 px below the crests; closed on first load; folds `fold53` (Reputation, Favourites, Continents, Filters) with counts on the closed headers, remembered per level and fold in `G.ui.fo53`.
- **The number card (golden rule):** `[data-r53]` on any reputation total opens `#hc53` on hover (earned, this month, top 5, 12 months, next stage, the three fastest ways) and `full53` on click. The ledger `G.v53.rl` names where every change came from (`RL53` by function on the call stack; unknown = "📌 Other events").
- **The family tree:** `.ry45b.fy53` with the tree crest; − ＋ ⤢ FIT 1:1, drag to pan; zoom kept in `G.ui.fz53`.

## 35. v53b — the spouse picker, proposals, the twelve social actions  [DECIDED 2026-12-04, built in v53b; numbers PROPOSED]

- **Who fits** (`spPop53(n,"best")`): single people of the other gender who can marry n now (`canWed44`), from the family outward; fit = 50 + 2 × liking − 3 per year past 6 between them; up to 30 shown. **Look for a spouse** (`"all"`): every single adult of the other gender we know (150 a page, show more); the ones who cannot yet are red with why (`why53`). Filters: where from, age band, likes them, no bad traits, search; sortable columns.
- **Propose:** from the picker or the person's page (`S40.propose53`, on behalf of `PR53.for`, default Luis). Chance `chance53` [PROPOSED]; yes → courting (`ACT44.court`) and the wedding day (`partnerPop44`); no → opinion −8, 30 days (`G.v53b.pr`).
- **Social actions** (`SOC53`): good — bottle $300 +4/+2 (14 d), name-day +3/+1 (90 d), advice +5/+2 (30 d), praise (ours) +3/+4 (30 d), opera $2,500 +8/+4 (45 d), clear a debt $5,000 +5/+7 (90 d), candle +6/+3 (180 d); bad — humiliate −10/−6 Fear +1 Underworld +3 (30 d), dock pay (crew) −5/−4 +$1,000 (30 d), slap (ours, gang) −8/−3 Fear +1 (14 d), freeze −6/−4 Respect +1 (30 d), call a rat (crew) −12/−8 Fear +2, the rest of the crew +1 (90 d). (opinion of Luis / loyalty.) Contacts need a meeting first; family outside the business and children never get the bad ones.

## 36. v54 — the rail's hover menus, drag to pan  [DECIDED 2026-12-04, built in v54]

- **Hover menus:** `#fly54` beside each `#tabs` icon: the major sub-tabs from `SUBS` only (owner, revised: no sections), the current one bordeaux. Click → `go54` (sets the sub-tab, then `showTab`). The ＋ − ⌂ zoom buttons `#zoomctl` are hidden. The Map icon lists the six map levels (`ladGo53`); the on-map ladder `#lad53` is hidden in the main window (the map window keeps it). The menu stays open while the mouse travels to it (220 ms grace), closes on a click, Esc or resize.
- **Drag to pan:** `drag54` on `#map2` (world, continent, country, state, province) when zoomed past ×1: pointer drag moves the viewBox inside the level's base box; the following click is swallowed so a drag never opens a country.

### v65 Family & Crew (Session 26)
Five sub-tabs: Family · Organisation (La Cattedrale / Bone 17 pills) · People (one roster: KIND, VIEW cards / faces / table, search, 60 cards at a time [PROPOSED], the ＋ next-step box) · Recruiting · Social life (Calendar 60 days ahead [PROPOSED], Activities, Trips, Voyages). A card's bar is loyalty (our people), trust (contacts) or the opinion of Luis (everyone else). Red tiles and badges only for what needs the player. Details: SESSION_NOTES › Session 26.
v65b: the family dinner every second month (first Sunday), the Board Feast once a quarter (last Sunday of the quarter), the family's asks due after 65 days [PROPOSED].

### v66 Underworld (Session 26)
Four sub-tabs: Streets (one district at a time) · Who's Who (one roster) · Relations · The Plug; Officials in Finances › Bribes & Law. The LA map: the district card (hover after 180 ms [PROPOSED]; click pins; OFFICIALS · RISK · STREETS) and the ⚖️ Officials layer (a badge per district; the card lists up to 8 officials [PROPOSED]). The Recruit Well is the ＋ box at the end of the recruit pool. Details: SESSION_NOTES › Session 26.

### v67 Finances (Session 27)
- **Sub-tabs:** The Books · Loans & Stocks · Law · Cases. The Books holds the three accounts, the Budget, the Monthly Overview, Laundering and Dirty Cash; LAUNDER sits on the Cattedrale box. Law holds everything that keeps the law away, the Officials and the Press Room included.
- **Nine tabs:** Map · Operations · Missions · Logistics · Family & Crew · Underworld · Finances · Codex · Menu. Reputation is not a tab: it is two numbers in the top bar with a card and a breakdown.
- **Number cards (golden rule 10):** Dirty, Clean, Legal, Underworld, Heat and People each show a card on hover (the number, the month, the top five lines that make it, a twelve-month line where it applies) and a full breakdown on a click (four boxes, the lists, links to the pages).
- **Heat in the top bar** = the hottest place we work in, with its level (CALM · QUIET · WATCHED · HOT from `V64`). **People** = La Cattedrale's crew + Bone 17's corners; affiliates, family, officials and posted staff are listed beside the number, not in it.

### v68 The Don's decision and small rewards (Session 27)
- **One choice a month.** The 12th; a single popup in the v62 frame: the month as kicker, the question as title, a short paragraph, then two to four answer cards side by side (letter, title, one line, THE PRICE as chips, CHOOSE). An answer that cannot be paid is closed and says why. After the choice the card is stamped DECIDED and the others fade.
- **Fitting:** six questions need a fact to be true the day they are drawn (heat ≥ watched, dirty money four times the clean, an open Council request, a rival with 30%+ of our hottest district, an open case, crew loyalty below 55); the rest are neighbourhood life (the feast, the widow, the church roof, a wedding, a reporter, the tax office…). Tone: The Godfather — duty, face, favours.
- **Prices [PROPOSED]:** small ≈ 1% and big ≈ 4% of the money held, fixed when drawn. Effects stay small so a decision colours the month without deciding the game.
- **Small rewards:** counting money, a red double-ruled stamp, a gold flash — each under 1.5 s, transform and opacity only, never in the way of a click.

### v69 The look pass, round 2 (Session 28)
- **One frame.** Dark panel, thin gold border, four gold corner marks, a bordeaux title bar, a foot bar with the buttons right, one ✕ top right. Old popups get it through the adapter; new popups are written with `pop62`. Story popups are the one exception (poster art, A–D).
- **Empty pages.** The page's own sentence stays; below it a dashed gold box: a title, one line, one green button.
- **Operations.** Business · Estate · Farms & Labs · The Flow · Stock.

### v70 Balance and the first hour (Session 28)
- **The first hour:** day 1 Luis holds about $1,000; the Path's first two steps are free and pay $10,000 each, enough to rent a safe house ($2,800 down) before the pizzerias' first payday (about $170,000 on the 1st). Every step says HOW.
- **Supply is the early bottleneck:** a crew sells only what is in the stash. The Plug's tastes start it; the corner order keeps it going; the ordinary Deal Book offers are for later.
- **Books:** what is not sold is not booked.

### v71 One page, one view (Session 29)
- **The rule:** information never needs scrolling. Tabs for blocks, pages for lists, a smaller drawing for diagrams. New features must fit one view and must not add text: the player sees what to do without reading.
- **The pager:** ◀ 2 / 7 ▶ and "8–14 of 46" in typewriter type above the list; a fold's pager sits in its header. The wheel turns pages.
- **Find anything:** a dark bar with a gold rule in the upper third of the screen; ten results, each an icon, the name, where it lives, and a small gold kind chip.

### v72 The deal sheet, rank meters, eye-catchers (Session 29)
- **Deal sheet:** 640 px, gold corners; icon, typewriter kicker (BUY / RENT / HIRE / PAYROLL / STANDING ORDER), title, where; the price lines and YOU PAY NOW in big type; three tiles; "You hold X → Y"; Not now + the gold button with the price.
- **Rank meter:** label in typewriter caps, "#2 of 9", one bar in the gang's colour (share of the biggest) with an ivory tick at the middle one, the value under it.
- **Eye-catchers:** our own language — red wax with LV, ink, smoke, candle, typewriter. Short, never in the way of a click, off with reduced motion.

### v73 The Budget side by side, the product chain (Session 29)
- **Two columns:** EARNINGS (green total) | COSTS (red total); each row = icon, name, chip, amount, a thin bar in the pillar's colour (share of the column's biggest). A fold shows up to six book lines.
- **This month:** one bar in three colours — red spent, amber still to pay, green free — with an OK / LOW chip.
- **Chain:** five plates in a row joined by gold arrows, a roman numeral in a gold disc, the count on the right; the stage you are on is bordeaux.

### v74 Cargo and the meeting rooms (Session 30)
- **Cargo:** five columns with a gold small-caps head; a box = icon, name, place, kilos, a left edge in the product's colour; lines are curves in the product's colour, thicker with more kilos, a dot runs along each; labels are small dark pills on the line. Dashed = the default route to the LA stash. Hover dims everything but the box's own lines.
- **Rooms:** three panels. The list rows carry emoji, name, tier ⚡ and a thin hostile-to-warm bar with a marker. The table is a long wooden oval with a candle in the middle, their seats above, ours below; a seat is a round portrait, a name and a rank. Unknown names are dashed.

### v75 Portraits, person page, folds (Session 30)
- **Portraits:** cartoon busts in a candle-lit room, dark outlines, flat colours with one shadow side: head shape, skin, hair style and colour, brows, mood, beard, scars with stitches, glasses, hats, a cigarette, clothes by job. Seeded by the name, so a person always looks the same.
- **Person page:** the header is plain type on the dark ground (name 32 px ivory, title gold). Bottom row: the wide family box, Story and Family Tree, then five buttons under each other.
- **Folds:** a small round gold-rimmed button on the line between two ladders; bordeaux with ＋n when folded.

### v76 Portraits in detail, backgrounds, links (Session 31)
- **Portrait:** one SVG (100 × 120), flat cartoon with light from the candle on the right: a warm edge on the face and shoulder, cheeks, jaw shadow, lids, a light in the eye, age lines from 40 / 48 / 60. The room and the clothes tell the job. Scars follow golden rule 17.
- **Background:** exactly six sentences, in a popup with the portrait and four chips at most (job, origin, did time, scarred). Links: gold = person, rose = organisation, green with 📍 = place.
- **Council:** an oval table, twelve arched chairs; the Pope's chair on top with a bordeaux ring; an empty chair is a dashed arch with a candle and leads to the Organigram.
- **Job card:** risk ring left (green below 35%, amber below 60%, red above), name, the facts as small-caps pairs, the button right; the left edge takes the ring's colour.
- **Map labels:** kilos a month in cream with a dark outline at the middle of a supply line.

### v77 The calm page (Session 32)
- **The toolbar:** one line under a page's tabs, espresso with a gold hairline. Left 📊 NUMBERS with the count; it drops a panel of the page's number cards over the page (gold frame, ✕, Esc, a click outside). Then the filters as drop-downs with a small-caps label, then the search box. A row of chips stays only where several can be lit at once.
- **The Path card:** between the Needs-you row and the info bar, 520 px at most; ✕ in its corner folds it to a round 54 px seal with 🎯; with too little room it is the seal by itself.
- **Recruit:** left a 440 px column of source tiles two wide (icon, name, the number waiting; the lit one gold; a locked one dimmed with 🔒), the Recruit Well box under it; right the candidates as 96 px cards in as many columns as fit, HIRE on each, the pager top right.
- **Sunday Mass:** a strip in the bottom line, left of the ticker; it never lies over a page.

### v78 Rewards you collect, one view without page numbers (Session 32)
- **The top row:** left the Needs-you cards and the green ＋ with its number; right, directly left of DIRTY, the **Path card in gold** (gold frame and a warm gold ground, as high as the money bar); left of it the small **🎯 MISSIONS** tab with a round number — dark and quiet at 0, green with a slow pulse when a reward waits.
- **Reward buttons:** one green button everywhere, "🎁 REWARD"; what is finished reads "✔ Completed" in green; what is still to do carries the gold "GO →".
- **Master Plans:** the plan chips, then one row of step tiles (the number in a circle, ✔ green when done, 🎁 when a reward waits, the gold one is the step you are on; a thin bar and "3 / 8" under the name); below it the open step: title left, the step's reward in a gold-framed box right, then its lines in columns — icon, what, have / need, the small reward, the button.
- **Chapters:** a short explanation on top, then six cards three by two: roman number, name, "2 / 4" or SEALED, a bar, every page on its own line with what it waits for and a small bar, and the reward line at the foot.
- **Name boxes instead of pages:** when a list is too long for the view, its names stand as a grid of small dark boxes with a gold hairline above the list; the ones on show are lit; a click shows that one. No ◀ ▶, no "1 / 2".
- **Family tree:** the whole tree inside its parchment, no scrollbars.

### v79 The Circle on the rail, Missions page by page, the Hall of Fame by house (Session 32)
- **The rail:** ten round icons — Map, Missions, The Circle (🕯️), Operations, Logistics, Family & Crew, Underworld, Finances, Codex, Menu. Hovering the Map icon shows nothing; a click on it while the map is open shows the level ladder.
- **The Circle:** the same page frame under the heading THE CIRCLE with three sub-tabs. The Council keeps its oval table with the twelve chairs; Cells keeps its three chips (who we hold · places · the log).
- **The Path and Chapters share one layout:** a road of round seals joined by a line (✔ green when done, the lit one is yours, the clicked one has a gold ring), under it one dark card with the chapter's coloured edge — kicker line, name, then one row per step or page: icon, name, a thin bar, what it waits for, and the button or state on the right (GO →, 🎁 REWARD, ✔ Completed · ▶ NEXT, ✔ Read, waits). Last the HOW box.
- **Conquest popup:** the city's banner and kicker, the five steps as rows with ✔ or the open one lit, its story line, 🗺️ ON THE MAP.
- **Jobs › Board:** one line of two buttons (🔎 INTEL with its count, 📋 REPORTS with its count), then two columns: targets as risk-ring cards on the left, what is under way on the right.
- **Hall of Fame:** a row of five tabs with "earned / all" and a red number when a reward waits; plaques as small dark tiles ten to a row — icon, name, the earner's name (a link), the date or a thin progress bar with "3 / 8"; a tile with a reward waiting is gold and says 🎁 COLLECT. A click opens the plaque's sheet: bronze, silver or gold in the kicker, what it asks, progress or who earned it, the reward lines.
- **Open Projects:** the toolbar line (📊 NUMBERS, PLACE as three drop-downs, SHOW, GROUP, SIZE, My stakes · Contacts · Log), then two columns: the project card on the left (about a quarter of the width), the grid of small boxes on the right — a coloured left edge by group, the kind's icon, the name on two lines at most, size and phase, share price and income a month; the chosen box is lit; BACK / "1 – 35 of 82" / NEXT at the foot on the right.
- **Holdings:** each co-founder is one line: the small portrait, the name, the share.

### v80 Logistics: the Fleet Shop, Cargo Runs, heat in fires, the Routes boxes (Session 33)
- **Fires:** heat is five small flames in a row — the lit ones in colour, the rest dimmed (`.fi80`); hovering gives the sum line by line. No ★ for heat anywhere.
- **Fleet Shop:** the toolbar line (📊 NUMBERS, the seven type tabs as chips, 📦 Your vehicles → Cargo Runs), then one table: Vehicle · Heat · Price · Upkeep a month · Cargo · Hidden · Seats · Speed · Range · BUY.
- **Cargo Runs:** the toolbar line, a row of eight tiles (the seven jobs and 🏍️ Biker routes; an empty one is dimmed), the open group's vehicle cards with ➕ Buy for this job last, then 🛣️ On the road to the other cities as small cards (🚚 or 🏍️, load, city, arrival, the chance to be stopped).
- **Contractors:** two tables. The clubs: Power as the tier, Routes "2 / 5", Carries "130 kg a run", Cut "5% of the cargo", Heat in fires, Pulled over as a range (green ≤ 3%, red ≥ 8%), the button. The roads: the states as small chips with their two letters, gold with 👤 n where you have people on the payroll.
- **The road picker:** a popup with a grid of city cards — the city, distance and days, the state chips, two numbers side by side (🏍️ the club, 🚚 the trucks) and SIGN.
- **Routes:** a row of four wide buttons above the Distribution chart — icon, name, one line of what it is, its number on the right (links, cargo of yours · seen, secured), OPEN ▸. The popups carry the old pages unchanged; the Transport Planner is 1,500 px wide, World Routes 1,700 px with five cards a row, the corridor popup 640 px with one row per way in (icon, name, one line, price, GO / TAKE IT).

### v81 Family & Crew: the table, the nave, lanes, ranks, the calendar, crews by type (Session 34)
- **Dinner:** a dark room, one long wooden table from above with the four plates on it; seats along both long sides and one at each head (Nonna left, Luis right); a seat is a round portrait, the first name and the opinion bar. Right column: next dinner, last time's talk, the open asks.
- **Church Mass** *(2026-12-25, v267; supersedes the line below)*: portraits in arched frames, THE FAMILY and THE HOUSE, name and rank only, 👁 WATCHED on a man the police follow; right: Luis and the house as standing choices, the plate, the gifts.
- **Church Mass:** a 1,540 × 640 drawing scaled to the room: stone walls with the fourteen stations as small framed pictures and four stained-glass windows, the door / font / confessional at the left end, two bench blocks with a centre aisle (family heads are portraits, the parish are plain heads in five tones), two statues on plinths, two votive racks, and the sanctuary on the right (steps, the altar with six candles, the priest, the tabernacle, the crucifix). Flames flicker (`flick81`), window light drifts over the floor (`glow81`); both stop under `prefers-reduced-motion`. Right column: the church's name, the sermon, three numbers, 🙏 LUIS GOES TOO, the plate (six amount buttons, the lit one gold; under them the ten thanks in two columns — earned ones gold with the date, the next ones with a progress bar).
- **Hearts:** six lanes one under the other, each one line high: the lane's title on the left (icon, name, count; click = the full table), then pair boxes — portrait · line · portrait, the line carrying the basic info ("since 3 months", "12 Mar", "+42"), the mark in the top right corner (💍 💞 💚 💢 🎲) — and "＋ n" at the end.
- **People:** left column 300 px — search, five kind tiles, then the rank tiles (icon, name, count; lit = open, striped = open but no room). Right: one block per open rank (title bar with ▾ close, then the cards). Four card sizes, the largest that fits everything is used; when even the smallest does not fit, each rank gets a fair share of rows and ends with "＋ n more".
- **The calendar:** year line (◀ 2025 · 2026 · 2027 ▶ · TODAY · today's date), twelve month tiles (the open one gold, each with its count), the month grid Monday–Sunday with the day number and up to four icons, weekends tinted, today gold, past days dim; under it two boxes side by side — COMING UP (1 / 3 / 6 months; icon, date, what, where to go) and THAT DAY. The popup is 1,640 px wide; the page uses the same body.
- **The date box:** 76 px wide, right of the two crests, as tall as the crests and the holdings icon together: weekday, the day large, month, year; gold frame; click = the calendar; the Needs-you row starts right of it.
- **Organigram:** the parchment panel fills the page to the bottom; the made-men row has a ribbon title MADE MEN with − / ＋ and each frame carries a small green ⬆ CAPO.
- **Street Crews:** twelve rows that share the height; each row = template tile 250 px (icon, name, count) · chips · ＋ ADD. A chip: name, place, seats "3 / 5", a red edge when short. The hover sheet is 430 px: icon and name, what the crew does, a small table (who sits in it, where, what it needs, what it costs), and for corner crews the level ladder.
- **Quests in the MISSIONS popup:** a gold-edged block on top, one line per quest or ask (icon, who, what, days left, GO).

### v82 Underworld and Recruiting: ranking cards, the file by kind, the board, the rooms, the deal pages, three-column recruiting (Session 35)
- **A ranking page:** the toolbar line (scope 🇺🇸 / 🌴 for the gangs, sort, filter), then a grid of cards that fills the page — as many columns as keep every card inside the view, four densities (the densest hides the lower rows and shortens the buttons). A card has a coloured left edge in the organisation's colour, "#n" in gold, the icon, the name with the tier below, a pill with the standing (FRIEND +40 / NO DEALINGS …), a thin power bar with the number, label / value rows in two columns, and two buttons at the foot. Our own card is gold.
- **The organisation file by kind:** cartel — gold double frame, a striped dark-wood head, the name in spaced serif capitals, a round crest; gang — red frame, diagonal red stripes, the name in slanted white block letters with a red shadow; motor club — grey frame, the name in a rocker (a rounded patch with a border) in typewriter letters; broker — blue with bars.
- **The Connections Board:** left a 330 px list of cartels (icon, name, the count of gangs), the picked one lit; right an SVG that takes the room left — the cartel in the middle, its gangs on a ring with lines labelled by product, Bone 17 as a gold node.
- **A meeting room's right panel:** group headers in small gold capitals; a move is one line — icon, label, an effect chip at the right (+2, −15, $2,000) — green when it can be done, red with the reason in its tooltip when not; TURN COLD is a 2 × 2 block in dark red; four link buttons below (the file, the ranking, the board, the deals).
- **The deal sheet:** left the deal's facts as before; right three bars one under the other (PRICE with ticks at their price and the street price, KILOS between the least and the most, END DATE as three chips), under them the chance as a bar (green / yellow / red) with the three rounds as dots, then what it comes to a month.
- **The Plug:** an information box with a gold edge (what the Plug is, in four sentences) and the ladder as nine steps (done green, the current one gold, locked dashed); the cartels as cards 300 px wide with the same head as a ranking card.
- **Recruiting's three columns** (Affiliates, Gang Crews): left 330 px the gangs (icon, name, ⚡ tier, how many, the chance), middle the picked gang's sets or crews as cards that get denser to fit, right 470 px ours with a state pill; two link buttons under ours.
- **People's rank boxes:** left about a third of the room, two to four columns of boxes (★ row, the rank, the count; the picked one gold); right the title of the pick and the people as the cards of v81.
- **Recruits by place:** a row of boxes joined by › — flag or map icon, the name, two lines of numbers; the picked box is gold.
- **The Hired tabs and the chips:** in the title row, right after the title, two small tab buttons (the lit one gold); at the far right the chips — a pill with an icon, the old bar's title and its count.
- **Activities:** six level tiles across the page (the picked one gold), then cards in a grid — the mode icon, the name, who comes, what it brings in green, the price in gold and a small green GO / HOST / PLAN (dark red LOCKED with what it needs).

### v83 Labs and Activities: purity by the scientist, research labs Y / N, research without purity, the night's six sentences (Session 36)
- **Production lab card:** 270 px; name, 📍 place, product · the best cook with ★ (of 4); top right a badge with the purity (big) and the kilos a month (small); the badge gets brighter from 25% (plain) to 100% (gold glow).
- **LAB PURITY OUTPUT** (`purPop83`, `pop62` `.lb83p`): on top the cook's name and stars and WE HOLD (the purity of the stock of that product); four rows 25 / 50 / 75 / 100% — kilos a month, worth a kilo, worth a month, how much buyers want (×), relation a month; at the right YES (green, the row is lit) / NO (bordeaux) / 🔒 ★n (grey, the cook needed). Foot: MAKE IT A RESEARCH LAB · LAB FILE · CLOSE.
- **The mechanic [DECIDED, Session 37, `V83`]:** kilos ×4/3 · 1 · 2/3 · 1/3 of the lab's normal output (50% = the old output); the cook's science ★0–4 needed: 0 · 2 · 3 · 4; the stock of each product carries a purity 0…3 (`G.v83.q`), blended by kilos from the labs (a farm's harvest = 75%; a bought load = its tier); buyers of a designer drug pay ×0.7 · 1 · 1.35 · 1.8, want ×0.8 · 1 · 1.25 · 1.5 (the size of a deal), relation +1 · +2 · +3 · +4 a month of delivery (owner: +1 even at 25%); street crews feel half of the price and the amount. This replaces v25's "science makes more kilos" (SCIF25) and the purity research.
- **Research lab card:** the same card with a Y (green, busy) / N (red, idle + the reason) badge. **Its popup** (`resPop83`, `.rb83p`): the researcher and stars, BUSY / IDLE, three product buttons, the research of that product as a 3-column grid of boxes (icon, name and phase, ⓘ with what it does, RP and kg or 🔒 why) — the picked one green; TEST STOCK for Discovery. Foot: MAKE IT A PRODUCTION LAB · LAB FILE · CLOSE.
- **Research per product** (`RS83`): Discovery (1) · Expertise (4, as before) · Better cut (3: +4% price a phase below 100%) · Yield (3: +5% kilos a phase; farms for Queens Powder) · Cheaper ingredients (2, Gold Rocks and Liquid Gold: 8% a phase of the Queens Powder used comes back) · Packing (2: trap houses whose crews sell it hold +12% a phase) · Smell-proof packing (2: 20% fewer loads lost on the road a phase) · Brand stamp (1: +8% price, own heat +1 a month while sold) · Lab safety (2, Gold Rocks and Liquid Gold: district heat −1 a month a phase per lab) · Signature drug (1, last: price +10%, they want 25% more, +1 relation a sale). 30 RP and 1 kg a phase step [PROPOSED]. The Research page: two columns of lines, one per research, each with its ⓘ.
- **Activities:** every card has a small round ⓘ at its top right with the night's flair (the card itself has no hover text); a click opens the night (`actPop83`, `.ac83p`): six sentences, chips (level, who comes, side, guests, price, 🔒 what it needs), and 📋 PLAN (the planning window) · GO (tonight, for solo and random-company nights; through the deal sheet) · CLOSE.

### v84 Vacations: one window for trips, voyages and our homes (the owner's sketch, Session 36)
- **Layout** (`draw43b` redefined, `.vb84`): header (name, info line, ⓘ) · `.g84` three columns — THE PACKAGE (`.tr84` ×6, `data-tip` = six sentences `TD84`) and THE DAYS (`calBox43b`, DEPART / HOME) · WHO COMES (`.ws84` Family / Friends / Contacts, `x/y` chosen / possible, `.ad84` ＋) · THE BILL (`.bt84`, TOTAL, gains) · THE PICKS `.pr84` (`.pb84.tv84` travel first, then the groups). Popups inside the window `.ov84` (`ov84(P,S,R,C)`, state `P.ov84`: `fly`, `boat`, `board`, `stop:i`, `g:<group>`, `who:<fam|fri|ct>`).
- **Who comes** `who84(P)` (the `who43b` wrapper when `P.v84`): scores from v43b (`_who84`), plus family friends and `known33` contacts; colours g / y / no / busy; `grp84`; go = Luis + `P.add` (kids only with a parent, never past the package). Convince `CV84` (talk / gift / don), `P.ok84`, `P.no84`, `P.gift84`, `P.don84`.
- **Price** (`cost43b` wrapper): flight `FL84[P.fly84]`, cabin `CB84[P.cab84]`, gifts; `check43b` wrapper refuses a class above the package; `plan43b` wrapper carries the fields; the `ACT43B.book` wrapper stores `t.fly84` / `t.cab84` and applies the Don's ask.
- **Flair** `TD84`, `FL84`, `CB84`, `BT84`, `GO84`, `LV84`, `GD84`, `pickTip84`; every small box an `.if84` ⓘ at its right. Numbers `V84` [DECIDED, Session 37].

### v85 Open Projects by type, the board of twelve, people who fit (Session 37)
- **The type grid** (`.tg85`, `FILL79.tg85`): four columns (eight on a wide room), each box (`.tb85`) has a header in the type's colour (icon, name, ⓘ `.if84` with the type's text) and a body of two columns: left the counts (📋 on the board · ✔ ours · 🔒 locked, `.tn85`), right the budget range and the yield (`.tm85`), the sizes as five small chips S · M · L · H · MEGA (lit when shown on the board, `.tz85`), the perks (`.tp85`) and the kinds (`.tk85`, cut with an ellipsis). The toolbar line holds 📋 Everything on the board.
- **A type's page:** ◀ ALL TYPES, SHOW (all · on the board · ours · locked) and SIZE in the toolbar; the card on the left (v79's `.ml79`), banner in the type's colour with "· 📋 ON THE BOARD" or "· 🔒 LOCKED"; the boxes on the right (`.mg79`) — a board box has a green right edge and ON THE BOARD, a locked one a 🔒.
- **The card:** PEOPLE WHO FIT (`.fp85`) above the perk: up to four names as links with their post, the discount; ✕ REMOVE FROM THE BOARD (`.rm85`, bordeaux) where DISMISS was.
- **The board** [PROPOSED, `V85`]: 12 at most, 6 at the start, 2 new a quarter at most; sizes up to the growth level + 1; new types and early phases first; a removed project never comes back.
- **People who fit** [PROPOSED]: 1% off a person, at most 4%; organiser titles per type and size (`ORG85`), contact titles per type (`CO85`).
- **Faster cook** [PROPOSED]: two phases, each wins back 25% of the kilos the purity costs.
- **Portrait props** (`PROP85`): one small line drawing in the lower right of the portrait, in the clothing's colour.
- **Cash lines** (`.cl85`): dashed green, thin; brighter and moving while a van is on the road.
- **Empty tables** (`.nil85`): one centred line "Nothing here yet." in the page's muted ink.

### v86 HQs — security teams, defence, attack and cover (Session 38)
- **Names:** Real Estate → **HQs**, Estate Market → **HQ Market**, Our Estates → **Our HQs** (on screen; the keys stay). The Estate tile reads "n HQs" and "⚠️ n" while a threat is coming.
- **The HQ page** (`.hq86`, `FILL79.hq86`): a grid of HQ cards (`.hc86`, 2–4 columns, `dense` when many) left and a panel (`.hs86`, 430 px) right. A card: icon, name, status pill (QUIET green · UNDER THREAT · n d orange or red within 3 days · DAMAGED · LET grey), 📍 place and ★ class, three meters (`.mt86`: 🛡️ DEF green, ⚔️ ATK red, 🕵️ COV blue; a bar to 100 and a hover with every row), the teams line (x / y teams · men · stance), the flair behind an ⓘ (`.if84`). The panel: COMING FOR US (`.tr86` rows with ⚔️ STRIKE FIRST) and LATELY (`.lg86`). The toolbar: 📊 NUMBERS (six cards), OUR HQs, 🏷️ HQ Market, 🏘️ Rental properties (n), ⬆ Building upgrades.
- **The Security tab** (`.sc86`): the three big meters and HEAD OF SECURITY (`.top86`); STANCE chips and TEAMS x / y · men · wage (`.sb86`); 12 team cards in four columns (`.tc86`: on guard green, arriving gold, hurt red; HIRE · fee or SEND HOME); COMING FOR US and LATELY side by side (`.bt86`).
- **Upgrades:** the group chips 🛡️ Defence · ⚔️ Attack · 🕵️ Cover · 🎩 The business with built / all; cards in three columns (`.ul86` / `.uc86`) with their 🛡️ ⚔️ 🕵️ numbers and BUILD · price · days. The biggest group (Defence, 16) fits the tab.
- **Numbers [PROPOSED]:** walls 5 × the HQ's class; a team's numbers on its card (Door men 🛡8 … Sicarios ⚔40); teams per class 1 · 2 · 3 · 4 · 5; a gang threat a week 3% (+1.5% a hostile gang, at most +8%; 2% abroad) × the class; warned 3–8 days ahead; gang chance 50% + defence − their strength (5–97%); a search 40% + cover − strength, +20% with a warning; the Head of Security adds 2 × his (shooting + strength) ÷ 2, at most 20; a hit costs $5,000–10,000 × the class, a team out 14 days and the house ×0.7 for 20 days; a failed search seizes 8% of the dirty cash + $20,000 × the class and a tenth of the stash; the quick reaction force answers up to 60% (attack ÷ 120); violent LA missions −1 risk per 8 attack, at most −10.

### v87 the building files — upgrades on the right, jobs, guards, the fleet, EMERGENCY (Session 39)
- **The HQ popup** (`.es52.v87`, min(1980 px, 78 vw)): picture and facts left (330 px), the estate's tabs in the middle (Description · Rooms · Features · Staff · Areas · 🛡️ Security), 🗝️ UPGRADES right (≤ 600 px): the four group chips with built / all, cards two a row (icon, name, ⓘ with the text, 🛡️ ⚔️ 🕵️ and the effect, BUILD · price · days). The biggest group (Defence, 16) fits.
- **The building file** (`.bf39b`, min(1760 px, 84 vw)): with more than four rows they lie in two columns; a row with more than four boxes takes both. New rows: 🚚 Fleet (up to four vehicles, a summary box and a red 🚨 EMERGENCY box) replacing Garage / Loading bays; 🛡️ Guards (a box per guard with its gear, ＋, 🏙️ All in the city — red at war); 💼 Jobs (our people with their job, ＋). The header carries ⚔️ AT WAR (a red stamp) and 🛡️ n.
- **Jobs popup** (`.jb87p`): WHO (a menu of adult family and idle crew with 💬 skill), then five rows top to bottom (Operational Manager gold, then the four ranks): icon, title, salary and skill, ⓘ; the seats as pills (ours green with months and ✕, 👤 local grey, FREE dashed gold, VACANT red), x / y and PLACE (green / red with the reason).
- **Guard popups:** one building (MEN chips 0…room, GEAR chips ✊ 🏏 🔫 🪖 💣, a box per post, NOW · A MONTH · STOPS A STRIKE, STAND DOWN · GUARD ALL IN … · PAY) and the city (FIRST 👪 💵 📦, GEAR, a row per building in that order with now → full and the cost or "no money", NOW · THEN · ON GUARD, STAND DOWN · PAY). The Street War page carries a strip per city (🕊️ / ⚔️, guarded x / y, GUARD ALL, STAND DOWN) in its toolbar line.
- **Fleet popup** (`.fl87p`): left ROOM (street, garage, yard, dock, strip with used / room and ＋), the vehicles at the place (two a row: icon, name, 🔥 heat, driver, kg a trip, route) and the 🚨 EMERGENCY bar (red and blue lights that flash while active, the load and the cost, ACTIVATE); right WHERE IT GOES (green SEND with km and kg a month, red CANNOT with the reason, gold ON THIS ROUTE, 💤 No route). A safe house shows ESCAPE CARS (cars ready, −heat, −arrests).
- **Numbers [PROPOSED]:** jobs: seats per site 4 · 3 · 2 · 1 (bottom → store manager), salaries $1,800 · $2,800 · $4,200 · $6,500 a month (clean, on the 1st), the skill (charm or negotiation) 0 · 3 · 5 · 7, at least 3 · 4 · 6 · 9 months before a promotion, a promotion chance a month (20% + 3% × skill) × a personal speed 0.6–1.4, locals take up to 70% of the seats (redrawn each quarter), one of ours at a shop +2% of its revenue and +1 loyalty a month, Legal +4 on reaching the top rank and the Operational Manager; guards: hire $1,500 + the gear (ARM25: $0 · $2,000 · $8,000 · $25,000 · $60,000), $2,500 a month, room 2–5 by kind and size (the pizzerias 2), defence 8 + 30 × the gear's stopping power each, the chance to stop a strike defence ÷ 120 (at most 85%), a strike that gets through costs a guard, unpaid guards: half walk off, a guarded front at war earns 15% less, LA at war with unguarded pizzerias Respect −1 a month; war = a strike announced in the city, a gang move on an LA HQ, an LA gang at −70 or worse, or a coalition; emergency: $2,000 a vehicle, three runs of the whole fleet's load, 7 days, then 30 days' rest; escape cars: the hidden −15% heat a car (at most −45%), arrests in a raid −20% a car (at most −60%).

### v87b the owner's fixes — hidden loads, rounds, guards by name, jobs by size (Session 40)
- **Fleet popup:** a vehicle card reads "N kg hidden a trip" (or "🔁 a round of N"); destinations carry a badge `.hd87b` (ROOM / HIDDEN) and a tip with the trip's numbers. At a warehouse a car or truck gets the mode chips `.md87b` (➡ ONE PLACE · 🔁 A ROUND) and the round builder: trap chips `.tc87b`, the legs `.lg87b` (number, place, km, the kilos it takes), four cards `.rs87b` (km, hours, rounds a month, kg a month), RUN and CLEAR.
- **Guards:** the building's guard popup lists who stands there by name (`.gw87b` ON GUARD green / COMING gold); GUARD ALL names the men it will send.
- **Jobs:** the job popup shows the size badge `.sz87b` (SMALL 5 · MEDIUM 9 · LARGE 13 places) and the ranks the site has, top to bottom.

### v88 the project window, Current Projects, meetings, requests, the clipping, the parish (Session 40)
- **The project window** (`.pjw88`, 1,560 px): left 1.55 fr — chips, THE PROJECT (eight sentences), THE PHASES (`.pr88` rows: icon, name, date, x / x, a gold bar, sold out / still free / from), the phase's three sentences in a gold-edged box `.pf88`; right — THE ORGANISER, INVESTORS THIS PHASE (`.ir88`: avatar, name, job, ★ rank, shares), BUY SHARES. Foot: SELL OUR SHARES · CLOSE · BUY SHARES · $ DOWN.
- **Current Projects:** the same page; the type title reads 📒 CURRENT PROJECTS · OUR STAKES, ◀ OPEN PROJECTS replaces ◀ ALL TYPES, no SHOW.
- **Meeting** (`.mt88p`, 1,150 px): six sentences, AROUND THE TABLE in three columns, three choice boxes `.mo88` (green / red). **Request** (`.rq88p`): three sentences, ⏳ days left in the header, the ways `.wa88` three a row with their chance top right (red = not available, the reason in the box). **Clipping** (`.cl88p`): cream newsprint `.np88`, masthead, headline, 🎀 ✂️ 🎀, two columns.
- **Parish Families** (Family & Crew › Family): FOR on the toolbar; the families in a 4–5 column grid `.fc88` (surname, town, since, ♥ points, ⓘ; 🇮🇹 / 👪 / 🧒 counts; single boxes `.sc88` pink ♀ / blue ♂, green once met); the right column: 👵 NONNA'S LIST, 🇮🇹 COUSINS IN ITALY (🔒 until a trip or an HQ), 📅 THE PARISH'S EVENTS. A single's card (`.sg88p`): portrait, six sentences, FOR, ♥ fit, 💍 chance, PROPOSE. An event popup (`.ev88p`): five sentences, the families there two a row with their singles as pills, WHO GOES, GO TONIGHT / 📌 WE'LL BE THERE · $.

## v89 — speed, double code, places  [DECIDED 2026-12-07, Session 41]
- **Speed:** a heavy look-up is worked out once per read-only job (the memo `M89`). A job that changes the world never opens a scope. The top bar redraws on a change, or at least once a second (`V89.topMs` = 1000). Alerts are drawn once a day. Targets [PROPOSED]: a game day ≈ 1 ms per 10 buildings (19 ms for 261); a page under 0.7 s; the map at 60 fps.
- **Double code:** no version leaves a replaced body behind (`tools/tests/dup.js` says 0).
- **Places:** opening a continent, a country / US state or a city follows `docs/GENERATION.md`, each level one step deeper (golden rule 18). Rows are appended, never inserted. [PROPOSED: the place engine before the next big opening]

## v90 — the place engine  [DECIDED 2026-12-07, Session 42]
- **Two kinds of city:** a district city (painted, with districts: Los Angeles, San Diego) and an open city (one unit that plays like a big district: build there, its officials, its heat and police, its projects and estates). Every opening asks which one first (golden rule 18).
- **The city page** opens from a glowing city on the map (click or zoom in) and closes with a wheel out: status, heat, patrols, officials, buildings, projects, estates, the streets and the cartel, the five conquest steps, what it takes when locked, the districts of a district city.
- **The gap seal:** a click on a locked place shows the red wax seal with every requirement, ✔ green or ✘ red.
- **New officials** get ids by scope and never move; the old lists are frozen.
- **Numbers [PROPOSED]:** `V90` — 30% of contracts and heists from our other cities, a city crackdown at 75 for 21 days, +8% risk during it, heat drifts 6% a day to the place's base (5–60).

## v91 — the living world  [DECIDED 2026-12-07, Session 42; numbers PROPOSED]
- **Locals:** 12 per city, seeded from the city (`locals91`); job from `JOB91`, street from the unit's streets, the cartel behind the streets for street and port jobs, an official of the city or country they know; six sentences (`bg91`); MEET $2,450 a month, opinion +8; a friend at 30.
- **Opinion by distance** (`DIST91`, the owner left it to me): ×1 the street, ×0.6 a set's leader, ×0.35 a gang boss, ×0.2 a plaza boss, ×0.1 the cartel's top; a partner's month: +2 × the factor for its people, −1 × the factor for the others' people.
- **Focus:** land +50% truck room; a hidden dock S / M / L = 2 / 5 / 10 boats, $245,000 / $870,000 / $2,640,000, 21 / 45 / 80 days; a hidden hangar 1 / 3 / 6 planes, $390,000 / $1,380,000 / $3,950,000, 30 / 60 / 95 days.
- **Sit-downs:** a city at 3 buildings (its cartel), a state or country at 10 (the three strongest); the cut $11,750 / $7,900 a building a month; 12 months; refusing −15, breaking early −20; the partner +2 a month, its gangs +1, the others −1; deals ±7%; at war: 20% a month that one of our buildings there is hit and shut for 10 days.

## v92 — the heists, rebuilt  [DECIDED 2026-12-07, Session 42; numbers PROPOSED]
- **Targets:** 152 by hand — 35 street, 41 small, 41 medium, 35 large; 73 in LA, 79 abroad (open cities); from ~$15,000 (a pawnshop safe) to ~$325M (the Federal Reserve branch vault). The payout is seeded per target and year and never round.
- **Sizes** (street · small · medium · large): Underworld name −1000 · 100 · 350 · 650 (+ a made man); base risk 26 · 34 · 44 · 56; intel phases 1 · 2 · 3 · 5; ?? jobs 2 · 3 · 4 · 6; tools $2,350 · $11,800 · $86,400 · $1,370,000; an intel phase $1,150 · $6,300 · $38,700 · $412,000 (+15% each next), 1 · 2 · 5 · 9 days; a job filled $1,900 · $8,700 · $61,200 · $690,000; setup 1 · 3 · 12 · 40 days (+ 1 · 2 · 6 · 14 a job); prison 45 · 150 · 400 · 1,100 days.
- **Risk:** the base + the type; a filled role −3 a skill point above 2, an empty one +15; a known job filled −1.5 × (1 + skill), unfilled +3; intel −3 a phase (no intel on medium or large +10); weapons +4 · 0 · −4 · −8; disguises up to −8; heat ÷ 10; a crackdown +8; abroad with nothing of ours +6; a made man −5. 5–95%.
- **Escape:** 35 + a driver (5 a level + driving × 2; none −10) + measures (switch cars +8, scanner +5, bikes +6, drop houses +7, a boat +10 by the water, a helicopter +15 medium and large, passports +8 abroad) + disguises (2 each, up to 8); abroad without passports −5; fighting adds the weapons' fight bonus (0 · 8 · 16 · 24) + 10. Drivers train for $9,850 · $24,600 · $57,300 · $118,000.
- **Caught:** 1 (street, small) or 2 (medium, large) go to prison; ×1.5 the days after a fight, ×2.5 if an officer died, ×1.3 in police uniforms. A man talks at 8% + coward 25 · gossip 20 · liar 10, − brave 10 · quiet 12 · tough 8 · old school 10, loyalty under 40 +20 / under 60 +8, a medium (+7) or large (+15) job without full intel, a made man −15 (2–90%). **Only a man who talks brings a case** (gloves: a third lighter). A fight: an officer wounded or killed (only with SMGs or rifles), one of ours hurt or killed; a dead officer is a crackdown and a front page.
- **The haul:** run home with 50%, fight home with 65%; cash to the dirty money minus the crew's 25%; papers → leverage on an official of the place; everything else to the haul room. The player clicks what to fence: jewels 55%, art 70%, gold 30%, goods 40%, bonds 50%, guns 45%, plants 45%, product 40%; after 60 days the cut is 10 points lower; product can go to the LA stash instead. The crew takes 25% of what the fence pays.
- **Limits:** three plans on the board; a target is on guard 300 days after a job; a chase not answered in 3 days runs by itself.
- **v92b — vehicles, gear, travel, the chase's moves** [PROPOSED numbers]: sedans 4 seats · 1 crate · $1,450; SUVs 6 · 3 · $2,900; vans 5 · 8 · $3,850 (risk +1, escape −1); box trucks 3 · 28 · $9,600 (risk +2, escape −3); more than two vehicles +1 risk each; abroad rented ×1.3. Every vehicle a driver; everyone a seat. A crate holds $10M in cash, $6M in gold, $50M in jewels, $100M in bonds, $60k of goods, $40k of guns, $15k of plants, one painting or 100 kg of product; the gear rides along (0.1–8 crates an option) unless left behind (a case a fifth heavier). Extras: up to 4 muscle, 2 lookouts, 1 hacker, 1 safecracker, 1 inside man (−2 risk each on top of their skill; extra muscle +4 in a fight, extra lookout +3 escape). Abroad: airline tickets $1,350 (a seat, half a crate), a freighter $680 (+6 days, a crate), a charter jet $88,000 (8 seats, 20 crates), a charter yacht $36,500 (10 berths, 30 crates, +5 days); the gear that does not fit goes by container ($6,400 + $90 a crate, +18 days), air freight ($14,800 + $420 a crate, +4 days) or is bought there (×1.6, +2 days, risk +3); the haul comes home the same way.
- **The chase:** run (half the bags), fight (65%), hide (80%; base 25 + disguises − heat; found = the place gets heat +15 or the friend −20, one more caught). Moves: the best driver (+3 a point above the getaway driver), split up +6 (85% of the bags), dump the heavy bags +8 (60%), smoke +6, a cop on the payroll +10, the hacker +7, a lookout +5; the muscle +2 each beyond one (max 8), a choke point +6, the tyres −3 (an officer's death ×0.3), vests +3 (our hurt ×0.5), a made man +5 (our dead ×0.5), the HQ's men +10; hide: our building in the district +22 / in the city +14 (+6 a hidden cell), an HQ +18, a local friend +10, change clothes +5, a week down +4, sanctuary +6.
- **v92c — intel 1–10, cards, job vehicles, weapons, evidence** [PROPOSED numbers]: intel steps street 1–2, small 2–4, medium 4–7, large 7–10 (seeded per target); a heist step −4 risk, an escape step +5 escape, a step for both −3 / +3. Each step turns up 1–3 cards (a job, gear, a way to hide who we are, a way out, evidence to keep, material for blackmail); card costs × .08 / .3 / 1 / 5.5 by size. Job vehicles that fit: armoured trucks and fake police −6, the others −4; out of place +1 each. Clothes that fit −2. Weapons: none (fights weak, sentence ×0.85), stun (heat 2), lethal light / medium / heavy (heat 6 / 12 / 20; sentence +10% a weight); silencers cost 45% more, heat ×0.4, risk −1. After the job: leave (heat +1), burn ($650, +2), hide ($1,800, the vehicles kept). Evidence kept: monthly risk of being found 1–4% (×1.5 at the lock-up off Slauson); planting 22% + 6 a weight + 4 a fitting item, fee $4,500 + $400 an item; a hold clears 40 from the heist's cases and cools 8 heat.
- **v93 — personal quests, contracts, storylines, backgrounds** [PROPOSED numbers]: a made man's first quest comes a week after the oath (v19; 34 archetypes now). Later, on the 1st, anyone who can ask (made men again, the holdings' co-founders, the branches' heads, managers and senior staff) does so with a 50% chance, 90 days after their last quest ended, at most two new quests a month; one open quest a person; every step 60 days, late twice = failed (loyalty −10, then −20); the end locks loyalty at 100. Rewards per answer as hand-written key lists (cash, names, traits, contacts, skills, recruits, a heist tip = the first intel phase free). Contracts: 44 new ones opened by the Underworld name (−1,000 · 25 · 75 · 150 · 250 · 350 · 450 · 600 · 750); on the board about two in three offers are one of the new kinds the name allows. Storylines: half the chapters take one of 16 new goals. Backgrounds: a recruit's six sentences from where we found them.
- **v94 — raids, and the Heists / Raids pages** [PROPOSED numbers]: raids use the heist engine against gangs, motor clubs and cartels (≈359 targets: every LA spot, bosses' houses and labs, LA clubs, the top gangs and clubs of each US hub, a depot, a lab and a boss's house or ranch per cartel). Three raids on the board besides three heists. The start: a scouted spot +2 intel steps, our gang intel +1 per 25% (max 3), rats inside up to +2, an earlier raid on them +1. Up to 3 ally boxes: an allied gang (opinion 40+) risk −(2+tier) up to −7, escape +4, their chase −6, THEY KNOW +6, 12% of the haul; our own set −(2+sets) up to −6, 4%, THEY KNOW +2. Their strength adds (tier−2)×2 to the risk, their power in the district up to +10, each earlier raid up to +6 (they expect us). Gone wrong: COPS COME 30% + heat ÷ 4 + 5 a size + 6 a lethal weight − payroll (10–85%) → the heist chase; else THEIR CHASE 50% + 3 a tier − 8 per earlier raid (max 3) − 6 an ally − (escape − base) ÷ 2 (8–85%): caught = one or two men hurt (8% + 3% a tier dead with guns), no haul; got away = the running share. THEY KNOW 30% + 8 a size, − masks 8, − a face 10, − id cards 4, + allies, + rifles 5, + a fight 15, − the frame (5–95%): known = opinion −22 − 6 a size, war at −60, the patron −5. Framing: four materials (colours 35, car 25, guns 25, words 15) bought from the gang's own people after intel 20% (words 40%), ready in 2–6 days, kept 240 days, used up by the raid; × (0.6 + 0.4 × intel ÷ 60), ±10 if they hate / like each other; believed = the target hates the framed gang (−30). A successful raid puts the spot out of work 14 / 21 / 30 / 45 days and costs them power in the district. The pages: a list left (place, kind, type, one table of every size sorted by name, size, payout or chance; what does not fit becomes name boxes), the target in the middle with PLAN, our jobs right (on the board, done); PLAN opens the plan window with the steps, FILL THE REST and the bill by group.
- **v95 — easier heists, raids and contracts** [PROPOSED numbers]: the target card gets a second button with the next step (FILL THE REST while a place, a ride, the gear or the driver is missing; SCOUT while intel is left; GO when nothing is missing; else the first thing GO still needs). Every free name in a crew or job drop-down says what it does to the risk, a driver's what it does to the escape, before you pick it. GO saves the crew; the next job of the same size offers 👥 LAST CREW (each one back in the same kind of place if free). A clean small or medium heist gives a lead: a target one size bigger in the same city with its first intel step free (`V95.lead` = 1). A raid that works on an enemy (opinion −40 or lower, or a coalition against us) costs them 1.5 damage in that district on top of the raid; Underworld › Street War lists 🗡️ RAID OUR ENEMIES (their richest place we can hit). Contracts: one line each (rewards, job days, days to decide, risk with the best free team, free / needed, ASSIGN BEST, OPEN); a contract with 3 days or less lights up and comes to Needs you. Every planned job is a pin on the map: beside its district in LA, on the city, state or country on the other levels; a click opens its plan (in the map window through a command).

## v96 — the jobs pages, the chase, the board  [DECIDED 2026-12-07, Session 44; numbers PROPOSED]
- Missions › Jobs = Raids · Heists. The list turns its pages (strip under the last row, the wheel; `fill96`); raids filter by organisation (`orgs96`, `u.oz96`). Contracts are a chip in Missions › Quests (`offs96`, `ctRow96`, `ctDetail96`); 🔎 INTEL / 📋 REPORTS are buttons in OUR JOBS.
- The chase: 13 moves a way; combinations and clashes `CL96` (lit `.cb96`, dimmed `.x96`); plates $3,000, the doctor $5,000, the motel $400 (`V96`) [PROPOSED].
- The board: the target card 30%, the side boxes ×(1.62 − 0.07 n) between 0.8 and 1.42 (`sc96`); the cards in `.cv96` top right.
- War raids (`W96`, `foe95`): no relation loss, no new war, no patron — money and men only.

## v97 — the world: the cut by size, real shop margins, opinion both ways, the v91 leftovers  [DECIDED 2026-12-07, Session 44; numbers PROPOSED]
- The partner's cut `CUT91` {S 750, M 2,400, L 6,500, ×0.67 for a state / country, 1,500 for kilos only}.
- Front margins `MG97` (net, after costs and security): piz 10, cuts 8, saints 12, pace 15, silk 20, club 15, hotel 15, atel 15, merid 25, church 20, monarch 15, linea 12, truffo 10, suite 10, oliva 8, formag 8, notte 8, fedele 15, anatra 8, gallina 6, capra 8, porco 6, terra 10 (%). Costs = max(10% of revenue, revenue × (1 − margin) − security). Revenue (and laundering) unchanged. Real-world reference: a pizzeria nets 3–15%, a barber 5–10%, a law office 20–30%, a hotel 10–20%, a farm 5–10%.
- Opinion: local things by `DIST91` (street 1 · set 0.6 · boss 0.35 · plaza 0.2 · top 0.1), deals by `DISTD91` (top 1 · plaza 0.6 · boss 0.35 · set 0.2 · street 0.1); MEET spreads to the same street (`meet97`).
- Kilos: 50 kg a month in a city → its sit-down; 500 kg in a state or country → the three cartels (`V97.kgCity` / `kgWide`).
- Gangs as partners: 2 of our crews or sets from one gang (`gpMin`); deals 5% better (`gpQ`); its friends +1, its enemies −1 a month.
- The rival's arrival 7–30 days after a city opens: heat +5, the cartel −3, 35% a building shut 5 days.
- Rings: gold (we hold something or have a partner), red 30 days after trouble.
- Cities: `CQ97` (17) and `OC97` (15 open places; Rio de Janeiro and Cape Town use their existing places).

## v97b — the lag pass  [DECIDED 2026-12-07, Session 44]
- Seat index `bIx97` / `payB97` / `scB97`; `v10WithReady` cached per moment of the clock; the clock's redraw of Finances / Logistics waits 25 × its cost; chip rows, Hearts lanes and the name-box width by halving or one measure. Profile: `tools/tests/lag97.js`.

## v98 — clicks that land, a calm top row, one seat picker, The Flow you can read  [DECIDED 2026-12-07, Session 45; numbers PROPOSED]
- Numbers `V98` {need 6, rec 10, green 3, want 25, shareCar 1}.
- Clicks: `#paper:not(.on)` hidden and click-through; a click on the shown front page closes it and is passed to the element under it; `CR98` / `sig98` / `hit98` give a click to an identical button that replaced the pressed one; `ghost98()`; `ask98` (in-game confirm; New game); `BUILD_ID` "v98".
- `storyOpen` (in place): never `showTab("map")`.
- Top row: `card64` redefined (`.nd64.sq98`, hover `data-tip`), `V64.max = V98.need`, the `needsAll64` wrapper (no `path` kind, no need with the Path step's text, no duplicates; `norm98`), the `place78` wrapper (`G.ui.pc77` = folded, `.sq98p`, a click → `chPop59`).
- Time: `time98` (`#bplay` "❚❚", `.on` when paused), `bindTime98` (▶ = `pause()`, `[data-sp]` = speed + `play()`; the map window posts `speed` / `pause`).
- Pins: the `anchor95` wrapper returns null at usa / cont / world.
- Tree: a capture wheel on `.fy53 .zv53` (×1.12 around the mouse, 0.25–2) and the hint `.zh98` (the `fy53` wrapper).
- Seat picker: `seat98(S,tab)` with S {id, ic, title, sub, role, put(n) → true, after(n)?, back()?}; `G.ui.s98` {t, q, f, skip, id, role}; lists `famL98` / `crewL98` / `recL98` (`recPool98`, `lk98` explains closed sources) / `conL98`; `fit98(n,role)` from `FIT98`; rows `row98` (`.r98.g/.o/.r`, `[data-pk98]`, 🔄 `[data-rf98]`), ⚡ `#af98`; `hire98` (quiet `v9Hire`), `joinUs98` (`join50`), `put98`; `seatKey98(key)` for `seats26` keys. Wired: `[data-st26]`, `rankPop37` (redefined), `#au43b` (vehicle driver), `[data-af43c]`, `[data-bf37]`, the corner crew. Chooser `fill98({title, auto, one, back})` (`.fl98p`).
- Corner crew: `NC98`, the `freeCars24` wrapper (shared cars `f.sh98` while the window is open), the `crewOpen25` wrapper → `nc98` (the picked leader kept once, `#pk98b`), a MutationObserver on `#modal`.
- The Flow: `flowRow37` redefined → `.fl37r.fl98`: `flow98(o,crews)` {need, bagCap, stock, inWk, bagWk, soldWk, cash, run, runNeed, low, ph, days}, `prod98` / `pn98`, `arrow98` (`.ar98`, dots `.dt98` speed by kg, `.al98`, `.pb98`, `.at98`), summary `.sm98`, bottleneck `.bn98`, empty seats `.es98[data-vac29]`; product colours `PC74`.
- The word: `WD98` / `wd98` / `word98` (text and the tip, title, placeholder, aria-label attributes) from the `renderPage` wrapper and a MutationObserver on the pages and the popups.

## v99 — recruitment: word of mouth, the try-out month, scouts, The List, the prison list, Jail Breakout, poaching  [DECIDED 2026-12-07, Session 46; numbers PROPOSED]
- State `G.v99` (`v99Fix`: try {name: day} the try-out, tx {name: ranges}, ls [The List], sc [scouts], pl [lawyers asked], pz [the prison list], po {person: no until}, wm {name: day}, jt {target: copy}, log, seq). Numbers `V99` (wm .08 / 2 / loyalty 60 / gap 180; try 30; list 12 / 90 days; scout $1,500, focus +50%, 6–10 days, 3–5 names; law 7–14 days, $2,000, fee $6,000, 5–7 men; bail $15k–$60k; release 45–720 days; poach base 20, cd 30, plant .1, rel −8 / −4, offers $6k / $15k / $40k +0 / +12 / +25, ranks lt / cmd / crown; jail board 2, fed +3, heat +8, loyalty +20, low 14). Spending `OUT14.rec99`.
- Candidates `gen99(r,o)` (ids `x99_<seq>`; `FOC99` ten focuses, `FOCBY99`); a new name starts the try-out (`hire99`, the `v9Hire` wrapper); ranges `unsure99` / `rg99` / `stRg99` through the `skText32` / `skHtml32` / `top98` / `pf40` wrappers (`.tr99`), `unSk99` clears `SKC32`.
- Word of mouth `wordMonth99` (the 1st), `addLs99`. Scouts `scoutPop99` / `sendScout99` (crew state "scouting") / `scoutBack99` / `found99` (`[data-fr99]` RECRUIT NOW, `[data-fl99]` ADD TO THE LIST). Lawyers `lawPop99` / `askLaw99` / `lawBack99` (men only, `prison99`); WAIT `wait99`, BAIL `bail99` (`ask98`; county and sec ≤ 3, never federal), BREAK OUT `brk99` (`[data-pbk99]`).
- Jail Breakout: `HT92.jail`, `TAG92C.jail`, `CARD92.jail`, `V92.tmod.jail`, roles `JRL99`, size `jsz99` by the prison's security; targets `mkJ99` / `jails99` (`j99_…`, registered into `HSBY92` only), own men `ownIn99` / `ownPr99`. **In place (v94):** `kOf94` / `isJ94`, the `plan92` limits per kind, `pool94("j")`, `right94` / `page94` by kind. `free99` from the `end92` wrapper; headlines through a `paper` wrapper (`J99`).
- Poaching `poachable99` / `poachCh99` / `poachCost99` / `poachCd99` / `poachPop99` / `poach99` (`G.ppl[id]="poached"`, `revealIn`, src defect).
- `daily99` (outermost `dayTick` wrapper, main window); Needs you `sc99:` / `pl99:`; the seat picker's recruits (`recPool98` / `hire98` wrappers). Pages `listPage99` / `pzPage99` / `poPage99` (Recruiting › The List · Prison List · Poaching) and Missions › Jobs › Jail Breakout (`page94("j")`).

## v99b — one seat picker for the last seats; no browser dialog  [DECIDED 2026-12-07, Session 46]
- `pkB99(k)` (`.pk99[data-pk99]`) after the heist board's `data-cr92` / `jb92` / `vd92` selects (`board92` wrapper), the Organigram's `lzSel43c` (lz / lm) and `hcSel26` (hc), a front job's `#wh87` (`jobPop87` wrapper); a capture click → `pk99(select,k)` → `seat98` with `role99`, `title99`; `set99` writes the pick into the drop-down. Heist picks come back to `open94(LAST94)`, a front job to `jobPop87(LASTJ99)` (`S.nj99`: no join, the `joinUs98` / `pick98` wrappers through `NOJ99`). Guards `guardAdd99` (`[data-ga99]` in `.gx87b`).
- In place: New game, selling a stake (three places), selling an estate (two places) through `ask98`; Serrano Vista's investment through `inv99` (`.inv99p`).

## v100 — the owner's fixes: the seat picker, the plan window, the Organigram, asks, Legal, convincing  [DECIDED 2026-12-07, Session 47; numbers PROPOSED]
- **Seat picker:** a red stamp ON THE JOB across the row of anyone in this plan or busy; those rows sit last. From a heist place every free name shows `risk ±N%` (a crew place or a job) or `escape ±N%` (a driver), from a copy of the plan with that name in the place.
- **No loop:** the picker never pushes itself, and its pick / ✕ empty the modal before the plan comes back, so the plan's ✕ closes it.
- **The plan window:** the board on the left, THE PLAN on the right — one box per part (Rides & drivers, Job vehicles, Gear, Weapons, Clothes, Escape, After the job; Travel abroad; Allies, Frame on a raid). Red = nothing chosen, orange = half, green = ready; the line under it = what the part does now (the plan with it minus the plan without it) or what it is for. A click opens the panel (the old tab's content) over the board; ✔ DONE / Esc. FILL THE REST and LAST CREW on top. The step chips and tabs are gone.
- **The board:** places of the same role and jobs of the same kind are neighbours on the arc.
- **Measures:** an owned getaway measure is on in every plan until turned off.
- **The blood oath:** loyalty 75 and $10,000; no level.
- **The Organigram:** five columns left to right — the Pope · Underboss and Consigliere · the capos · the branches (a row each) · the made men; the boxes are larger and the panel fills the width.
- **Asks:** a person whose last ask ended asks again after 21 days (35% a day, two a day at most); an open promise asks first.
- **Legal:** what goals, the Path, plans, chapters, the Hall of Fame, quests and tasks add to Legal counts 40%.
- **Interest:** family and connections in the picker are green (interest 60+, or convinced) or orange (needs convincing, with the %). 🤝 CONVINCE: a talk (interest +10, +4 a charisma point of Luis over 5, free), a gift (+25; $5,000 family, $10,000 a connection; opinion +2 either way), a promise (+40: the next ask must be accepted and done — kept loyalty +3, broken = the loss again). Convinced = green for 60 days; a failed way waits 7 days.


## v101 — the tree keeps its place, the Organigram fills its panel, the calm tree header  [DECIDED 2026-12-07, Session 48]
- The family tree's scroll survives a refit, a click and a redraw while the zoom is unchanged (`SC101` / `keep101`).
- The tree header: title · ribbon · − % ＋ ⤢ ⛶ on one line (`calm101`); the counts sit in the title's tip, the wheel hint in ⤢'s tip.
- The Organigram (`.lr100.v101`): seats 205 px (the Pope 215), branches three across in the widest column, made men in at most two columns of five, ＋N (`[data-mo101]`) opens Made Men (`V101.mm` = 10).

## v102 — the frame and golden rule 21  [DECIDED 2026-12-07, Session 48]
- Header: `.lc-header` = h2 · `.sub` (sub-tabs, nowrap) · `.sec102` (the sections, `.e102` when there are none). `rows102(v)` unwraps v77 / lc-ui's `.lc-active-group`.
- Rail: `#tabs button[data-lb102]::after` (Courier 9.5 px), gap 18 px (15 px and 58 px icons under 1,300 px height).
- Needs you: `.nd64.sq98.w102` 68 × 56 with `.nw102`. MISSIONS: one `<i>` (`msN102`). Path seal: 🧭.
- Top bar: `b.st102` = `em` stage · `.br102` bar · `small` "+30 → +250"; `place78` runs when `#info47` changes width (`RO102`).
- Mass: `G.v102.mass`; the seal `#ch33.sl102`; `massWhy102` (vacation running or booked, crew status).
- Page pass `pass102(t)` = `rows102` · `para102` (`PARA102` / `NOPARA102`, `V102.para` 90 chars and 2.3 lines) · `lock102`; `grow102(v)` after `fit71` (zoom on the page's children, `data-gz102`, binary search to `V102.grow`).
- Text size: body `ts115` / `ts130` → `.page` zoom 1.403 / 1.586; `localStorage["gg-ts102"]`.

## v103 — the tabs regrouped  [DECIDED 2026-12-08, Session 48]
- One rule: **a tab shows groups, a group shows its sections**; members that are the same thing seen another way become a switch in the sections row (chips for Recruit · The List · Prison List, a drop-down for VIEW, LEDGER and PRICES) instead of tiles of their own.
- Groups: Missions (The Path · Jobs · Quests · Expansion · Records), Operations (Business with Open Projects, The Flow, Estate, Farms & Labs, Stock; one Prices), Logistics (Network · Fleet Shop · Runs · Routes), Family & Crew Recruiting (Recruit · MUSCLE · EXPERTS · Poaching) and People (Roster · Wall), Finances › Law (Bribes & Law · Risk & Heat · Arrangements · Ledgers), Codex (Start here · Encyclopedia · Story · Products · World · How to Play).
- Section keys never change; names on screen come from `NM103` / `SUBNM103`, small group labels from `GRP103`. A group's tutorial ⓘ lists what it holds.
- Codex › Start here: five cards in one row, the open step gold with GO, the later ones grey LATER, the done ones DONE.
- Menu › Comfort: Reduced motion (`body.rm103`: no animations or transitions), Replay the tutorials.

## v104 — the pages  [DECIDED 2026-12-08, Session 48]
- **The map tells you where you are and where to start:** a breadcrumb beside 🌍▾ (each step clickable), a gold pulsing START HERE seal on LA while the Path is young, and the lock's reasons on hover (sticks after 3 s).
- **Lists open on what you can do:** Jobs opens on ✅ Can do now (grouped by organisation), the Circle's empty page is one GO, Recruit shows the open sources and folds the locked ones.
- **Buying starts from the kind:** the Catalogue is seven cards (icon, owned, cheapest, BUY ›) → the kind's buildings → the buy window; the Path step's kind wears a gold 🎯 PATH STEP.
- **Less on the page:** STAGES one drop-down, empty stages shrink; the Organigram only 🪑; The Books' cards in NUMBERS; Nonna's match a Needs-you square; ranking cards say what they WANT and GIVE.

## v105 — the owner's four pictures and the popup pass  [DECIDED 2026-12-08, Session 49]
- **Every box earns its place:** the person page's STORY and FAMILY TREE tiles show their content (the goal and its bar, the little tree), a single's spouse frame shows the three best matches. Nothing there is an empty picture of a button.
- **No old layouts on screen:** Old profile, Full card, Family card and Full file are gone; one way to see a thing.
- **The breadcrumb is one line with 🌍▾:** same frame, same height, hidden on the world map, the middle folded into "…".
- **Holdings cards** show what the holding is made of: the branch icons, lit when owned, and the co-founders seated.
- **Popups read across the room:** small popups drawn up to 1.3× larger, nothing under 12 px; story popups are big posters whose choices rise in and lift, in the A–D colours; the front page is cream newsprint.

## v106 — one map box, the seat picker everywhere  [DECIDED 2026-12-08, Session 50]
- **One box on the map:** the place on top (the world or the path), the view row under it, the panel under that — one gold frame top left, no second globe, no floating district card, filters four a row.
- **Every choice of a person is the seat picker** (golden rule 20): no browser drop-down lists people anywhere.
- **The picker reads across the room:** 2,160 px, 19 px names, 20 a page in two columns of ten, NEXT 20 bottom right; SORT (best fit, most willing, name, a skill) and SHOW (free first, everyone, only with a job).
- **The job tag** in every box: the position and its own icon (the branch's building, the holding, the Organigram's line icon, the Bone 17 ladder), red La Cattedrale · purple Bone 17 · blue the holdings; "No Job Listed" dashed and plain. People with a job come last.
- **No empty screen:** a dark layer with nothing on it brings the last window back or lifts.
- **Portraits:** four styles mocked up in `docs/reference/mockups/v106/` (A La Luce, B La Banconota, C Il Manifesto, D L'Inchiostro); D with warm shadows (no dark sockets, no hollow cheeks). The owner picks.

## v107 — the Organigram by tiers, the Bone 17 tree, Sit-downs, "how do I get there"  [DECIDED 2026-12-08, Session 51]
- **The Organigram left to right:** Pope · Council · Capos (one per state or country) · Made men (four, ＋N) · Branches (four columns); − / ＋ between the tiers.
- **Bone 17 the same way:** crown → commander → lieutenants → crews, hustler on top; WHERE on the left by region and city.
- **Sit-downs:** organisations left, four chairs filled by right in the middle, the chosen table right.
- **Nothing is a dead end:** a blocked action explains what is missing, gives ways to get it and takes the player there with the thing lit (a gold pulse and a 👉 bubble); TRACK IT tells the day it opens.
- **The seat picker opens on Everyone**, best fit first, jobs last.

### v107b — ❓ HOW everywhere  [DECIDED 2026-12-08, Session 51]
- **What is a lock:** a 🔒 box (`.lockbox`), an element whose text starts with 🔒, a 🔒 tile or chip, a `.pill.lock` that says locked / not discovered / needs, a `.lk` row, a boost slot `.bs40.lock`, every switched-off button. Each gets `data-how107` (the element itself when it is a button, a chip or a tile — a switched-off button is switched on as `.dz107`) or a small gold ❓ HOW after the line.
- **What is not:** arrows and page dots, a view switch (This / Last month), a button that would undo nothing (STAND DOWN with nobody on guard), good news ("Keep it that way"), the Recruit's "N locked" fold, a bare 🔒 or a count — `data-ok107`.
- **The reason:** the tip, the title, the text after 🔒, a known reason (`WHY107`: Start here's later steps, ASSIGN BEST, GIVE THE ORDER, a locked research node), the popup's red line, else "“X” is not ready yet."
- **Kinds added:** hold (a company with a Head), deal (deals seen through), metp (people to meet out), design (a designer drug), war, goals, path (the step before), join (one of ours), news, fall (a fall guy), rsch (research points), trip (a trip abroad).
- **The fallback** (`look107`) when no kind is read: the page the text names, the closest search hit, the Path's next step, the search.

### v108 — the Consigliere's whisper  [DECIDED 2026-12-08, Session 52; numbers PROPOSED]
- **Where:** one line in the bottom strip, left of the clock (`#wh108`, 56–76 px high, at most 960 px wide, never over the church card or the page); the toasts shrink to stay left of it. Main window only.
- **What it says:** 🤵 THE CONSIGLIERE · ⚠️ A WORD, DON VIRELLI (a mistake) · 🔒 STUCK? · 🧭 THE PATH · 📖 THIS PAGE · 👉 WHERE TO START · 💡 A TRICK; the text in 16 px serif, at most two lines; SHOW ME / GO lights the spot (`spot107`) or opens the page; GOT IT retires; ✕ lets it go (it may come back once).
- **Order:** mistakes → the same lock twice → the Path (standing still 30 s, not on Missions) → a first visit (4 s in, the first 34 s) → where to start (standing still 20 s) → a trick (standing still 45 s).
- **Limits:** one a page visit (mistakes excepted), 60 s apart, 6 an hour; Quiet = mistakes, locks and the Path, 4 min apart, 3 an hour; never on top of a popup, the front page, the deal sheet, the search, the tutorials or a lit spot; each hint twice at most; a mistake rests 10 min and resets when the trouble is gone.
- **Kept:** per player (`localStorage`), never in the save; Codex › Start here › Tips & Tricks lists every hint seen with GO and ↺ AGAIN.

### v109 — the portraits in style D, a background for everyone in Recruiting  [DECIDED 2026-12-08, Session 53]
- **Portraits:** style D (L'Inchiostro) for every face: 4 px ink outline, flat skin with two hard shadows (the right side, the jaw) and a hatched third, a soft blush and two highlights, eyes with lids and creases, the nose's side shadow, lips, hair with strands and a shine, the city at night with lit windows and a moon behind. **No rim light** (the mockup's teal lines are removed). The outer box stays `100 × 120` (`fc75 d76`, marked `data-ink109`), so the v85 job props still sit on top.
- **Inputs:** gender, age, origin, role (`role75`), scars (`scar76`) — nothing new is stored. Luis: slicked dark hair, stubble, dark suit, red tie, always.
- **Backgrounds:** six sentences for every person in Recruiting, by kind; the last sentence from their own file. 📜 (`.bg109`) beside every name on the Recruiting pages; outside Recruiting none.

### v110 — the person page tightened, SOCIAL, Close shuts all, the tree in job colours  [DECIDED 2026-12-08, Session 54]
- **Person page grid (`.pf49.v110`, 1,800 px):** columns 500 · 1fr · 300 · 300. Column 1: the picture (5 : 6, 500 × 600) and the spouse box under it. Row 2: the skills over the middle two columns. Row 3: the family panel, STORY / FAMILY TREE. Column 4, both rows: 🗣️ SOCIAL (gold, 1.5 shares of the height), PROMOTE, HOLDINGS, BONE 17, LA CATTEDRALE, ESTATE.
- **SOCIAL:** gold gradient #8a6420 → #fff0b8, dark ink, a slow shift (4.5 s) and a shine (3.2 s); off under reduced motion.
- **Closing:** Close / ✕ shuts the stack; ◀ BACK (bordeaux, in the banner) steps one; the person page's ◀ ▶ follow the history of people opened (60).
- **Tree boxes:** border 2 px + a 4 px ring in the job colour (c #d23a3a, b #9a5ad8, h #3d8ad8, none #6b5a44); a strip at the bottom with the icon and the title (11 px, two lines), tinted in the same colour; "No job listed yet" in plain italic; a child "Too young for a job".

### v111 — one frame for every popup  [DECIDED 2026-12-08, Session 55]
- **Head:** kicker 12 px Courier, letter-spacing .16em, uppercase, #a8937a; title Palatino 22 px #f3e6c8, no uppercase; the line under it Palatino 14 px #cbb994; icon 28 px with a gold glow; the head sticky, the dark red bar of v62.
- **Corner ✕:** 36 × 36, radius 9, border #80633e on #1a1210, 12 px from the top, 14 px from the right (the person page: inside its header row, right of ◀ ▶).
- **Foot:** sticky, buttons in Courier 12 px bold, uppercase, radius 9: gold #7a5a1e → #4a3410 with #e2c271 border (go); bordeaux #6a2226 → #3a1114 with #b85a52 (danger); plain #2a1d19 → #160f0d with #80633e (close, back, open a file). Close is always the last button; a text line sits at the left.
- **Size:** a popup narrower than 1,300 px is drawn up to 1.3× (within 92% of the view); a popup taller or wider than the view minus 32 px is drawn smaller, down to 0.8 [PROPOSED]; text never under 12 px on screen.

### v111b — the poster popups, one chapter popup  [DECIDED 2026-12-08, Session 55]
- **Posters (trade screens and stories):** the painting stays; the kicker sits inside the painted title as its first line — Courier 13 px bold, .18em, uppercase, #e6cf9a with a black shadow; the ✕ is the same 36 × 36 corner button on a see-through dark (#1a1210d9), the date moves 64 px from the right. Trade screens: the title in ordinary letters, the foot as v111 (Pay / Send gold, Cancel plain).
- **When a poster has a ✕:** a trade screen always (= Cancel); a story from a candle (= decide later, back to the candle for 2 days); never a story that must be answered now.
- **One chapter popup:** `.p62.ch78p`, 1,100 px; the Path's kicker THE PATH · CHAPTER n · x / y STEPS (· SEALED / · YOU ARE HERE), the arc as the first line, the step rows of the Missions page (`.cc59` / `.sr59`).


### v112 — the story posters  [DECIDED 2026-12-08, Session 56]
- **Kinds and colours:** tag `.kt112` top-left (Courier 15 px, 800, .2em, dark text on the kind's gradient; TROUBLE white on red), the chapter `.cp112` under it (13 px on black). Accent `--k112` / dark `--kd112` / background `--kb112`: MAIN #e6c46c on crimson-brown · FAMILY #e8b86a on brown · QUEST #8cc4ee on navy · TROUBLE #ff6a56 on black · TEMPTATION #f0a0c8 on plum · DON #f0cf7a on dark gold. The border and the 7 px outer ring take the accent.
- **Type:** the story 21 px "Iowan Old Style", "Palatino Linotype", Georgia; line height 1.6; ≤ 62ch; #f4e8cf; the drop cap 66 px in the accent. Choices 19.5 px, their line 16 px, the tag line 14 px; chips 14.5 px.
- **A choice:** a grid — the seal (56 px wax: A green, B teal, C amber, D red; ring 4 px = risk green · gold · orange · red) and the text; the chips `.c112` under it: green gain · red cost · gold neutral · violet 🎲 · the accent for ⏳ / 📰; a person chip carries a 22 px face. Locked `.lk112`: faded, the price and ❓ HOW.
- **Poster sky** per kind (`SKY112`), figures per kind (`FIG112`), the mood layer animated by transform / opacity only.
- **The receipt** `.rc112`: bottom centre above the dock, 980 px, the kind's border, YOU CHOSE, chips (count-up 0.9 s), what comes next, 🎯 YOUR GOAL NOW with a gold GO ➜; 11 s, held under the mouse; sits under `#modal`.

## v113 — the one road (Session 57)
- **One spine:** the Path is 20 chapters in four acts — Bone 17 · The Street (Corner Crew, Block Hold, District Edge, Power Play, Full City Lock), La Cattedrale · The Cartel (The Crypt, The Seed, The Alchemist, A Second State, State Cartel), The States (Multi-State, National, Multi-National, Continental, Global), The World (Hyper-Cartel, Shadow Empire, Phantom State, Cartel Dominion, Sovereign World Order). 3–7 steps a chapter; every step is a thing you do in the game and has GO and HOW.
- **A poster opens every chapter:** two paragraphs, THE OBJECTIVE with its steps, four choices that give names (The List, a professional, a lawyer), a kilo, a rival spot, standing or heat. Sealing a chapter gives a gift of names and queues the next poster.
- **The roles:** Bone 17 = lieutenants over crews, the Set Commander over a city, the City Crown. La Cattedrale = the Council, made men, capos over a state or a country, L'Alchimista with a research lab and a scientist. No capo for a district; no made men in Bone 17's plan.
- **Seven steps a plan:** Los Angeles, La Cattedrale Ascends and every city. A city: Soft Entry · The First Corner · A Lieutenant on the Street · First Friends (a port: The Harbour Friends; the border: The Lab by the Line) · The Set Commander · The City Crown · X Belongs to Us. Its seven posters come one by one, each when the plan has done the step before.
- **The kilos:** a common drug early (3 kg, 12 kg a month; picked per game), 40 kg of anything, then our own designer drug (10, 50, 200 kg a month) [PROPOSED].
- **Stories wait:** nothing opens by itself; the candle waits. Stories that came on a date now wait for their chapter.
- **v113b — the story's flair:** every poster's left side carries THE SCENE (italic, a paragraph of place), a quote with a gold rule and its speaker, and ON THE STREET (a bordeaux label, one rumour). Hand-written for chapters, city steps and named stories; by mood and kind for the rest.
- **v113b — no dates:** quests have no deadline ("no deadline — when you are ready"); the Don's decision waits as long as it takes.

## v114 — popups part 2 (Session 58)
- **The story flows:** the poster's left side is one running text in the story's font — the story, the scene, the quote as a sentence ("…," says Sal.), "Word on the street:", and THE OBJECTIVE last. No box, no headings (the owner: "make the text flow from the upper part to the lower part and make it fun to read").
- **Files like the person page:** title on top; left a picture (a portrait; a night scene with the place's emblem and a ribbon; the city's night plan) with two rings at its foot (level and crew, purity, conquest and heat, owners and branches, on guard and the chance to stop a strike, trust and years …) and the facts under it; middle the numbers in one row and the file's content; right a rail of large buttons — the gold one is the main action, plain ones open a panel over the middle (✔ DONE, Esc). Nothing is rebuilt: the old buttons are moved, so they work as before.
- **The HQ** keeps its three columns; three rings under its picture (defence, attack, cover). **The trust document** reads as a broadsheet: three columns, the title and the signatures across.
- **No popup scrolls inside:** a long list goes into 2–4 columns, a long table splits side by side, a body of many parts goes into newspaper columns, and the popup grows wider (up to 1,820 px) before it is drawn smaller (never under 0.8).


## v115 — the name in levels, popups part 3 (Session 59)
- **Levels:** each name (Legal, Underworld) is a level Lv −3 … Lv 10 with a bar that starts again at every level. To rise: 100 · 250 · 400 · 550 · 800 · 1,100 · 1,500 · 2,000 · 2,700 · 3,600 (Lv 0 → 1 … Lv 9 → 10), worked out level by level: (a day from the seats and buildings a typical empire holds at that level × 30 + about a month of one-time gains) × 3½–4½ months (`PLAN115`; three game years from Lv 0 to Lv 10). Each level's row in 🪜 Levels shows its months and, in its tip, the working; below zero 150 a level. Every old gate reads `earned115` = the floor of the level (`EF115`: Lv 1 25 · 2 60 · 3 100 · 4 150 · 5 250 · 6 350 · 7 450 · 8 600 · 9 750 · 10 900; −1 −250 · −2 −600 · −3 −1,000), so a lock opens at one whole level. A new game starts on Lv 0. Old saves keep their place (`from115`).
- **Falling:** a quarter under the level's start drops one level; you land at 75% of the lower bar. Needs you warns while the bar is under its start.
- **One-time gains** (missions, quests, milestones, nights, the Path at the chapter's seal, contracts a tenth) go through one pipe, capped at 40% of the level's bar a month (losses at 60%); the rest is cut and shown in the month's line. [PROPOSED]
- **Every day** (the owner's numbers): lieutenant, commander, the best hustler .25; made man, capo .5; High Command and city crowns .75; trap house / warehouse .25 · .35 · .5 by size; lab / farm .5 · .75 · 1; researcher .25; holding .75, branch head .5, operational manager .25. Above 8 a day the rest counts half [PROPOSED]. A specialist hired: +3 once [PROPOSED].
- **The gold box:** in The Flow each lieutenant's best crew of last month (`c.lm28`) wears gold for the month, with a tip.
- **The ★:** professionals and lawyers allow one ★ more at Lv 3, 5, 7 and 9 (lawyers: Legal, or Underworld two levels lower).
- **The breakdown** (`full53`) opens on 🪜 Levels: every level with its bar, what it opens, the current one lit, then what pays every day.
- **Popups part 3:** 25 money, missions and organisation popups in the v114 file frame (picture with rings, the middle, the rail), the office table split in two, a body's locked ways behind 🗝️ in the rail.

## v116 — the full-file check (Session 60)
- **What was checked:** eslint over all 100 scripts with the real-bug rules; a heavy game (401 buildings, 556 men, 180 days) on every tab and section with page errors and console warnings captured (0 / 0); `dup.js`, `reach.js` (APPLY: nine dead pieces removed), duplicate CSS rules (none); `lag97` profiles.
- **Where the lag was:** layout, read again and again inside the page fit — never game logic. A page of 14,000–28,000 nodes costs 50–300 ms per full layout.
- **The fixes:** the paragraph pass reads first and writes once (`para102`); crew badges draw their portrait in view (`LZ116`, `IO116`, initials `.lz116` until then); the family tree measures its natural size once a draw (`nat89`); an unchanged page is not fitted again (`MO116`, `real116`, the outermost `fit71` wrapper; a refit by hand gives the same page — `v116.js` checks every page).
- **Rule for new code:** read every size you need, then change the page; never alternate. A new fit pass sits inside `fit71` so the guard covers it; code that changes a page outside a render must change its DOM (the guard sees it) — a change kept only in `G.ui` needs `fit71(t,1)`.

## v117 — alerts that name the thing (Session 61)
- **The row:** squares as before (v98), each with a class colour (pause pulses red, important gold, can-wait plain), a candle in the top-left corner that burns down to a deadline (red and fast in the last days), the count of named things, and ✕ (to the desk).
- **The hover card** (`#hc117`): the speaker's portrait and words (Underboss / Consigliere / Nonna / the street / the law / security / the books by kind), the class tag, then one row per named thing (icon or face, the name, where and what is wrong, GO). It pins after the usual delay; Esc or a click outside closes it.
- **GO:** the rail button, the sub-tab and the section ripple in turn, the popup opens, and three yellow rings wave on the exact button with a label ("👉 Click: PAY $250,000"). It stays until that button is clicked (or Esc, or two minutes).
- **The Consigliere's desk** (＋): manila folders — ON THE DESK (closed by you; each keeps its items, GO, BACK TO THE ROW, DISCARD), WAITING BEYOND THE ROW, and the reports in a fold. A matter that no longer needs you gets a red rubber stamp (PAID, KEPT, SEATED, HELD …) and slides out.
- **The pause:** IT CANNOT WAIT (a card with the items and GO, 📂 LATER → the desk) or a report with ⏸ THE CLOCK STOPPED; the clock runs again on close.

## v118 — the people engine (Session 62)
- **The Registry:** one list of everyone (family, crew, contacts, officials, rivals, professionals, specialists, lawyers, locals, the world fill, the parish, the cousins, the pre-made recruits, the pool), each with a job tag (64 tags in ten groups: the street, the law, politics, money, trade, care & church, press & fame, inside men, family, ours) and what they are there for.
- **The world fill:** every city gets its people: locals on their own streets, the jobs nobody had (security guards, bank managers, jewellers, curators, armoured-truck drivers, dispatchers, prison guards, car dealers, estate agents, builders, union bosses, dock workers, pilots, ship captains, bankers, accountants, doctors, nurses, chemists, journalists, arms dealers, celebrities, athletes, art dealers, truckers, casino bosses, mechanics, teachers), professionals, specialists and lawyers. Names of the city's language; a face of the place.
- **Profiles fill themselves:** the person page's title is the job and the city; gender, age, face and clothes come from the Registry; six sentences of background (where they work, where they came from, what they are to us, one tie, their Sunday, their hook).
- **Ties:** RELATIONS opens with 🕸️ TIES: 1–4 cards (🏠 family, 💼 work, 🤝 friend, 🗡️ enemy). The hover reads four sentences: how they know each other, since when, what happened, and why the opinion is what it is (what happened, then their natures). Every friend and enemy card reads the same way.
- **One draw:** nights out (strangers on the guest list), contacts as rewards (also a quest's), introductions, favours and suitors draw from the Registry by job and city; each new name raises "A new name: …" and goes into the log.
- **The city page:** People ends with 🧰 WHO ELSE WORKS HERE — a box a job, the names in it; green = we know them.

## v118b — the hierarchies, blood on the tree (Session 62)
- **Ladders:** cartels (Jefe · Lugarteniente · Jefe de plaza · Célula commander · Sicario · Halcón · Mula · Contador / lavador · Afiliados; the titles of the outfit's own culture for the Italian, Russian, Balkan, Japanese, Chinese and Nigerian ones), gangs by set (Shot caller / OG · Lieutenant / coordinator · Soldier · Baby gangster · Associate / hang-around), motor clubs by chapter (Founder · President · Vice President · Sergeant at Arms · Road Captain · Secretary · Treasurer · Enforcer · Tail Gunner · Chaplain · Patched Member · Nomad · Prospect · Hangaround), La Eme by yard (Carnales, shot callers inside, emissaries, tax collectors).
- **Made with people:** 76 outfits, about 6,600 seats, adults only. A cartel has 2–3 regions (its real cities) with two plazas each; a gang has a set in every LA district it holds (its W.people stay the set's tops) and one in every other city it holds; a club has a chapter in every city. **Real places:** an LA set sits on its district; a San Diego set on one of the zones (the rough ones first); a set elsewhere on the city's own place and one of its real streets (v91), so the set reads "Chicago · King Street set".
- **Succession:** a seat that opens (killed, taken, arrested, gone) waits 2–72 days (a disciplined cartel ≈ a week, a loose gang ≈ three weeks [PROPOSED]); the best one below moves up (their own people first, then the same unit, then the outfit), and the bottom fills with a new face from outside. A man we hold and let go sits down again if his seat is still free. A month brings arrests and men walking away, mostly at the bottom.
- **?? until known:** a seat shows ?? until we learn the name: ask around (v34) gives the tops, a sit-down (v46) the tops, a man in the cell his own set, a raid the set of that spot, a turned set its own people, a local we met the man they know (35% of the tree has a tie to a local), 🔎 FIND OUT pays the street ($1,500 at the bottom … $25,000 for the top [PROPOSED]).
- **Blood on the tree (owner):** the last one who fell from a seat stays beside it for a year: a small portrait crossed out in red (⛓ when taken), with the sign of who did it on its top right — our crest (Bone 17 on a gang or club, La Cattedrale over a cartel or La Eme) or the other outfit's emblem; the hover says who, when, and who will not forget. BLOOD · LAST YEAR in the side column lists who hit them and how they stand with each.
- **Grudges, balanced [PROPOSED]:** a rival's hit costs the doer 12 / 6 / 3 with the victim's outfit (top / middle / bottom), a third of that with its friends; our hit costs us with the victim's friends 8 / 4 / 2 and gains 3 / 2 / 1 with its enemies (an outfit outside the old relations, a club or a small set, takes our kill itself: −20, an abduction −10); at most 15 a month from our blood with one outfit; 15% of a grudge fades each month.
- **The rivals do it too:** about six hits a month in the whole world between outfits that share a city and stand at −30 or worse (gangs, clubs against gangs, cartels over a market), a quarter of them abductions (the man comes home 10–40 days later, or is found dead); half the months a cartel sends a gang that works for it against a gang that works for its rival (Sinaloa's Sureños against CJNG's MS-13); a week of a gang war (v16) leaves a dead man on each side's tree a third of the time. The tops are rarely reached (3%).
- **The tree popup:** from the organisation's file (🌳 THE TREE): units on the left (sets, chapters, regions, yards), the numbers, the top band, the unit drawn like the Organigram in the look of its kind, LATELY and BLOOD · LAST YEAR; a ?? opens the ways to learn it; a known face opens the person's page. One view at 1440 and 1294.


## v119 — places with a focus, the person's file, one age (Session 64)

- **Focus per place:** `FOC119` (every city and region id → "main|side,side"), `FOCD119` (LA districts and San Diego zones), never random (`focus43c` and `kind113` follow it). Kinds `FK119`: 💊 deal, ⚓ sea, ✈️ air, 🛂 border, ⚗️ lab, 🏭 wh, 🌾 farm, 💰 wash. The main focus adds +25% to its kind of building (`fx38`), a side +10% [PROPOSED, `V119`]; the focus opens slots (`slotsFor`: farm / lab / warehouse room, docks, a tunnel, a strip). Shown on the city page (`.fb119`) and the district panel.
- **The person's file** (`file119(n,tab)`, stacked): the portrait, the facts (age, gender, height, origin, job, lives, answers to), WE KNOW THEM / A STRANGER, and one box with three parts under each other (the owner: "no different tabs … all in one box") — 📜 Background 8 sentences (`bg8_119`: the old background cleaned — no repeats, no stat lines, one colon, the name turned into he / she — plus where born, the family, a tie, what moves them), 🧠 Character & personality 6 (`ch6_119`: the best, second and worst skill in words, the strongest trait, how they hold under pressure, a habit and what they think of Luis), 👤 Looks 4 (`lk4_119`: height and build, skin / hair / beard / eyes / scars from the portrait's own numbers, clothes and one thing they carry, the voice and the walk, or the ink). ⬇ CHARACTER INFO at the top right downloads the facts and the three parts as a .txt (no picture line: the owner's word). Every 📜 opens it.
- **The hover card** (`#hc119`): a name we know → face, job, place, the opinion, two lines of each tab; a stranger → what is said (`rumours119`: two rumours, one may be false) and only what can be seen. [PROPOSED: 3 / 2 / 2 lines, 2 rumours.]
- **Faces people remember:** very tall, very short, ink on the face, two scars, red hair → +2% risk each on a heist or a mission (at most +6%), 0 when the crew has a disguise. **Clothes by rank:** a lieutenant or made man leaves the hoodie; a capo, commander or crown wears a suit; the High Command a black suit with a gold tie. **Ink:** gang and club people carry their outfit's letters, their set's mark, teardrops for the dead; 🖋️ READ THE INK in a tree names a ?? of a set where we know one face (once a month a set).
- **One age** (golden rule 23): `age44` reads a hand-written bio's own age ("Adri is twenty-nine") and `AGE119`; the portrait (`pp109`) and the texts read `age44`.

## v120 — painted district cities (Session 65)

- **The owner's posters are used whole** (title, seal or flag, landmark), like Los Angeles's painting. Each is a district city: the districts are traced from the poster with `tools/measure_city.py` (seeds per district, the city's outline), never invented.
- **One painted level for every city:** v55's San Diego level became generic (`PC120`); the state panel's card reads OPEN THE CITY MAP, the crumbs read state › city › district, the ladder and the wheel go to the city's first district, and the map window works the same (golden rule 13).
- **Fresno (9 districts):** Woodward Park, Bullard (rich, shops), West (farms), Hoover, Fresno High-Roeding (nightlife), McLane (the airport, industry), Downtown (wash), Southwest Fresno (warehouses), Roosevelt (labs, farms). The powers are the city's three strongest gangs; eight real streets a district; a focus per district.
- **Every district is linked** (golden rule 18): someone of the street with a background, a free slot, a district official, heat, a project place and an estate place; San Diego gained the same (project and estate places per zone, someone of the street in every zone).

## v121 — the city links (Session 66)

Background mechanics that tie the cities to each other. Tier 0 runs always, even for a locked city; tier 1 starts at first contact. All numbers [PROPOSED] (`V121`), explained in the ⓘ of the city page's Links tab.

- **Roads and sister cities.** Every city is on a road (33 hand-written: I-5, I-10, SR-99, I-15, I-95, I-94, the San Ysidro crossing, the Ambassador Bridge …; a city without a row is tied to its two nearest within 1,500 km; islands have none). Six sister pairs share a road and a story: Los Angeles ↔ San Diego, Fresno ↔ San Jose, San Bernardino ↔ Santa Ana, San Bernardino ↔ Las Vegas, Miami ↔ New York City, Detroit ↔ Chicago.
- **The echo of a name** (tier 0). What we are in one city is heard in the others: 5% within 200 km, 2% in the same state, 1% in the country, 0.3% on the continent, nothing across the sea; a bad name travels half as fast again. The echo moves a third of the way each month and is kept apart from the earned name. Every 10 points of echo change the first-contact cost by 1% (at most 25%) and the talks' chance by a point (at most 10).
- **The state's word** (tier 1). Each level of our Underworld name in the state takes 5% off the first-contact cost of its cities (at most 30%) and starts the city's partner cartel 3 points warmer.
- **Real local outfits.** San Diego and Fresno are held by their own crews, not the generic eight: Logan Heights, Sherman, Lincoln Park, the West Coast Crips, Shelltown, the Oriental Boy Soldiers and Sidro; the Fresno Bulldogs, the Norteños, the Mongolian Boys Society and the Dog Pound. Each is an organisation with a file, a tree, relations, a house to raid and home districts; the country-wide names keep their real, smaller strength there. A district's panel says who holds it.
- **Mother chapters.** A motor club's founding city is its mother chapter (Hells Angels and Vagos in San Bernardino, Bandidos in Houston, Outlaws in Chicago, Mongols in Los Angeles, Pagans in Philadelphia, Warlocks in Miami, Highwaymen in Detroit); the club is one tier stronger there and its national officers live there.
- **Sister chapters remember.** A hit on an outfit is remembered where it has people: half in the same city, a quarter within 200 km, a tenth beyond, double in the mother city (a shot-caller −30, a lieutenant −20, a soldier −10, a raid −15). The memory fades 15% a month, a treaty warms the same way, and a raid on a set that remembers us is up to 5% riskier.
- **The news travels.** A crackdown, a crown, a kill at the top or a raid is a headline within 400 km and in the sister city a week later: heat +1 and one more patrol for 30 days, and a line in the ticker.
- **Prices ripple.** A seized load (+6%), a crackdown (+4%) or a flood of 150 kilos in a month (−6%) moves the street price in that city at once, half as much one road away after two weeks and a quarter two roads away after four, for 30 days (±12% at most).
- **Heat follows the cargo.** A city we shipped to in the last 30 days is a lane: a crackdown at one end raises the other's base heat by 5 and warms its districts a little each day.
- **Family across the map.** Every hand-written recruit whose background names another city has a relative there (159: a brother with a car shop in Miami, an aunt who teaches in Fresno …), and locals of cities on one road are cousins, in-laws and godparents. They are worked out from the seed, never stored, have a page, a face and a background, and both sides show the tie (🧳 FAMILY ELSEWHERE; "Family elsewhere" in the file).
- **A city opens.** "X has heard of us": the relatives of our people are met at +20, a contact we know gives a letter of introduction to a tie there (three at most, once per tie), the locals start from the echo, the partner cartel from the state's word.
- **The sister's gift.** When a city's story is told (its crown), the sister city's first step is free: the poster's four choices read FREE; if that step was already taken its cost is paid back. Los Angeles gives but takes none.
- **The Links tab** (the city page, both windows): five boxes on one view — roads and sister city, the word about us, family here, the streets (the outfits with their strength, banner and home districts; what they remember), news · prices · heat. A city named there opens its own Links.
- **For every later city:** its roads, its sister, its real outfits and a club founded there are rows of data; `city.js` checks the road, the echo, a tie from Los Angeles, a headline to the sister city and the Links tab.

## v122 — the owner's play-test (Session 66)

What the owner saw while playing, fixed in one version. Numbers are [PROPOSED] (`V122`) and explained in the ⓘ of the page they show on.

- **The building file.** Under the numbers a red strip says THIS HOUSE NEEDS with one chip per missing thing (4 baggers, 1 guard, a corner crew, a runner, product for a crew); a chip opens the exact picker for that seat. ⚡ FILL THIS HOUSE first shows who goes where, the fees and the wages; nothing is done before the answer. The rows are Upgrades · Crews · Bagging crew · Guards · Drivers · Parking. A crew is a card; a click opens its tree with the hustler on top. Parking is one row: the street, the garage, ＋ a garage space, EMERGENCY last; a car is dragged between street and garage; a free space offers our own free cars first; every vehicle box shows its kilos a trip and its heat. Every person and vehicle has a small ✕ that asks first and says what we lose; either answer brings the file back. Bottom right: HEAT THIS HOUSE MAKES a month, with the list on hover (a crew selling on the corner, its weapons, cars on the street). Boxes and text are larger.
- **The alert.** The crew-short alert says **MISSING: 1 guard** in bold and its GO lights the empty place. With nobody idle the alert says "Nobody is free — recruit" and its GO opens Recruiting. One button 📂 LATER in the row puts away everything that does not stop the clock.
- **The Flow.** One box per city (LOS ANGELES, SAN DIEGO …). Every flow line (a set's row) starts with its Set Commander on top of its own drop points: the city's drop point with the kilos of each product a month from the running deals, "this house" for deals dropped at the house, and every warehouse or lab linked to it — a line can have more than one. A click on a drop point opens its deals (move a deal to another drop point, end it, link a warehouse, add a deal); a warehouse box opens the warehouse. The corner crews sit two by two in a square with the lieutenant at their left. Nothing is cut off at the right: the page draws as large as fits (between 88% and 145%); sets that do not fit are chips in the city's header, other cities fold to their header.
- **Deals.** Running deals are listed in Trade Deals only (Your trade deals: OPEN and CANCEL, which asks first); the Deal Book and The Plug show what is on offer.
- **Missions.** The MISSIONS chip stays behind the open window. After COLLECT, closing the receipt returns to the list while a reward still waits.
- **The Organigram** shows one capo seat, Capo California; a new seat is made only with ＋ A new capo.
- **The promotion window.** Every rung above the one a person holds shows its own needs and its own button: PROMOTE when they are met (straight to that rung), 👑 BY MY WORD otherwise, with what is missing in its tip *(v129, golden rule 26 — was NOT YET)*.
- **Lieutenants.** *(the layout is v129's now — see "The three rank pages" at the end of this file.)* On top the lieutenants (✕ steps one down, after a question) and who can be made one — green cards with MAKE LIEUTENANT, red cards with the reason (level, loyalty, busy). Below, the sets that need a lieutenant and the standing orders. **Standing orders fill themselves:** each takes the most loyal free made man; there is no picking and no alert.
- **Standing orders (v122b, the owner: "instead of lieutenants … laundering for each state by a capo and for the rest for each city by the commander of that city", then "each should have a by state / city box … the bars per state / city … as pop up and also remove this from the lieutenant tab").** Nobody is picked for an order. 🧼 Laundering: the capo of a state washes the dirty cash above the limit through the fronts in his state. 💊 Street (a starter line at every trap house that has none) and 👥 Crews (idle people onto the building crews, Mondays): the Set Commander of a city, at the buildings of his city. 🔭 Scouting (Mondays): the Set Commander of Los Angeles — gang intel exists for its districts only. **Where:** Family & Crew › La Cattedrale › Capos shows 🧼 LAUNDERING BY STATE with one box a state; Family & Crew › Bone 17 › **Commanders** (new tab, right of the Bone 17 Tree) shows one box a city. A box says who runs it, what he has there and one line an order (running · waiting · off); green = someone runs it, red = nobody (🪑 SEAT A CAPO / SET COMMANDER on the box opens the one seat picker). A click on a box opens its popup: the order bars of that state / city only — setting (the limit to keep, the product), the budget a month, this month, ON / OFF — so every state and city has its own. A place where nothing was set uses the old game-wide values. Each man keeps 2% of the money he handles and his loyalty decides how many days he gets to it (.55 + loyalty × .0045, at most 1) [PROPOSED, the v13 numbers]. Capos and commanders are never put on a corner or a crew by an order. Lieutenants only lead their crews and hustlers: the Lieutenants tab has no orders and sits in Bone 17, right of Commanders (Bone 17 Tree · Commanders · Lieutenants · Street Crews). Old saves: a picked man is freed, the settings stay.
- **Capos.** *(the layout is v129's now.)* On top the capos; below, the open states with the three best made men as one-click buttons (the picker behind "others…"). The districts table is gone; a district capo of an older game is listed with FREE HIM.
- **Experience.** People learn by doing. A seat trains its skills every month (60 points shared over the seat's skills: a hustler charisma, negotiation, intimidation; a runner driving; a guard shooting and strength …; an idle person half). A heist, a raid, a breakout or a contract adds 15 · 25 · 40 · 60 points by size to the skill of the place a man held (half when it failed); a contract 20; an old mission 20. A level costs 40 points × the skill's level. **Potential** is how many levels experience can add to a skill: one, two or three, fixed per person and skill by the seed, shown as stars. **Mentors** work by themselves: the city's Set Commander teaches his lieutenants, the best capo teaches the made men — +50% on every skill where the mentor is better. The person page shows a gold line under each skill, the stars, and the count in the tip ("20 / 40 to Charisma 2 … this month +23 from the seat, +11 taught by …, about 1 month"); the header says "📈 83 xp a month · 🎓 mentor".
- **Alerts after v122:** a debt's GO opens Finances › The Plug › Trade Deals (the ledger cards with PAY live there); a promise's GO lights the next rung's PROMOTE; the "no line" alert brings its flow line into view before it lights the empty corner.

## v123 — the city-links ladder (Session 66)

The 🔗 Links tab of the city page is one ladder, so the player sees what runs, what is locked and what opens it (the owner: "Ok for all").

- **Four rungs:** 🌍 ALWAYS (runs by itself, even while the city is locked) · 🤝 FIRST CONTACT (the talks in the city, or its country opening) · 🏚️ A BUILDING HERE (any building of ours in the city) · 👑 THE CROWN (a City Crown seated). The strip on top and each rung's head show where the city stands: ✔ lit, **NEXT** (gold) or 🔒.
- **What opens the next rung** stands in its head: the missing lines of the map's "what it takes" (a made man to send, the money, the talks; Florida's empire power for Miami; the continent's connections abroad), "Buy or build anything in X", "Conquest n / 5, then seat a City Crown". One button a ladder: ❓ HOW (the HOW window with those things as cards), then 🏗️ BUILD HERE, then 🏴 CONQUEST.
- **Every link sits under its rung**, with a hover tip that explains it:
  - ALWAYS: echo of our name, the state's word, news on the road, price ripple, family elsewhere, one more patrol; the roads (the sister city in gold) and the streets (local outfits, mother chapters, what they remember) as chips.
  - FIRST CONTACT: first contact before → after, letters of introduction, the cartel starts warmer, its people start ±n, family met.
  - A BUILDING HERE: our buildings, our cargo lanes, heat follows the cargo, flooding the street (kg this month / 150).
  - THE CROWN: the City Crown, a crown is a headline, the sister's gift.
- **Colours:** green = runs for us, red = runs against us, plain = runs; a rung not reached is dim and its rows say what it will give. "Gives:" under FIRST CONTACT sums it up in one line.
- **⏳ Coming:** the links of `docs/CITY_PLAN.md` §5 that are not built stand under their rung as dashed chips with a tip (rung 3: a road learns, one lieutenant two towns, the washing city, officials talk, the cartel hears; rung 4: the crown's shadow, tribute upward, refuge, snitch chains).
- **The map:** a locked city's hover card ends with "🔗 Opening it gives: …" (the first-contact discount, relatives of our people, the sister city, the local outfits, the echo).
- No saved state, no new numbers (the ladder reads v121's).

## v124 — San Bernardino (Session 66)

The third painted city: the Inland Empire's warehouse and lab town at the foot of the Cajon Pass. Seventeen districts from the owner's poster.

| District | Wealth | Focus | Who holds it first |
|---|---|---|---|
| Verdemont | mid | lab, warehouse | — |
| Kendall Hills | mid | warehouse, deal | — |
| University | mid | deal, wash | — |
| Northpark | high | wash | — |
| Wildwood Park | high | wash | — |
| Del Rosa | mid | deal | Sureños |
| Shandin Hills | mid | deal, wash | Delmann Heights Bloods |
| Muscupiabe | poor | deal, lab | Delmann Heights Bloods |
| Arrowview | low | deal | California Gardens Crips |
| Perris Hill | low | deal | East Side Victoria |
| San Gorgonio | low | air, warehouse (the old air base) | East Side Victoria |
| Mount Vernon | poor | deal, warehouse | West Side Verdugo |
| Downtown | low | deal, wash | West Side Verdugo |
| Meadowbrook | poor | deal | California Gardens Crips, Bloods |
| Valley College | low | warehouse, lab (the rail yards) | West Side Verdugo |
| Orange Show | low | wash, deal (the fairgrounds) | Sureños |
| South Pointe | mid | warehouse, wash (Hospitality Lane) | Crips |

Every district shows three powers at 5 like every painted district (home outfits first, then the city's strongest). Links: I-10 to Los Angeles and Phoenix, SR-91 to Santa Ana (sister), I-15 to Las Vegas (sister); the Hells Angels and the Vagos keep their mother chapters here. Focus rows are [PROPOSED].

## v125 — the living world (Session 66)

**The month (the 1st).** Numbers [PROPOSED], `V125`:

| What | How much |
|---|---|
| Newcomers | Los Angeles 1–3; up to five more open cities 0–2 each; at most 240 kept |
| Who leaves | 3 strangers: arrested (street jobs, or 35%; back after 120–540 days), dead (over 62, half the time), else moved away |
| A job-seeker on The List | 50% a month for each city we hold a building in |
| People looking for work | 3 a city, 18–45, from the city's own people |
| A friend's introduction | 35% a month; the friend thinks +5 or better of Luis |
| Mass / a clean job / a contract | 30% / 60% / 25% to meet one new name |
| Arrange a meeting | $2,000; $6,000 for law, politics, money, fame; the city must be open |
| Ask a friend to introduce | free; 50% + opinion ÷ 2 (20–95%); once every 30 days a pair |
| The parish | a child 10% a month a couple (22–40, at most 3); a wedding to an outsider when more than eight singles wait; a new family at most 2, eight months apart |

**The Rolodex** (Family & Crew › People): left, the eight groups of jobs (Street · Law · Politics · Money · Trade · Care · Fame · Inside men), each job a box with *known / all*; red = we know nobody. Right, the open job: what it is for, then its people — gold ours, green known, dashed not met, struck out jailed / gone / dead. Few people → large cards with a portrait.

**BY JOB in the seat picker:** one row under the tabs; the list below becomes that job's people; ❓ HOW opens under the row — never a new window.

**No deadlines:** an ask, a project request and a contract wait for the player. A waiting request costs time on its project instead of a date.

## v126 — her words, Santa Ana and San Jose, the late name book (Session 67)

**Her words.** Every social and action button reads for the person on the page: *Warn her*, *Help her family*, *she becomes a made woman*; the tip and the line said afterwards follow. One function (`fem126`) turns he / him / his / himself; a label is turned only while that person's page is open.

**Santa Ana (Orange County)** — a hub and the fourth painted city. Deal and wash: the county seat between the 5, the 22 and the 55, old Sureño neighbourhoods around a courthouse downtown, money in Floral Park and by South Coast Plaza. Market counted as the county seat's (about 800,000 people) [PROPOSED].

| District | Wealth | Focus | Who holds it |
|---|---|---|---|
| Riverview | mid | Dealing hub | Natoma Boyz, F-Troop, Santa Nita |
| Riverview West | low | Dealing hub, Laundering | Natoma Boyz, F-Troop, Santa Nita |
| West Floral Park | high | Laundering | F-Troop, Santa Nita, Barrio Delhi |
| Floral Park | rich | Laundering | F-Troop, Santa Nita, Barrio Delhi |
| Park Santiago | high | Laundering, Dealing hub | F-Troop, Santa Nita, Barrio Delhi |
| Washington Square | mid | Dealing hub | F-Troop, Santa Nita, Barrio Delhi |
| Willard | poor | Dealing hub | F-Troop, Santa Nita, Barrio Delhi |
| French Park | high | Laundering | F-Troop, Santa Nita, Barrio Delhi |
| Logan | poor | Dealing hub, Warehouses | Logan Street, F-Troop, Santa Nita |
| Downtown | low | Dealing hub, Laundering | Lopers, F-Troop, Santa Nita |
| Lacy | poor | Dealing hub, Warehouses | Sureños, Logan Street, F-Troop |
| Santa Anita | poor | Dealing hub | Santa Nita, F-Troop, Barrio Delhi |
| Heninger Park | low | Dealing hub | Lopers, F-Troop, Santa Nita |
| Madison Park | low | Dealing hub | Barrio Delhi, Sureños, F-Troop |
| Centennial Park | low | Dealing hub, Warehouses | Santa Nita, F-Troop, Barrio Delhi |
| Delhi | poor | Warehouses, Labs | Barrio Delhi, F-Troop, Santa Nita |
| South Coast | high | Laundering, Air connect | F-Troop, Santa Nita, Barrio Delhi |

Links: I-5 to Los Angeles and San Diego, SR-91 to San Bernardino (sister). 21 city seats and three officials a district.

**San Jose** — the fifth painted city. Wash and lab: money in the north and the west, Norteño neighbourhoods in the east, the salt marsh at Alviso and farmland at Coyote.

| District | Wealth | Focus | Who holds it |
|---|---|---|---|
| Alviso | low | Sea connect, Labs | San Jose Grande, El Hoyo Palmas, Varrio Horseshoe |
| North San José | high | Laundering, Air connect | San Jose Grande, El Hoyo Palmas, Varrio Horseshoe |
| Berryessa | mid | Dealing hub, Warehouses | Sureños Por Vida, San Jose Grande, El Hoyo Palmas |
| Alum Rock | poor | Dealing hub | San Jose Grande, El Hoyo Palmas, Norteños |
| West Valley | rich | Laundering | San Jose Grande, El Hoyo Palmas, Varrio Horseshoe |
| Central | mid | Dealing hub, Laundering | San Jose Grande, Varrio Horseshoe, Sureños Por Vida |
| Willow Glen | high | Laundering | Varrio Horseshoe, San Jose Grande, El Hoyo Palmas |
| Evergreen | high | Laundering, Labs | El Hoyo Palmas, San Jose Grande, Varrio Horseshoe |
| Cambrian / Pioneer | mid | Dealing hub, Laundering | San Jose Grande, El Hoyo Palmas, Varrio Horseshoe |
| South San José | low | Warehouses, Dealing hub | Norteños, Tami Lee Gangsters, Sureños |
| Edenvale | mid | Labs, Warehouses | Tami Lee Gangsters, San Jose Grande, El Hoyo Palmas |
| Almaden | rich | Laundering | San Jose Grande, El Hoyo Palmas, Varrio Horseshoe |
| Coyote | low | Farms, Labs | San Jose Grande, El Hoyo Palmas, Varrio Horseshoe |

Links: US-101 to San Francisco and Los Angeles, SR-152 to Fresno (sister). 24 city seats and three officials a district.

**The late name book (golden rule 25).** People who come with a place added from v126 on carry a surname from a list no older generator can produce — 125 surnames for California [PROPOSED mix: 40% Latino, 30% white, 18% Asian, 12% black]. The surname also gives an official's portrait its colour. Rules of the engine: a late hub is found by name and never listed in `HUBS`; late officials are named last; a newly painted city keeps its old turn in the world fill and its district people are made afterwards from the city's own stream. Checked by loading a game of the last commit in the new file: nobody renamed.

**About 400 recruitable people for every new state or country** (golden rule 25.1) — the rule is written; the engine is Session C. The split [PROPOSED] and what a place holds today are in `docs/GENERATION.md` › People of a new place.


## v127 — Miami, Detroit and New York City (Session 68; Session B of the painted cities)

Three more painted district cities, rows only — no new screen, no new rule for the player. Each opens as every painted city does: first contact in the hub, then OPEN THE CITY MAP in its state's panel. Nine district cities, 168 districts, 120 organisations with trees.

**Miami** — the sixth painted city (Florida). Sea, air and wash: the port and the river, the airport behind Flagami, bank towers on Brickell, Calle Ocho, Little Haiti and Liberty City.

| District | Wealth | Focus | Who holds it |
|---|---|---|---|
| Model City | poor | Dealing hub | John Doe Boys, Bloods, Zoe Pound |
| Little Haiti | poor | Dealing hub | Zoe Pound, The Corporation, John Doe Boys |
| Upper Eastside | high | Laundering, Dealing hub | Zoe Pound, The Corporation, John Doe Boys |
| Design District | high | Laundering | Zoe Pound, The Corporation, John Doe Boys |
| Allapattah | low | Warehouses, Sea connect | International Posse, Miami River Crips, Zoe Pound |
| Wynwood | mid | Dealing hub, Laundering | Latin Kings, International Posse, Zoe Pound |
| Edgewater | high | Laundering | Zoe Pound, The Corporation, John Doe Boys |
| Overtown | poor | Dealing hub | Miami River Crips, Crips, Zoe Pound |
| Flagami | low | Air connect, Dealing hub | The Corporation, Latin Kings, Zoe Pound |
| Little Havana | low | Dealing hub, Laundering | The Corporation, Young Latin Organization, Zoe Pound |
| Downtown | high | Sea connect, Laundering | Zoe Pound, The Corporation, John Doe Boys |
| Brickell | rich | Laundering | Zoe Pound, The Corporation, John Doe Boys |
| Coral Way | mid | Laundering, Dealing hub | Young Latin Organization, Zoe Pound, The Corporation |
| Coconut Grove | rich | Sea connect, Laundering | Zoe Pound, The Corporation, John Doe Boys |

Links: I-75 to Atlanta, I-95 to Charlotte; sister city New York City. 30 city seats and three officials a district (42). The Warlocks' mother chapter (v121).

**Detroit** — the seventh painted city (Michigan), 18 districts with Springwells (the owner, 2026-12-09). Border and lab: the bridge and the tunnel to Windsor, the river, Eastern Market's warehouses, empty blocks in Brightmoor and Highland Park.

| District | Wealth | Focus | Who holds it |
|---|---|---|---|
| Brightmoor | poor | Labs, Dealing hub | Vice Lords, Young Boys Inc., Chaldean Mafia |
| Grandmont Rosedale | high | Laundering | Vice Lords, Young Boys Inc., Chaldean Mafia |
| Palmer Woods | rich | Laundering | Chaldean Mafia, Young Boys Inc., Seven Mile Bloods |
| Highland Park | poor | Labs, Warehouses | Chaldean Mafia, Gangster Disciples, Young Boys Inc. |
| Hamtramck | low | Dealing hub, Warehouses | Gangster Disciples, Young Boys Inc., Chaldean Mafia |
| New Center | mid | Laundering, Dealing hub | Young Boys Inc., Chaldean Mafia, Seven Mile Bloods |
| East English Village | mid | Dealing hub, Air connect | Seven Mile Bloods, Young Boys Inc., Chaldean Mafia |
| Jefferson Chalmers | low | Border, Sea connect | Crips, Young Boys Inc., Chaldean Mafia |
| Indian Village | rich | Laundering | Young Boys Inc., Chaldean Mafia, Seven Mile Bloods |
| West Village | mid | Laundering, Dealing hub | Best Friends, Young Boys Inc., Chaldean Mafia |
| Eastern Market | low | Warehouses, Dealing hub | Best Friends, Young Boys Inc., Chaldean Mafia |
| Midtown | mid | Dealing hub, Laundering | Young Boys Inc., Chaldean Mafia, Seven Mile Bloods |
| Woodbridge | low | Dealing hub | Young Boys Inc., Chaldean Mafia, Seven Mile Bloods |
| Springwells | poor | Warehouses, Labs | Latin Counts, Bagley Boys, Young Boys Inc. |
| Corktown | mid | Laundering, Dealing hub | Bagley Boys, Young Boys Inc., Chaldean Mafia |
| Mexicantown | low | Border, Dealing hub | Latin Counts, Latin Kings, Young Boys Inc. |
| Downtown | high | Laundering, Border | Young Boys Inc., Chaldean Mafia, Seven Mile Bloods |
| Belle Isle | mid | Border, Sea connect | Young Boys Inc., Chaldean Mafia, Seven Mile Bloods |

Links: I-90 to Cleveland, I-94 to Chicago (sister city), the Ambassador Bridge at Windsor to Toronto. 24 city seats and three officials a district (54), the Detroit Highwaymen's mother chapter (v121). Four Los Angeles recruits have family here (`KIN127`).

**New York City** — the eighth painted city (New York): **one map of 35 districts in five boroughs**. Deal, sea and wash. The borough stands first in every district's text; there is no borough level to click through.

| District (borough) | Wealth | Focus | Who holds it |
|---|---|---|---|
| Washington Heights (Manhattan) | low | Dealing hub, Warehouses | Trinitarios, Dominicans Don't Play, Bath Avenue Crew |
| Harlem (Manhattan) | low | Dealing hub, Laundering | Pleasant Avenue Crew, Trinitarios, Bath Avenue Crew |
| Upper West Side (Manhattan) | rich | Laundering | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Midtown (Manhattan) | rich | Laundering, Dealing hub | The Westies, Trinitarios, Bath Avenue Crew |
| Greenwich Village (Manhattan) | rich | Laundering, Dealing hub | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Lower East Side (Manhattan) | mid | Dealing hub, Laundering | Ghost Shadows, Trinitarios, Bath Avenue Crew |
| Financial District (Manhattan) | rich | Laundering, Sea connect | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Riverdale (The Bronx) | rich | Laundering | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Fordham (The Bronx) | low | Dealing hub | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Belmont (The Bronx) | mid | Laundering, Dealing hub | Pleasant Avenue Crew, Trinitarios, Bath Avenue Crew |
| Pelham Bay (The Bronx) | mid | Dealing hub, Laundering | Rudaj Organization, Trinitarios, Bath Avenue Crew |
| Mott Haven (The Bronx) | poor | Dealing hub, Labs | Dominicans Don't Play, Trinitarios, Bath Avenue Crew |
| Hunts Point (The Bronx) | poor | Warehouses, Sea connect | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Throgs Neck (The Bronx) | mid | Laundering, Sea connect | Rudaj Organization, Trinitarios, Bath Avenue Crew |
| Astoria (Queens) | mid | Dealing hub, Laundering | Rudaj Organization, Trinitarios, Bath Avenue Crew |
| Long Island City (Queens) | high | Warehouses, Labs | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Jackson Heights (Queens) | low | Dealing hub, Air connect | Latin Kings, Trinitarios, Bath Avenue Crew |
| Flushing (Queens) | mid | Laundering, Dealing hub | Flying Dragons, Trinitarios, Bath Avenue Crew |
| Forest Hills (Queens) | high | Laundering | Ozone Park Boys, Trinitarios, Bath Avenue Crew |
| Jamaica (Queens) | low | Air connect, Dealing hub | Ozone Park Boys, MS-13, Trinitarios |
| Rockaway (Queens) | low | Sea connect, Dealing hub | Crips, Trinitarios, Bath Avenue Crew |
| Williamsburg (Brooklyn) | high | Laundering, Labs | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Bushwick (Brooklyn) | low | Labs, Dealing hub | Latin Kings, Trinitarios, Bath Avenue Crew |
| Downtown Brooklyn (Brooklyn) | high | Sea connect, Laundering | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Bedford-Stuyvesant (Brooklyn) | low | Dealing hub | Bloods, Trinitarios, Bath Avenue Crew |
| Crown Heights (Brooklyn) | poor | Dealing hub | Bloods, Trinitarios, Bath Avenue Crew |
| Bay Ridge (Brooklyn) | mid | Warehouses, Sea connect | Bath Avenue Crew, Trinitarios, Pleasant Avenue Crew |
| Flatbush (Brooklyn) | low | Dealing hub, Warehouses | Crips, Trinitarios, Bath Avenue Crew |
| Coney Island (Brooklyn) | low | Dealing hub, Laundering | Bath Avenue Crew, Potato Bag Gang, Trinitarios |
| Port Richmond (Staten Island) | low | Sea connect, Warehouses | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| St. George (Staten Island) | mid | Laundering, Sea connect | Bloods, Trinitarios, Bath Avenue Crew |
| New Springville (Staten Island) | mid | Warehouses, Laundering | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| New Dorp (Staten Island) | high | Laundering | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Great Kills (Staten Island) | high | Sea connect, Laundering | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |
| Tottenville (Staten Island) | mid | Labs, Sea connect | Trinitarios, Bath Avenue Crew, Pleasant Avenue Crew |

Links: I-95 to Philadelphia, I-80 to Cleveland, I-87 to Montreal; sister city Miami. 30 city seats and three officials a district (105). Where no outfit has its home, the strongest city-wide names are listed (the rule of every painted city).

**The late name book, a page a state (golden rule 25).** The 201 new district officials and the district people of the three cities carry surnames from their own state's page — Florida 111 surnames [PROPOSED mix: Cuban 48%, white 24%, Haitian 16%, black 12%], Michigan 115 [black 50%, Polish 14%, Arab and Chaldean 14%, white 12%, Latino 10%], New York 200 [Italian 16%, Dominican 14%, black 14%, Puerto Rican 10%, Jewish 10%, Caribbean 8%, Irish 8%, Chinese 8%, South American 7%, Russian and Ukrainian 5%]. The surname gives the portrait its colour. The outfits' trees have new name pools (Haitian, Chaldean, Irish, Italian-American, Russian, Chinese, Albanian, Cuban) with their own nicknames. Checked by loading a v126 game in the new file: 0 officials renamed, 0 trees changed, 0 names gone.

**A building's address.** A building bought in a painted city stands on one of its own district's eight streets — the streets its locals live on (before v127 it was given a Los Angeles street). Buildings bought earlier keep their address.

## v128 — the links finished, people who stay, 400 people a state (Session 69; Session C)

**New York's boroughs.** Where no outfit has its home, a district names the outfits of its own borough first. Staten Island has the New Springville Boys, the Bronx the Black Spades.

**The city-links ladder is complete.** Nothing is ⏳ coming any more; each link is a row under its rung with a tip that gives the numbers [PROPOSED].

| Rung | Link | What it does |
|---|---|---|
| 🏚️ A building here | 🛣️ A road learns | Every load from Los Angeles to the city: 1% fewer stops and 2% off the truck fee for the next (at most 15% / 30%). Forgotten after 60 days without a run. |
| | 🎖️ One lieutenant, two towns | A lieutenant can lead a second set in another city of ours within 200 km. Two sets, never more. Lieutenants page: 🛣️ ONE LIEUTENANT, TWO TOWNS. |
| | 🧼 The washing city | Fronts where the focus is washing launder 10% more for every other city of ours in the state (at most 30%). |
| | 💼 Officials talk | The same role on the payroll in another city of the state makes a city or district seat here 10% cheaper. |
| | 🎴 The cartel hears | A building of ours brings the rival 20 days sooner to the cities one road away (once a city). |
| 👑 The crown | 🌒 The crown's shadow | A crowned city adds 9 to the echo of our Underworld name in every city within 200 km. |
| | 💰 Tribute upward | $4,000 a building a month from a crowned city, through its region's capo (who gains loyalty). No capo, no tribute. |
| | 👑 State Crown | Three crowned cities in one state: the capo wears the State Crown and every building of ours in the state works 5% better. |
| | 🏃 Refuge | In a chase, HIDE can send the man to another city under our crown: +12%. |
| | 🐀 Snitch chains | A rat in a case can name a building of ours in the sister city: 25%, once a rat; heat +8 there. |

**People who stay.** Every city has ten people looking for work who do not leave: a dealer, a driver, a mechanic, a nurse … each on a street of the city, with six sentences and one local who speaks for them. The city page's People tab shows six under 🎲 LOOKING FOR WORK and "＋N more looking for work" opens all of them in one window with HIRE. Three more names still change every month (v125).

**About 400 people for a state.** A state with its own page of names is filled by itself: about 150 officials (state seats and more city seats), 120 recruits and job-seekers, 50 professionals, 40 specialists, 40 lawyers [PROPOSED]. Florida holds about 450, Michigan 412, New York about 470. The new officials are written with a middle initial. Nobody who existed is renamed.

**An estate in a painted city.** An estate bought in a city before it had districts keeps its file: it now stands in the city's first district.

## v129 — my rule first, the three rank pages, names abroad (Session 70)

**My rule first (golden rule 26).** The Don can put anyone on any seat and any rung at any time. A need (★ level, loyalty, the blood oath, a rung in between, the job someone was hired for) never blocks a click made by hand; it only colours the card and words the button.

| Card | Means | Button |
|---|---|---|
| Gold | ready and ambitious (🔥, ambition 3 or more) | MAKE LIEUTENANT / COMMANDER / CAPO |
| Green | ready | the same |
| Dashed | not ready yet — the card says what is missing | 👑 BY MY WORD |

- A man who is not made and takes a made man's seat (capo, High Command) is sworn in at the seat: no ceremony, no $10,000, no +20 loyalty. Someone not of the crew joins first. A man on a building crew, a corner, a guard post or a front job leaves it.
- A seat given by word carries no extra penalty [PROPOSED]: the person does the work at their own level and loyalty.
- **What still decides:** a child never (Family Firewall); a person in hospital, in prison or held waits ("the seat waits until he is back"); an outsider's own will to join; money; a seat that does not exist (a holding not founded, a city not open).
- The same in the promotion window (every rung: PROMOTE or 👑 BY MY WORD), the appoint window (no 🔒), the Wall, the Organigram's menus and every seat picker.

**The three rank pages** (Family & Crew › Bone 17 › Lieutenants · Commanders, La Cattedrale › Capos) read the same:

| Part | Lieutenants | Commanders | Capos |
|---|---|---|---|
| Left — who holds the seat | a card a lieutenant with his set; ✕ asks first | a card a commander with his city's standing orders (Street, Crews, in Los Angeles Scouting); ⚙️ ORDERS | a card a capo with his state's 🧼 Laundering order; ⚙️ ORDERS |
| Right — who can be given it, three cards a row, gold → green → dashed | everyone of the crew below lieutenant; ready = ★ 3 and loyalty 55 | **the lieutenants**; ready = ★ 4 and loyalty 65; he leaves his set | **the made men** without a capo seat; ready = a made man of ★ 3 |
| Below — the places that need one | sets with corner crews and no lieutenant (🪑) · one lieutenant, two towns (v128) | cities with no commander: the red box with its orders and 🪑 | states (abroad: countries) with no capo: the red box and 🪑 |

Cards that do not fit hide behind "＋ N more"; the seat picker (🪑) always offers everyone.

**Names abroad.** Each language or country has its own late page of names (15 pages, 855 surnames that stand nowhere else in the file; six countries add their own surnames 35% of the time [PROPOSED]). A job-seeker abroad never carries a middle initial any more. The people who already lived abroad keep their names.

**National offices.** Every country holds 17 national seats in 15 kinds of office: the ministers (interior, justice, finance), the national police chief and two police commanders, the prosecutor general, a high court judge, the port, border, coast guard, tax, airport and customs chiefs, two members of parliament and the Interpol liaison. The twelve new ones are 44–65 years old and are named last, from their country's page.

## v134 — depth: the bench, past jobs, years (Session 74)

- **The Bench** is the house's own four specialists, not seats in a building: one medic, one demolition man, one locksmith, one tech. They are never on a job's crew (no cut, no arrest, no wound from the job); their effect is a row in the job's risk list, so the player sees who helped and by how much. A post gives nothing while its holder is hurt or in prison. The medic shortens every wound (`until` moves closer each day).
- **A trade leaves its mark.** The job's own skills follow the years in the trade (−1 / 0 / +1 / +2); an older trade adds a second, weaker line. Both come from the name alone (a stream of their own), so a card in The Well and the person after hiring are the same — v133's rule.
- **Time in the seat** is kept for our own people by the month; it words the job tag and adds a little to the fit for the same seat. The skill itself still grows through v122's experience.
- Numbers: `V134`, all [PROPOSED]; the ⓘ on The Bench and `TUTOR["main|Depth"]` explain them.

### The split of a buy (v137)

A kilo bought goes to the stash; a corner crew sells it. The line table of the source files gives a crew's month (kilos out, net to the house), and the net is 55 % of the street price — the other 45 % is the crew's (hustler, dealers, lookout, driver). From the house's share go a lieutenant's 5 % and a commander's 3 % where they stand over the corner, and La Eme's renta of 20 % where their people hold the street. **Left for La Cattedrale = the house's share − ranks − renta − the buying price** (and transport on a far deal). The split is shown wherever a buy starts (the deal sheet, the telegram card, the ask) and counts the purity our crews sell when a crew sells the product. The level of the crews that sell the product is counted in (+15 % / +30 %); a good or bad week comes on top and is not in it. A first deal is one delivery of 1 to 10 kg; a first lot by telegram is whole kilos, chosen with − and +.

### Their eye on us (v138 — the gangs of Los Angeles)

Nobody hits us for being there. **A gang answers what we take from it** — our corner crews (and the crews we flipped from it) against the corners of its district, by its weight there — **one step at a time**: a price · a push (men hurt) · a hard push or a lieutenant (men can die) · a strike on a building or a lieutenant · war, with the commanders. **It hits only what it found:** an angry gang scouts our buildings and our lieutenants; a place is found by its kind, its form (a flat in a block and a duplex are known sooner, hold more guards and keep the police away), its upgrades, its guards, the district's heat and our hold on it. **We can see them** watch and come (a lookout, guards, cameras, our scouts, a friendly gang) and answer: pay, pull the crew back, arm it, guard, lie low, run them off, hit them first. What we do not see happens on its day. A paid price keeps a gang at step 1 for 30 days; less taken and it calms down a step every 30 days. Queen's Night is nobody's market (v139: known in phases a city; the cartels). Numbers `V138` [PROPOSED]; the ⓘ on Underworld › Streets › Street War tells it all.

### The cartels, Queen's Night, the other cities (v139)

**Whose market.** A city names its cartel. The cartel does not mind our corners (its gangs do): it counts **kilos** — what we sell in its cities in a month that did not come from it or its people. Buying from the cartel (or from a gang under its patron) takes those kilos off the count; an independent supplier is cheaper peace with nobody. The split of every buy says on whose count the kilos go.

**The cartel's ladder (7 steps, by kilos a month):** a word with a plaza fee · our supply squeezed · an abduction · a hit on a load · sicarios at a found building or a lieutenant · a commander · war. One step at a time, slower than a gang (10–18 days) and harder: sicarios kill, a held man may not come home.

**Information first.** A gang scouts; a cartel takes a man and asks him. **Nobody knows everything (v139b):** a corner man knows the house he sells from and one more door; a hustler three places and his lieutenant's ways; a lieutenant four, the hidden ones too, and his commander's ways; a commander five. He gives each away by chance (a loyal man less), to the cartel and to its gangs there, and we hear what he gave only when he is home. So a cartel climbs through our people: corner men first, then the lieutenant they named. The answers: lie low, arm the crew, a lookout, hit one of their gangs first, pay them off, or the ransom before he talks.

**Queen's Night.** Our own drug is nobody's market until a city knows it — by the kilos we sold there: a rumour → on the street (the gangs count a corner by half) → wanted (in full; the cartel counts its kilos by half; the state hears of it) → a threat (the cartel counts every kilo and a man who talks gives the lab away).

**The other cities.** A city with districts where we stand has its own gangs' ladder and its own clock; a city without districts is the cartel's matter only.

### The trail: who knows what, and how a case finds us (v140)

**Nobody knows everything.** What a person can give away — to a cartel that holds him or to the police — depends on where he stands: a number of places inside his own reach (the place he works in, his district, his city, his state, his branch, his holding), the ways of the next rung, the books, who did what. The table is `KEN140`; the game shows it under 👥 WHO KNOWS WHAT. A lawyer is shielded by privilege; a sworn man talks half as easily.

**A file must find us.** A file that begins with something done to us, or with a killing, asks three things in turn — who he was, where he worked, why — and opens towards us only when the reason is found. Until then it does not climb. A man of the street leads straight to us; a name on paper leads to the holding first and gives a weaker file. The answers are the ones the case screens already have: the witnesses, the lead investigator, a lawyer, paying off the lead. A link not found in 45 days closes the file.

**Still from day one:** drug, robbery, money and violent files that come from our own acts.

### The block and the patrols (v141)

**Security against being known.** A whole apartment block is the strongest street house: many guards, a deep stash, and the police think three times — but everybody knows whose it is, and it heats its district.

**Holding a district changes who walks it.** Under 60 % of a district nothing changes. From 60 % the police patrol it. From 80 % our own cars do: the police stay away, small gangs send words only, and what still comes is war — the gang of the district fights harder for it, a gang from outside pays for trying.

### Proof, money and the detective (v142)

**A file is built, not filled.** The police do not win by weight. Each step asks for kinds of proof that differ: a lead for a detective, something that is not a person for a task force, the act and a voice for a grand jury, the organisation and a second act for RICO. An insider's word alone is worth nothing. So the player can cut a file by taking away a kind — the only camera, the only paper — and one witness never puts anybody in jail.

**The police have to go and look, and looking costs.** A file has money by its step; the lead spends it on moves with a date. We may see the move coming (a source near the file) and answer it once. A small file can do little; a file at RICO moves every five days with a deep purse. Draining a budget — making them pay for moves that find nothing — is a way to win.

**The lead is somebody.** Stubborn, lazy, greedy, a cowboy or clean: it changes how often the file moves, what a bribe costs and whether a lawyer can throw the findings out.

**Nothing of ours is known from the first day.** Every kind of file asks three things before it opens towards us, unless the police already hold a file of that kind in that district.

### The gone, the guarded and the talk (v143)

**Nobody just disappears.** A person of a file who is killed or held is missed by somebody, and that somebody goes to the police. What the police make of it is one number the player can see and lower: the place cleaned, a story left behind. The reward of a good clean-up is that no file opens at all; the price is that whoever cleaned is one more person who knows — and stands in the file if it comes out.

**Removing a witness is not free of the first file.** When the detectives see our hand the new file is tied to the first: more attention, a deeper purse, better guards on everybody left. The second one makes them sure. So the cheap answer to a witness (make them vanish) gets dearer every time it is used.

**The longer we wait, the further away they are.** Protection follows the step: a hotel, a guarded house, another city, a new name in another state. Many witnesses are spread over several houses, some in other hubs. We have to find the door before we can reach anybody, and they are moved when the file climbs.

**People talk for small reasons.** Not only fear and money turn a man: an unpaid tax bill, a parole slip, a towed car. Loyalty lowers the chance and never removes it. What counts is hearing about it in time — a badge near the file — and taking the problem away before the detectives do.

### The board, the court and the two-sided moves (v144)

**One look tells whom we own and what is gone.** The board is the picture of a file; the three marks are the three things the player did or can use: orange = this leads somewhere else (an official on two files is worth twice, a man of ours in two files is a risk twice), the cross = removed, the stamp = ours. A stamped person on a new file is good news, and the board says so.

**A file ends in a room with twelve people.** Before v144 a file only climbed; now it comes to a head against one person long before RICO. The trial is a countdown with three places to work — the bench, the jury box, the witness list — and each has a price and a way to backfire. The cheapest way to win is still the oldest: a witness who does not take the stand takes the proof with them, and under the need the judge throws it out.

**A conviction is a price, not a defeat.** Guilty costs a man for years and his family every month, and it closes the file: the prosecutors have their man. Not guilty protects him for good on that file. The fall guy of v18 stays the way to choose who pays.

**The press and the police can be used — and both remember.** A leak costs the file weight and steps, and a reporter can name the source. A rival's crime turns the detectives away, and the street may learn who talked: the code has a price in relation and Honour.

## v205–v208 — one job, the bridge, favours, homes (Session 114; the plan: `docs/FAVOUR_PLAN.md`)

- **One job (v205).** A person's file has four things on the right: SOCIAL, WHO THEY VOUCH FOR, one job tile, ESTATE. GIVE A JOB → a house (the holdings, Bone 17, La Cattedrale) → the job; the job card shows what they run, promote, another job, fire. Firing has five ways (let go, retire with honour, banish, abduct, kill) and the blood and the friends react. Adults of the family are not spared; a child never.
- **The bridge (v206).** One of ours who stands in a police file and holds a legal seat ties that seat to the file in four steps (noticed, looked at, tied, up one level) — by position, never at once: a worker ties nothing, a manager his building, a head of board the branch, a co-founder the holding. Ways out: 🚪 off the paper, ⚖️ a rogue employee.
- **Favours (v207).** One ledger: who owes Luis, whom he owes, how big (small, solid, big, a life), why, until when. Favours come by themselves (a first job, a promotion, the oath, by my word, retire with honour, bail, a promise kept, a spared rat, a home). Inside the family a favour buys silence, a word, an alibi; outside it buys a name or an ear inside a gang, a cartel, an MC, the police or a business. Favours fade, pass on to a spouse or heir, can be refused (ingratitude), and Luis can owe.
- **Homes (v208).** Everyone has an address, worked out from the seed; only a home that was a gift is stored. The family lives by household (v44). The head of the family (the head of La Cattedrale) buys a home: place (state › city › district), an estate of the estate table (`PROP22`), and what he says about the money — twelve reasons or none, a gamble with people who want no drug or blood money. Gratitude is loyalty and a favour in v207's ledger; the spouse owes one too. A grown child at home gets a home from the parents' side when the child and the parents want it — against a will it is 👑 by my word (golden rule 26) and costs loyalty. Grown children move out by themselves on the 20th; a crowded house pushes.
- **The lines that hold:** a child is never hired, fired, a target, in the ledger, an ear, the rat, given a house or moved alone. Nothing is given by position alone: the bridge takes steps, a favour has a size, a story can fail.

## v209 — the Papal seat (Session 115)

- **One chair leads La Cattedrale**, and it is a seat: Luis holds it from the founding; anyone can hold it after him.
- **Death:** the oldest grown son sits the same day. With no grown son the Consigliere is regent and, 7 to 28 days later [PROPOSED], the council votes — Consigliere, Underboss and the capos, each with the same chance. The winner leaves the seat he held.
- **Life:** the holder names an age to step down at (50 to 95 [PROPOSED]); the game asks on that birthday and never acts by itself. The chair is given by the Don's word at any time (golden rule 26) through the ordinary seat picker.
- **What follows the chair:** the Chair of every non-profit, the buyer of a home, the Pope's frame on the Organigram, the first chair of the sit-down table, the rank line and the titles. The rest of the game still speaks of Luis (see the session note).
- **Never:** a child in the chair (the Family Firewall); a hand-given chair during a regency.

## v223–v235 — disputes, the don's word, two purses, generations, the leagues, who they are (Session 116)  [DECIDED by the owner; every number PROPOSED]

- **A dispute (v217, v223–v226).** Small things are settled at a meeting, very important ones at the cathedral's table (a risk: only for a shooting, a war, exile, a broken crew, a thief). Each party asks for things from a list; what is given fills a bar from red to green. Power can always end it, but the lower the bar, the less they like the winner and us. Crews, lieutenants, commanders and Crowns quarrel with each other and with those above them; against a made man or a capo it is serious.
- **The don's word (v227).** A weight that moves by what he does: a kept promise lifts it, a broken one costs. An order against a low bar can be broken, and who breaks it answers for it.
- **Two purses (v228).** Respect (Bone 17, La Cattedrale) and Influence (the Holdings) fill by command on the 1st and by deeds, and are spent to settle things.
- **City Friends (v229).** Per city: City Hall, the police, the hospital, the firemen. Money, help and buildings give trust; trust gives people inside who do favours.
- **Generations (v230) and marriages (v231).** Everybody we know ages by one clock, marries (again), has children and dies old; a stranger's clock starts the day we meet. At 18 a child waits for our word; before that he is family only (Family Firewall). Built to run a hundred years: the parish stays alive and the save stays small.
- **The cathedral's table (v232).** A sworn man who skims and a manager who steals are cases with an accusation that can be false; the advisers have a record; a candidate for the oath is spoken for.
- **The branch league (v233)** gives the legal branches their own months and medals; a gift or a home is paid clean (safe) or dirty (cheaper to us, a risk with the police). A champion of Bone 17 gets no legal work.
- **The rivals' league (v234)** shows their captains by kilos; the star costs us sales; a derby across the line decides a corner.
- **Who they are (v235).** Every gang has a story, a behaviour, an origin, colours, tattoos, dress, a sign and weapons. Words only: no effect on play.

## v238 — the branches: place, name, options (Session 117)  [DECIDED by the owner; every number PROPOSED]

- **Sales of a building** = its normal sales × the place (people, wealth, kind of street, size of the city) × the name of the branch in the city × outside clients × own shops and branches that buy from each other; held between half and 1.85. Of every extra dollar 70 cents go to goods and people.
- **The first year:** a shop opens curious (high, then a dip), steady or slow; the forecast shows the expected month and the range. Warehouses, labs and livestock fill their order book.
- **The name** (0–100 a city) grows on the 1st with every open, winning building, a head and a manager. 50 = known in the city; then region, country, continent, world. A stage carries the name ahead to new cities. A robbery, a closure or a loss costs.
- **Every 20 points a fictional client from outside signs**, so no branch lives on family money alone. A plantation works for other growers from its third month.
- **The branch acts:** three campaigns each, one of two specialities, one flagship a city (sales +40 %).
- **A place acts (by size 4/2, 8/4, 12/6):** short (weeks, then 90 days of rest), long (built once), by itself, and switches that cost a part of the sales. The same menu, the same look and the shared card add up with every other place that has them on (five at most).

## v239 — campaigns, specialities, one window (Session 117)  [DECIDED by the owner; every number PROPOSED]

- **Size decides the choice:** a small branch starts with 5 campaigns and 10 or more specialities, a middle one with 10 and 16, a large one with 20 and 30. More open as its name grows from city to world.
- **A good deed** gives less name than a feast and leaves something else: police −10 / 20 / 30 % heat at once; firemen halve a loss of name for 180 days; hospital heals the wounded one day more a day for 90 days; government builds 20 % faster in that city for 180 days; a neighbourhood adds 1 to the name every month for 180 days; the street lifts the street name.
- **A speciality** lifts the sales of its own product and costs money every month in every building of the branch. It is worth more where it fits (rich, poor, nightlife, tourists …) and can lose money in the wrong place. All together at most +32 %.
- **Gold border:** the window reads the specialities for one area (all our buildings, one building, or a place to buy). Gold and ★ = the best there: one of the pick-one group and as many others as run together. Green = switched on. A switch still works in the whole branch, so with buildings in rich and poor quarters "all our buildings" is the honest view.
- **The level of a branch** lifts the sales of every building in it: CITY +5, REGION +10, COUNTRY +16, CONTINENT +23, WORLD +32 % of normal sales, on top of the place and not cut by its ceiling.
- **The ledger** has one size: the business's own lines, the guards, one line for everything added, and the total.

## v240 — the best in one click, places, time, seasons (Session 117)  [DECIDED by the owner; every number PROPOSED]

- **A speciality belongs to a place** (a branch and a district). The window's 📍 THE AREA chooses one building or all; a dashed card is on in a part of the buildings and says how many (1/3).
- **★ USE THE BEST** switches exactly the gold cards on. For all buildings each one gets the best of its own place. The button says what it adds a month.
- **Never a loss:** the wrong place gives almost half, the right place all of it, so the wrong one leaves a small profit and the right one at least three times as much.
- **Time:** a little stronger every day, +50 % after a year, at the same cost; ▲ on the card. A switch that is off for more than 30 days starts again.
- **Seasons:** Christmas (1 Dec to 6 Jan), Carnival (1 Feb to 10 Mar), spring and the marathon (Apr, May), the summer fair (15 Jun to 31 Aug), autumn (15 Sep to 15 Nov). Every branch has two things in each, once a year in every city, beside its campaigns: one SELLS (a stall as large as the building, always more back than it cost), one GIVES (the name, the legal name).
- **Campaigns at a time:** small 1, middle 2, large 3.
- **A leader's looks** are those of his portrait: build, face and hair, clothes and jewellery, ink.

## v241 — the city map and the rival brands (Session 117)  [DECIDED by the owner; every number PROPOSED]
- **The map:** 100 % = the best quarter of that city for one more building of ours; the sum is the one of the build window. Grey = the branch does not suit it.
- **How many rivals** in a normal quarter: pizza 3.2, meat 2.4, clubs 1.8, lawyers 1.6 … funeral houses 0.45, churches 0.4; more people, more rivals.
- **What they cost:** a usual number nothing; more or stronger up to −12 %, none up to +12 %; an empty city +6 % on top for every building there.
- **The push, points a month:** (our name − theirs + 20) / 6, from −6 to 12, half as much again where we stand; PUSH HERE +8 for 4 % of normal sales, THE WHOLE CITY +4 for 10 %. At 100 they give up.
- **They push back:** −0.3 of our name a month for every greater name in the city (at most 1.5); one time in five a move (−2 or −3).
- **A takeover:** normal price × 1 / 1.3 / 1.7 by size × 150 % down to 70 % (as he weakens), 50 % once he gave up. Sales +0 / +20 / +45 %, the name +3 / +5 / +8.

## v242 — our raids and heists pay (Session 117)  [DECIDED by the owner; every number PROPOSED]
- **One table for both sides:** a place of theirs holds exactly what the same form of ours holds; only the POWER of the gang (1 to 5) decides how full: houses 15 / 25 / 35 / 50 / 65 %, warehouses 8 to 40 %, a lab half to one and a half months, a farm half to one and a half harvests. Three kinds of product at most; pills count about a third in kilos.
- **Purity:** trap houses and clubs the 2nd or 3rd tier, count houses the 3rd, labs, depots and bosses the best.
- **Locks 🔒 1 to 5** inside every size: raids −10 to +22 % risk by power, heists −8 to +10 % by what lies there.
- **What we keep:** the buyer 12 to 21 % by fence, the crew 15 % of product and 25 % of the rest, allies, costs. The middle of the plan board also counts the chance: profit × chance − costs.
- **The re-up day:** every 7 to 90 days by kind of place; two and a half times as much, at most 90 % full, +8 % risk; known after two intel steps.
- **People:** the first few extra men count whole, the men past the first 15 % of risk help half. Each lookout: a better escape, the police in time less often. Every car above what the job asks: −4 % escape. 12 cars at most.
- **Fences:** Los Angeles six (three street buyers, two brokers, one wholesaler), a hub four, another city three. Limit a week 12–40, 70–160, 400–1,200 kg; above it half the price and a looser mouth. The bar "he talks" 3 to 90 %: envelope −10, gift −5, threat −12, a hold over him −15, a go-between −8. If he talks: a case, heat, and he is gone for 90 days.
- **Kept goods** carry their stamp: locked in the house until its bagging crew has repacked them, kilo by kilo, at the crew's own speed.
- **The empty house** (trap and count houses in Los Angeles): burn it (twice as long out, more fear, more heat), leave it, keep it (landlord and papers; the corner crew may stay; opinion −15). No answer in three days leaves it.
- **The market:** a big haul makes that drug up to 14 % dearer in its city, a big sale cheaper; it fades by 6 % a day.
- **Evidence rooms:** ten new heists; what the police took from us lies there; a clean job thins the thickest file of our own cases.

## v243 — the gangs and the table (Session 117)  [DECIDED by the owner; every number PROPOSED]
- **Respect towards us** (−100 to 100) is the one word for how an organisation sees us. Start: a gang −12 to −38, a club −15 to −41, a cartel −20 to −46 by its power; the Los Angeles gangs as before.
- **The connect:** somebody of theirs we met, a word put behind us (🤝 VOUCH, v204), a contact (v167), a leader we sat with; or respect 10. Without it nobody deals. The Underworld name sets the rung of a cartel, it opens no door.
- **The grudge** (0–100): 6 of every 10 points of respect lost stay as a grudge, row by row, and fade over 360 days. Gifts and good talks take some off. At 60 every deal stops.
- **What they know:** a found place counts whole, a known person half.
- **The rat** tells both numbers and warns ahead: a District Crown 10 days, a set commander 8, a flipped set 6, a lieutenant or a contact 5, a prisoner or a man of a local house 3.
- **A deal** has no end date. It runs on the last day of the month; it stops by our hand, at respect −60, at a grudge of 60, in a war, or after two missed months. Three clean months (two for a first deal) count as one deal done and bring an offer for more.
- **Behind the boss's back:** 35 in 100 that the contact goes on after a stop, 12 in 100 a month that he offers by himself; 15 in 100 a month that the boss finds out: the contact is dead, the deal gone, respect −15, and nobody there tries it for a year.
- **The split** reads the crews of the drop-off house: their average level, renta and ranks; what they can move a month; what stays in the stash. No crew there: all our crews. It is a guide, the week of a crew decides what it really sells.
- **The table:** at most four across, shot-callers only; a guest 34 months in 100, only when there is a deal, an offer or a grudge.

## v244 — they come for us (Session 117)  [DECIDED by the owner; every number PROPOSED]
- **Who comes:** anybody with a grudge of 12 or more. Every week a chance of 30 to 95 in 100, by the grudge, that they look at us: they find a house, watch it on, or learn a face. A small house needs 2 weeks of watching, a middle one 3, a large one 4. Then they pick the best one with at least $15,000 in it and come 30 days later, with 4 to 18 men and 300 to 5,600 kilos of room by their power. No limit in time or number.
- **The warning:** a rat 3 days ahead for every point of rank (rank 1: 3 days, rank 10: 30). Our own people at the house may see a car twice: they know the day and the colours, not the name. Nobody inside, nobody at the door: they come unseen.
- **Security:** no limit in number. A guard as before; a team adds the attack and defence of its class; upgrades add up to 100. We hold with d² / (d² + s²): twice their strength is 80 in 100, three times 90. Above 88 in 100 they wait and watch on.
- **The fronts:** a front is a target only for who can link it: a face they know that also has a seat there, or too many men at the door. The pizzerias also once Luis's own name is known (300), until their papers stand on another name.
- **What they take:** the kilos and cash in that house, up to what they carry, best first; bait counts like goods for them. Our kilos stand on the raids page for 30 days; every day a little is sold, three quarters by the last day; what remains goes on the last night.
- **They look for theirs too:** from a week after our raid the robbed gang may find its own stamped kilos with us.
- **The scientist:** a farm and a lab hit within 180 days and they take one of our cooks. After 60 days they have a lab and a farm, and cook only what our lab made. We fetch him back as a job; the lab and the farm close.
- **False colours:** 22 in 100. ASK OUR RAT, ASK AROUND ($4,000, five days) or a SIT-DOWN ($8,000): they admit it, deny it, know who it was or name who they think. We believe it or not.
- **Our right:** 22 a dead man, 6 a hurt one, 14 a house, 1 for every $12,000; times 0.75 to 1.3 by our name and the respect. From 12: a man or a payment. From 35: a lot, and nobody blames a hard answer. From 70: the full right to war. A war without it costs respect with others; their allies stand in the window.
- **What a rat tells** (a week 40 in 100 at rank 1, 85 at rank 10): from 1 places, from 4 people, from 6 goods on a day (half as much again lies there that day), from 8 who is after us.
- **How the bait is done.** *In a house:* the building's file › 🪤 BAIT (or LAY BAIT in the red window, or 🪤 BAIT in the haul room, instead of fencing): product, kilos, AS IT IS or CUT WITH FLOUR (one kilo becomes two), with a TRACKER ($4,800) or without. They carry the bait off before the good goods; two days later the tracker opens their stash house on the raids page, fully scouted. *On the road:* Missions › Jobs › Raids › 🪤 BAIT RUN (or in a gang's file): the gang, OUR RAT LETS IT SLIP or TALK IN THE BARS, cars, vans or trucks and how many, the day, empty or with product and cash, trackers, armed men. Every vehicle they take opens one more place of theirs. A driver hurt or killed gives us a right.
## v245 — the moments and the marks (Session 118)  [DECIDED by the owner; every number PROPOSED]
- **Three sizes:** the whole scene for the first of a kind (new for every head of the family), a perfect or a great one, at most one in ten minutes of play; a card that turns over for the rest (4.3 seconds); one card with a count when several come together. A loss has its own dark, short scene that closes by itself.
- **The marks:** nobody hurt starts at 86 (heist), 72 (breakout), 64 (raid): −6 a size, −8 for each step of guns, −8 on a re-up day, +12 without guns. Nobody saw starts at 46, 40, 38: −5 a size, masks +18, another man's face +10, silencers +8 (−8 without), the hours of the street up to +10, lookouts up to +12. A kill or an abduction reads its way (a sniper is quieter for the street than a shooting) and its case weight. More than expected = the haul lies above the middle of what the board says.
- **What they give:** 🕊️ or 👁️ = PERFECT, no case. A kill with 👁️ = CLEAN GETAWAY. Neither = 18 in 100 and 6 a size that a witness comes forward (new: before, a raid that worked had no lead at all). Two of three = honour +1, half the experience again.
## v246 — loud on purpose (Session 118)  [DECIDED by the owner; every number PROPOSED]
- **Loud** gives up 👁️ (never PERFECT; 🕊️ and 💰 still count for the bonus), risk −6, fear +2, heat +10, and always exactly one file: the one of the story.
- **The police believe:** the file has their name from the first day and stands still for us; our own heaviest open file loses 12; a raid at their door after 14 to 40 days (3 for the bag); after 150 days somebody of theirs is charged. **Half:** a file without a suspect, its trail may still reach us. **Seen through:** ours, one stage heavier.
- **The houses believe:** what the job did to our relation comes back for four fifths and the grudge deed is gone; relation between the two −45 (−70 and a war for the failed peace); their guard towards us 30 days down (risk −6). **Seen through:** a grudge deed at both and one sit-down (35 to 85 in 100 by fear and respect).
- **Cracks:** each month 3 in 100 and the danger of the way, more for a living witness, the same gun in two files, a long run of the ghost crew; less with time. Broken: the file turns to us with 15 more, both houses know; a cartel goes to war with us.
