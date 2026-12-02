# Golden Globe — crime empire game

A single-file HTML management game: from a small-time hustler in South Los Angeles to a global cartel. You play Luis Virelli. **Bone 17** is the street arm and **La Cattedrale** is the cartel it answers to; they are separate organisations. **Virelli Cultural Holdings** is the legal face. Style: The Godfather, vintage night-map look.

## First thing every request

0. Read **`GOLDEN_RULES.md`** (the owner's most important rules and how he likes the file).
1. Read **`HANDOVER.md`** (files table, the after-each-request checklist, open points, next steps).
2. Read only the part of **`docs/DESIGN.md`** the task touches (grep first). `docs/SESSION_NOTES.md` (all version notes) and `docs/DECISIONS.md` (dated decisions, source digest) are searched, never read whole.
3. After the request: follow the checklist in `HANDOVER.md` (session note, decisions, zip, push). Never silently delete a decided rule; supersede it with a dated line.

## Master file rule

`GOLDEN_GLOBE.html` is the single game file. **The name never changes.**

- Every task modifies it **in place** with exact-string patches. Never create a new HTML file, renamed copy, backup or `_NEW` / `_FINAL` variant; history lives in Git. If a task truly needs another HTML file, stop and ask.
- Each version (v9, v10, v11, v12 …) is its **own `<script>` block placed before the data block** at the end. It wraps earlier functions (`const _x=fn; fn=function(){…_x()…}`) instead of rewriting them, and adds its CSS at the end of the `<style>` block.
- Works offline from `file://`. Pictures are never embedded: the map paintings live in `images/`; player pictures live in IndexedDB.

## Architecture (search by name — line numbers shift)

- **State:** `G` (one object, saved to localStorage `SAVE_KEY` by `save()`), created by `newState()` and brought up to date by `upgrade()` on load. Each version wraps both (`v9`, `v10`, `v12` flags). Seeded randomness: `rng(seed)`, `frac(...)`, `hstr`.
- **Clock:** `clockStep` (100 ms timer) → `dayTick(day)` (wrapped by every version: monthly items run on `dateOf(day).d===1`). `G.secPerDay` = 4 at ×1.
- **Pages:** `TABS`, `SUBS[tab]`, `PAGES[tab](sub)` returns HTML, `PAGE_BIND[tab](sub)` binds clicks, `renderPage(tab)` (wrapped: sortable sticky tables `v9Tables`, tutorial ⓘ from `TUTOR["tab|Sub"]`). Helpers: `T(head,rows)`, `ii(text)`, `card10`, `sum10`, `money`, `bigMoney`, `num`, `fmtDate`.
- **Map levels (v21):** `G.ui.level` = world → cont → usa → state → city (and region abroad); `GEO21` country/state borders (lon/lat, drawn with `proj()`), `CITY21`, `drawWorld21` / `drawCont21` / `drawState21`; the game always opens on the world map.
- **Map:** the painted LA map with `MEASURED` district outlines; `drawSpots`, `animate` / `animLines` (corner crews, supply cars, blue link lines), `renderPanel` (district panel: Control / Build / Info), `openLocation` (location file), `showOnMap(dist)`, `manage(tab,sub)` (works from both windows).
- **Two windows:** `#map` in the URL is the map screen (`MAPWIN`). Only the main window runs the clock, saves and story; the map window mirrors `G` through postMessage and sends commands back (`CMDS`). New actions started from the map window must go through a command.
- **Buildings:** `SPECS`, `specFits`, `specCost`, `buyBuilding` (build timer `o.ready`, `BUILD_DAYS`, `v10Ready`), links `o.to` (`v10Link`), crews `CREWT` / `G.staff` (`v9Assign`, `v9Fill`).
- **People:** `G.crew`, `CREWSTATS`, `cs(n)`, recruits `RSRC` / `G.recruits` (`v9Pool`, `v9Hire`), traits `TRAITS`, High Command `G.hc` / `G.made`.
- **Vehicles:** `V10V` (57), garages `v10Cap` / `v10Garages`, own fleet `G.fleet`, travel `v10Trip(a,b,cls)`, own-fleet shipping `v10SyncDel`.
- **Distribution:** `v9Flow` (nodes + edges), Logistics › Distribution / Routes, `CITY_DEMAND` via `cityDemand()` (CALIFORNIA file + proposed hubs).
- **Money & law:** laundering `launder` / `launderCap`, payroll `W2.bribes` / `G.payroll` / `bprice`, heat `G.heat`, `G.heatSelf`, `G.heatFed`, seizure `seizePct`, trade deals `G.deals2` (`v10Offers`, `v10DealsMonthly`).
- **Projects (v12):** derived and seeded, never stored — `prjPlaces`, `prjGen`, `prjOf`, `prjAll`, phases `PPH`, sizes `PSIZE`, types `PKIND`, groups `PGRP`, growth `prjLevel` / `GROWTH`, locks `prjLock`, price `prjPrice` / `prjDisc`. Stored: `G.proj` {stakes, contacts, rewards, audits, missed, favours, log}. Month: `prjMonthly`. Window: `prjWindow`.
- **Reputation (v12):** `repLegal()` and `repUnder()` (−100…+100, rows that give the number), stages `LEGAL_ST` / `UNDER_ST`; the five traits `G.rep` drive the locks.
- **Pictures (v12):** `GGPics` (IndexedDB `gg-pictures-v1`, WebP ≤1,600 px), frames in `G.pics`, `picBox` / `picFill` / `picEditor`. Export save adds `__pics`; `upgrade` restores them.
- **Story:** `STORY` events (`storyQueue`, `storyShowNow`, candles), `popup`, front pages `paper`.
- **v13–v17:** lieutenants `G.lt` / `LT_DO`, monthly briefing `G.brief` (`makeBrief13`, `needs13`, `threat13`), map corner `ov13`, Empire health `health13`; spending `book14`, cash vans `G.cv14`, crackdown `G.cd14`, prices `pxIdx`; heists `G.hs15` / `HEISTS`; rival AI `G.ai16` (`turn16`, wars, `news16`, frames); cases `G.cs17` (`case17Add`, people `per(id)`, jobs `OP17`, disposal `DISP17`, media `media17` / `PLAY17`); fall guys `G.fg18` (`take18`, `PRISONS18`); quests `G.q19` / `QARCH`; upgrades `o.up19` / `UPG19` (`upgT`); home `G.home19` / `HOMES19`; badges `badge19`; stocks `G.st20` / `px20`, temptations `G.tm20`, achievements `ACH20`, epilogue `epilogue20`; capos `G.rl20` and council requests `G.req20` (`rqMeeting`); balance and pruning in v20b (`prune20`, `caseCap20`). `quiet13(fn)` runs game functions without pop-ups.
- **v22:** recruit pool `G.pool22` (`pool22Monthly`, fed to `v9Pool` through the `V9P` cache); family tree `G.fam22` (`famInit22`, `age22`, `famOpinion22`, story `nonna22`, `famImport22`); Bone 17 ranks `G.b17r22`; holdings `G.hold22` (`HB22`, `legal22`, `skills22`, `holdMonthly22`) and estate `G.est22` (`PROP22`, `estMonthly22`); California build places `CA22` (via `findPlace`); master plans `MP22` / `G.mp22` (`mpCheck22`); arrangements `ARR22` (payroll ids `x22…`) / `G.arr22`; biker routes `G.bk22`; Codex `QN22`.
- **v23:** family deaths `famDie23` / `famMortality23` (story `mlupa23`, `tgt23`); reputation ledger `G.rep23` (`repLegal`/`repUnder` return `earned` −1000…1000 and `total` = earned ÷ 10 for the old locks; `rep23Monthly`, places `G.rep23.pl`); map levels `ctry` / `prov` (`drawCtry23`, `drawProv23`, provinces `ADM23`, `placeGeo23`), hubs `G.hub23` opened by `talkStart23` (`G.talk23`, `CMDS.talk23`), favourites `G.fav23` (`favToggle23`, `CMDS.fav23`), history `NAV23`, panel `renderPanel` → `shell23`; visuals `seal23`, `telegraph23`, `ink23`, `hubDot23`, `dn23` (night), `hcShow23`; Logistics › Map `lgPage23`.
- **v24:** profiles `prof24` (every name: `prof24Scan`, `data-p24`), titles `titles24`; street crews `G.sc24` (`newCrew24`, `crewWeek24`, `bestMonth24`, `promote24`, corners `corners24`/`freeCorners24`, drivers `G.sc24.drv`, scouts, raids, `seats24`), Luis's house `own_h24` (`house24`); the Plug `G.dl24` (`offers24`, `accept24`, `drop24`, `miss24`, `ransom24`, cartel contacts `cc24` derived from the seed, `access24`, `capKg24`, `wos24`, `clock24`, `collector24`); loans `G.ln24` (`LOAN24`, `loanTake24`, `loanMonthly24`).
- **v25:** all state in `G.v25`. The Plug rules replaced (`offers24`/`drop24`/`plugDaily24`/`pickupRisk24`/`plugPage24` → telegrams, the Ledger, `ladder25`, `cancel25`, `esc25` pickup crews), connection crews `CR25` (`xita`, `xdom`; relation in `G.v25.cr` via `relOf`/`addRel`), Connections page `cwPage25`; profiles `prof24` (new layout), `bio25` (BIO25 / PRE25 / `bioGen25`), `hit25`, `appoint24`; Recruit Well `rwPage25`, pre-made supply `PRE25` (`preNext25`, `G.v25.rw`), orders `order25`; street crews `crewOpen25` / `newCrew25`, armament `ARM25` / `G.v25.arm`; building fit `fit25`, science `sci25` / `labPur25`, Lab Bench `benchHtml25`; Holdings `holdPage25`; Farm Atlas `faPage25` (`W25.atlas`, `G.v25.fa`); Press Room `prPage25` (`W25.press`, bylines in `paper`, `gazette25`); v25d crews sell from the stash (`supply25`, `c.sup25`, `G.v25.supFrom` grace).
- **v26:** state in `G.v26`. Compact tabs `MERGE26` (old pages kept in `ORIG26.pages`/`ORIG26.bind`, section in `G.ui.sec26`, `resolve26`, tiles `TILE26`, badges via `subBar`; add a section with `addSec26` + `extPage26`). Board `boardPage26`, pipeline `pipe26`, Wall `wallPage26`/`drop26`, ticker `tick26`; Conquest `CQ26`/`cqPage26`, Cards `cardsPage26`, Dinner `plates26`, World Routes `RT26`/`G.v26.rt`; trees `cattTree26` / `pcard22` frames; heat `base26` (+ `heat26Now` once on load), police cars `cop26` in `drawWeather`; early undocumented workers `undoc26`; v26f audit fixes: `synKnown24` (ink), `earnedFoe26` / `cold26` (retaliation and strikes only on earned hostility), rented house free of upkeep (`monthlyBuildings`), first package from a taste, map-window commands `pa26` / `prof26`, lazy seat lists `fillSel26`.
- **v27:** state in `G.v27` (`v27Fix`: g, gm, m, lm, cnt, jobs, off, ms, seq, log, st). Goals `GOAL27` / `GC27` (`claim27`, `gMonthly27`, `goalPage27`, rewards `RW27`), sections "Goals · X" (never ":" in a section name). Robberies `ROB27` → `HEISTS.r1…r102` with `tier`/`un`, tiers `UNT27` by `repUnder().earned`, `hLock`/`hOffers` replaced, `ladder27`. Jobs `JK27` (`jOffer27`, `jPick27`, `jGo27`, `jDaily27`, `jMiles27`, `jBoard27`), board `boardPage27`, map teams `jMap27`; temptations monthly by stage (`TST27`). v27c: `patrol27` (cop cars), `fold27`, `restock27`, convoys and seizures `G.v27.sz`, `mood27`, The Table `tablePage27`, `stamp27`, `mpipe27` + `BP27` price cache, ribbon-cutting alert hook, `CH27` / `chapPage27`, Codex `searchPage27`.
- **v28:** top bar `mo28` (`G.v28.mo`: month start and last month's dirty/clean result), `#sLeg28` / `#sUnd28` (earned names, stage = earned ÷ 10); heat and `#goalchip` hidden. Map filters: state `G.ui.f28` (per level in `G.ui.lv28`, `def28`, `F28`, `save28`), layers `LAY28`, items `items28` / routes `lines28` (units `unit28`, scope `inScope28`, bundle key `grp28`, `drill28`), panel `boxes28`, drop-down `fly28` (`#fly28`), drawing `draw28m2` (seals in `#map2 #f28`) and `draw28c` (`#gF28` in LA; `apply28` drives the old `G.ui.filt`), hover card `hcShow28` / `info28`, legend `legend28`; top earners `topCrews28` from `c.lm28` (set in `bestMonth24`).
- **v29:** state in `G.v29` (`v29Fix`: pad, ev, ceoPaid, padPaid, auto). Farm Atlas map layer (`atlas29`, `atlasOwn29`), seals step aside (`unclutter29`). Operations `MERGE26.ops` rebuilt (Holdings · Estate · Farms · Labs · Street · Stock; `NOH29` hides Empire health); upgrades `upBtn29` / `upg29` / `addUp29`; CEO fee `CEO_FEE29`; place picker `pickHtml29` / `pkState29` / `pkPlace29` / `plTree29`; Padroni `padMap29` (replaces `managed22`), `padNew29`, `estPage29`, `buyEst29`, `estFile29`; compact building file (`openLocation` wrapper, `.lf29`); storage `cap29`, names `nm29`; builds `farmBuild29` / `kindBuild29` / `buyCo29`; Street flow `streetPage29` / `seatPick29`, auto-route; price ranges `pxChart29` / `pxSeries29`, pins `G.v29.ev`; Stock row `stockRow29` / `buyAny29`; Conquest `CQ29` / `cqSteps29` / `cqPage29` in Missions › Conquest, map rings `#cq29`.

## Invariants

- At the start Luis owns only the two family pizzerias (Hard rule 1). Old saves must always load and upgrade by themselves; never ask for a new game.
- Only Bone 17 and La Cattedrale are drawn on the map (dots, lines, buildings); rivals live in the district panel.
- Family Firewall: minors are family background only, never in crime (children of targets: threat words only, never acted on); no explicit sexual content in game text.
- Projects are derived from the seed: never store a generated project list; store only the player's stakes (with a copy of their project in `stake.p`).
- Pictures never go into `localStorage`.
- Numbers not in the source files are marked [PROPOSED] in the docs and explained in an ⓘ in the game.

## Verification

- Headless Chromium (Playwright is preinstalled; `require('playwright')`), open `file:///…/GOLDEN_GLOBE.html` at 2560×1440, click the opening story away (`#modal .ch`), check for page errors on every tab and sub-tab, screenshot the changed screens.
- Give a test game money and progress through the console: `G.cash`, `G.rep`, `buyBuilding(spec,dist)` (then `o.ready=0`), `startLine`, `v10Buy`, `prjJoin`, then run days with `G.t+=1; dayTick(Math.floor(G.t))`.
- Test the map window: `openMapWindow()` → the new page (`ctx.waitForEvent('page')`).
- Old saves: delete the newest version's fields from a saved `G`, put it in localStorage, reload.
- `G` is a script-level `let`, not `window.G`: wait with `typeof G!=='undefined'`.

## Standing rules (details in docs/SESSION_NOTES.md and GOLDEN_RULES.md)

- **English only.** Confirm before committing; commit, push and merge only when the owner asks. Give a recommendation, not a list of options. Keep reports short. If a tool fails twice, stop and say so.
- The owner writes fast with typos ("hoover" = hover). Read for intent.
- The 7 Word-file folders are the source of truth for data; read them with `pandoc -t gfm --wrap=none` into the scratchpad and grep. `STORY/` is tone only. `docs/reference/la_map_style_reference.png` is the approved map look — never trace it or use the real city seal.
- Every page: the Bribes & Law pattern (filters, summary cards, sortable sticky tables, green/red buttons) and one tutorial ⓘ (`TUTOR`). No grey small print.
- Everything owned has 📍 on the management screens; the map's panels and files link back with `manage()`.
- Keep numbers as numbers; format money only with `money` / `bigMoney`. Animate only transform / opacity; respect `prefers-reduced-motion`. Wrap localStorage / IndexedDB in try/catch.
- Target: two 2560×1440 monitors; no phone layout.
