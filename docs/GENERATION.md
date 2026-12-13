# Opening a new place — what to generate, level by level

*(Session 41, 2026-12-07. Owner: "when I unlock a new state or country I need a list of things that get generated … the same way of working always … templated in the golden rules". Golden rule 18 points here.)*

The owner asks in chat, for example: **"Open Texas"**, **"Open Japan"**, **"Open Houston with its districts"**, **"Open Europe"**. Claude then:

1. works through the checklist for that level, top to bottom;
2. fills every ✍ row;
3. checks every ⚙ row;
4. reports what was made.

Each level does everything the level above does, and goes one step deeper.

Legend:
- **✍** data we write (hand-written, or generated from the seed with names in the house style);
- **⚙** follows by itself once the ✍ rows exist;
- **🔧** needs code the first time (after the place engine, see the end, it becomes ⚙).

---

## What the file has today (the map, measured in Session 41)

- **Many lists, no shared ids.** Every level reads its own hand-written list, and the lists do not share ids. A city can be a `CITY21` dot, a `HUBS` entry, a `CQ29` conquest row, a `REGIONS` build place, a `PL43B` holiday place and an `ORI46` origin, all with different keys.
- **LA is the only complete city.** San Diego (v55) is wired by hand.
- **Cities.** 114 of the 135 US city dots can never open; only the 21 `HUBS` cities and Santa Ana can.
- **States.** 40 states have no officials, no hub city and no story chain.
- **Countries.** 124 of the 177 countries have borders and nothing else. No country has its own lock, officials, gangs or prices.
- **Conquest abroad.** 17 of the 25 conquest cities abroad have no build place, so their "house of your own" step can never be done.
- **District systems.** 182 of the 191 district loops are LA only. San Diego therefore has no district officials, rival buildings, projects, estates, local recruits, jobs, heists, crackdowns or police cars.
- **Payroll ids depend on position.** Officials are numbered by their place in the list (`"b"+n`, `"x34_"+i`), so inserting a district or a hub in the middle of a list moves every later official in an old save. **Rule until fixed: only append, never insert.**

---

## A. Open a continent

The bones are already there: borders for all seven continents and provinces for 175 countries.

| # | What | Kind | Where |
|---|---|---|---|
| A1 | The entry: cost, days, note, offers (each partner is a real syndicate id) | ✍ | `CONT_INFO[c]` |
| A2 | Only for a brand-new continent key: the 7 name lists, the view box, the labels, the grouping of its countries | ✍ | `CNAME21` `CQC29` `CONTS29` `CONT43B` `CNAME32` `CONT52` · `CVIEW21` `CONT_LABEL` `REGION_VIEW` `CLL28` · `GEO21` via `tools/build_world.js` |
| A3 | The syndicates that run it: name, boss, cities, products, colour | ✍ | `SYN` / `SYN_CONT` → ⚙ `FAC`, cartel contacts `cc24` |
| A4 | Name pools for people born there (first names, surnames, nicknames) | ✍ | `ABROAD_N[c]` |
| A5 | Continent officials (11 roles + the CIA station chief) | ⚙ | `genBribes` `k:` seats — **append only** |
| A6 | The connect mission, the seal on the map, the opening story beat and front page | ⚙ / ✍ | `openConnect`, one `STORY` event + `paper` |
| A7 | Farm regions (crop, climate, risk) | ✍ | `W25.atlas` |
| A8 | World routes to and from it (sea, air, land) | ✍ | `RT26` — **append only** |
| A9 | Holiday places and cruise ports | ✍ | `PL43B` / `PO43B` |
| A10 | Specialists from there, relatives living there | ✍ | `ORI46`, `PL41B` / `CTRY41B` |
| A11 | Then **B** for its two or three main countries | — | — |

**Lively check:** someone to meet (a syndicate with a named boss), something to buy (offers), somewhere to go (a holiday place), something to grow (a farm region), a road to it (a route).

---

## B1. Open a country (outside the US)

| # | What | Kind | Where |
|---|---|---|---|
| B1 | Borders and provinces exist (microstates such as Monaco and Singapore need a polygon) | ⚙ / ✍ | `GEO21`, `ADM23` |
| B2 | 3–6 build places with good tags, wealth and population. Use the `GEO21` country name, not a short form. | ✍ | `REGIONS` (append) → ⚙ slots, fit, prices, corners |
| B3 | A conquest row for each main city, **with a build place of exactly the same name** | ✍ | `CQ29` |
| B4 | Its gangs and the syndicate behind them (names, tiers, colours) | ✍ | `CQ29` gangs, `FAC` |
| B5 | Local officials (police chief, customs, a minister, a judge) | 🔧 | needs a `ctry:` scope in `genBribes` / `bribeNeed` (code once) |
| B5b | **About 400 recruitable people** for the new country (golden rule 25), with a page of the late name book in its language | ⚙ / ✍ | the v128 engine (`fill128`): write the page in `LATE127`, the rest is made by itself |
| B6 | Its lock: opens with the continent today; its own lock is 🔧 (`G.ctry` + `drawCtry23`) | 🔧 | — |
| B7 | Prices and demand: `pxIdx` works for any city name; a demand row only if there is source data | ⚙ / ✍ | `pxIdx`, `cityDemand` |
| B8 | Holiday places, ports, farms, routes, relatives, specialists for this country | ✍ | A7–A10 |
| B9 | Two-word names in the background text | ✍ | `PRE85` |
| B10 | Story: one arrival event, one front page, the first contact | ✍ | `STORY`, `paper` |

## B2. Open a US state

| # | What | Kind | Where |
|---|---|---|---|
| B1 | Borders (both tables) and city dots exist | ⚙ | `GEO21.states`, `GEO_WU.usa.states`, `CITY21` |
| B2 | At least one hub city (state, population, drugs, profile, gangs with tiers and bikers). The first hub becomes the story-chain city. **Never append `HUBS`** (golden rule 25: positional ids, seeded picks) — a new hub is a `LATE126` row, found by name and listed by `hubsAll126()`. | ✍ | `LATE126` (v126) |
| B2b | **About 400 recruitable people** made by the engine for the new state: officials (the whole bribable section), recruits and job-seekers, professionals, specialists, lawyers — all from the late name book, so nobody who exists is renamed (golden rule 25). | ⚙ | the Session C engine; `place.js` counts them |
| B3 | Then by itself: state and city officials, gang and biker organisations, prices, demand, the 10-step city story, projects, the locked list, gangs on the streets | ⚙ | `genBribes`, `orgs34`, `pxCities`, `cityDemand`, `CITY_STEPS`, `prjPlaces`, `lockPlaces85`, `hubGangs30` |
| B4 | A conquest row for each hub (needed by conquest, affiliate sets, shipping distances, biker road risk) | ✍ | `CQ29` |
| B5 | Build places outside the hub cities (only California has them) | 🔧 / ✍ | `CA22` is California only; a `ST22[state]` twin is code once |
| B6 | Border crossing or port, if it has one | ✍ | `BORDER_STATES`, `PORT_CITIES` |
| B7 | Arrangements (the quiet deals with a sheriff or a union) | ✍ | `ARR22` |
| B8 | Its own Master Plan (the California one is written by hand) | ⚙ | `mkPlan43c` makes one per city with a building |

---

## C. Open a city and its districts

This is everything LA has. Without the place engine (see below) a second city costs about 15–20 KB of code by hand, as San Diego did.

| # | What | Kind | Where |
|---|---|---|---|
| C1 | The city rows: dot, hub, conquest, build place, demand | ✍ | `CITY21` → `HUBS` → `CQ29` → build row → `cityDemand` |
| C2 | **8–24 districts**, each with an id, name, tags, wealth, population, the powers that hold it (`pw`: faction, level, leader) and a one-line note | ✍ | `DISTRICTS`-shaped rows |
| C3 | The district outlines: either a painting in `images/maps/` measured with `tools/measure_districts.py`, or drawn paths like San Diego's; since v120 the owner's city posters traced with `tools/measure_city.py` (a config of seeds per district and the city's outline) | ✍ | `MEASURED` / zone paths / `PC120[city].zones` |
| C4 | Street names, area keys and lore spots (for jobs, missions, news) | ✍ | `STREETS`, `AREA_KEYS`, `LORE.spots` |
| C5 | The rival buildings and rival people (leaders with ranks, six-sentence backgrounds) | ⚙ once C2 exists | `genWorld`, `W.people`, `bg76` |
| C6 | District officials: council member, patrol, detective, sergeant, bartenders, concierges | 🔧 | `genBribes` `d:` seats (LA only today) |
| C7 | Heat per district, and the payroll that cools it | ⚙ / 🔧 | `G.heat` (⚙), `payrollDaily` (LA only) |
| C8 | Projects per district and estate listings | 🔧 | `prjPlaces0`, `places52` |
| C9 | Local recruits with a home district; drugs per district | ✍ / 🔧 | `PRE25[].home`, `distDrugs24` |
| C10 | Jobs, heists, crackdowns, police cars, the district card, threats to HQs | 🔧 | the 182 LA-only loops |
| C11 | The map level: zoom in, panel, pins, labels, both windows (golden rule 13) | ⚙ since v120 | one `PC120` row: v55's `"sd"` level draws any painted city |
| C12 | City Crown, commander, capo bonus, city plans, guards, standing | ⚙ | work for any city name |
| C13 | Families, a parish, a church for Sunday Mass (if it is a family city) | ✍ | `PZ46B`-style homes, parish data |
| C14 | Opening beat: first-contact talks, the first corner, a front page | ⚙ / ✍ | `talkStart23`, `STORY` |

**Since v120 (Session 65):** a painted city needs only data — one `PC120` row (picture, size, old place id, state, zones, the first district), its zones (C2 + C3), eight streets a district in `ST120` (C4) and its `FOCD119` rows; officials, heat, projects, estates and someone of the street in every district then follow by themselves, and `tools/tests/place.js` checks each district link by link (must say gaps 0). Golden rule 24 lists the eight steps; `tools/tests/city.js` checks everything linked to every painted city (outlines against labels, clicks, a building of every kind and every reader of its city, the city page, both windows, an old save) and must pass for all of them.

**Since v121 (Session 66):** a new city also brings its links, as data: its roads (`ROAD121`: [city, city, the road's name]), its sister city and their story (`SIS121`), its real local outfits (`OUT121`: id, name, strength, banner, emoji, colour, home districts, name pool, one line; `GEN121` for the real strength of the country-wide names there; a new organisation is appended at the end, never inserted) and a motor club founded there (`HOME121`). The echo, the news, the prices, the cargo lanes, the relatives and the Links tab then follow by themselves, and `city.js` checks the road, the echo, a tie from Los Angeles, a headline to the sister city and the Links tab.

**Lively check for a city:** each district has at least one rival leader with a background, a free building slot, an official to buy, a job on the board and a street name in the news.

---

## Size per place (in the HTML, without paintings)

| Opening | What it adds | About |
|---|---|---|
| A city with ~10 drawn districts | district rows 2.4 KB, outlines 3.5–12 KB, a drawn base 3–6 KB, streets and labels 1–2 KB, city rows 1.1 KB, optional rivals, lore and recruits 0–15 KB | **10–25 KB** data; **+15–20 KB** code each time today, **≈0** after the place engine (once 25–40 KB) |
| A country with 5 provinces and 3 cities (outside the US) | borders and provinces already there; 3 cities ≈ 2.7 KB; extras ≈ 1 KB | **3–5 KB** (+30–75 KB if its 3 cities get districts) |
| A US state with 2 hubs | 2 × `HUBS` 0.7 KB + 2 × `CQ29` 0.1 KB + build places | **2–4 KB** |
| A continent filled in (~10 countries) | entry, names, syndicates, 20 cities, 5 farms, 3 routes, 5 holiday places | **≈25 KB** (+37 KB if borders were new, +30–75 KB for three district cities) |
| A district painting | outside the HTML in `images/maps/` | 400–500 KB each (WebP) |

For scale: the file is 6.38 MB after v89; the data block is about 2 MB. A full new continent with three district cities is about 1–2% of the file.

---

## The way to make it always the same: the place engine (recommended, before the next big opening)

1. **Stable official ids first.** `genBribes` gives every seat the id `scope|role|i` instead of a position; `upgrade()` maps the old ids of `G.payroll`, `G.honest` and the v41 keys once. After that, adding a place never moves anyone.
2. **One place table** `PLACE` (id, kind continent | country | state | city | district, parent, name, lon/lat, tags, wealth, population, gangs, syndicate). `CITY21`, `HUBS`, `CA22`, `REGIONS`, `CQ29` and the district lists are derived from it at load time. A new place is then one row, and nothing is forgotten.
3. **A generic city level.** `districtsOf(city)` replaces `DISTRICTS` and `SD_ZONES55`; the 182 LA-only loops read `districtsOf(cityOf(dist))`; the `sd` level becomes `city:<name>`.
4. **A place check** `tools/tests/place.js`. For each open place it lists the rows of this file that are missing (a red line per gap): a conquest city without a build place, a state without officials, a district without a leader. It runs with the battery.
5. **The seed fills the rest.** Leaders, officials, recruits, backgrounds and streets come from the seed with the place's name pools, so a new city is lively on day one without hand-writing 300 people.

---

## The plan in two steps (owner, Session 41) — v90 and v91 ✅ built in Session 42

**v90 — the place engine (the base, and the gaps fixed)** ✅ built (Session 42). As built: the old seats keep their positional ids (`HUBS` and `DISTRICTS` frozen) and every new seat has an id by scope from `seats90`, so nothing needed mapping; open cities are `REGIONS` rows (`OC90`); the table is `PLACE90()` / `cities90()`; the city page is a popup (`cityPop90`) — v91 adds its night plan and tabs.
1. Stable official ids `scope|role|i` (old saves mapped once in `upgrade`).
2. One place table `PLACE` (continent › country / state › city › district). Every older list is read from it. The names that do not match are fixed: Santa Ana, Tijuana's continent, "USA" and "UAE".
3. Two kinds of city:
   - **district city** (LA, San Diego): painted, with districts;
   - **open city** (everywhere else): one unit that plays like one big district.
4. `districtsOf(city)` replaces the LA-only loops: jobs, heists, crackdowns, police cars, projects, estates, officials, heat. They work in every district city and in every open city.
5. Every conquest city gets a build place, so every conquest can be finished.
6. Clicking a locked place shows the wax seal with what it takes to open it and what is missing (idea 7). Every open place has a place card (idea 1).
7. `tools/tests/place.js` lists every gap of every open place; it runs with the battery.

**v91 — the living world** ✅ built (Session 42). As built: 12 locals a city (LA too), 8 streets a unit (LA keeps its own), a dish, saint and price per city; officials for every country abroad (`y:` seats); the city page's night plan and seven tabs; the opening story; the focus with hidden docks and hangars; the city sit-down (3 buildings) and the three cartels (10 buildings) with the cut, opinion by distance, better deals and the partner's wars; a headline a week. The leftovers (the kilo triggers 50 / 500 kg a month, the same with gangs, the rival gang's arrival, ring colours on the glow, more cities per country) ✅ built in v97 (Session 44): 17 more open cities, 65 in all.
1. **Open cities on the map:** a glow of lights (an SVG glow and seeded city lights; the ring is gold when ours, red when a rival's, pulsing when something happens).
   - A click, or zooming in past the city, opens its **city page**: a seeded night plan of glowing streets and quarters, with our buildings as gold lights. It has the tabs Control · Build · Officials · Jobs · Projects · Estates · People, a district's panel on a bigger scale.
   - Zooming out, or ◀, goes back to the map.
2. **States and countries filled from the checklist:**
   - 2–3 cities per country;
   - officials per country (`ctry:` seats);
   - gangs and their cartel;
   - prices;
   - the opening story (idea 2).
3. **A local cast and local colour, LA included** (ideas 3, 5, 6):
   - 10–15 locals per city, each with a six-sentence background;
   - 6–10 streets per district or city, used in the news and in missions;
   - prices, a dish and a saint per city; LA keeps its church.
4. **Warehouses choose a focus** (land · sea · air) (idea 8). *(Session 42, owner)* The focus does not limit what the warehouse buys: it opens the option to buy ships or planes and to build a **hidden dock or plane hangar** somewhere (small · medium · large — the size decides how many ships or planes it hides). A warehouse or a lab gets ＋ CONNECT in its file: a port berth or a private airstrip near it (never on the same spot), with our vans or trucks shuttling the goods to and from it.
5. **Sit-downs and partners** (idea 9):
   - **The city sit-down:** after a city has 3 of our buildings, or we sell 50 kg a month there, its strongest gang asks for a sit-down.
   - **The three cartels:** after 10 buildings or 500 kg a month in a state or country, the three strongest cartels there offer to work with us; we choose one.
   - **The cut:** the partner takes its cut. No double cut where La Eme's renta is already paid.
   - **Reputation:** the partner's allies warm to us; its enemies cool. *(Session 42, owner)* It flows through: the gangs under our cartel warm, the gangs under the other cartels cool; businesses in that area and the deals there (Trade Deals, The Plug) come in better quality; connections come from them, their leaders included. **Opinion by distance:** a nobody on a street corner feels it most directly, a far-away leader least — ×1 street, ×0.6 a set's leader, ×0.35 a gang boss, ×0.2 a plaza boss, ×0.1 the cartel's top [PROPOSED].
   - **Wars:** an enemy at war with our partner hits our operations there (strikes on buildings, HQ threats, seizures on the roads). Guards and HQs defend.
   - **Switching:** we can change partner when the deal comes back to the table; breaking it early turns them hostile.
   - **Gangs too:** the same holds for gangs with our gang crews and affiliates.
   - **Rival arrival:** a new place's own gang shows up within 30 days.
6. **The ticker** carries one headline a week from each open city (idea 10).

**Size:** v90 ≈ 40–60 KB of code; v91 ≈ 60–90 KB of code + 30–40 KB of data.

### The template for each opening (golden rule 18)

Ask the owner first for a city: **with districts or without districts?**

```
OPEN: <name> · level <continent | country | state | city> · parent <…>
KIND (a city — ask the owner first): district city (painted, with districts) | open city (one unit, no districts)
PLACE row: id · name · lon/lat · tags · wealth · population · kind   (append only: a new REGIONS / OC90 row; HUBS and DISTRICTS are never touched — a new hub is a LATE126 row, golden rule 25)
Generated (seeded): cities · officials (seats90: ids p90_<scope>_<role>_<i>) · gangs + cartel · locals (6 sentences each) · streets · prices · dish · saint
Hand-written: syndicate / gang names and bosses · 3 lines of lore · the opening event
Connected: conquest row (CQ29) · build place · routes / ports / airstrips · farms · holiday places · projects · estates
Checked by place.js: 0 gaps
Lively check: someone to meet · something to buy · somewhere to go · a job on the board · a headline
```

---

## People of a new place (golden rule 25; owner, Session 67)

**What a place gets today (measured in Session 67, a new game):**

| Place | Officials | Locals | Other people with a job | Professionals · specialists · lawyers | Looking for work |
|---|---|---|---|---|---|
| A US hub city, open (Detroit, Las Vegas) | 24 city seats | 24 | 54–56 | 4–6 · 2 · 5 | 3 a month |
| A big US hub city (Miami, Chicago) | 24–30 city seats | 24 | 108–112 | 6 · 3 · 8 | 3 a month |
| A painted city of 13–17 districts (Santa Ana, San Jose, San Bernardino) | 21–24 city seats + 3 a district (39–51) | 32–36 (someone of the street in every district) | 54 | 4 · 2 · 5 | 3 a month |
| A US state | 28–34 state seats | — | — | — | — |
| A city abroad (Naples, Tijuana) | 9–11 | 18 | about 30 (120 in London or Tokyo) | 4–12 · 1–3 · 0 | 3 a month |
| A country | 5 country seats | — | — | — | — |

So a state with one hub city holds about 130–210 people today (Florida: 28 state seats + Miami's 30 seats, 24 locals, 112 with a job, 17 experts), and a country with one city about 70. The owner's rule asks for **about 400 recruitable people for every new state or country**.

**The rule (the engine — one function per new state / country, nothing hand-wired; ✅ built in v128, see below) [PROPOSED split]:**

| Who | About | Where they show |
|---|---|---|
| Officials — the whole bribable section (state / country seats, every city's seats, district seats) | 150 | Finances › Law, the city page's Officials tab |
| Recruits and job-seekers (about ten who stay in every city, plus the pool) | 120 | the city page's People tab (HIRE), the seat picker where we hold a building, The List |
| Professionals | 50 | Recruiting › Professionals, by introduction |
| Specialists | 40 | Recruiting › Specialists |
| Lawyers | 40 | Recruiting › Lawyers |

**How they are made so that nobody is renamed (built in v126, used by the engine):** a page of the late name book per language (`LATE126N`: surnames no older list holds; **since v127 a page a state in `LATE127`** — Florida, Michigan, New York — with its own mix of groups, each group {e the face's colour, m, f, l}; a painted city in a new state needs its state's page first, and every surname on it must stand nowhere else in the file), officials named last (`late126`), the place's own name stream (`rng(seed|…|<place>)`, never the shared counter), organisations appended at the end. `place.js` will count the people of every state / country opened after the rule and call fewer than 400 a gap.

**A painted city in a new state — what Session 68 (v127) added to the checklist:**

1. The state's page in `LATE127` (about 110–200 surnames; the mix [PROPOSED] follows who lives there). Check every surname against the whole file and the other pages, and every first name against `gender53` — never change `FEM53` for it.
2. An outfit whose people are of a culture no pool holds gets a **new** pool key in `NP118B` / `NK118B` / `EK118B` (v127 added `ht`, `chd`, `ir`, `ita`, `rus`, `chn`, `alb`, `cu`). Never reuse or change a key an old organisation uses.
3. If no hand-written recruit names the city, give it family from Los Angeles by name in `KIN127` (`city.js` asks for a tie).
4. A city of more than 24 districts (New York: 35) stays one map; a group above the district (the borough) is a field on the zone and the first words of its text.
5. Then the proof of golden rule 25.4: the last commit's game loaded in the new file — 0 renamed.

**The engine as built (v128, Session 69).** One fill per seed (`fill128()`), after the world's own fill, derived and never stored:

| Who | How many | How they are made |
|---|---|---|
| Job-seekers who stay | 10 in every city (65 cities) | `st128_<city>_<i>`; a job (`STAG128`), a district, a street, six sentences (`bg128`), one local who speaks for them (`anchors128`) |
| Extra job-seekers | until a state with a page holds 120 recruits | the same ids from 10 up, `rot:1`: two of them show a month |
| Officials | until the state holds 150 (the hub's `x34_` seats come on top) | the `seatList90` wrapper: 40% state seats (`s:<state>`; a country `y:<country>`), the rest over its cities; ids `p90_<scope>x128_<role>_<i>`; a first name, a middle initial and a surname of the state's page; named last |
| Professionals / specialists / lawyers | until 50 / 40 / 40 | `p128_<state>_<i>`, `sp128_<state>_<i>` (men, a nickname, a man's alias), `lw128_<state>_<i>`; they ride on a copy of the older lists |

Counted by `count128(state)` → {off, rec, pro, sp, law, tot}; `place.js` prints a line a state and calls fewer than `V128.need` (400), or fewer than a share, a gap. Today: Florida about 450, Michigan 412, New York about 470.

**A late city (v146, Session 86).** A city opened from v146 on gets a row in `Z146`: sixteen surnames that stand nowhere else in the file (check them against the whole file and against every other row), and the language of its first names (`FN146`, or a page of `LATE129`). It is made after every older city, on its own streams, and everyone the seed makes there — seats, locals, people with jobs, professionals, the ten who stay — is named by `nm146`. Its place is a `CQ146` row (a `REGIONS` row that stood) or a `NEW146` row (a new one). The cartels' trees and the recruits' families never reach into it. Prove it with `OLD=… SKIP=none NEWF=same146.json node same25.js` (add the city to `same146.json`). Guatemala and Albania opened this way, each with its `LATE127` page for the engine's 400.

**A town's own outfits (v147, Session 87).** A town without a map can have its own outfits: rows at the END of `OUT121` with `v:147` and `home:[]`. `nk:"z"` names the members from the town's own book (its sixteen surnames), any other key from that key's pool; in both cases every member carries a street name, so no name can equal one of the town's people. The cartels that fit the town stand in `CART147` (the first is `q.syn`). When the map is painted the row keeps its id and its place in the list; only `home` is filled. Compare with `NEWF=same147.json`.

**A painted city abroad (v148, Session 88).** The painted-city recipe (golden rule 24) with two additions: the `PC120` row carries `ctry` and `cont`, each zone `country` and `cont` — then the districts are units of that country and its province, the crumbs, the ladder and the province panel follow, and the builder is La Cattedrale (abroad Bone 17 does not build). When the city was a late city (`Z146`) it keeps everything it had — its size, its fill order, its city hall, its place in `cities90` — and gets a **second page** of 24 surnames (`Z146.get(city).x`, found nowhere else in the file) from which its district seats are named, after every older seat. Fill the `home` of its v147 outfits in place; give it two roads (`ROAD121`), a sister (`SIS121`) and three `KIN127` rows. Prove it with `CITY="<city>" node city.js` at both heights and with the comparison (`same148.json` shows the key to write). v149 made Acapulco and Culiacán this way with no change in older code; a poster with sea or rivers: cut the water out of the city before the districts are traced, leave an island without a label as scenery, and set the label points on the poster's own labels. v150 (three island towns): the districts may carry a port the one place did not have — the people are made from the place's tags, so nobody changes; a country with one city keeps its national seats; the links of an island are a sea lane and a flight; a `KIN127` row for a painted city abroad gets `pg` (v151): the relative takes a surname of the city's second page, a cousin or an aunt on the mother's side — never the recruit's surname, which could take a name from someone who stays; the street people of the districts take the second page only for the same reason. Run the comparison on several seeds. **An older open city abroad (v151, Bogotá):** besides the rows, one `PX151` row (24 surnames found nowhere else; its language) — `cities90`, `size118`, `fill118` and the seats then keep the city where and what it was; prove it with the comparison and with `v151.js` › 4 (its neighbours in `cities90`).

**To open a new state or country now:** write its page in `LATE127` (surnames that stand nowhere else in the file; first names `gender53` reads) — the engine fills it by itself. Then the old-game comparison of golden rule 25. For the first **country**: check `TX90` for its titles; `CTR128` cycles fifteen national offices since v129. A page written later never renames the ten who stay in a city that already exists (`PG128`).

**Names abroad and national offices (v129, Session 70).** Every language or country has a late page of names in `LATE129` ({m, f, l}; es, en, pt, it, nl, ru, ja, th, zh, ar, fr, South Africa, Nigeria, Kenya, Morocco) and six countries add their own surnames (`LX129`: Colombia, Peru, Argentina, Spain, Canada, New Zealand; drawn 35% [PROPOSED]) — 855 surnames that stand nowhere else in the file. `late129(r,g,used,ctry)` gives a name from the country's page (`npage129`: the country's own page, else its language's, else English). Used by: the job-seekers abroad whose old name carried a middle initial (`nm128`; a name the save knows is kept) and the twelve new national seats a country (`SR90.ctry129`, ids `p90_y_<country>x129_<role>_<i>`, named last, 44–65 years old). **Every country now holds 17 national seats in 15 kinds of office.** A new country whose language has no page: write the page first (surnames that stand nowhere else; no multi-word surname may end in another page's surname; first names by gender — `LG129` records each name's gender, so `gender53` needs no new list).

**A fill must not depend on what was built first (v129).** `fill128` never starts from inside the tree build and counts the trees' own people as taken names itself: in v128 a reload could give about twenty job-seekers a tree person's name. Prove a change that adds people both ways — the last commit's game in the new file, and the new file loaded in itself — and compare the job-seekers by id.

**What the comparison must show after any change to people** (Session 69's scratch `compare128.js`): seats renamed 0, trees changed 0, locals of every city identical, Registry names gone 0, professionals / specialists / lawyers / cartel contacts / world-fill people all kept, and of a sample of people's ties 0 changed. Run `v118.js` as well: its "a fresh fill gives the same names" check finds a later version that leaks names into an older fill.
