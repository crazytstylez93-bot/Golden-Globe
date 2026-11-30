# GOLDEN GLOBE — HANDOVER (living document, UPDATE EVERY SESSION)

- Repo: `crazytstylez93-bot/Golden-Globe` · default branch `main` · work branch per session (see the session's git instructions)
- Language: ENGLISH ONLY
- Design: `docs/DESIGN.md` · Rules for Claude: `CLAUDE.md`

## 0. How to use this file

Read it first in every new chat. At the END of every session:
1. Rewrite **1. STATUS**.
2. Add dated lines to **3. DECISIONS LOG**.
3. Move answered items out of **4. OPEN QUESTIONS**.
4. Update **5. IDEAS TO DO** (remove an idea when it is done).
5. Append one entry to **8. SESSION LOG**.

Never silently delete a decided rule; supersede it with a dated line. Tags: [DECIDED] · [PROPOSED] · [MISSING].

---

## 1. STATUS (rewrite every session)

*30 November 2026, session 1.*
- Read all 89 source Word files (7 folders).
- Wrote `docs/DESIGN.md` v0.1, `CLAUDE.md` and this file, and saved the map style reference.
- **No game code yet.**
- **Next:** the owner reviews DESIGN.md and answers the open questions; then build phase 1 (the HTML frame, time controls, the LA map with 24 districts, the starting state).

---

## 2. WHAT THE OWNER LOVES (add to it, never remove)

- **The vintage dark LA district map** (`docs/reference/la_map_style_reference.png`): muted colour blocks, cream borders, gold highways, serif labels, sunset skyline. "The map is how I like it." (2026-11-30)
- **The Godfather mood:** mafia style, less bright colours, its own legend and crest.
- **Growing from small to huge:** street corners → districts → cities → huge chunks of the USA → competing with the world's major syndicates.
- **Things moving on the map:** cargo planes (S/M/L), ships with speedboats offloading along coasts, trucks on the roads.
- **Automatic play:** advance time with play and speed buttons; missions sent with teams; reports arrive on their own.
- **Missions that lead to more missions,** expansion and story choices (A/B safe, C dangerous, D extreme, plus persistent story paths).
- **Story tone** (from the old chapters): cinematic and dark, family warmth at the pizzeria, Catholic-noir Italian flavour, crew banter and roasting, consequences remembered.
- **Deals with others:** hiring biker clubs, letting gangs work for us, buying bulk from the syndicates in our territory, reputation systems.
- **The fictional drug Queen's Night** and its full chain: farm → powder → labs → hidden-compartment transport.

---

## 3. DECISIONS LOG (append, newest last)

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
- 2026-11-30: Hand-made detail for LA, California, the 21 US hub cities and the origin countries; template-generated regions elsewhere. [PROPOSED]

---

## 4. OPEN QUESTIONS (my default in brackets)

1. Game file name [`GOLDEN_GLOBE.html` in the repo root].
2. The second pizzeria's location [Florence Ave east of Vermont, South LA].
3. Do the pizzerias' profits belong to Luis at the start [no: the family's business; making them laundering fronts is an early story mission].
4. Start date [1 November 2025].
5. Real time per in-game day at ×1 [about 2 seconds].
6. Patrons for gangs the files leave unlinked [Armenian Power and Vineland → Bratva; Bloods, Crips, GD, Vice Lords, Latin Kings, King Kobras → independent].
7. The data conflicts in DESIGN section 17 [fixes as proposed there].
8. No explicit sexual content in game text; minors never in crime [yes].
9. Queen's Night known from the start or unlocked by story [unlocked by a story chain].
10. Placeholder logistics numbers in DESIGN section 10 [OK as starting balance].

---

## 5. IDEAS TO DO (remove when done)

- The ten tips from session 1 (all folded into DESIGN.md):
  1. Standing orders and lieutenants per district, with High Command roles that automate systems.
  2. Missions that breed missions, plus dossier cards.
  3. The favour/debt ledger.
  4. Linked power pyramid and live rankings.
  5. Heat and the law ladder up to RICO.
  6. Animated logistics with hidden-compartment upgrades.
  7. Contracts with biker clubs, gangs and syndicates.
  8. Reputation axes plus faction relations and public image.
  9. The map opens as the empire tiers up.
  10. Godfather presentation: sit-downs, telegram reports, organigram, crest.
- Fill the thin LA districts (Santa Monica, Marina del Rey, LAX, El Segundo, Hawthorne, Gardena, Inglewood, Compton) using the turf-tier rules.
- Delete the leftover Word lock files (`~$*.docx`, `~WRL*.tmp`) in the source folders (ask first).

---

## 6. STORY HOOKS (from the old chapters; used or left)

- **Used:** none yet (no game yet).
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

---

## 7. SOURCE MATERIAL DIGEST (folder → game system)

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

---

## 8. SESSION LOG (append newest at the bottom)

- **2026-11-30, session 1:**
  - The owner's content was on `main`; brought it onto the work branch.
  - Read all source files folder by folder and summarised what each gives the game.
  - The owner clarified the start state, factions, time controls, map wishes and building drill-down.
  - Re-verified the Queen's Night chain, the gang → syndicate links (partial in the files) and the LA district coverage (16 of 24 districts have gang data).
  - Wrote DESIGN.md v0.1, CLAUDE.md and HANDOVER.md, and saved the map style reference.
  - Nothing committed yet (waiting for the owner's OK).
