# The painted cities — plan, audit and city links (Session 65; v121 built in Session 66)

The owner's request (Session 65): "give me a handover text and what to check at the new chat and also the list of cities that we will do, make they are fully functional, filled and have everything linked correctly. Check the file for links to already existing cities and people and also give me ideas to link cities to each other by reputation and of course things you find out yourself, but these should be mostly background mechanics that go automatically, some always even when not unlocked, others only when unlocked. So we can make those rules in the map generation also (so you will need to make links to existing maps also)."

Numbers in this file are **[PROPOSED]** until the owner says go.

---

## 1. Handover — paste this into the new chat

> **Golden Globe — handover (Session 66 → 67).** Work branch `claude/adoring-mendel-8fcyas` (not merged; `main` = v118b). Built: **v120 painted district cities** (San Diego and Fresno, golden rule 24, `tools/tests/city.js`) and **v121 the city links** — tiers 0 and 1 of §5 on every city: roads and sister cities, the echo of a name, the state's word, real local outfits in San Diego and Fresno (85 organisations with trees), the clubs' mother chapters, sister chapters that remember, news, prices along the roads, heat on cargo lanes, family across the map, letters of introduction, the sister's free first step, the city page's 🔗 Links tab.
> **San Bernardino (v124), Santa Ana and San Jose (v126, 2026-12-10) are built.** **The three posters still to build** are in `docs/reference/cities/*.webp`. The order: **Miami → Detroit → New York City** (Session B), then Session C (§6). Golden rule 25 applies: nobody is renamed, `HUBS` is never appended. Each follows golden rule 24 and §3 for that city, and brings its link rows in the same change: its roads (`ROAD121`), its sister (`SIS121` — already written for all six), its real outfits (`OUT121`, `GEN121`, `HOMEF121`) and a club founded there (`HOME121` — already written).
> Read first: `GOLDEN_RULES.md` (rules 18, 19, 22, 23, 24), `HANDOVER.md`, `docs/CITY_PLAN.md`, `docs/GENERATION.md` §C.

## 2. What to check at the start of the new chat

1. The opening reminder (golden rule 18): *"Shall we open a new place? We use the opening template. For a city: with districts or without districts?"*
2. `git status` is clean on `claude/adoring-mendel-8fcyas`, and the last commit is Session 67's (v126).
3. Green before anything is touched (run from `tools/tests` after `mkdir -p shots`):
   - `node city.js` — 339 passed on five painted cities (also `H=1294`);
   - `node place.js` — gaps 0;
   - `node v120.js` — 41 / 41, `node v121.js` — 99 / 99, `node v126.js` — 62 / 62 (all also with `H=1294`).
4. The poster of the city in hand is in `docs/reference/cities/` and is 1122 × 1402.
5. Ask the owner only what the city needs (its districts, if the poster is unclear).
6. At the end, follow golden rule 22: every promise checked line by line in the report.

## 3. The cities to build — what exists, what is missing

Every one of them is today an **open city** (one unit). It becomes a **district city** with the steps of golden rule 24. "Exists" is what the game already holds, from a probe of the running game (Session 65).

| # | City (game name) | Districts on the poster | Exists in the game | Missing / to fix |
|---|---|---|---|---|
| ✅ | San Diego | 21 | Border city, Sinaloa, every district linked | — |
| ✅ | Fresno | 9 | Farm city, every district linked | — |
| ✅ | San Bernardino | 17 | Warehouse and lab city, every district linked; West Side Verdugo, Delmann Heights Bloods, California Gardens Crips and East Side Victoria hold it; the Hells Angels and the Vagos have their mother chapters here (v124) | — |
| ✅ | Santa Ana (Orange County) | 17 | A hub (v126: found by name, never listed in `HUBS`), deal and wash city, every district linked; F-Troop, Santa Nita, Barrio Delhi, Lopers, Logan Street and the Natoma Boyz hold it; 21 city seats + 51 district seats | The country-wide names (Sureños, La Eme) keep their old cities: an existing organisation never gains a city (golden rule 25). Always use the full name (Santa Ana, El Salvador is in the map data). |
| ✅ | San Jose | 13 | Wash and lab city, every district linked; San Jose Grande, El Hoyo Palmas, Varrio Horseshoe, the Norteños, the Tami Lee Gangsters and Sureños Por Vida hold it; US-101 to Los Angeles (v126) | — |
| 4 | **Miami** | **14**: Model City, Little Haiti, Upper Eastside, Design District, Allapattah, Wynwood, Edgewater, Overtown, Flagami, Little Havana, Downtown, Brickell, Coral Way, Coconut Grove | Open city `oc_miami`, hub (Florida), conquest row (Gulf Cartel; "Zoe Pound, Latin Kings, Cuban crews"), focus sea + air, wash; 30 seats; 112 people with jobs | Florida must be open (`stateOpen`). Zoe Pound and the Cuban crews are only text. **People already tied to it:** the Cuban recruits (`CR25` xita) "came over by way of Miami", "a brother in Miami who runs a car shop", "drove for a Miami fence"; the story path **The Miami Pair**; the Miami River Crips in the gang lists. |
| 5 | **Detroit** | **17**: Brightmoor, Grandmont Rosedale, Palmer Woods, Highland Park, Hamtramck, New Center, Woodbridge, Midtown, Eastern Market, West Village, Indian Village, East English Village, Jefferson Chalmers, Corktown, Mexicantown, Downtown, Belle Isle (one unlabelled strip west of Woodbridge: ask the owner) | Open city `oc_detroit`, hub (Michigan), conquest row (Bratva; "Young Boys Inc. heirs, Chaldean crews"), focus border + lab, deal (Windsor) | **The Detroit Highwaymen MC** are in our gang lists (founded here, 1954) — Detroit is their home. The Chaldean crews are only text. |
| 6 | **New York City** | **35** in five boroughs — Manhattan 7 (Washington Heights, Harlem, Upper West Side, Midtown, Greenwich Village, Lower East Side, Financial District), the Bronx 7 (Riverdale, Fordham, Belmont, Pelham Bay, Mott Haven, Hunts Point, Throgs Neck), Queens 7 (Astoria, Long Island City, Jackson Heights, Flushing, Forest Hills, Jamaica, Rockaway Beach), Brooklyn 8 (Williamsburg, Bushwick, Downtown Brooklyn, Bedford-Stuyvesant, Crown Heights, Bay Ridge, Flatbush, Coney Island), Staten Island 6 (Port Richmond, St. George, New Springville, New Dorp, Great Kills, Tottenville) | Open city `oc_new_york_city`, hub (New York), conquest row ('Ndrangheta; "Trinitarios, DDP, the Five Families' heirs"), focus deal + sea, wash; 30 seats | 35 is above GENERATION's 8–24: **the boroughs as a level between the city and its districts** is my recommendation (zoom city → borough → neighbourhood). **People already tied to it:** the Dominican recruits (`CR25` xdom) "came to New York at fifteen … his people in New York can open doors on the East Coast"; "every analyst in New York now reads your books" (Image); Armenian Power's laundering "in New York City, Miami and Chicago"; the Latin Kings. The Five Families' heirs deserve an organisation (Cosa Nostra is in Sicily only). |

**For every city above, "fully functional, filled and linked" means** golden rule 24 steps 1–8, plus §5's links, and `city.js` green for **all** painted cities. Per city that is:

- the poster traced and proven, with every label inside its own outline;
- one `PC120` row, the zones, eight real streets a district and a focus per district;
- officials (city seats + three a district), locals on their own streets, someone of the street, a project place and an estate place in every district;
- **the real local outfits** from the conquest row's text made into organisations with trees (§4.2) — the district powers come from them, not from the generic eight;
- the people already tied to the city (above) become real people there (a relative, a contact, a fence);
- the city story's seven steps (`CITY113`, port / border / std), a headline and an opening event;
- the links to the maps that already exist (§5).

## 4. Links already in the file (Session 65 audit)

### 4.1 What already ties cities together

- **Reputation per place** `G.rep23.pl` (`p:<place>` per building place, `h:<city>` per opened hub; grows each month in `repPlaceMonthly23`, fades 0.5 % a month), summed per state / country / continent (`aggState23`, `aggCtry23`, `aggCont23`). *Fixed this session: the painted districts were missing from those sums (`pzk120`).*
- **First contact** per hub (`hubOpen23`, `talkStart23`), states opened by empire power (`stateOpen`, `stateNeed` = 10 × open states + 10).
- **Roads and cargo:** world routes `RT26` (20 sea / air / land lines), hub shipping `ship31` / `hubDaily31` (900 km a day), biker contractors on states' roads (`states80`, `chance80`).
- **Cartels across cities:** the city sit-down and partners `sit91` / `pt91Monthly` (3 buildings in a city → its cartel; 10 in a state → the three strongest), opinion falling with distance `DIST91` / `DISTD91`, the rival's arrival `arDaily97`, kilos per scope `kgScope97`.
- **Heat** per place with drift and the payroll's cool-down (`heat90Daily`), crackdowns per city (`cd90Daily`).
- **People:** ties by work and place (`ties118`, `pkey118`), the trees' sets and chapters per city (`trees118b`), grudges that pass to friends (`addRx118b`), the city's locals and who they know (`locals91.knows`).
- **Plans:** the master plans name San Diego, San Jose and San Francisco (`has22` with the old place ids); the city plans in seven steps (`mkPlan113`).

### 4.2 What is missing (found in the audit)

1. **The hubs' gangs are the same eight everywhere**, all at strength 5 (Sureños, Bloods, Crips, MS-13, Latin Kings, Gangster Disciples, Vice Lords, Black P. Stones). The trees, the district powers (`fac120`) and the turf all grow from that list, while the real local crews (Zoe Pound, Trinitarios, Norteños, Chaldean crews, the Little Saigon crews) exist only as text in the conquest rows.
2. **Santa Ana (Orange County)** is not a hub (see §3).
3. **People who name a city do not live there yet:** the Cuban and Dominican recruits' relatives, the Miami Pair, "his people in New York". They are words in a background, not people of that city.
4. **Biker clubs have no home city:** the Vagos (San Bernardino), the Highwaymen (Detroit) and the Hells Angels (Fontana) sit in LA's gang lists only.
5. **No reputation passes between cities:** each place's name stands alone. Distance only shapes cartel opinions (v91).

## 5. Linking cities to each other — the rules for every map [PROPOSED]

Most of these are **background mechanics that run by themselves**. They come in four tiers, by how far the player has come:

| Tier | When it runs | What the player sees |
|---|---|---|
| **0 · ALWAYS** | from day one, even for a city that is locked or never visited | nothing to click; the city "has heard of us" when it opens |
| **1 · KNOWN** | after first contact or a talk in that city (`hubOpen23`) | cheaper doors, warmer faces |
| **2 · OPEN** | we own a building in the city | shared roads, staff and money |
| **3 · TAKEN** | the conquest's five steps (a City Crown) | the city works for its neighbours |

**The ladder (v123, Session 66):** the city page's Links tab shows these four tiers as rungs — Always · First contact · A building here · The crown — with what opens the next one. A link that is not built yet (ideas 10–18) stands under its rung as ⏳ Coming; when one is built, take it out of `SOON123` and give it a row.

### Tier 0 — ALWAYS (the world talks)

1. **The echo of a name.** Each month a city's earned name (Legal and Underworld apart) spills into other cities by distance:
   - [PROPOSED] 5 % within 200 km, 2 % in the same state, 1 % in the same country, 0.3 % on the continent;
   - a bad name travels 1.5× faster than a good one;
   - stored as a separate `echo` on `G.rep23.pl["h:<city>"]`, never mixed with what was earned there.
   - When a locked city opens it starts from its echo, which makes the first contact cheaper or dearer. *Hook: `repPlaceMonthly23`, `repAgg23`, the city's lon / lat.*
2. **Family across the map (diaspora).** Anyone whose background names another city has a relative there:
   - the Cuban recruits' "brother in Miami who runs a car shop", the Dominicans' "people in New York"; locals and specialists by origin (`ori109`, the name's language);
   - derived from the seed, never stored; shown on the person file;
   - when that city opens, the relative is a real local there (a car shop is a real business) with a warm start ([PROPOSED] +20 opinion).
   - *Hook: `ties118` / `pairOf118`, `locals91`, `reg118`.*
3. **Sister chapters remember.** A hit on a gang's set in one city sends part of the grudge to its sets in other cities: [PROPOSED] 50 % in the same city, 25 % within 200 km, 10 % beyond. A peace treaty warms them the same way. *Hook: `addRx118b`, `citiesOf118b`.*
4. **The news travels.** A big event becomes a headline in the cities within 400 km a week later: a kill, a raid, a crackdown, a city taken. Their rivals react (heat +1, a patrol more). *Hook: `hl91`, `tick26`, `news16`.*
5. **Prices ripple.** A seizure or a flood in one city moves the street price in the cities on the same road a little, weeks later. [PROPOSED] Half the effect at one road away, a quarter at two. *Hook: `pxIdx`, `RT26`, the hubs' roads.*
6. **Heat follows the cargo.** A crackdown in a city raises the base heat of the cities our own trucks and boats connect it to: the feds follow the road, not the map. *Hook: `cd90Daily`, `heat90Daily`, `ship31`.*

**Tier 0 is built (v121, Session 66)** — ideas 1–6 run on every city; see DESIGN.md › v121 for the numbers as built.

### Tier 1 — KNOWN (after first contact) — ✅ built in v121

7. **Letters of introduction.** A contact we know in city A who has a tie in city B gives one free introduction when B's talks open (once per tie). *Hook: `tryIntro41`, `meet118`.*
8. **The state's word.** Each level of our name in the state ([PROPOSED] the v115 levels on `aggState23`) lowers the first-contact cost of that state's cities by 5 %, and starts the city's partner cartel 3 points warmer.
9. **Sister cities** (hand-written pairs, one per new city). Each pair shares a road and a story:
   - Los Angeles ↔ San Diego (I-5, the border);
   - Fresno ↔ San Jose (the valley's produce to the Bay);
   - San Bernardino ↔ Santa Ana (the Inland Empire ↔ Orange County);
   - San Bernardino ↔ Las Vegas (I-15, the Cajon Pass);
   - Miami ↔ New York City (I-95);
   - Detroit ↔ Chicago (I-94), and Detroit ↔ Windsor (the border). *(As built: Windsor is not a city on the map; Detroit's border road is the Ambassador Bridge towards Toronto.)*
   - Finishing the city story in one city gives the sister city's first step for free.

### Tier 2 — OPEN (we own a building there)

10. **A road learns.** Every run between two of our cities makes the next one a little cheaper and safer: [PROPOSED] −1 % risk a run, at most −15 %, forgotten after 60 days without a run. *Hook: `ship31`, `arrive80`, `chance80`.*
11. **One lieutenant, two towns.** A lieutenant may cover trap houses in two of our cities within [PROPOSED] 150 km (Fresno and San Jose, San Bernardino and Santa Ana). *Hook: `ltNeed43c`.*
12. **The washing city.** A city whose focus is wash (San Jose, Miami, Santa Ana) launders dirty money from all our cities in its state at its own rate. *Hook: `launderCap`, `focus119`.*
13. **Officials talk.** An official on the payroll in one city makes the same role in the state's other cities [PROPOSED] 10 % cheaper: the union, the DA's office and the port authority know each other. *Hook: `bprice`, the `SR90` roles.*
14. **The cartel hears.** Opening a city in a cartel's region brings its rival's arrival sooner in the neighbouring cities. *Hook: `arDaily97`.*

### Tier 3 — TAKEN (a City Crown)

15. **The crown's shadow.** A taken city adds [PROPOSED] +3 name a month to every city within 200 km, and their gangs start warmer.
16. **Tribute upward.** A taken city pays a cut to the capo of its region (v107). Three taken cities in one state make a **State Crown** (a new seat, +5 % in that state).
17. **Refuge.** A taken city is a safe place for a man on the run from another: the chase's "hide" can send him there, and his heat stays behind. *Hook: `chase92`.*
18. **Snitch chains (the dark side).** A rat in one city can name our buildings in its sister city. *Hook: `ratSrc42`.*

### The rule for map generation (golden rule 24, step 9)

Every new map — a painted city, an open city or a whole state — links to the maps that already exist, in the same change:

- **a)** its sister city and the road between them (`states80`);
- **b)** the real local outfits from its conquest row as organisations with trees; the generic eight only fill what is left;
- **c)** the people already in the file who name it get their relative, contact or business there (search the file for the city's name: §3 lists them per city);
- **d)** the biker clubs founded there get their mother chapter there;
- **e)** the echo, the news and the roads run by themselves from its lon / lat and roads;
- **f)** `city.js` checks the links: the echo reaches it, a tie leads to it from LA, its road exists, a headline travels to its sister city. *(✅ in `city.js` since v121, with the Links tab.)*

**As rows of data (v121):** a) `ROAD121` + `SIS121`; b) `OUT121` (+ `GEN121` for the country-wide names' real strength there, `HOMEF121` for an old row that is local) — a new organisation is always appended at the end; c) the relatives come by themselves from the recruits' home city and backgrounds (`kinRule121`; a background that names the city in a new way needs one line there), contacts and businesses by hand; d) `HOME121`; e) nothing to do.

**Old maps got the same links** (LA, San Diego, Fresno and every open city) with v121.

## 6. The order — three sessions (owner, 2026-12-10: "Session A: do this. Then session B and after that the nine coming in session C combined with … Recruits in every US city")

**Session A — California's last two ✅ built in v126 (Session 67):** Santa Ana (a hub first) and San Jose.

**Session B — the East and the South (next):**
1. **Miami.**
2. **Detroit** — with Springwells as its 18th district (the owner, 2026-12-09).
3. **New York City.**

Each city is rows only (golden rule 24, step 9): its `PC120` row and zones, `ST120`, `FOCD119`, and its `ROAD121` / `SIS121` / `OUT121` / `GEN121` / `HOMEF121` / `HOME121` rows; `place.js` and `city.js` must pass for it at both heights. **And golden rule 25:** its people come from the late name book, and the old-game comparison must show nobody renamed. What Session A taught: a poster whose highways or river run off the picture needs `"frame": true` in `tools/measure_city.py`; none of the three is in the frozen hub table's way (all three are hubs already).

**Session C — the links and the people:**
1. **The nine ⏳ Coming links** on the city-links ladder (§5, tiers 2 and 3: five under "A building here", four under "The crown"); each one leaves `SOON123` when it is built.
2. **About ten more people looking for work in every city, who stay there** (golden rule 25.2): besides v125's three a month. HIRE on the city page in any open city; in the seat picker only where we hold a building.
3. **The 400-people engine** (golden rule 25.1): one function that fills a new state or country with about 400 recruitable people — officials (the whole bribable section), recruits and job-seekers, professionals, specialists, lawyers — from the late name book, with `place.js` counting them. The split and today's numbers are in `docs/GENERATION.md` › People of a new place.
