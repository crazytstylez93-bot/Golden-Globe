# The world's places and what each one is for (Session 64, a proposal)

> **Status per place:** see `docs/PLACES.md` (generated from the game, ✅ FINISHED / 🔲 TO DO). This file keeps the reasoning; the focuses are built in v119 (`FOC119`) and the bugs below are fixed. Since v145 a region with room for a plantation carries the name of its real city (Sierra of Sinaloa → Culiacán; the list: `WAS145`, the session note "Session 85"); the names below are the old ones. Since v146 they are full cities and `FOC119` holds each under its city's name too; new: Acapulco farm|sea, Ciudad Victoria farm|wh, Guatemala City wh|air,farm, Tirana deal|farm; Palermo wash|sea,farm.

Taken from the game as it is now (v118b): `cities90()`, `REGIONS`, `CA22`, `HUBS`, `DISTRICTS`.
65 cities (2 with districts, 63 open) and 41 regions (jungles, mountains, ports, coasts).

**What the game does today:** `focus43c` decides a city's focus from the tags of its build places.
Only the seven California cities have build places, so **the 58 other cities get a random focus**
(Tokyo = farms, Miami = farms, Milan = farms, Cleveland = farms, Atlanta = farms). On top of that, no
California city has a farm slot (`farm: 0` everywhere), so Fresno and San Bernardino, the farm
country, fall to "labs". This proposal replaces the random focus with fixed focuses that match the
real place.

## The focus kinds

| | Focus | What it means in the game |
|---|---|---|
| 💊 | Dealing hub | Many people: more corners, more street crews, higher street demand |
| ⚓ | Sea connect | A port: containers and docks, imports from the cartels, exports abroad |
| ✈️ | Air connect | A big airport: couriers, cargo planes, hangars |
| 🛂 | Border | A land crossing: tunnels, trucks, the border patrol |
| ⚗️ | Labs | An industrial area: labs hide in it, chemicals arrive |
| 🏭 | Warehouses | A road or rail crossroads: stock is stored and split up here |
| 🌾 | Farms | Jungle, mountain or valley: coca, poppy and cannabis grow here |
| 💰 | Laundering | Banks, casinos, property: dirty money is washed cheaper |

A city has one **main** focus and up to two **side** focuses ("combined"). The main one gives the
bigger bonus [PROPOSED: main +25%, side +10% on that kind of building or deal].

## California

The seven California cities in the game:

| City | Main | Side | Why |
|---|---|---|---|
| Los Angeles (24 districts) | 💊 Dealing hub | ⚓ ✈️ | 3.8M people; Carson / Harbor is the port, LAX the airport |
| San Diego (21 zones) | 🛂 Border | ⚓ ⚗️ | San Ysidro and Otay Mesa (the tunnels), the bay, the industrial zones |
| San Francisco | 💰 Laundering | ⚓ 💊 | Money, tech and property; the bay's docks; nightlife |
| San Jose | 💰 Laundering | ⚗️ | Silicon Valley: shell companies and clean industrial labs |
| Santa Ana (Orange County) | 💊 Dealing hub | 💰 | Rich suburbs that buy; property to wash in |
| San Bernardino (Inland Empire) | 🏭 Warehouses | ⚗️ | America's warehouse belt (I-10 / I-15); desert meth labs |
| Fresno (Central Valley) | 🌾 Farms | 🏭 | The farm valley; Highway 99 north and south |

**LA's districts by focus:**
- 💊 Dealing: South LA, Watts, Compton, East LA, Inglewood, Mid City, Koreatown, Downtown, Hollywood, Venice.
- ⚓ Sea connect: Carson / Harbor.
- ✈️ Air connect: LAX.
- ⚗️ Labs and 🏭 warehouses: Sun Valley, El Segundo, Hawthorne, San Fernando Valley.
- 💰 Laundering: Beverly Hills, Burbank, Santa Monica, West LA, Glendale, Culver City, Marina del Rey.
- Gardena is mixed (💊 with 🏭).

**California places to add** (recommended, in this order):
1. **Emerald Triangle (Humboldt / Mendocino)**, a region: 🌾 Farms. America's cannabis country.
2. **Oakland**: ⚓ Sea connect 💊. The real container port of the Bay.
3. **Imperial Valley / Calexico**: 🛂 Border 🌾. The second crossing and farm land.
4. **Sacramento**: 💰 and politics. The state capital, for the officials.
5. **Bakersfield**: 🌾 🏭. Oil and farms on Highway 99.

## The other US hubs

| City | State | Main | Side | Why |
|---|---|---|---|---|
| New York City | New York | 💊 Dealing hub | ⚓ 💰 | The biggest market (8.4M); Newark's port; Wall Street |
| Chicago | Illinois | 🏭 Warehouses | 💊 | The Midwest crossroads, where the cartels split their loads |
| Houston | Texas | ⚓ Sea connect | 🏭 💊 | Port of Houston; I-10 east and west |
| Dallas | Texas | 🏭 Warehouses | 💊 | I-35, I-20 and I-30 meet here |
| San Antonio | Texas | 🏭 Warehouses | 💊 | I-35 up from Laredo |
| El Paso | Texas | 🛂 Border | 🏭 | Across from Juárez |
| Austin | Texas | 💊 Dealing hub | | Students, music and nightlife |
| Phoenix | Arizona | 🏭 Warehouses | ⚗️ 💊 | The Sinaloa corridor (I-10); desert labs |
| Las Vegas | Nevada | 💰 Laundering | 💊 | Casinos wash money; tourists buy |
| Miami | Florida | ⚓ Sea connect | ✈️ 💰 | The Caribbean door; banks and condos |
| Atlanta | Georgia | 🏭 Warehouses | ✈️ 💊 | The Southeast's crossroads; the busiest airport in the world |
| Charlotte | North Carolina | 💰 Laundering | 💊 | A banking city |
| Philadelphia | Pennsylvania | 💊 Dealing hub | ⚓ | Kensington; the Delaware docks |
| Detroit | Michigan | 🛂 Border | ⚗️ 💊 | The bridge to Windsor, Canada; empty factories |
| Cleveland | Ohio | 💊 Dealing hub | ⚗️ | Rust-belt streets; old plants |

## North America

| Country | City or region | Main | Side | Why |
|---|---|---|---|---|
| Mexico | Tijuana (Baja California) | 🛂 Border | ⚗️ | Tunnels into San Diego; pill presses |
| Mexico | Mexico City | 💊 Dealing hub | 💰 ✈️ | 22M people; money and politics |
| Mexico | Guadalajara (Jalisco) | ⚗️ Labs | 💰 | The Jalisco labs |
| Mexico | Monterrey (Nuevo León) | 💰 Laundering | 🏭 | Industry money; the road to Laredo |
| Mexico | Sierra of Sinaloa (region) | 🌾 Farms | ⚗️ | Poppy and cannabis; mountain labs |
| Mexico | Tierra Caliente, Michoacán (region) | ⚗️ Labs | 🌾 | Meth labs in the hot lands |
| Mexico | Port of Manzanillo (region) | ⚓ Sea connect | | Chemicals arriving from Asia |
| Canada | Toronto (Ontario) | 💊 Dealing hub | 💰 | The country's biggest market |
| Canada | Montreal (Quebec) | ⚓ Sea connect | 💊 | The port of the Rizzutos and the Hells Angels |
| Canada | Vancouver (British Columbia) | ⚓ Sea connect | 🌾 | Asian chemicals in; BC bud out |
| United States | Florida Everglades (region) | ✈️ Air connect | ⚓ | Landing strips and boat drops |
| Cuba | Cuban countryside (region) | 🌾 Farms | | Tobacco fronts; a Caribbean stop |
| Dominican Republic | Cordillera Central (region) | ✈️ Air connect | 🌾 | Air drops on the way north |
| Jamaica | Blue Mountains (region) | 🌾 Farms | ⚓ | Cannabis; boats to Florida |

## South America

| Country | City or region | Main | Side | Why |
|---|---|---|---|---|
| Colombia | Medellín | ⚗️ Labs | 💰 | Cocaine's old capital |
| Colombia | Cali | ⚗️ Labs | 💰 | The other cartel city |
| Colombia | Bogotá | 💰 Laundering | ✈️ 💊 | The capital; El Dorado airport |
| Colombia | Cloud forest of Risaralda (region) | 🌾 Farms | | Coca |
| Colombia | Port of Buenaventura (region) | ⚓ Sea connect | | The Pacific port |
| Brazil | São Paulo | 💊 Dealing hub | 💰 | The PCC's city |
| Brazil | Rio de Janeiro | 💊 Dealing hub | ⚓ | The favelas; the port |
| Brazil | Port of Santos (region) | ⚓ Sea connect | | The biggest cocaine route to Europe |
| Brazil | Amazon outskirts, Manaus (region) | 🌾 Farms | ⚓ | The rivers carry the loads |
| Peru | Lima | ⚓ Sea connect | 💊 | The port of Callao |
| Peru | Andean highlands, Cusco (region) | 🌾 Farms | ⚗️ | Coca and base labs |
| Bolivia | Chapare (region) | 🌾 Farms | ⚗️ | Coca and base labs |
| Paraguay | Pedro Juan Caballero (region) | 🛂 Border | 🌾 | Cannabis on the Brazilian line |
| Argentina | Buenos Aires | ⚓ Sea connect | 💊 💰 | The port and the city |
| Argentina | Rosario | ⚓ Sea connect | | River port on the Paraná |

## Europe

| Country | City or region | Main | Side | Why |
|---|---|---|---|---|
| Italy | Naples | 💊 Dealing hub | ⚓ | Scampia's squares; the port |
| Italy | Palermo (Sicily) | 💰 Laundering | ⚓ | The old family's money |
| Italy | Milan | 💰 Laundering | 💊 | Finance and fashion; the north's buyers |
| Italy | Aspromonte & Gioia Tauro (region) | ⚓ Sea connect | 🌾 | The 'Ndrangheta's container port |
| Italy | Gargano & the Apulian coast (region) | ⚓ Sea connect | | Boats over the Adriatic |
| Italy | Irpinia hills, Monte Amiata, Abruzzo, Ligurian valleys (regions) | 🌾 Farms | | Hidden fields; family land |
| Netherlands | Rotterdam | ⚓ Sea connect | ⚗️ | Europe's biggest port; synthetic labs |
| Netherlands | Amsterdam | 💊 Dealing hub | 💰 | Coffee shops and tourists |
| Belgium | Port of Antwerp (region) | ⚓ Sea connect | | The second door into Europe |
| Spain | Madrid | 💰 Laundering | 💊 | Property and the capital |
| Spain | Barcelona | ⚓ Sea connect | 💊 | The port; the nightlife |
| Spain | Galician coast (region) | ⚓ Sea connect | | The old smugglers' landings |
| United Kingdom | London | 💰 Laundering | 💊 | The City; a huge market |
| United Kingdom | Liverpool | ⚓ Sea connect | 🏭 | Britain's importers |
| Russia | Moscow | 💊 Dealing hub | 💰 | Money and buyers |
| Russia | Saint Petersburg | ⚓ Sea connect | | The Baltic port |

## Africa

| Country | City or region | Main | Side | Why |
|---|---|---|---|---|
| Morocco | Tangier | ⚓ Sea connect | 🌾 | The strait to Spain; Rif hashish |
| Morocco | Casablanca | ⚓ Sea connect | 💊 | The port |
| Nigeria | Lagos | ✈️ Air connect | ⚓ | Couriers worldwide |
| Guinea-Bissau | Bissagos coast (region) | ✈️ Air connect | ⚓ | Landing strips on the way to Europe |
| South Africa | Johannesburg | 💰 Laundering | 💊 ✈️ | Money and the biggest airport |
| South Africa | Cape Town | ⚓ Sea connect | 💊 | The port |
| Kenya | Mombasa (region) | ⚓ Sea connect | | The heroin route by sea |

## Asia

| Country | City or region | Main | Side | Why |
|---|---|---|---|---|
| China | Guangzhou | ⚗️ Labs | 🏭 | Chemicals and precursors |
| China | Hong Kong | 💰 Laundering | ⚓ | The bankers; the port |
| China | Shanghai | ⚓ Sea connect | 💰 | The busiest container port |
| Japan | Tokyo | 💊 Dealing hub | 💰 | The highest prices; the Yakuza |
| Japan | Osaka | ⚓ Sea connect | 💊 | The port; the Yamaguchi-gumi's home |
| Thailand | Bangkok | ✈️ Air connect | 💊 | The air hub of the region |
| Thailand | Pattaya | 💊 Dealing hub | | Tourists |
| Myanmar | Shan State, the Golden Triangle (region) | 🌾 Farms | ⚗️ | Poppy and meth labs |
| United Arab Emirates | Dubai | 💰 Laundering | ⚓ | Jebel Ali port; gold and towers |
| United Arab Emirates | Abu Dhabi | 💰 Laundering | | Banks |
| Malaysia | Cameron Highlands (region) | 🌾 Farms | | Hill fields |
| Philippines | Luzon lowlands (region) | ⚗️ Labs | 🌾 | Shabu labs |
| Philippines | Mindanao (region) | 🌾 Farms | | Jungle fields |

## Oceania

| Country | City or region | Main | Side | Why |
|---|---|---|---|---|
| Australia | Sydney | 💊 Dealing hub | ⚓ | The world's best cocaine price |
| Australia | Melbourne | ⚓ Sea connect | 💊 | The busiest port in the country |
| Australia | Queensland rainforest (region) | 🌾 Farms | | Hidden fields |
| New Zealand | Auckland | ⚓ Sea connect | 💊 | High prices at the end of the line |
| Papua New Guinea | PNG highlands (region) | 🌾 Farms | | Cannabis |

## Gaps worth filling

These places are not in the game yet. Recommended, in this order:

| Place | Main | Side | Why |
|---|---|---|---|
| Guayaquil, Ecuador | ⚓ Sea connect | | Today's biggest cocaine port |
| Panama City | 💰 Laundering | ⚓ | The canal and the banks |
| Istanbul, Turkey | 🏭 Warehouses | ⚓ | Where the heroin road meets Europe |
| Marseille, France | ⚓ Sea connect | 💊 | The French Connection's port |
| Tirana, Albania | 💊 Dealing hub | ⚓ | The Albanian clans (already a specialist home) |

## Bugs found while looking

- The open cities' focus is random (see above).
- No farm slots anywhere in California.
- Montreal is placed in New Brunswick (the geometry has no Quebec); it belongs in Quebec.
