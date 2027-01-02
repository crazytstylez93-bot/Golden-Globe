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

## 9. The two job lists and the plan in four sessions (the owner, Session 71, part 4 — golden rule 27)

Measured in a fresh game at v131 (no game change). **These two lists are the source for every new person** (golden rule 27). A count is "people in the world / in Los Angeles".

**How it works today (v131):** The Well is a stored pool (`G.pool22`): 15 people at the start, room for 25, never more than 150 (`poolCap22`); new faces on the 1st of the month; each comes from one random source (`RSRC`, 22) and is offered for the first 2–5 jobs of that source's list — not for what he is good at. A person's skills (`sk32`) come from the source's four numbers (fight, stealth, driving, talk) and from words in his text (`HINT32`); the job tag on a profile (`TAG118`) is not read, so a nurse has no Medicine. Only cook, ship captain, security guard and recruit show a link.

### List 1 — The Well's jobs (the seats; `ROLES`, `FIT98`, `MATCH131`)

| Job | Skills it reads (weight) | In The Well now | Hireable at the start | A matching normal job (world / LA) |
|---|---|---|---|---|
| Bagger | Chemistry 1, Sneaking 1, Lockpicking 1, Negotiation 1 | 9 | 6 | 626 / 415 |
| Guard | Shooting 3, Strength 2, Melee 1, Intimidation 1 | 6 | 2 | 3,130 / 567 |
| Runner | Driving 3, Sneaking 1 | 5 | 3 | 469 / 94 |
| Corner crew | Charisma 2, Negotiation 2, Sneaking 1 | 4 | 3 | 472 / 410 |
| Harvester | Strength 2, Sneaking 1 | 3 | 3 | 565 / 45 |
| Enforcer | Strength 2, Melee 2, Intimidation 2, Shooting 1 | 3 | 2 | 7,008 / 1,308 |
| Front manager | Negotiation 3, Charisma 2 | 2 | 0 | 959 / 137 |
| Overseer | Intimidation 2, Negotiation 2, Charisma 1 | 1 | 0 | 2,434 / 561 |
| Cook | Chemistry 4 | 1 | 0 | 202 / 27 |
| Pill presser | Chemistry 3, Lockpicking 1 | 1 | 0 | 202 / 27 |
| Trucker | Driving 4, Strength 1 | 0 | 0 | 542 / 96 |
| Pilot | Driving 3, Intimidation 1, Sneaking 1 | 0 | 0 | 145 / 4 |
| Captain | Driving 3, Negotiation 1, Strength 1 | 0 | 0 | 717 / 38 |
| Analyst | Hacking 3, Negotiation 2 | 0 | 0 | 672 / 63 |
| Dealer | Charisma 3, Negotiation 2, Sneaking 1 | 0 (no source offers it) | 0 | 472 / 410 |
| Lookout | Sneaking 3, Intimidation 1 | 0 (no source offers it) | 0 | 316 / 9 |
| Driver | Driving 4, Sneaking 1 | 0 (no source offers it) | 0 | 735 / 107 |
| Scout | Sneaking 2, Charisma 2, Lockpicking 1 | 0 (no source offers it) | 0 | 456 / 18 |

Rank and front seats that are not Well jobs: front (Charisma 2, Negotiation 2), lead (Charisma 3, Negotiation 2, Intimidation 2, Strength 1), made (Intimidation 2, Charisma 2, Negotiation 2, Shooting 1), hustler (Charisma 3, Negotiation 2, Intimidation 1). **No seat reads Explosives or Medicine; only the analyst reads Hacking.** The owner's floor: **50 of each, 100 for dealer, lookout, driver, scout** — none reaches it today.

### List 2 — normal jobs on a person's profile (`TAG118`: 64 jobs before v132 — I had miscounted 65 — 17,598 people, 82 cities; since v132: 109 jobs, 18,640 people)

"Should give" is [PROPOSED] (the owner confirms); "—" = none of the 13 skills fits. Today's link in bold where one exists.

| Job | World / LA | Should give | Seat it matches (v131) |
|---|---|---|---|
| **Street** | | | |
| Dealer | 472 / 410 | Charisma, Negotiation | corner, dealer, hustler, bagger |
| Muscle | 2,128 / 537 | Strength, Melee, Intimidation | guard, enforcer, overseer |
| Shooter | 560 / 15 | Shooting, Sneaking | guard, enforcer |
| Driver | 246 / 88 | Driving | runner, driver, trucker |
| Smuggler | 144 / 5 | Driving, Sneaking | runner, captain |
| Fence | 25 / 1 | Negotiation | — |
| Forger | 102 / 1 | — | — |
| Hacker | 102 / 0 | Hacking | analyst |
| Safecracker | 24 / 2 | Lockpicking, Explosives | — |
| Cook | 48 / 22 | **Chemistry** (today too) | cook, presser |
| Cleaner | 70 / 1 | Sneaking, Chemistry | — |
| Gang member | 4,320 / 756 | Melee, Shooting, Intimidation | enforcer |
| Bookie | 102 / 6 | Negotiation, Charisma | hustler |
| Arms dealer | 127 / 4 | Negotiation, Shooting | — |
| Recruit | 77 / 19 | — (**Sneaking, Lockpicking** a little today) | — |
| **Law** | | | |
| Police officer | 624 / 87 | Shooting, Intimidation, Driving | — |
| Detective | 242 / 29 | Intimidation, Sneaking | — |
| Federal agent | 112 / 8 | Shooting, Hacking | — |
| Prosecutor | 154 / 5 | Negotiation, Charisma | — |
| Judge | 159 / 4 | Negotiation | — |
| Lawyer | 566 / 98 | Negotiation, Charisma | — |
| Prison guard | 127 / 4 | Intimidation, Melee | guard |
| Customs officer | 133 / 1 | Intimidation | — |
| Private detective | 49 / 1 | Sneaking, Lockpicking | lookout, scout |
| **Politics** | | | |
| Politician | 902 / 102 | Charisma, Negotiation | — |
| Aide | 185 / 7 | Charisma | — |
| Union boss | 127 / 4 | Intimidation, Negotiation | overseer |
| **Money** | | | |
| Banker | 130 / 7 | Negotiation | analyst |
| Accountant | 304 / 48 | Negotiation, Hacking | manager, analyst |
| Notary | 84 / 6 | Negotiation | — |
| Import-export broker | 136 / 8 | Negotiation, Charisma | analyst |
| Casino boss | 240 / 12 | Intimidation, Negotiation | — |
| Investor | 0 / 0 (nobody has it) | — | — |
| **Trades** | | | |
| Mechanic | 241 / 14 | Driving, Lockpicking | driver; a garage |
| Car dealer | 135 / 4 | Charisma, Driving | front; a garage |
| Estate agent | 131 / 8 | Charisma, Negotiation | manager, scout, front |
| Builder | 179 / 20 | Strength, Explosives | harvester, overseer |
| Dock worker | 386 / 25 | Strength | captain, harvester |
| Trucker | 169 / 4 | Driving, Strength | driver, trucker |
| Pilot | 145 / 4 | Driving | pilot |
| Ship captain | 187 / 8 | **Driving** (today too) | captain |
| Bar or club owner | 273 / 65 | Charisma, Negotiation | manager, front |
| Shopkeeper | 124 / 12 | Negotiation | manager, front |
| Landlord | 80 / 2 | Negotiation | — |
| Taxi dispatcher | 79 / 1 | Driving | runner, driver, lookout |
| **Care** | | | |
| Doctor | 205 / 9 | Medicine | a clinic |
| Nurse | 182 / 17 | Medicine | a clinic |
| Chemist | 154 / 5 | Chemistry | bagger, cook, presser; a clinic, a lab |
| Priest | 78 / 3 | Charisma | — |
| Teacher | 147 / 11 | Charisma | — |
| **Fame** | | | |
| Journalist | 232 / 7 | Charisma, Sneaking | scout |
| Photographer | 44 / 2 | Sneaking | scout |
| Charmer | 157 / 8 | Charisma | hustler |
| Celebrity | 127 / 4 | Charisma | — |
| Athlete | 258 / 10 | Strength | — |
| Art dealer | 127 / 4 | Negotiation | — |
| **Inside people** | | | |
| Security guard | 188 / 7 | **Shooting** (today too), Intimidation | guard, lookout |
| Bank manager | 127 / 4 | Negotiation | manager |
| Jeweller | 127 / 4 | Lockpicking | — |
| Curator | 127 / 4 | — | — |
| Armoured-truck driver | 127 / 4 | Driving, Shooting | guard |
| Dispatcher | 127 / 4 | — | trucker |
| **Ours** | | | |
| Family | 114 / 109 | — | — |
| Soldier | 0 / 0 (our own ranks) | Shooting, Intimidation | lead, made |

**Two gaps the owner wants fixed:** Los Angeles is thin on working trades (4 truckers, 4 pilots, 14 mechanics, 9 doctors, 0 hackers); Medicine and Explosives have people who should carry them and no seat that reads them.

### The plan — four sessions (the owner: "divide this in three sessions to do and also add a fourth one")

The ten ideas were all accepted (1 ok · 2 "love it" · 3 "love it" · 4 ok · 5 "love it, and also people with the good skills from normal jobs that fit in here" · 6 ok · 7 ok, "100 more normal jobs" · 8 ok, "100 more older jobs" · 9 ok · 10 ok).

**Session 72 — v132: the job makes the person** (people and jobs; golden rules 19, 23, 25, 27)
- **45 new normal jobs** in List 2 (65 → 110): everyday work first — bartender, bouncer, courier, locksmith, paramedic, pharmacist, warehouse hand, waiter, barber, farmhand, janitor, fisherman … each a `TAG118` row with its skills and the seat it suits.
- **The job makes the skills** (idea 1): one table job → skills for every job of List 2; `sk32` reads it. No name changes; fit numbers in an old save shift.
- **1,000 new people with normal jobs:** 300 in California, 400 in the rest of the USA, 300 overseas — late name book, a place that exists, ties, the old-game comparison (0 renamed), `place.js`, `rete.js`, `text119.js`.
- **Fix 1 — Los Angeles' thin trades:** part of California's 300 lifts every working trade in LA to a floor (truckers, pilots, mechanics, doctors, nurses, hackers, lookouts, scouts).

**Session 73 — v133: The Well reads the world** (the picker; golden rules 20, 26, 27) — **built (below: After v133)**
- **The Well is fed from the normal jobs** (idea 2): people with a normal job who want to go into crime stand in The Well for the seats their job suits.
- **A floor a job** (idea 3): 50 of each, 100 for dealer, lookout, driver, scout; where the city is short, from other cities with ✈️ and the price.
- **Jobs from his own skills** (idea 4): a recruit is offered for what he fits best, best first.
- **Every source has a signature** (idea 5): chemists Chemistry, hackers Hacking, veterans Medicine or Explosives, smugglers Driving; dealer, lookout, driver, scout join the sources; people with the right skills from a normal job fit in here too.
- **Counts and a reason** (idea 10): a chip a job in The Well's header, an alert under the floor, "why he fits" on the row.

**Session 74 — v134: depth** (seats and time)
- **Fix 2 — seats for the unused skills** (idea 6): a medic (Medicine) in a clinic or an HQ, a demolition man (Explosives) for raids, a locksmith (Lockpicking) for heists, a tech (Hacking) — each a `FIT98` + `MATCH131` row, built the golden rule 26 way.
- **Normal jobs up to 100 more** (idea 7): 55 more on top of the 45 of v132 [my reading of "45 more" and "100 more" — say if you meant 145].
- **100 past jobs** (idea 8, "older jobs"): "ex-army medic, now a bouncer" — a second, older job adds a second skill line; age lifts or lowers the level.
- **Years on the job** (idea 9): a skill grows with time in a seat; the card reads "Driver · 3 years".

**Session 75 — v135: more people, asked first** (golden rule 27)
- The chat opens by asking how many more, and where: **recruits for List 1** (The Well), **people for List 2** (normal jobs) and **specialists** (hitmen, lawyers, forgers, hackers, doctors …) — then adds them the same way (late name book, the comparison, the floors).

**Numbers of mine in this plan [PROPOSED]:** the floor in LA a trade (v132), the share of normal-job people who "want in" (v133), 55 + 45 = 100 normal jobs, what a past job adds.

### After v132 (Session 72) — what is built, and the owner's three answers

**The owner (Session 72):** "only 100 more normal jobs" (45 now, 55 in v134 — not 145); "older jobs" = past jobs: yes; and no fixed 100 for the everyday Well jobs — instead **List 3, the Experts**, joins the rule: every job everywhere is covered when people are made, and the normal jobs always far outnumber the experts.

**List 3 — the Experts' jobs (measured at v132):** professionals 399 — Forensic accountant 50 · Wiretap technician 45 · Photographer 44 · The charmer 41 · Forger 40 · Ex-cop 39 · Private detective 38 · Hacker 37 · Records insider 36 · Journalist 29 (`PK41`). Specialists 268 — Hitman 49 · Cleaner 42 · Sniper 41 · Poisoner 39 · Forger 36 · Interrogator 33 · Kidnapper 28 (`SPK46`). Lawyers 383 (by speciality, `lawyers42`). Poaching: the rivals' own people (315 named, 6,597 in the trees). **Experts about 1,050; people with a normal job about 5,930** (groups trade, care, work, money, fame, inside) — keep that distance.

**List 4 — the stage (since v287, asked in the opening question since v295):** artist 390 (Los Angeles 141) · talent hunter 98 · music manager 78 · producer 40 · podcast host 24 · Marketing Expert 48 · public stars 800 (film 180, influencers 180, writers 180, sport 180, music stars of the rival labels 80). Newcomers come every month on top. More of them: one more table like `BATCH295` with its own page of surnames (`LATE295`); a producer, host or Marketing Expert has a row there the same way.

**Built in v132:** the "should give" column of List 2 is now the game's table `JOBSK132` (a job's value, one up or down; raise only — nobody's skill goes down). Not touched by a job: the crew, the family, children, a recruit of The Well, hand-written people (sources `con`, `new32`, `pre`, `cous`) and the rivals' ranks (`riv`, `tree`). **No skill on purpose:** forger, recruit, curator, dispatcher, family, kitchen chef, baker.

**The 45 new jobs** (group 👷 Everyday work, six of them in Care) — job: skills → the seat or building it suits:
Bartender: Charisma 6, Negotiation 4 → dealer, hustler, manager, front; a bar · Bouncer: Strength 7, Melee 6, Intimidation 6 → guard, enforcer; a club · Courier: Driving 6, Sneaking 5 → runner, driver · Locksmith: Lockpicking 8 → scout · Paramedic: Medicine 7, Driving 5 → driver; a clinic · Pharmacist: Chemistry 6, Medicine 5 → bagger, cook, presser; a clinic, a lab · Warehouse hand: Strength 6 → bagger, harvester · Waiter: Charisma 5, Sneaking 4 → lookout, front · Barber: Charisma 6 → lookout, front · Farmhand: Strength 6 → harvester · Janitor: Sneaking 5, Lockpicking 4 → lookout, scout · Fisherman: Strength 5, Driving 4 → captain; a dock · Taxi driver: Driving 7 → runner, driver, scout · Bus driver: Driving 6 → driver, trucker · Delivery rider: Driving 5, Sneaking 5 → runner, lookout · Electrician: Lockpicking 5, Hacking 4 → scout · Plumber: Strength 5, Lockpicking 4 → — · Welder: Strength 5, Explosives 5 → — · Demolition worker: Explosives 8, Strength 5 → — (a seat in v134) · Firefighter: Strength 7, Medicine 4, Explosives 4 → — · Army veteran: Shooting 7, Strength 6, Medicine 4 → guard, enforcer · Gunsmith: Shooting 6, Lockpicking 4 → — · Computer technician: Hacking 7 → analyst · Programmer: Hacking 8 → analyst · Bookkeeper: Negotiation 6, Hacking 4 → manager, analyst · Cashier: Negotiation 4, Charisma 4 → bagger, front · Office clerk: Negotiation 4 → manager · Salesman: Charisma 7, Negotiation 6 → dealer, hustler, front · Street vendor: Charisma 5, Sneaking 5 → corner, dealer, lookout · Kitchen chef: — → front; a restaurant · Baker: — → front; a bakery · Butcher: Melee 6, Strength 5 → enforcer; a butcher shop · Lab technician: Chemistry 7 → cook, presser; a lab · Veterinarian: Medicine 7 → a clinic · Dentist: Medicine 6 → a clinic · Care worker: Medicine 5, Charisma 4 → a clinic · Boxing trainer: Melee 8, Strength 7 → enforcer · Gym coach: Strength 7, Melee 5 → enforcer · Doorman: Charisma 5, Intimidation 4 → guard, lookout · Hotel clerk: Charisma 5, Negotiation 4 → lookout, front · Parking valet: Driving 6, Sneaking 4 → driver, lookout; a garage · Tow-truck driver: Driving 6, Lockpicking 5 → driver, trucker; a garage · Crane and forklift operator: Driving 5, Strength 5 → trucker, harvester; a dock · Deckhand: Strength 6, Driving 4 → captain; a dock · Baggage handler: Strength 5, Sneaking 5 → runner, bagger; an airfield.

**The 1,000 (source `wk`, derived from the seed, never stored):** California 300 — Los Angeles 140, San Diego 45, San Jose 28, San Francisco 28, Santa Ana 22, San Bernardino 19, Fresno 18. Rest of the USA 400 — New York City 60, Chicago 36, Miami 34, Houston 30, Detroit 30, Philadelphia 26, Dallas 26, Phoenix 24, Las Vegas 24, Atlanta 24, San Antonio 20, Austin 18, El Paso 16, Cleveland 16, Charlotte 16. Overseas 300 — seven in each of the 43 cities abroad (Pattaya six). Jobs by weight from the 45 new ones and 20 older trades (`POOL132`); no official, no street trade. **Los Angeles' thin trades (fix 1):** its first 72 are fixed — six each of trucker, pilot, mechanic, doctor, nurse, computer technician, programmer, paramedic, locksmith, taxi driver, courier, janitor; a sample game of LA counts 11 truckers, 10 pilots, 20 mechanics, 12 doctors, 22 nurses, 40 people with Hacking 6+, 70 with Medicine 6+ (the six of each are fixed; the older counts move with the seed). New York City's first 45 carry every new job once. **Names:** in the USA from `LATE132` — six cultures, 221 surnames that stood nowhere in the file, mixed by region (`MIX132`); abroad from the country's page (`late129`). **Ties:** the next of the 1,000 in the same city (a ring) and one of the town's job-seekers who stay — seen from both sides. **Proof (`same25.js`):** a game of the v131 file loaded in v132 — 34,600 entries by id → name, job and city: 0 changed, 0 gone.

**Still to do from the plan:** Session 73 = v133 (The Well reads the world; the floor of 50 a Well job and more for the everyday ones), Session 74 = v134 (seats for Medicine, Explosives, Lockpicking, Hacking — fix 2; 55 more normal jobs; 100 past jobs; years on the job), Session 75 = v135 (more people, asked first — all three lists, normal jobs always the bulk).

### After v133 (Session 73) — what is built

**Who stands in The Well (measured on sample games):** about 3,600–3,800 ordinary adults (18–55; sources `wk`, `stay`, `wf`, `nc` and the street rank of `loc`) fit at least one seat — by their trade (`MATCH131`) or by a raw fit of 60 or more. About 1,000 of them want in: every job-seeker who stays (about 520) and 12 % of the others (about 310 of the world fill, 105 of the 1,000 with a normal job, 40 locals). Each stands for his three best seats. With the recruits of the sources every job is at or above its floor world-wide (pilot and presser exactly 50; scout about 100; driver about 280).

**The floor:** 50 a job, 100 for dealer, lookout, driver, scout. Too few who want a job → the next most willing who fit it are asked until the floor stands. **A city:** the seat picker lists the seat's city first (who wants the seat, then the city's next most willing), then the best of other cities up to the floor; only someone from another country flies (✈️, v131's price). **Los Angeles is thin:** about 190 of its ordinary adults fit a seat, so a guard seat there reads "50 stand here: 12 in Los Angeles, 38 from other cities" — more Los Angeles people belong in Session 75.

**A recruit's seats:** the three his own numbers fit best, his source's own seats with +10 (`SRCX133`: dealer, lookout, driver and scout joined the sources). **Signatures (`SIG133`, raise only):** street Charisma 5, Sneaking 5 · prison Intimidation 6, Melee 6 · Italy Intimidation 6, Negotiation 5 · Dominicans Driving 6, Sneaking 5 · veterans Shooting 7 and Medicine or Explosives 6 · defectors Intimidation 5, Sneaking 5 · chemists Chemistry 8 · farm Strength 6 · bikers Driving 7, Melee 5 · church Negotiation 6, Charisma 6 · hackers Hacking 8, Negotiation 5 · smugglers Driving 7, Sneaking 6 (the rest: `SIG133` in the game file). **What stands in The Well is what you get:** the skills and the fit are the same before and after hiring.

**Where to see it:** Family & Crew › Recruiting › ⛲ By Job (counts a job, the best people, why each fits, HIRE); any seat › ⛲ The Well (the count, the city and the rest, the why-line on every row); the alert "The Well is short for …".

**Still to do from the plan:** Session 74 = v134 (seats for Medicine, Explosives, Lockpicking, Hacking; 55 more normal jobs; 100 past jobs; years on the job), Session 75 = v135 (more people, asked first — all three lists, normal jobs always the bulk; Los Angeles first).

### After v134 (Session 74) — what is built

**List 1 — four more Well jobs (22):** medic (Medicine ×4, Charisma ×1), demolition man (Explosives ×4, Strength ×1), locksmith (Lockpicking ×4, Sneaking ×1), tech (Hacking ×4, Lockpicking ×1) — the four posts of The Bench. Trades that suit them (`MATCH131`): medic — doctor, nurse, paramedic, pharmacist, vet, dentist, carer, surgeon, midwife, physiotherapist, orderly, herbalist; demolition man — blaster, welder, builder, safecracker, firefighter, miner, pyrotechnician, driller; locksmith — locksmith, safecracker, jeweller, janitor, mechanic, gunsmith, glazier, alarm installer, machinist, hotel maid; tech — hacker, computer technician, programmer, electrician, alarm installer, radio technician, lineman, air-traffic controller. A sample game: medic 66, demolition man 73, locksmith 118, tech 50 stand in The Well.

**List 2 — 166 normal jobs** (v250 added the coroner, v253 the auditor) (64 + 45 of v132 + 55 of v134 — the owner's "only 100 more" is reached; no more job rows are planned). The 55 and their skills: `JOBSK132` in the file (`NEWJ134`); the weights for later people: `POOL134` (rare: surgeon, pyrotechnician, driller, air-traffic controller, harbour pilot, model, actor, radio host, stunt driver, miner, mortician — 1; the others 3).

**Past jobs (100, `PAST134`):** army and navy (medic, sapper, driver, radio operator, diver, marine, military policeman, paratrooper …), the trades, the sea, the road, the stage, the church, the street. Who has one: a normal-job person older than 26 with at least four working years — 2.2 % a year above 26, at most 70 %; about 30 % of everyone with a normal job. What it gives: its skills one under their level (two under after ten years), never under 3, raise only.

**Years on the job:** from the name (a stream of its own), 1 to the working years; a green hand (two years or less) −1 on the job's own skills, ten years +1, twenty +2. Our own: the time in the seat, +1 fit a full year in the same seat, at most +5.

**Still to do from the plan:** Session 75 = v135 (about 500 new people in Los Angeles — the owner, Session 74), Session 76 = v136 (1,000 in the California city hubs).

### After v135 (Session 75) — 500 more people in Los Angeles

**The order (`BATCH135`, key `a`):** Los Angeles — List 2: 330 (55 new jobs × 3, then 165 from `POOL135`) · List 1: 110 (5 a Well seat, `in135`) · List 3: 60 (professionals 30 = 3 a kind, specialists 14 = 2 a kind, lawyers 16). **Los Angeles after it (a sample game):** 580 people with a normal job (140 before), about 160 experts with the 98 older lawyers; The Well of the city about 180 people (42 before), 7–37 locals a seat.

**The page of names (`LATE135`):** white 44 surnames, Latino 70, Black 40, Asian 56, Italian 36, Armenian / Slavic 42 = 288; 20 + 20 first names a culture. The California hubs of v136 use the same page (the mix `ca`).

**Still to do:** Session 76 = v136 — 1,000 people in the California city hubs (the second row of `BATCH135`).

### After v136 (Session 76) — 1,000 more people in the California city hubs; the plan is done

**The order (`BATCH135`, key `b`):** San Diego 170 + 44 + 10 + 7 + 9 = 240 · San Jose 133 + 44 + 10 + 7 + 6 = 200 · San Francisco 133 + 44 + 10 + 7 + 6 = 200 · Santa Ana 89 + 22 + 10 + 3 + 6 = 130 · San Bernardino 79 + 22 + 10 + 3 + 6 = 120 · Fresno 69 + 22 + 10 + 3 + 6 = 110 (normal jobs + for The Well + professionals + specialists + lawyers). In all 673 + 198 + 129.

**The world after v136 (a sample game):** about 20,200 people in the Registry; 2,311 of them come from the three orders of normal jobs (1,000 of v132, 440 of v135, 871 of v136 — the others' jobs come from the older sources); The Well about 1,400.

**The four sessions of the plan are built** (v132, v133, v134, v135 + v136). More people later: one more row in `BATCH135` (golden rule 27: ask how many from each list, and where).

**v208 (Session 114) — where people live:** every person has an address (`home208(n)`): the family by household (v44's `G.v44.hh`), everyone else by the Registry's `unit` / `street` (a seeded street and number when the row has none). Nobody is renamed, moved between sources or re-drawn by it; only a gifted home is stored.
- **v250 (Session 118):** the coroners of Los Angeles, source `cor`, job `coroner`: three in office, seventeen who follow one by one (`NM250`, surnames that stand nowhere else). They have work of their own and never take a seat; they are tied to each other by work.
- **v253 (Session 118):** the auditors, source `aud`, job `auditor`: two in office (the City audit office, the Federal revenue office), ten who follow one by one (`NM253`, surnames that stand nowhere else; their gender in `LG129`). They have work of their own and never take a seat; they are tied to each other by work.
- **v254 (Session 118):** ranks of work (driver, trucker, pilot, captain, guard, cook, enforcer) and the talents stand on the file beside the perks. Nobody new, nobody renamed.

### v287 (Session 123) — 800 people of the music world

Source `mu`: 240 artists (90 in Los Angeles), 48 talent hunters, 48 music managers, 40 producers, 24 podcast hosts, and 400 public stars (80 each: music, film, influencers, writers, sport). Nine new job rows (`NEWJ287`, skills in `JOBSK132`). Hunters, managers, producers and hosts can take a seat that fits (`MATCH131`); an artist and a public star never. Two new artists arrive every 30 days (160 at most). Names from ten new pages of surnames (`LATE287`). Checked: 0 of 26,360 older people changed.
### v288 (Session 123) — 48 Marketing Experts

Source `mu`, job `mktexpert` (skills in `JOBSK132`), 18 of them in Los Angeles, names from two new pages (`LATE287.mk1`, `mk2`), placed before the newcomers. They sit around a star (`docs/MUSIC_PLAN.md` 0.8); no other seat suits them. Hunters, managers and producers of v287 now have their own work. Checked: nobody older changed (`same288.json`).

### v295 (Session 123) — 630 more people of the stage

Source `mu`, ids `mu2875…`: 150 artists (hip-hop 24, trap 22, Spanglish 24, reggaeton 18, Latin 12, corridos 12, R&B 14, afrobeats 10, house 6, pop 8; 51 in Los Angeles), 50 talent hunters (14), 30 music managers (10), 400 public stars (100 film, 100 influencers, 100 writers, 100 sport), over 65 cities that exist. Names from 15 own pages (`LATE295`, surnames that stood nowhere in the file; new: Russian, Chinese, Filipino, Moroccan, Thai). Each has a friend on both sides and ties to people of the city (their own ring, the older ring is untouched). `same25.js` with `same295.json`: 0 of 27,208 rows changed.

**Is every game different?** Measured with three seeds: the music people have other names in every new game (6 % the same by chance); every other person (officials, rivals, family, locals, experts, normal jobs) is the same in every game. An artist's songs, hits, events, moods and surprises come from the game's seed, the name and the day: another game is another career; the same save with the same choices on the same days gives the same result, one other choice changes it.

## v297: forty jobs that need a study, and 120 people

`NEWJ297` (group `study`, "Higher studies"): architect to university professor, each with its years, skills and what it knows. `BATCH135` key `c`: three people for each of the forty in Los Angeles (120), so every job has somebody. Every child of our people has a godparent of age (`god297`: at most three children each), tied from both sides. Check: `same25.js` with `SKIP=none NEW="135c_"`: 0 changed.

## v298: 4,914 people outside North America

The order stands in `ORD298`. Per continent after it (a new game, each name once): North America 18,650, Europe 5,000, Asia 3,000, Africa 2,500, South America 2,500, Oceania 1,200. New per country: Italy 937, United Kingdom 170, Russia 175, Spain 160, Netherlands 90, Albania 30 · Nigeria 720, South Africa 480, Morocco 260, Guinea-Bissau 68 · Brazil 200, Argentina 90, Peru 80, Bolivia 67, Colombia 60, Paraguay 55 · China 250, Philippines 110, Japan 90, Thailand 90, Myanmar 80, Malaysia 70, United Arab Emirates 50 · Australia 310, Papua New Guinea 112, New Zealand 110. Of them 1,481 officials of ranks 1 to 3, 2,930 with a normal job (587 of those want into The Well), 503 experts.

**The 12 new ranks:** municipal police officer, police radio operator, prison guard, court clerk, port police officer, customs officer, passport officer, coast guard petty officer, tax inspector, building inspector, health inspector, mayor's secretary.

More later: a number in a new order (a new `BATCH135` key and new ids), never a changed number in an old one. Check: `same25.js` with `SKIP=none NEW="135d[0-9]|x298_"`: 0 changed.

## v310: 285 clergy

Every church has a parish priest; every city has one monsignor and one bishop (Los Angeles an archbishop and four priests). They are men of 38 to 72, rows of `BATCH135` with `cl:1` (keys `e00` to the end of `CHS310`), known to each other (friends in a row), and are met by themselves through Mass and gifts. Outside Los Angeles the families of a parish are residents who already lived there and share a surname; nobody was added for them.

## v335: 200 vocal trainers

Rows of the stage (`fill287`, key `6voc`, tag `vocaltrainer`): 70 in Los Angeles, the rest in 19 other cities; one to five stars, each with an own genre (in every genre at least one of one, two, three and four stars; about one in fourteen has five). Four pages of surnames that stand nowhere else (`vblk`, `vlat`, `vwht`, `vafr`), ages 30 to 64, ties among themselves on both sides. Nobody older was renamed (`same25.js`).

**v366 (Session 140) — video directors:** 200 people of the stage (List 4), tag `videodirector`, names of the pages `dblk dlat dwht dafr` in `LATE287`, one to five stars, two favourite genres at most, a signature, three past jobs, a line; about a third in Los Angeles.

**v382 (Session 151): 226 members of 60 groups.** Source `mu`, job artist, 12 groups of two, 14 of three, 16 of four, 12 of five, 6 of six; half free, half with a rival label. Each member has a home, an age, a voice and a tie to the others of the group; `same25` 0 changed (`SKIP=none NEW="mu2878grp_"`), `place` 0 gaps.

**v383 (Session 152): 500 musicians.** Tag `bandmusician`, ids `mu2879mus_…`: 120, 140, 120, 80 and 40 people of one to five stars, 150 in Los Angeles, the rest in 26 cities; one to three instruments; names from pages of their own (`mblk mlat mwht mafr meas`), past jobs `JB383`, skills, traits and a skill tree of the trade `mus`. The groups of the world have players now. `same25` 0 changed (`SKIP=none NEW="mu2878grp_|mu2879mus_"`), `place` 0 gaps.

## v390 — 2,000 people for the security teams (Session 153)

List 2 gains the job **ex-security guard** (`exsec`: Shooting 6, Strength 5, Intimidation 5). 20 orders in `BATCH135` (`g0` to `gj`): half ex-security, half ex-military, 26 to 55 years, in 42 cities (Los Angeles 500, 16 other cities of the States about 1,000, abroad about 500). Each has a street, a gender, an age and ties like everybody else; a team at a building takes its people from them, nearest first. Street thugs come from the people who were there already (bouncers, boxers, dockers, builders, butchers …).
