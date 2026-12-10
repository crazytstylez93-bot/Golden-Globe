# People pools — what we have and how to make it automatic

*Study for the owner, Session 62 (2026-12-09): "what are the types of people pools we have and any ideas to make this automatic (adding people to everything by rng from pools and sub pools (specific specialities / jobs) and their profiles)". Counts measured in a new game (seed of the test battery). When this was written nothing was built; **today all three parts of §7 are built** (v118, v118b, v125), with the job-seekers who stay and the 400-people engine (v128) and the names abroad and national offices (v129) on top — see §7 and `docs/GENERATION.md`.*

## 1. The pools today

| # | Pool | Code | Size | How the people are made | Sub-pools (own keys) |
|---|---|---|---|---|---|
| 1 | The family | `G.fam22.p` | 32 at the start, grows | hand-written + births and weddings | households `hh44`, generations |
| 2 | Contacts | `CONTACTS` | 51 | hand-written (name, origin, score, job, side) | side (Italian crew, friend, …) |
| 3 | Dossier people | `NEW32` / `ORG32` | 21 people, 20 organisations | hand-written, with skills and icons | organisation |
| 4 | Pre-made recruits | `PRE25` | 716 | hand-written | Recruit Well kinds |
| 5 | The weekly recruit pool | `v9Pool` / `RSRC` | 22 sources × 3 a week (15 open at the start) | seeded each week | source, roles |
| 6 | Walk-ins | `G.pool22` / `genCand22` | up to `poolCap22` | seeded each month, some leave | source |
| 7 | Scouted candidates, The List, the Prison List | `gen99` / `G.v99` | grows | seeded by focus | 10 focuses `FOC99` |
| 8 | Professionals | `allPros41` | 100 | seeded once | 10 kinds `PK41`, ★ |
| 9 | Specialists | `sp46` | 60 | seeded once | 7 kinds `SPK46`, origin |
| 10 | Lawyers | `lawyers42` | 200 | seeded once | specialities `LSP42` |
| 11 | Officials | `W2.bribes` (+ `seats90`) | 1,976 seats | seeded per seat | 83 roles `BROLES`, scope |
| 12 | The rival underworld | `W.people`, `boss39` | 315 (crown, commander, lieutenant) + set bosses | seeded per faction | faction, rank |
| 13 | Locals | `locals91(city)` | 12 a city | seeded per city | 18 jobs `JOB91`, street, set |
| 14 | Parish families | `fams88`, `cous88` | 14 families + 8 cousins | seeded | 24 jobs `JOB88`, region |
| 15 | Suitors | `suitors44` | ~14 a month | seeded per month | Italian or American |
| 16 | Investors and organisers | `inv88`, `ORG85` / `CO85` | new names each phase | seeded per project | 30 ranks `INV88`, 16 types |
| 17 | Co-founders | `REF35` | 17 | hand-written | holding |
| 18 | Connection crews | `CR25` | 2 | hand-written | — |

**Name makers:** eight separate ones — `NAMEPOOL` (six origins), `FIRST` / `LAST`, `NM` (ita, usa, lat), `NM91` (eleven languages), `ABROAD_N` (per continent), `SUR88` / `ITM88` / `ITF88`, and the own lists of the professionals, specialists and lawyers.

## 2. What already happens by itself

- **A profile for any name:** a portrait (`face75`, from the name, role and origin), six sentences (`bg76` with a writer per source), traits (`tr44`, seeded), a family (`famOf41`, derived), skills, the person page.
- **Pickers by filter:** the seat picker (🌐 Everyone: crew, family, contacts, recruits), the spouse picker (eight sources), the guests of a night out (contacts, family, crew, rivals, officials).

## 3. The gaps

1. **Each system has its own short list.** A night out never invites a professional, a specialist, a lawyer, a local or a parish family. "A new name in the book" only ever gives a professional; a contract's or a quest's contact reward only ever gives an official. Recruits never come from the locals, the parish's grown children or a contact's relatives, and a local never becomes a contact or a recruit.
2. **Eight name makers.** A Mexican mechanic can come from three different lists, and a name can repeat across pools.
3. **Seven job lists that do not speak to each other** (`PK41`, `SPK46`, `LSP42`, `JOB91`, `JOB88`, `RSRC` roles, `BROLES`, `CREWT`). "Find me a chemist" cannot search them all.
4. **A hand-written person needs every link written by hand.** A new `CONTACTS` row gets a profile, but no place, no organisation and nobody they know unless it is written in (golden rule 19, LA RETE).

## 4. Ten ideas

| # | Idea | What it does |
|---|---|---|
| 1 | 🗂️ **The Registry** | one list built from every pool: {name, source, kind, job tags, place, organisation, language, tier, met}. Each pool joins with one line; nothing is stored, it is rebuilt from the seed like the projects. |
| 2 | 🏷️ **Job tags** | one table of about 40 tags (chemist, driver, shooter, banker, judge, cop, nurse, priest, mechanic, pilot, …) that every old job list maps into. A sub-pool is a tag + a place. |
| 3 | 🎲 **One draw** | `draw({tag, place, kind, met})`: rewards, introductions, guests, recruits, quests, a heist's inside man and suitors all ask the Registry, weighted by distance and level. |
| 4 | 🧬 **The profile fills itself** | whatever a row lacks is made from what it has: origin from the place, gender, age, face, six sentences, traits, skills by tag, family, organisation, two people they know. |
| 5 | 🃏 **Drop-in rows** | a plain text list `Name \| job \| place \| organisation \| one line` (append only). The owner pastes a batch; the next day they are in every pool, on the map and in the family trees. |
| 6 | 🕸️ **Who knows who** | every row knows 2–4 others by place, organisation and job. Introductions follow the web ("Talia knows a chemist in Boyle Heights"); a reward's new name comes from it. |
| 7 | 🔄 **Pools that move** | each month locals become recruits, a recruit who leaves goes back to the street, the parish's children grow into the pool, released men join The List, the dead and the jailed leave. A ticker line: "Who came to town". |
| 8 | 🎯 **Tag chips in the seat picker** | a row of job chips filters 🌐 Everyone across every pool; someone not met yet shows ❓ HOW to meet them. |
| 9 | 📇 **The Rolodex** | one page of name boxes by tag and place, the count per pool, and the gaps glowing red ("no chemist in Chicago") — the LA RETE check you can see. |
| 10 | 🧪 **The RETE test** | `tools/tests/rete.js`: every row has a place, a profile and a link, and every system's draw returns people from more than one pool. |

**Long-term, world scale — 🌍 Le Città Vive (the living cities):** when a city opens (golden rule 18, `docs/GENERATION.md`), the Registry seeds its people by the city's size and language from the tag table — officials, locals, professionals, specialists, recruits, families to marry — all tied together by the web. The empire's reach decides who you can meet.

**Recommendation:** build ideas 1–5 as v118 (the engine: one list, one tag table, one draw, profiles that fill themselves, drop-in rows), then 6–10 as v118b on top of it. Old saves keep every person they have; the old lists stay and become sources of the Registry.

## 5. Where the world is short of people (measured, Session 62)

*New game, every pool counted by city, district, organisation and job (`world.js` in the scratchpad). 4,251 names in all, 3,389 different.*

### 5.1 Organisations with nobody in them

| What | Count | Named people today |
|---|---|---|
| The 14 cartels and syndicates (Sinaloa, CJNG, Gulf, Bratva, Triads, Yakuza, Camorra, Cosa Nostra, Albanians, Serbians, PCC, Black Axe, BLO, Warlocks) | 14 | **0**: no boss, no broker, no chemist, no money man |
| Gangs in the 20 US hub cities | 408 | **0**: names only |
| Motor clubs | 10 | 4 people in one club; 9 clubs have nobody |
| LA street gangs | 20 | 311 (crowns, commanders, lieutenants): the only full organisations |

### 5.2 Cities: everything outside Los Angeles is thin

| | Los Angeles | San Diego | The other 19 US cities | 44 cities abroad |
|---|---|---|---|---|
| Officials | 282 | 94 | 24–32 | 9–11 |
| Locals | 12 (for 24 districts) | 12 | 12 | 12 |
| Professionals | 5 | 0 | 0 in 14 of them | 0 in 33 of them |
| Specialists | 0 | 0 | 0 | 14 cities have 1–5 |
| Lawyers | 88 | 0 | only New York, San Francisco, Miami, Chicago | 0 |
| Recruits | all of them (716 pre-made + the weekly pool) | 0 | 0 | 0 |
| Rival people | 315 | 0 | 0 | 0 |
| Families to marry | 14 parish families | 0 | 0 | 8 cousins in Sicily |

### 5.3 Los Angeles districts

- **14 of 24 districts have no local at all** (12 locals spread over the city).
- **9 districts have no recruit living there:** Burbank, Glendale, West LA, Beverly Hills, Santa Monica, Culver City, Marina del Rey, LAX, El Segundo.
- **3 districts are empty:** Marina del Rey, LAX and El Segundo have no rival, no spot and no recruit.

### 5.4 Jobs the systems need that nobody has

| The system | The job it lacks |
|---|---|
| Heists and raids (banks, casinos, jewellers, museums, armoured trucks) | bank managers, tellers, casino floor bosses, jewellers, curators, security guards, armoured-truck drivers: the inside men |
| Jail Breakout, prisons | prison guards, wardens, chaplains |
| Fleet Shop, cars, garages | car dealers, mechanics (47 locals only), chop-shop men |
| HQ Market, estates | estate agents, builders, architects |
| Open Projects | developers, contractors, union bosses (only seeded investor names) |
| Ports, the air, World Routes | dock workers, customs brokers, pilots, ship captains, truckers |
| Laundering, holdings | bankers, accountants (only forensic accountants), notaries (33 locals) |
| Hospital, the wounded | doctors (45 night-shift locals), nurses, a back-room surgeon |
| Labs, research | chemists (22 pre-made cooks), lab techs, pharmacists |
| Press Room, the papers | editors, columnists (10 journalists + 36 crime reporters) |
| Armament | arms dealers, gunsmiths |
| Name and reputation | celebrities, athletes, socialites, art dealers, priests and bishops beyond the parish |

### 5.5 Names

- 862 names are repeats. 346 names are worn by more than one person: the same name for two officials, a recruit who shares a name with a lawyer.
- Eight name makers, and each pool keeps its own `used` list. One name book for the whole world (idea 1) ends this.

## 6. The world fill [PROPOSED]

The Registry (idea 1) makes the missing people from the seed, lazily per city: nothing is stored and nothing is drawn until a city or a page needs it. That way a world of ~10,000 people costs no save space and no lag (golden rule: big empires stay fast).

| Who | Per | How many | Notes |
|---|---|---|---|
| A cartel's people | each of the 14 | 8: boss, underboss, 3 lieutenants, broker, chemist, money man | in their home city; their brokers in our hubs |
| A gang's people | each of the 408 US gangs | 3: leader, number two, a street name | the hub city's districts |
| A motor club's people | each of the 10 clubs | 5: president, VP, road captain, sergeant-at-arms, prospect | on their routes |
| Locals | each LA district | 3 (72 in LA) | other cities stay at 12 |
| Locals | the other US cities / abroad | 24 / 18 | |
| Professionals, specialists, lawyers | each city | 2–6 / 1–3 / 3–8 by size | so a city can be worked |
| Recruits | each US city | 10–30 a month by size | the pool of the city we open |
| Strangers (people not met yet) | each LA district / city | 20 / 30–60 | each with a job tag and a street; they meet us through the ties (idea 6) |
| Families to marry | the Italian cities (New York, Chicago, Philadelphia, Boston …) and Italy | 2–4 families each | they grow by births and newcomers (idea 7) |
| The jobs of 5.4 | each city, by the job tag table | 1–4 each | inside men for every heist type |

**Total:** about 4,250 people today → about 12,000–15,000 people in the world. They are all made from the seed, so only the people we meet are stored.

## 7. The plan in three parts (owner, Session 62: "this should be three parts from everything we asked")

*The owner's go on the world fill came with one addition: every cartel, US gang and motor club gets its own full hierarchy, made with people down to the lowest rank. People move up when someone above is killed, taken or jailed, and outsiders fill the bottom. A person we do not know shows as ??, and the tree is found out bit by bit. The rank ladders are the owner's three pictures.*

### Part 1 — v118: the people engine and the world fill
*Built in Session 62 (v118). Three name repeats are left between older seeded lists; everything else as written.*
1. **The Registry:** every pool in one list, plus one name book for the world (no more repeats).
2. **Job tags:** about 40 jobs, each with what the person is there for; every old job list maps into them.
3. **One draw:** guests, rewards ("a new name", a contact), introductions, quests and suitors draw from the Registry by tag and place.
4. **Profiles fill themselves:** face, origin, six sentences, traits and family for anyone new.
5. **Who knows who:** 2–4 ties each (friend, enemy, family, work), each with a hover of four sentences: how they know each other, since when, what happened between them, and why the opinion is what it is. Done for everyone who exists.
6. **The world fill:**
   - locals: 3 in each LA district, 24 in each US city, 18 abroad;
   - professionals, specialists and lawyers in every city;
   - the missing jobs (inside men, prison guards, dealers, agents, dock workers, pilots, bankers, surgeons, chemists, editors, arms dealers, celebrities).

### Part 2 — v118b: the hierarchies
*Built in Session 62 (v118b): 76 outfits (14 cartels with 38 regions, La Eme with 4 yards, 51 gangs with 373 sets in every city they hold, 10 clubs with 99 chapters), about 6,600 seats; the owner added blood on the tree (the fallen crossed out with the doer's sign, grudges, the rivals' own hits, balanced) and sets on real districts and streets. A "rat" is a set that comes over and talks.*
1. **Ladders:**
   - **cartel:** Jefe · Lugarteniente (regional) · Jefe de plaza · Célula commander · Sicario · Halcón · Mula · Contador / lavador · Afiliados;
   - **gang**, by set (clique): Shot caller / OG · Lieutenant / coordinator · Soldier · Baby gangster · Associate / hang-around;
   - **motor club**, by chapter: Founder · President · Vice President · Sergeant at Arms · Road Captain · Secretary · Treasurer · Enforcer · Tail Gunner · Chaplain · Patched Member · Nomad · Prospect · Hangaround.
2. **Every cartel (14), US gang (428) and motor club (10) is made with people at every rank.** The LA gangs keep their 311 people as the top of their trees. Lookouts and the youngest ranks are adults only (Family Firewall).
3. **Succession:**
   - a death, a kidnapping or an arrest opens a seat, and the one below moves up — fast in a disciplined organisation, slow in a loose one;
   - the bottom is filled from outside with new people.
4. **?? until known:** a person shows as ?? until we learn them (intel, an interrogation, a rat, a tie, a sit-down, a raid). The tree is uncovered seat by seat.
5. **The tree** in the organisation's file, drawn like the Organigram, with the look of its kind.

### Part 3 — the living world (planned as v118c; **built as v125**, Session 66, 2026-12-10)
1. **Pools that move** each month — built: newcomers (source `nc`), people who are arrested, move away or die (marked `out`, never removed), a job-seeker on The List, a released prison-list man on The List, the ticker line "who came to town".
2. **Recruits in every US city** — built: three real people of each city look for work each month (the city page › People › HIRE in any open city; the seat picker's Recruits in a city where we hold a building).
3. **Strangers** — built: they become contacts through a friend's introduction (the ties), Sunday Mass, a clean job, a contract done, an arranged meeting or an asked introduction; anyone we met counts as a connection.
4. **The parish grows** — built: children are born, a single marries an outsider, a new family moves in.
5. **Job chips in the seat picker**, with ❓ HOW to meet someone — built (BY JOB, eight groups).
6. **The profession list** — below, and in the game as Family & Crew › People › 📇 Rolodex (gaps in red).
7. **The LA RETE test** (`tools/tests/rete.js`) — built; `LIST=1 node rete.js` prints the table below.

**The profession list (a new game, seed of the test run; "Mostly from" = the pools, largest first: `tree` organisation trees, `wf` the cities' work force, `loc` locals, `off` officials, `pro` professionals, `sp` specialists, `law` lawyers, `par` the parish, `kin` family elsewhere, `pre` pre-made recruits, `con` contacts, `new32` dossier people, `cous` the cousins, `fam` the Virellis, `riv` rivals).** Group names are the picker's chips. The numbers change with the seed and with every month.

|  | Job | Group | What they are for | People | Mostly from |
| --- | --- | --- | --- | --- | --- |
| 💊 | Dealer | Street | sells on a corner — a corner crew's hustler in waiting | 422 | pre, tree, con, fam |
| 💪 | Muscle | Street | collects, guards and breaks legs — heists and raids need them | 1,899 | tree, pre, sp, con |
| 🔫 | Shooter | Street | kills for money — the Blood popup and the wars | 503 | tree, sp |
| 🚗 | Driver | Street | drives the getaway, the cash runs and the cargo | 180 | tree, pre |
| 📦 | Smuggler | Street | moves product over borders and through the ports | 122 | tree, con, new32 |
| 💍 | Fence | Street | buys what was stolen — the haul room | **0** — the first newcomers to Los Angeles take it |  |
| 🖋️ | Forger | Street | makes papers, passports and plates | 38 | pro, sp |
| 💻 | Hacker | Street | opens alarms, phones and records | 47 | pro |
| 🔓 | Safecracker | Street | opens vaults — the heists | 2 | con, new32 |
| 🧪 | Cook | Street | cooks product in a lab — purity | 22 | pre |
| 🧹 | Cleaner | Street | makes bodies and evidence disappear | 14 | sp |
| 🔫 | Gang member | Street | a name on a rival street — raids, wars and sit-downs | 4,079 | tree, riv |
| 🎲 | Bookie | Street | runs the bets and the card rooms — laundering and dirt | 104 | tree |
| 🔫 | Arms dealer | Street | sells guns and gear to crews, heists and wars | 127 | wf |
| 👮 | Police officer | Law | patrols and raids, and can be bought — heat and cover | 465 | off, pro, fam, con |
| 🕵️ | Detective | Law | works the cases — evidence and rats | 137 | off, loc |
| 🦅 | Federal agent | Law | brings federal heat and RICO cases | 101 | off, con, fam, new32 |
| ⚖️ | Prosecutor | Law | takes cases to court | 147 | off |
| 🔨 | Judge | Law | decides cases, bail and sentences | 113 | off |
| 💼 | Lawyer | Law | defends our people in court | 479 | law, wf, par, off |
| 🔐 | Prison guard | Law | works inside the prisons — messages and breakouts | 127 | wf |
| 🛃 | Customs officer | Law | watches the ports, airports and borders — seizures | 67 | off, cous |
| 🕵️ | Private detective | Law | finds people and their secrets | 27 | pro |
| 🏛️ | Politician | Politics | votes, permits and the mayor's ear | 697 | off, loc, con |
| 📋 | Aide | Politics | knows the office's schedule and its gossip | 173 | off, pro, con, par |
| ✊ | Union boss | Politics | runs the docks, the trucks and the building sites | 127 | wf |
| 🏦 | Banker | Money | holds accounts and loans — laundering and bank heists | 133 | wf, con, new32, par |
| 🧾 | Accountant | Money | keeps the books clean — laundering and holdings | 256 | wf, loc, pro, pre |
| 📜 | Notary | Money | stamps deeds and trusts — estates and holdings | 65 | loc, new32 |
| 🚢 | Import-export broker | Money | clears cargo — ports and world routes | 137 | loc, kin, con |
| 🎰 | Casino boss | Money | runs card rooms and casinos — laundering and heists | 211 | wf, loc |
| 💹 | Investor | Money | puts money into projects | **0** — the first newcomers to Los Angeles take it |  |
| 🔧 | Mechanic | Trade | fixes cars and swaps plates — the fleet | 220 | wf, loc, kin, par |
| 🚙 | Car dealer | Trade | sells cars with clean papers — the Fleet Shop | 139 | wf, kin |
| 🏘️ | Estate agent | Trade | finds houses and buildings — the HQ Market | 131 | wf, par |
| 🏗️ | Builder | Trade | builds and hides rooms — projects and upgrades | 146 | wf, par, kin, fam |
| ⚓ | Dock worker | Trade | unloads the ships — ports and containers | 326 | off, wf, loc, kin |
| 🚛 | Trucker | Trade | drives the long hauls across the states — cargo runs | 136 | wf, kin |
| ✈️ | Pilot | Trade | flies private planes — air routes and escapes | 145 | wf, off |
| 🛥️ | Ship captain | Trade | sails boats and freighters — sea routes and voyages | 186 | wf, off |
| 🍸 | Bar or club owner | Trade | keeps a back room, a door and a place to talk | 280 | loc, off, kin, par |
| 🛒 | Shopkeeper | Trade | butchers, bakers and pawnbrokers — the street's eyes | 91 | loc, kin, fam, par |
| 🔑 | Landlord | Trade | rents rooms and buildings — leases and safe houses | 103 | loc, kin |
| 🚕 | Taxi dispatcher | Trade | knows which car went where, and when | 50 | kin, off |
| 🩺 | Doctor | Care | patches up the wounded without questions — hospital time | 208 | wf, loc |
| 💉 | Nurse | Care | holds the hospital's doors and its records | 155 | wf, kin, par, cous |
| ⚗️ | Chemist | Care | knows precursors and research — the labs | 151 | wf, sp |
| ✝️ | Priest | Care | keeps the parish, the confessions and sanctuary | 77 | loc |
| 📚 | Teacher | Care | knows every family on the street | 146 | wf, kin, par, fam |
| 📰 | Journalist | Fame | writes the stories — the press can help or hurt | 229 | wf, loc, pro, cous |
| 📸 | Photographer | Fame | takes pictures that become material | 28 | pro |
| 💋 | Charmer | Fame | wins hearts and their secrets | 130 | loc, pro |
| ⭐ | Celebrity | Fame | a name that opens doors — reputation | 127 | wf |
| 🏆 | Athlete | Fame | a hero of the neighbourhood — reputation and bets | 231 | wf, loc, par, fam |
| 🖼️ | Art dealer | Fame | deals in paintings and their papers — fences and heists | 127 | wf |
| 🛡️ | Security guard | Inside men | works the night shift at a bank, a museum or a warehouse — heists | 149 | wf, off, con |
| 🏦 | Bank manager | Inside men | knows the vault's schedule — bank heists start here | 127 | wf |
| 💎 | Jeweller | Inside men | holds the stones and knows the safe — jewellery heists | 127 | wf |
| 🏛️ | Curator | Inside men | knows the paintings and the alarms — museum heists | 127 | wf |
| 🚚 | Armoured-truck driver | Inside men | knows the route and the stops — truck heists | 127 | wf |
| 📻 | Dispatcher | Inside men | knows which truck carries the most, and when | 127 | wf |
| 🏠 | Family | Family | blood — the dinner, the tree and the heart | 118 | par, fam, cous |
| 🦴 | Soldier | Ours | one of ours — Bone 17 or La Cattedrale | 0 |  |
| 👤 | Recruit | Street | wants work and does not ask what kind | 28 | con, new32 |

**What the test found on its first run (fixed in v125):** the week's recruits had no link; 4 in 10 newcomers had no tie; nobody in the world was a Fence or an Investor; 90 officials had five sentences instead of six; and who-knows-who moved by itself each month (the weekly pool sat in the place groups).

## 8. The person's file: background, character, looks (Session 64, a proposal)

**What a profile has today (checked on 11 kinds of people):**
- The background (`bg76` and its wrappers) is 6 sentences.
- There is no text for character or for looks. The traits (`tr44`, 1–3 of them) are only icons, and the look exists only as the portrait's settings (`pp109`).

**Bugs seen:**
- **The portrait's age is not the person's age:**
  - Sal looks 53 but is Luis's friend from age six;
  - Francesco is 27 in the text and 41 in the face;
  - the Tailor is 59 and 44;
  - Shorty is 22 and 32.
- **The parish backgrounds** say the same sentence twice and repeat the name instead of he / she.
- **A tree person's first sentence** has two colons in a row.
- **A professional's last sentence** is a stat line, not prose.

**The proposal: three texts, one popup with three tabs (📜 Background · 🧠 Character · 👤 Looks).**

**Background (8 sentences, one job each):**
1. Where and when they were born (the city, the district or street).
2. The family they come from (parents, brothers and sisters).
3. Childhood and the turning point.
4. How they got into their line of work (the job tag).
5. The story people tell about them (the one deed).
6. Their life now (home street, daily routine, the organisation).
7. Who they are tied to (from `ties118` and the org tree).
8. What they want, and the lever for us (debt, ambition, fear, love).

**Character & personality (6 sentences, built from the mechanics so the text tells the player something true):**
1. Their best skill and how it shows at work.
2. Their second skill.
3. Their weakest skill: where they fail.
4. Their strongest trait at its level I–III (`TR44`), as behaviour.
5. Under pressure: brave or coward, loyal or a talker (the rat risk).
6. A habit or quirk, and what they think of Luis (opinion).

**Looks (4 sentences, read from the same settings that draw the portrait, so the words and the face always agree):**
1. Build, height and the age they look. Height and build are new, seeded.
2. The face: skin, hair and its colour, beard, eyes, glasses, scars (`scar76`).
3. Clothes by role and wealth, plus one signature item: a gold watch, a rosary, a chain, a pinky ring.
4. What you notice first: the voice and accent from their origin, the walk, the smell of cigars. Gang members get their tattoos (the set number, a teardrop per kill), the same marks as the v118b signs.

**Ideas that make the looks matter:**
- **Witnesses remember a striking face.** A tall man with a face tattoo raises the heist and hit risk (the v92 disguises lower it).
- **Clothes rise with rank and money.** The same man is drawn in a better suit after a promotion.
- **Tattoos tell who someone belongs to.** A known tattoo reveals a ?? on a tree (a new FIND OUT way).
- **A hover card** on any name shows the first sentence of each of the three texts.
