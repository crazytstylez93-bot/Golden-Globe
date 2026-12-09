# Places — what is finished and what is to do

Generated from the game by `tools/places_md.py` (run `node place.js` with `OUT=` first). Do not edit by hand: change the game, then run it again.

**The rule (golden rule 18, `docs/GENERATION.md`):** a place is ✅ **FINISHED** when it is a city in the place table and `tools/tests/place.js` finds **0 gaps** for it — a unit to build on, drawn in the right city, heat, officials, cover from the payroll, room for a safe or trap house, a project place, an estate place and the city page — **and** it has a fixed focus (main + side, v119; golden rule 23: never random). Everything else is 🔲 **TO DO**: follow the city checklist in `docs/GENERATION.md` to finish it.

The focus kinds: 💊 Dealing hub · ⚓ Sea connect · ✈️ Air connect · 🛂 Border · ⚗️ Labs · 🏭 Warehouses · 🌾 Farms · 💰 Laundering. The main focus gives +25% on its kind of building, a side focus +10% [PROPOSED].

**Count:** 65 ✅ finished cities · 42 🔲 to do (32 regions without a city, 10 places to add).

## North America

| Status | Place | Country / state | Kind | Main | Side | Gaps |
|---|---|---|---|---|---|---|
| ✅ FINISHED | Vancouver | Canada · British Columbia | open city | ⚓ Sea connect | 🌾 | 0 |
| ✅ FINISHED | Toronto | Canada · Ontario | open city | 💊 Dealing hub | 💰 | 0 |
| ✅ FINISHED | Montreal | Canada · Québec | open city | ⚓ Sea connect | 💊 | 0 |
| ✅ FINISHED | Tijuana | Mexico · Baja California | open city | 🛂 Border | ⚗️ | 0 |
| ✅ FINISHED | Mexico City | Mexico · Distrito Federal | open city | 💊 Dealing hub | 💰 ✈️ | 0 |
| ✅ FINISHED | Guadalajara | Mexico · Jalisco | open city | ⚗️ Labs | 💰 | 0 |
| ✅ FINISHED | Monterrey | Mexico · Nuevo León | open city | 💰 Laundering | 🏭 | 0 |
| ✅ FINISHED | Phoenix | United States of America · Arizona | open city | 🏭 Warehouses | ⚗️ 💊 | 0 |
| ✅ FINISHED | Fresno | United States of America · California | open city | 🌾 Farms | 🏭 | 0 |
| ✅ FINISHED | Los Angeles | United States of America · California | city, 24 districts | 💊 Dealing hub | ⚓ ✈️ | 0 |
| ✅ FINISHED | San Bernardino | United States of America · California | open city | 🏭 Warehouses | ⚗️ | 0 |
| ✅ FINISHED | San Diego | United States of America · California | city, 21 districts | 🛂 Border | ⚓ ⚗️ | 0 |
| ✅ FINISHED | San Francisco | United States of America · California | open city | 💰 Laundering | ⚓ 💊 | 0 |
| ✅ FINISHED | San Jose | United States of America · California | open city | 💰 Laundering | ⚗️ | 0 |
| ✅ FINISHED | Santa Ana (Orange County) | United States of America · California | open city | 💊 Dealing hub | 💰 | 0 |
| ✅ FINISHED | Miami | United States of America · Florida | open city | ⚓ Sea connect | ✈️ 💰 | 0 |
| ✅ FINISHED | Atlanta | United States of America · Georgia | open city | 🏭 Warehouses | ✈️ 💊 | 0 |
| ✅ FINISHED | Chicago | United States of America · Illinois | open city | 🏭 Warehouses | 💊 | 0 |
| ✅ FINISHED | Detroit | United States of America · Michigan | open city | 🛂 Border | ⚗️ 💊 | 0 |
| ✅ FINISHED | Las Vegas | United States of America · Nevada | open city | 💰 Laundering | 💊 | 0 |
| ✅ FINISHED | New York City | United States of America · New York | open city | 💊 Dealing hub | ⚓ 💰 | 0 |
| ✅ FINISHED | Charlotte | United States of America · North Carolina | open city | 💰 Laundering | 💊 | 0 |
| ✅ FINISHED | Cleveland | United States of America · Ohio | open city | 💊 Dealing hub | ⚗️ | 0 |
| ✅ FINISHED | Philadelphia | United States of America · Pennsylvania | open city | 💊 Dealing hub | ⚓ | 0 |
| ✅ FINISHED | Austin | United States of America · Texas | open city | 💊 Dealing hub | — | 0 |
| ✅ FINISHED | Dallas | United States of America · Texas | open city | 🏭 Warehouses | 💊 | 0 |
| ✅ FINISHED | El Paso | United States of America · Texas | open city | 🛂 Border | 🏭 | 0 |
| ✅ FINISHED | Houston | United States of America · Texas | open city | ⚓ Sea connect | 🏭 💊 | 0 |
| ✅ FINISHED | San Antonio | United States of America · Texas | open city | 🏭 Warehouses | 💊 | 0 |
| 🔲 TO DO | Sierra of Sinaloa | Mexico | region (build place, no city yet) | 🌾 Farms | ⚗️ | needs a city row, officials and a city page |
| 🔲 TO DO | Tierra Caliente | Mexico (Michoacán) | region (build place, no city yet) | ⚗️ Labs | 🌾 | needs a city row, officials and a city page |
| 🔲 TO DO | Port of Manzanillo | Mexico | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |
| 🔲 TO DO | Florida Everglades | United States of America | region (build place, no city yet) | ✈️ Air connect | ⚓ | needs a city row, officials and a city page |
| 🔲 TO DO | Cuban countryside | Cuba | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Cordillera Central | Dominican Republic | region (build place, no city yet) | ✈️ Air connect | 🌾 | needs a city row, officials and a city page |
| 🔲 TO DO | Blue Mountains | Jamaica | region (build place, no city yet) | 🌾 Farms | ⚓ | needs a city row, officials and a city page |
| 🔲 TO DO | Emerald Triangle (Humboldt / Mendocino) | United States of America · California | not in the game yet | 🌾 Farms | — | America's cannabis country (a region) |
| 🔲 TO DO | Oakland | United States of America · California | not in the game yet | ⚓ Sea connect | 💊 | The real container port of the Bay |
| 🔲 TO DO | Imperial Valley / Calexico | United States of America · California | not in the game yet | 🛂 Border | 🌾 | The second crossing and farm land |
| 🔲 TO DO | Sacramento | United States of America · California | not in the game yet | 💰 Laundering | — | The state capital, for the officials |
| 🔲 TO DO | Bakersfield | United States of America · California | not in the game yet | 🌾 Farms | 🏭 | Oil and farms on Highway 99 |
| 🔲 TO DO | Panama City | Panama | not in the game yet | 💰 Laundering | ⚓ | The canal and the banks |

## South America

| Status | Place | Country / state | Kind | Main | Side | Gaps |
|---|---|---|---|---|---|---|
| ✅ FINISHED | Buenos Aires | Argentina · Ciudad de Buenos Aires | open city | ⚓ Sea connect | 💊 💰 | 0 |
| ✅ FINISHED | Rosario | Argentina · Santa Fe | open city | ⚓ Sea connect | — | 0 |
| ✅ FINISHED | Rio de Janeiro | Brazil · Rio de Janeiro | open city | 💊 Dealing hub | ⚓ | 0 |
| ✅ FINISHED | São Paulo | Brazil · São Paulo | open city | 💊 Dealing hub | 💰 | 0 |
| ✅ FINISHED | Medellín | Colombia · Antioquia | open city | ⚗️ Labs | 💰 | 0 |
| ✅ FINISHED | Bogotá | Colombia · Cundinamarca | open city | 💰 Laundering | ✈️ 💊 | 0 |
| ✅ FINISHED | Cali | Colombia · Valle del Cauca | open city | ⚗️ Labs | 💰 | 0 |
| ✅ FINISHED | Lima | Peru · Lima Province | open city | ⚓ Sea connect | 💊 | 0 |
| 🔲 TO DO | Cloud forest of Risaralda | Colombia | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Port of Buenaventura | Colombia | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |
| 🔲 TO DO | Amazon outskirts, Manaus | Brazil | region (build place, no city yet) | 🌾 Farms | ⚓ | needs a city row, officials and a city page |
| 🔲 TO DO | Port of Santos | Brazil | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |
| 🔲 TO DO | Andean highlands, Cusco | Peru | region (build place, no city yet) | 🌾 Farms | ⚗️ | needs a city row, officials and a city page |
| 🔲 TO DO | Chapare | Bolivia | region (build place, no city yet) | 🌾 Farms | ⚗️ | needs a city row, officials and a city page |
| 🔲 TO DO | Pedro Juan Caballero | Paraguay | region (build place, no city yet) | 🛂 Border | 🌾 | needs a city row, officials and a city page |
| 🔲 TO DO | Guayaquil | Ecuador | not in the game yet | ⚓ Sea connect | — | Today's biggest cocaine port |

## Europe

| Status | Place | Country / state | Kind | Main | Side | Gaps |
|---|---|---|---|---|---|---|
| ✅ FINISHED | Naples | Italy · Campania | open city | 💊 Dealing hub | ⚓ | 0 |
| ✅ FINISHED | Milan | Italy · Lombardia | open city | 💰 Laundering | 💊 | 0 |
| ✅ FINISHED | Palermo | Italy · Sicily | open city | 💰 Laundering | ⚓ | 0 |
| ✅ FINISHED | Amsterdam | Netherlands · Noord-Holland | open city | 💊 Dealing hub | 💰 | 0 |
| ✅ FINISHED | Rotterdam | Netherlands · Zuid-Holland | open city | ⚓ Sea connect | ⚗️ | 0 |
| ✅ FINISHED | Moscow | Russia · Central | open city | 💊 Dealing hub | 💰 | 0 |
| ✅ FINISHED | Saint Petersburg | Russia · Northwestern | open city | ⚓ Sea connect | — | 0 |
| ✅ FINISHED | Barcelona | Spain · Cataluña | open city | ⚓ Sea connect | 💊 | 0 |
| ✅ FINISHED | Madrid | Spain · Madrid | open city | 💰 Laundering | 💊 | 0 |
| ✅ FINISHED | London | United Kingdom · Greater London | open city | 💰 Laundering | 💊 | 0 |
| ✅ FINISHED | Liverpool | United Kingdom · North West | open city | ⚓ Sea connect | 🏭 | 0 |
| 🔲 TO DO | Aspromonte & Gioia Tauro | Italy (Calabria) | region (build place, no city yet) | ⚓ Sea connect | 🌾 | needs a city row, officials and a city page |
| 🔲 TO DO | Ligurian valleys | Italy | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Monte Amiata | Italy (Tuscany) | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Abruzzo hills | Italy | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Port of Rotterdam | Netherlands | region (build place, no city yet) | ⚓ Sea connect | ⚗️ | needs a city row, officials and a city page |
| 🔲 TO DO | Port of Antwerp | Belgium | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |
| 🔲 TO DO | Galician coast | Spain | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |
| 🔲 TO DO | Gargano & the Apulian coast | Italy (Apulia) | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |
| 🔲 TO DO | Irpinia hills | Italy (Campania) | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Istanbul | Turkey | not in the game yet | 🏭 Warehouses | ⚓ | Where the heroin road meets Europe |
| 🔲 TO DO | Marseille | France | not in the game yet | ⚓ Sea connect | 💊 | The French Connection's port |
| 🔲 TO DO | Tirana | Albania | not in the game yet | 💊 Dealing hub | ⚓ | The Albanian clans |

## Africa

| Status | Place | Country / state | Kind | Main | Side | Gaps |
|---|---|---|---|---|---|---|
| ✅ FINISHED | Casablanca | Morocco · Grand Casablanca | open city | ⚓ Sea connect | 💊 | 0 |
| ✅ FINISHED | Tangier | Morocco · Tanger - Tétouan | open city | ⚓ Sea connect | 🌾 | 0 |
| ✅ FINISHED | Lagos | Nigeria · Lagos | open city | ✈️ Air connect | ⚓ | 0 |
| ✅ FINISHED | Johannesburg | South Africa · Gauteng | open city | 💰 Laundering | 💊 ✈️ | 0 |
| ✅ FINISHED | Cape Town | South Africa · Western Cape | open city | ⚓ Sea connect | 💊 | 0 |
| 🔲 TO DO | Bissagos coast | Guinea-Bissau | region (build place, no city yet) | ✈️ Air connect | ⚓ | needs a city row, officials and a city page |
| 🔲 TO DO | Mombasa | Kenya | region (build place, no city yet) | ⚓ Sea connect | — | needs a city row, officials and a city page |

## Asia

| Status | Place | Country / state | Kind | Main | Side | Gaps |
|---|---|---|---|---|---|---|
| ✅ FINISHED | Guangzhou | China · Guangdong | open city | ⚗️ Labs | 🏭 | 0 |
| ✅ FINISHED | Hong Kong | China · Hong Kong | open city | 💰 Laundering | ⚓ | 0 |
| ✅ FINISHED | Shanghai | China · Shanghai | open city | ⚓ Sea connect | 💰 | 0 |
| ✅ FINISHED | Tokyo | Japan · Kanto | open city | 💊 Dealing hub | 💰 | 0 |
| ✅ FINISHED | Osaka | Japan · Kinki | open city | ⚓ Sea connect | 💊 | 0 |
| ✅ FINISHED | Bangkok | Thailand · Central | open city | ✈️ Air connect | 💊 | 0 |
| ✅ FINISHED | Pattaya | Thailand · Eastern | open city | 💊 Dealing hub | — | 0 |
| ✅ FINISHED | Abu Dhabi | United Arab Emirates · Abu Dhabi | open city | 💰 Laundering | — | 0 |
| ✅ FINISHED | Dubai | United Arab Emirates · Dubay | open city | 💰 Laundering | ⚓ | 0 |
| 🔲 TO DO | Cameron Highlands | Malaysia | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Luzon lowlands | Philippines | region (build place, no city yet) | ⚗️ Labs | 🌾 | needs a city row, officials and a city page |
| 🔲 TO DO | Mindanao | Philippines | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | Shan State (Golden Triangle) | Myanmar | region (build place, no city yet) | 🌾 Farms | ⚗️ | needs a city row, officials and a city page |
| 🔲 TO DO | Dubai bio-domes | United Arab Emirates | region (build place, no city yet) | 🌾 Farms | ⚓ | needs a city row, officials and a city page |

## Oceania

| Status | Place | Country / state | Kind | Main | Side | Gaps |
|---|---|---|---|---|---|---|
| ✅ FINISHED | Sydney | Australia · New South Wales | open city | 💊 Dealing hub | ⚓ | 0 |
| ✅ FINISHED | Melbourne | Australia · Victoria | open city | ⚓ Sea connect | 💊 | 0 |
| ✅ FINISHED | Auckland | New Zealand · Auckland | open city | ⚓ Sea connect | 💊 | 0 |
| 🔲 TO DO | Queensland rainforest | Australia | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |
| 🔲 TO DO | PNG highlands | Papua New Guinea | region (build place, no city yet) | 🌾 Farms | — | needs a city row, officials and a city page |

## How to finish a 🔲 place

1. Read `docs/GENERATION.md` (the checklist for its level) and golden rule 18.
2. Add the place (an `OC90` / `OC97` row, or districts for a city with districts), its officials come from `seats90`.
3. Give it a fixed focus in `FOC119` (city) or `FOCD119` (district) — main + up to two sides.
4. Run `node place.js` (must say gaps 0), then this script; the row turns ✅ FINISHED by itself.
