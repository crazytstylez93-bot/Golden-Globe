# People pools — what we have and how to make it automatic

*Study for the owner, Session 62 (2026-12-09): "what are the types of people pools we have and any ideas to make this automatic (adding people to everything by rng from pools and sub pools (specific specialities / jobs) and their profiles)". Counts measured in a new game (seed of the test battery). Nothing is built yet; the ideas wait for the owner's go.*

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
