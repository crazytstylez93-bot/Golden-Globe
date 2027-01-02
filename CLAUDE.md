# Golden Globe: crime empire game

A single-file HTML game: from a small-time hustler in South Los Angeles to a global cartel. You play Luis Virelli. **Bone 17** is the street arm and **La Cattedrale** is the cartel it answers to. **Virelli Cultural Holdings** is the legal face.

**Loaded every step: keep it short.** A code map goes into `docs/CODE_MAP.md`; here recipes, traps, rules, one line each.

## First thing every request

**The first message of a new chat** opens with the reminder (golden rule 18): *"Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?"* — then the people question (golden rule 27): *"Shall we add new people? From List 1 (The Well's jobs), List 2 (normal jobs), List 3 (the experts) or List 4 (the stage: artists, hunters, managers, stars)? How many, and where?"*, then the church (golden rule 36, cities in `docs/CHURCHES.md`): *"Shall we make a new church with a new family in an open city? Which city?"*.

0. Read **`GOLDEN_RULES.md`** — whole, once a chat.
1. Read **`HANDOVER.md`**.
2. **Wait for the owner to name the task, then read only what that task needs** — the table below says what. Not whole: `docs/CODE_MAP.md`, `docs/SESSION_NOTES.md`, `docs/DECISIONS.md`, `docs/DESIGN.md`, `docs/TABS_GUIDE.md`, `docs/OPEN_POINTS.md`, `docs/HANDOVER_ARCHIVE.md`.
3. After the request: the checklist in `HANDOVER.md`. A decided rule is superseded, dated, never silently deleted.
4. **Golden rule 22:** before the report, check every promise made in the session line by line: done and how checked, or not done and why. The report opens with that list.

## What to read for which task

Look up: `python3 tools/codemap.py seat98`.

| The task | Golden rules | Docs | Code map entries | Tests |
|---|---|---|---|---|
| A new **painted city** (districts) | 18, 24, 25 | `docs/CITY_PLAN.md`, `docs/GENERATION.md` (city) | v120, v121, v124, v126, v127, v148, v151, v152, v153 | group `city` at both heights + the old-game comparison |
| A new **open city** (one unit) | 18, 23, 25 | `docs/GENERATION.md` | v90, v91, v97, v146, v147 | `place`, `v146`, `v147`, `v90` |
| A new **state or country** | 18, 23, 25 | `docs/GENERATION.md`, `docs/PEOPLE.md` | v128, v129, v127, v126 | `place` (counts 400), `v128`, `v129` + the old-game comparison |
| New **people**, a pool, a job, ties | 15, 16, 17, 19, 23, 25, 27 | `docs/PEOPLE.md` (› 9: the job lists) | v118, v118b, v119, v125, v128, v132, v133, v134, v135, v136 | group `people` + `same25.js` |
| A new **seat, rank or promotion** | 20, 26 | — | v98, v106, v122, v129, v130, v131, v134, v50 | `v134`, `v131`, `v130`, `v129`, `v122`, `v98`, `v106` |
| A new **page, section or tab** | 9, 21; §3 one toolbar line, first sub-tab | `docs/TABS_GUIDE.md` (grep the tab) | v26, v71, v77, v78, v79, v81, v103 | group `look` |
| A **popup** or a file | 10; §3 one design language | `docs/POPUPS.md` | v32, v62, v110, v111, v114 | `v111`, `v114`, `v110` |
| The **map** or its frame | 7, 8, 13 | — | v47, v53, v75, v104, v106, v176-v179 | both windows: `v75`, `mw28`, the version's test |
| **Alerts**, Needs you | §3 an alert names the thing | `docs/ALERTS.md` | v64, v117 | `v117` |
| **Story**, quests, the Path | §3 story pop-ups, no timers | — | v112, v113, v113b, v93, v257-9, v321b | `v260`, `v259`, `v258`, `v257`, `v112`, `v113`, `v93` |
| **Jobs** (heists, raids, contracts), **rivals' moves**, the war | 4 | `docs/WAR_PLAN.md` | v92, v94–v96, v99, v138–v144, v242–v246, v249–v251, v261–v286, v309–v312, v320, v345, v357, v376, v377, v379 | group `jobs` |
| **Money, deals, law** | §3 a deal runs on | — | v36, v72, v82, v137, v243, v252, v253 (washing), v41, v42, v140, v142–v144, v276-7, v322-3, v354 (cases), v173-5 (abroad), v347-8 (holdings), v391-3 (casinos), v355-6, v384-5 (ledger) | groups `money`, `jobs` |
| **Music** (label) | — | `docs/MUSIC_PLAN.md`, `docs/STARS_PLAN.md` | v290-v296, v306, v317-v319, v321c, v325, v346, v361-v375, v380-v383 | `v383`, `v382`, `v381`, `v380`, `v375`, `v374`, `v373`, `v372`, `v346`, `v325`, `v318` |
| **The look** | 11, 21, 28–35 | `docs/reference/v62/*.jpg`, `docs/reference/vespara/DESIGN_BRIEF.md` | v62, v102, v105, v245, v254-v256, v266-v282, v304-v306 | group `look` |
| **Bugs, lag, dead code** | §3 fast, nothing rebuilds a page | — | v89, v97b, v116, v157 | `lag97`, `audit30`, `dup.js`, `reach.js` |

## Keep it cheap

- `grep -o '.\{0,120\}name.\{0,200\}'` or `grep -n … | cut -c1-300`.
- **Look at 2515 × 1331.**

## Master file rule

`GOLDEN_GLOBE.html` is the game. **Its name never changes.**

- `docs/reference/vespara/VESPARA_GALAXY_DATA.html`: look reference, never edit it.
- Modify it **in place** with a script file.
- Works from `file://`. Pictures in `images/`, never embedded; player pictures in IndexedDB.

## How the file is built

- **A version is a new block** placed just before `boot();` at the end of the last game script. It **wraps** older functions (`const _x=fn;fn=function(){…_x.apply(this,arguments)…}`) instead of rewriting them; a page registered with `extPage26` must be registered again after wrapping. Its CSS goes at the end of the last game `<style>` as `/* vNN: … */` … `/* end vNN css */`. Then `tools/look.py` (v272).
- **A change inside older code** is documented as **"In place:"** in the version's code-map entry.
- **State:** `G.vNN` through a lazy `vNNFix()`, **never filled in `newState`** (`upgrade` fills a save's missing fields from it). Derived things (projects, families, locals, trees) come from the seed and are never stored.
- **Popups:** `pop62` (pushes itself); any other popup opened from a name goes through `stack32`. Money leaves through the deal sheet (one `DEAL72` row). Map-window actions: `CMDS[c](...a)`.
- **Numbers** not in the source files live in the version's `VNN` table, are marked [PROPOSED] in the docs and explained in an ⓘ / `TUTOR["tab|Section"]`.
- **Names:** grep a new name before using it. Seeded randomness only (`rng(seed)`, `frac(...)`), never bare `Math.random()`.
- **Clean:** `dup.js` says 0 (run twice), `reach.js` lists only `KEEP` (`NOREG="under|Deal Book,under|Affiliates,fin|The Plug,fin|Deal Book,fin|Trade Deals,ops|The Flow" KEEP="count51,homeName52,count128,ghost98,setName115,savedNow31"`). **No comments in the game file** (v261): `node tools/strip_comments.js`.

## The core by name (rest: `python3 tools/codemap.py <name>`)

- **State and clock:** `G` (a script-level `let`), `newState()`, `upgrade()`; `clockStep` → `dayTick(day)` (wrapped by every version; monthly work on `dateOf(day).d===1`).
- **Pages:** `TABS`, `SUBS[tab]`, `MERGE26` (sub-tab → sections; add with `addSec26` + `extPage26`; regrouped by `M103`), `PAGES` / `PAGE_BIND`, `renderPage(tab)`, `manage(tab,sub)`, `TUTOR`. Helpers `T(head,rows)`, `ii(text)`, `money`, `bigMoney`, `num`, `fmtDate`.
- **One view:** `fit71`, panels that take the height left `FILL79`, canvases `PAN71`, the toolbar `tool77`, long lists `pages71` / `more266`, the grow pass `grow267`, the skipped fit `MO116`.
- **Map:** levels `G.ui.level` (world → cont → usa → state → city / painted city `"sd"` → region), `drawLevel`, `renderPanel`, `drawSpots`, zoom `Z53`; two windows: `MAPWIN`, `MAP47`, `CMDS`, `PAR75`.
- **Places:** `PLACE90()`, `cities90()`, `place90`, `districtsOf`; painted cities `PC120` / `pcCity120`; focus `FOC119` / `FOCD119`; city page `cityPop90`; links `ROAD121`, `linksTab121`, `rows128`.
- **People:** the Registry `reg118()` / `rg118(n)` (job tags `TAG118`), `draw118` + `meet118`, ties `ties118`, organisation trees `trees118b`, the monthly world `month125`, the engine `fill128`; names `nb118`, `LATE126N`, `LATE127`, `LATE129`; gender `gender53`, age `age44`, face `face75`, the file `file119`, the person page `pf40` / `lay49`.
- **Seats:** the head `don195()`, the picker `seat98`, ranks `LAD50`, standing orders `soWhere122`, the hand `word129` / `pull129`, the rank pages `cands129` / `card129` / `seat129`, who never takes a seat `job130`, friends `friend130` / `bg131`, the trade `match131`, the flight `fly131`; job skills `JOBSK132` / `jobSk132`; The Well of the world `well133` / `cand133` / `roles133`, signatures `SIG133`; the house's posts `POST134` / `fx134`, past jobs `past134`, years `since134` / `yrs134`.
- **Buildings:** `SPECS`, `specFits`, `buyBuilding` (`o.ready`), the file `bf39b`, upgrades `UPG38`, HQs `st86`, guards `V87`, `V344`.
- **Money and law:** accounts `ACC36`, books `entry36` / `OUT14`, deals `gen36` / `sheet82`, payroll `W2.bribes` / `bprice` / seats `seats90`, cases `case17Add`, heat `heat90Daily`, the name in levels `pipe115` / `setName115`.
- **Story and guidance:** `STORY` / `popup` (posters `build112`), the Path `LADDER113`, needs `needsAll64` / `KIND117`, HOW `NEED107` / `parse107`, the whisper `MIS108` / `TRICK108`.
- **Speed:** memo `memo89` / `scope89` (read-only jobs only), seat index `bIx97`, lazy menus `lazy30`.

## Recipes — "a new X is …" (all: `python3 tools/codemap.py --recipes`)

**Places**
- **Painted city** = the poster whole as `images/maps/<city>.webp` → trace with `tools/measure_city.py` and prove every label point sits in its own outline only → one `PC120` row + its zones + eight real streets a district in `ST120` + a focus a district in `FOCD119` (v120) → its links: roads `ROAD121`, sister `SIS121`, real outfits at the END of `OUT121` (+ `GEN121`, `HOMEF121`), a mother chapter `HOME121` (v121). No city by name in code (`pcCity120` / `unit28` / `place90`). In a new state: also the state's page in `LATE127`, a NEW pool key for an outfit of a new culture, a `KIN127` row when no recruit names the city (v127). **Abroad (v148, v151):** `ctry`, `cont` in the row, `country`, `cont` in the zones; a late city: a second surname page `Z146.get(c).x`, `home` of its v147 outfits; an older open city: a `PX151` row; `KIN127` rows with `pg`.
- **Hub** = one `LATE126` row (+ its seats in `seatList90`, its outfits in `OUT121`). **`HUBS` and `DISTRICTS` are never appended.**
- **State or country** = its page in `LATE127` (surnames that stand nowhere else in the file; first names `gender53` reads right); the v128 engine fills it and `place.js` must count 400. A country needs a page in `LATE129` only if its language has none.
- **Open city** = a `Z146` row (16 surnames found nowhere else) + a `CQ146` / `NEW146` row + `FOC119`; `place.js` 0 gaps; `NEWF=same146.json` (v146); its parish trees `tools/trees/` (v321). **Its outfit** = a row at the END of `OUT121` (`v:147`, `nk:"z"`, `pat`; `home` with its map) + `CART147`; `NEWF=same147.json` (v147).
- **Two people never share a name:** a row in `REN358` / `TRE358` (v358). **Prove it renames nobody (rule 25):** the last commit's file (`git show HEAD:GOLDEN_GLOBE.html` into the scratchpad, with a link to `images/`), `OLD=<old file> node tools/tests/same25.js`: 0 changed.
- **City link** = one row in `rows128` (rungs 3 and 4) or in `linksTab121` (rungs 1 and 2).

**People**
- **A pool of people** = one source line in `reg118` (its names in `nb118`, its draw in `PT196`); the rest comes by itself. **A job** = one `TAG118` row (since v132: a `NEWJ132` row + its skills in `JOBSK132` + the seat it suits in `MATCH131` / `BLD131`; golden rule 27). **People with a normal job** = a `CITY132`-style count a city, written out (source `wk`, `fill132`, names from a page of surnames that stand nowhere else — `LATE132`, abroad `late129`). **A way to meet people** = one `draw118` + `meet118` call. **A source of recruits** = its `RSRC` row + its signature in `SIG133` (+ own seats `SRCX133`); a Well job's floor = `FLOOR133`; who may stand in The Well = `ES133` (v133). **A post of the house** = a `POST134` row + `ROLES`, `FIT98`, `MATCH131` + its case in `fx134`; **a past job** = one `PAST134` row; (v134). **More people in a city** = one appended row in `BATCH135` (a new key; the lists: n normal jobs, well, pro, sp, law) — never a changed number in an older row; the comparison then runs `SKIP=none NEW="135<key>_"` (v135).
- **A picture prompt** plays in 2026, style line and scene (rule 11; the line: `docs/PICTURES.md`).
- **A portrait** = `images/people/<slug185(name)>.webp` → `tools/faces.js` → `python3 tools/pictures.py` (v236). **An emblem** = `python3 tools/emblems.py <folder>` (v237).
- Every person: a place, a job, a gender, one age, a background, a tie seen from both sides. `text119.js`, `rete.js` and `place.js` must pass. An older fill at work must never see later experts (the hooks return the plain list while a fill is busy).
- Later people: a **copy** of `allPros41` / `sp46` / `lawyers42`; each name has its own stream; a new organisation goes at the END.

**Seats**
- **A position** opens `seat98` — never a picker of its own. **A seat, rank or promotion:** the hand always works — a ready colour, a not-ready colour with what is missing, 👑 BY MY WORD (`word129`). **A rank page** = `cands129` + `card129` + `seat129`. **A standing order** = one `LT_SYS` row + one `LT_DO` function over `soWhere122` + its kind in `soKinds122`. **A seat that trains skills** = a `FIT98` row + a line in `seat122`. **Who may be seated (v130, v131):** `job130(n).no` — officials, specialists, professionals, lawyers and ordinary jobs never take a seat, except an ordinary job that matches the seat (`match131`); a new source that is ours to ask gets its key in `OK130`. **A new role** = a `FIT98` row + a `MATCH131` row (a building with a trade: a `BLD131` row). **A row in a picker** goes through `dress131` (age, origin, job, ✈️ `fly131`, 🍷).

**Screens**
- **A page** fits by itself (`fit71`); a panel that takes the height left = `.fill79[data-fill79]` + `FILL79[name]`; a drawing class → `DRAW71`; a row class that folds into the toolbar → `ZONE77` (+ `NUM77`); a card never boxed → `LEAF78`; a tree of nested `ul` → `TREES75`.
- **A vehicle** = a `NEW376` row; its option = a line in `tools/fleet_options.txt` + `GEN376` / `OWN376`; its heat = `vf376(f)`; the cars of a plan = `veh376(p)`, never `VEH92` (v376); who has it on which days = `use377()`, a tour = `split377(C)`, a rented place = `RP377` (v377). **An option of a car** = a line in `tools/car_options.txt` + `GEN375` / `OWN375`; **a cover** = `cov375(s)`, never `cov_…` by hand (v375). **A step of comfort on tour** = a row in `CF370`; what a tour costs a day = `s.cf` (v370). **A card of a video** = `POL369` + its picture; a story of the set = `ST369` + `QK293.set` (v369). **A list of things to buy or switch** = `tab368(cols,rows)`; an upgrade every building has = a `SEC368` row (v368). **A pop-up that only shows** and is no `stack32` = its name in `MORE328`, never one that acts (v328). **A popup file** = one `SPEC114` row + its opener (or a `KIND114` selector). **A pay button** = one `DEAL72` row (kind `KD300`; a way to hide dirty money = `O300`). **A place where a buy starts** shows its split (`sp137`; numbers `split137`, v137). **A list of organisations** uses `card82`.
- **A gift** = a `GIFT269` row at its shop price + `LIKE269`; for a job, rank or trait an `O342` row (ranks `RK342`, prices by `or342`); a feast `KD343`; **a gesture** = a `GES313` row; **a module cache** → `flush312` (v312); **a line in the ledger of a person** = `w269(…)`; what gives = `give340(n,scale340(…))` (v340). **A way to support a person** = a `SUP270` row + what of ours stands behind it, `WAY271` (rule 32); money given to an official leaves a trail: `ent270(…)` (v270). **A branch** = a `SPECS` row + `BR238`, `TASTE238` / `FEED238`, `CLN238`, `LO238`, `MG97`, `CA239`, `SA239`, `SEA240`, `RN241`; a speciality is a place's (`at240`); earnings = `mon238` / `brMoney35`, never `specMonthly` (v238–v241).
- **A button that cannot** = `no282` + its price `data-p282` or need `data-n282`; the ⓘ of a page = `DO282` (v282). **A way to attack a corner** = a `WAY283` row. **A war deed** = `pay285`; a War Room action = `UI285` + `W285`; its pop-up `sh285` (v285). **A room of a building file** folds by itself into a button (`small284`); **a street rank** = `rows284` (v284). **A chance or a risk** = its label in `TN273` (rule 33). **What a person does on a job** = `lv331(n,role)`, never `cs()`; **a team** = a row in `teams344`; a place on a job = its `FIT98` row in `PKR99` / `PKJ99` (v331). **A message** gets its sign by its words, `kind274`; on paper: own `--tg --ty --to --tr` (v274). **A filter row** = nothing, or a `DR280` row (rule 34). **Sizes** = `V275` (rule 29); above 16 px in CSS: `calc(19px)`; no fit below `LOW275`. **A map colouring** = a chip in `row176` + a `calc176` case (level: `areas176`).
- **A gang's temper** = its name in `tools/gangs/tempers.txt` + `tempers.py`; a test of plain v138 numbers: `tm261=(f,k,d)=>d` (v261). **A rival's move** = a `KN138` kind + its case in `mkMove138` / `resolve138`; hits only what `found138` knows; **a building form** = a `V138.form` row. **A demand in a dispute** = a `DEM225` row + its case in `do225`; a ruling = a `RUL217` row + `take223`; the don's word moves only by `chg227(v,why)`. **A cartel's move** = a kind in `mkMove139` + its case in `resolve139` (`K139`); kilos bought: `buy139`, sold: `add139`; no city or cartel by name (`synC139`, `D139()`, `gangs139()`) (v139). **A street-house form** = a `SPECS` row at the END + its `estate` key in `ESTATE_BY`, `HOLD37`, `ROOM37`, `TCAP29`, `V138.form`; a held district: `band141(dist)` (v141). **A kind of person linked to us** = one `KEN140` row; **an act the police see** = `trail140(ev,o)` (v140). **A detective's move** = an `ACT142` + `ANS142` row; **a kind of proof** = `PK142` + `pk142`; a test's own case: `delete c.tr140` (v142). **A cover-story piece, a way to a safe house, a reason to talk** = a `STORY143` / `FIND143` / `WHY143` row. **A kind of case** = `K354` + `OW354`; a mark `stamp144`; **a leak** = a `LEAK144` row. **An alert** = a `KIND117` row (+ `items117`; `bld` → a map bubble). **A lock** needs nothing if its text names its need; a new kind of need = one `NEED107` row + one line in `parse107`. **A hint** = one `MIS108` / `TRICK108` row. **An empty page** = a `ROOM198` row + `room198(key)`. **A hover text for an element that says nothing** = one `TIPS133B` row. **A story with its own flair** = one `STX113B` row. **A show** = a `SC245` row + `show245(kind,o)` + its picture `MOM181`, `P256`, `R256`. **A false scene** = a `W246` row + `miss246`; on a body `PL250`, `CA250`; a sentence `PAY251`. **A way for dirty money** = `WAY252` + `room252`, `vol252`, `do252`; a reason = an `A(…)` line in `mix252` or `ach253`. **A strength** = `man262`; **who killed** = `draw357` + `led357` (v357); **an end of a job** = a case in `end92`, `res94`, `showJob245`; a gathered alert = an `AL262` row (v262). **A choice after a job** = `smoke263` + `SMK263`; **what moves a verdict** = an `add` in `guilt263` (v263). **Work with people** = a line in `jobs337`; family or friend = `kin338`. **Who knows whom** = `knows169`; a file reaches Luis by `way264` (v264). **What a killing leaves** = `was265`, `tie265`, `bodies265`. **A way to deal with somebody** = a `Z360` row + `zc360` (v360). **A talent card** = a `TAL254` row + its effect through `tal` / `seat254`; **a trophy** = a `TRO254` row + `addTr254`. **A small event** = one line in `EV255_S` (effects `OP255`). **A road that comes back** = a `TH257` row; **a quiet side story** = `QT257`. **A path** (`addPath`) = a `PT258` row, two that meet = `JN258`, what stays = `TK258`. **What comes back** = a `CH259` + `RC259`, `CS259` + `RD259` or `MS259` row; a messenger = `CV259`; being remembered = `man259`. **A reward** = `✔ COMPLETE` + `rcpt78`; **a way to tell a gang of a bait** = `V345.way` + `ch345` (v345). **Profit of a holding** = `put363` / `sp363` / `gain363`, money of the label `inm363(v,kind)` / `book14("mus288",v,kind)`. **A trait of an artist** = a `TRA361` row, a boost a `BOO361` row (`fx361`); **of the people of show business:** a trait `OWN372`, a bonus `BON372`, a skill `SKD372` + `SET372`, a job `ACT372` (v372; then `VR372++`), a step of a skill tree `TREE373` (v373; `FX373.off=1` for exact numbers); **a thing in the calendar** = a `K362` row + `do362`; a BOOK of an artist opens `cal362(n,{k})` (v362). **A group** = an artist row with `mbr` (v382): ask `isG382`, short name `fst382(n)`, plate `np382`. **An instrument** = `INS383` + `RO383`, `P383`, `SEAT383`; the stage = `stg383(k)`, a judge = `JU383` + `mark383` (v383). **A tab of a casino** = `TB391` + `TH391` + `TBI391`; a danger = a `DG393` row; a way of a debt `DB392` (v391-v393). **A night, talk show** = `NI364`, `TS364` (v364); **an activity of a house** = `AC365` (v365). **A promise to a star** = `PRM296` + `HAVE296`. **A price asked of us** = `scale316(c)`. **A last picture** = `PF260` + `.p-<kind>`. **A threat** = a `T269` row + `V341.pr`. **Money to a person** = `earn348(…)`; **out of a pot** = `mv347` (v348).

## Traps

- A job that changes the world is never a `scope89`; memo readers hand out copies. A test that writes a save removes `ZK31` too (v252).
- `steady.js` turns the big shows off; a test that wants them sets `gg-sh245` to 1 and ends with `close245()`. `case17Add` answers null for a PERFECT job (v245).
- Nothing redraws or refits a page on a timer; read every height first, then change the page (v79, v116).
- Frame, pages and pop-ups are zoomed: divide a measured rectangle by `e.currentCSSZoom` before using it as style pixels; a fixed element has no `offsetParent` (use `getClientRects()`).
- In a `.fill79` panel use `h4`, never `h3` (`fit71` turns `h3` blocks into tabs). An own pager is never `.pg71` (`fit71` deletes those). Inside a `.bt49` tile use spans, never `i` / `em`.
- A fill must not depend on what was built first (the trees, the Registry, the world fill): guards `fill118.busy`, `BUILD118`, `trees118b.busy`, `RD128`, `RD132`. A test reads a row only when `R.ix.get(x.n)===x`.
- Never change `FEM53` or an old name pool for a new page of names; never add a tie that v118b's `base` counts.
- Tests set a name with `setName115(ax,n)`, read `G.v115[ax]`, not `G.rep23`. "Close returns" is ◀ BACK (`back110()`) since v110.
- `CREWSTATS` holds every hired hand, not only the hand-written crew (ask `G.recruits[n]`); a candidate from the world carries no `tx` (`hire99` stores it and his file would change on hiring); skills in The Well equal skills after hiring (`v133.js` › 4).
- `resolve26` WRITES the open section (v284).
- A Path step is renamed in its template too (`step.t113`): `relabel113` writes every name from it. `dup.js` counts a function assigned a second time whole as a superseded body — change the old body in place instead.
- The HOW system turns `disabled` into `aria-disabled` (v107): a click handler asks for both (v269).
- A test that pushes a bare name into `G.crew` sets `v130Fix().mig=1` first (else `mig130` sends a namesake of an official "back to the office"); a new section of a sub-tab brings `v65.js` and `v81.js` in line.
- The music engine is `tools/music/engine.js` (v374, put in by `put_engine.py`): never change how it writes a song, never print `#ggs321c` (7 MB).
- A CSS `display:…!important` beats the game's own `style.display="none"` (v326).
- No `:has()` rule (v299). Read all sizes and styles of a page first, then write (v357).
- A new way money comes in or leaves: `fn=by384(fn,"<OUT14 key>","<IN36 key>")`; whoever sets people idle goes through `still384` (the dead stay dead) (v384).
- An action table holds `(...a)=>fn(...a)`, never `fn` itself: else its button passes by every later wrapper. A new `OUT14` / `IN36` key joins a group of `OUTP62` / `INP62` (v385).
- Day 0 is a day: test `!=null`, never truth (v357).
- An HQ is asked with `hq391(o)`, never `o.k==="hq"`: a casino is one too (v391).
- Where a building sends = `outs386(o)`, never `o.to` alone; what lies in it = `st386(o)` (v386).

## Invariants

- At the start: Nonna holds the three shops (v321b), Luis with Adri, Silk and Vic (v337), a row house; the intro only watches the game (v327).
- A new place renames nobody (golden rule 25): `HUBS` and `DISTRICTS` are never appended, an existing organisation never gains a city, and people of a later place come from the late name book (`LATE126N`). Old saves always load and upgrade by themselves.
- My rule first (golden rule 26): no need (level, loyalty, the blood oath, a rung in between) blocks a seat or a promotion given by hand — it colours the card and words the button (👑 BY MY WORD). Only the Family Firewall, a person truly away, an outsider's will, money and a seat that does not exist decide (v130: a person with work of their own — an official, a specialist, a lawyer, an ordinary job — never takes a seat).
- Only Bone 17 and La Cattedrale are drawn on the map; rivals live in the district panel.
- Family Firewall: minors are family background only, never in crime (children of targets: threat words only, never acted on); no explicit sexual content in game text.
- Projects are derived from the seed: never store a generated project list; store only the player's stakes (with a copy of their project in `stake.p`).

## Verification

- Chromium at 2560×1440, click the opening story away (`#modal .ch`), look for page errors. Wait with `typeof G`, never `window.G`.
- A test game: `G.cash`, `G.rep`, `buyBuilding(spec,dist)` (then `o.ready=0`), `startLine`, `v10Buy`, `prjJoin`, then days with `G.t+=1; dayTick(Math.floor(G.t))`.
- The map window: `openMapWindow()` → `ctx.waitForEvent('page')`. Golden rule 13: check both (`v75.js`).
- Old saves: delete the newest version's fields from a saved `G`, put it in localStorage, reload.
- **Run tests through the runner** (from `tools/tests/`; full output in `shots/log_*.txt`): `node run.js v129 place` or a group — `people`, `city`, `look`, `jobs`, `money`, `smoke`, `full`, `slow`; `BOTH=1` adds height 1294 for the tests that measure the screen. A failed line names its seed (`SEED=GG-… node run.js vNN` replays it): fixed, never left.
- While working: the version's own test (both heights when the layout changed) and its group. Before a merge, once: `BOTH=1 node run.js full`, plus `audit30` after a big change. A version that moves a page brings the older tests in line in the same version.

## Standing rules

- **LA RETE** (golden rule 19): every new person goes into an existing location, linked to its organisation, contacts, cargo, missions, deals and family tree; when the owner types LA RETE, run the LA RETE check.
- **English only.** Commit and push to the work branch; merge only when he asks. A tool fails twice: stop.
- The 7 Word-file folders are the source of truth for data (`pandoc -t gfm --wrap=none` into the scratchpad, then grep). `STORY/` is tone only. `docs/reference/la_map_style_reference.png` is the approved map look: never trace it, no real city seal.
- Every page: the Bribes & Law pattern (filters, cards, sortable sticky tables, green/red buttons) and one ⓘ (`TUTOR`). No grey small print; a box = name + state, explanations in a hover or ⓘ of 1–2 sentences (28–31), text left → right (35). Filters and number cards fold into one toolbar line (v77). A long list = a search field and "+ more" (`more266`). A main tab always opens on its first sub-tab. Lists of the same kind share one layout, a deal runs until stopped (v243), a long bar under a list is a chip in the title row.
- Everything owned has 📍; panels and files link back with `manage()`.
- Keep numbers as numbers; format money only with `money` / `bigMoney`. Animate only transform, opacity; respect `prefers-reduced-motion`. Wrap localStorage / IndexedDB in try/catch.
- Two 2560×1440 monitors, no phone.
