# Golden Globe — Handover (Session 17, v36 — merged into main, 3 Dec 2026)

**State:** v31–v36 are merged into `main` (Session 17, on the owner's word). **All five dossier steps are built.** **v32 (Session 13) is step 1 of 5 from the La Cattedrale dossier** (`docs/reference/la_cattedrale_dossier_2026-12-02.md`): 13 skills for everyone, the dossier's 21 contacts and the family's last households, Who We Know, contact cards with real interactions, personal storylines, and popups that stack. **v33 (Session 14) is step 2 — social life:** activities in six price levels (solo, random company, chosen guests, parties), the monthly dinner popup with rumours and the family's to-do list, and Sunday Mass. **v34 (Session 15) is step 3 — the powers:** organisation files for every gang, syndicate and biker club (allies, enemies, protection, branches, rank ladders, real buttons), La Eme's renta as a refusable monthly tax (a green light), and officials as rank ladders with blackmail, framing and seats that are always filled again. **v35 (Session 16) is step 4 — business:** Operations opens on a Catalogue of every building with a buy window (place, crew, leader, security, link, transport); five holdings with co-founders, the signed trust document (📜), a Head of Board (the old CEO) and manager per branch, the 10 / 5 / 85 split, and the monthly Board Feast a week before the family dinner. **v36 (Session 17) is step 5 — money and trade:** three accounts kept apart (⛪ La Cattedrale offshore, ⚖️ Holdings, 👑 Luis) with transfers, Finances › Overview › The Books and a large monthly ledger popup with pies on the 1st; the Deal Book (self-filling offers, the dossier's deal sheet, haggling, standing monthly orders); Operations › Street › Distribution (USA → state → city → district) and Drug Prices. v31: the open page never jumps, long tables sort / filter / chip on every row, trap-house space is enforced, hub-city affiliate sets need product trucked to their city, the save is gzip-packed (~6.5×), and a 20-year empire runs a day in ~17 ms (was 56) with every heavy page at 0.14 s or less.

## Start here (new chat)

1. Read `GOLDEN_RULES.md`, `CLAUDE.md`, then this file. Search `docs/SESSION_NOTES.md` and `docs/DECISIONS.md` by version ("v30", "Session 11"), never read them whole.
2. **Check the open points below first, in order** — tell the owner in short what each one is and what you recommend, then wait for his go.
3. Then the owner plays v31–v36 and goes over the tabs one by one, starting with Los Angeles.

## Open points — check these first

**1. To verify in the running game (things the tests cannot judge)**
- [ ] **v36 money and trade:** play to the 1st: does the monthly ledger popup read well (three tabs, pies), is "Across accounts & not itemised" clear? Finances › Overview › The Books (move money to Luis and back, Luis's draw). Underworld › The Plug › Deal Book (open a sheet, haggle, accept a sell deal, watch it renew on the 1st). Operations › Street › Distribution (open USA → California → Los Angeles) and Drug Prices.
- [ ] **v35 business:** Operations › Catalogue (open a type, a box, BUY with a leader and security), Holdings (found Del Mare: two co-founders, sign the 📜 trust, appoint a Head of Board, buy a warehouse), the trust parchment (does it read well?), the Board Feast the Sunday before the dinner (one popup a month too many with the dinner a week later?), Holdings › Companies.
- [ ] **v34 the powers:** Underworld › Who's Who › Gangs (open a file, click an ally, a rung, a district chip), La Eme's file (refuse the renta, then pay the arrears), Officials (open a rank: approach, blackmail, frame — does the replacement read well?).
- [ ] **v33 social life:** Reputation › Standing & Activities › Activities (six levels), a party with chosen guests and an open one, the dinner popup on the first Sunday (is the talk fun, is one popup a month right, does it pause well?), the to-do list, and the Sunday Mass card bottom left (20 s, never pauses).
- [ ] **v32 people:** open a few cards (Family & Crew › Luis & Family › Who We Know, the family tree, the Crew list): do the 13 skills look right per person, do the icons read well, does TALK / DINNER / FAVOUR / TALK THEM IN feel worth it, do the storylines make sense for each person? Click a name inside a card: it should open on top, and Close should return to the card under it.
- [ ] **LA map feel:** everything that moves now sits on its own layer above the painting (`#mapFx30`) and every moving car is a green dot (owner, Session 11); police cars are still cars. Check that clicking police cars, crew medallions, envelopes and threats on the LA map still works for the owner, and that the green dots read well.
- [ ] **The open page follows the game** (v31): it redraws each new day only while the mouse rests (0.9 s; 1.5 s after the wheel; never while a button is held, text is selected or a hover card is open) and keeps folds and scroll. Check it feels calm while reading and dragging.
- [ ] **Long lists** (v31): sort, "Filter all N rows" and the chips work on every row; 150 shown at a time (Wall 150 faces, Organigram 60 oath cards). Check it reads well.
- [ ] **Trap-house space is enforced** (v31): about 8 starter crews fill Luis's house; more crews on it sell less. Check the early game does not feel blocked (buy a trap house or a Volume upgrade).
- [ ] **Hub shipping** (v31): Underworld › Power › Affiliates › 🏙️ Other cities has a box per city (trucks from LA, AUTO). Check it is clear and the costs feel right.
- [ ] **World map on a real GPU:** in headless Chromium the world map paints slowly for ~1.5 s after switching to it (software drawing; the game's own work is 20 ms). Check on the owner's screens.

**2. Scale and speed (Session 11 measurements)**
- [x] v31: a day at year 20 (20,504 people, 3,614 named crew) 56 → 17 ms (worst 43); Crews 1.9 s → 85 ms, Street Lines 0.15 s → 25 ms, Fill 0.5 s → 60 ms, Recruit ~0.13 s (the slowest page left); maps at ×8 world 60 fps, LA 52–57 fps (a day still costs a frame or two at ×8). Profile again with `node tools/tests/prof31.js <save.json>` (a save from `DUMP=… node sim30.js`).
- [x] v31: the save is packed: 3.3 MB → 0.5 MB at year 20. The biggest parts are the case people (~1 MB plain) and the recruits (~0.7 MB) if it ever grows again.
- [ ] The balance autopilot (`tools/autopilot.js`) still stalls at a few buildings — needs a v25+ strategy before a balance backtest.

**3. Numbers to judge after playing (all [PROPOSED])**
- [ ] **v36:** offers ~1 every 3 days (8 at the start), 90 days, buy price 78–98% of the wholesale tier, sell 95–115%; minimum 4–20 kg (buy) / 2–12 kg (sell), scale ×1.5–3.3; haggle 45% base, +5% per clean month (max +20%), +10% full scale, −6% a round, 5% a round; loyalty −$2,000 / kg after 3 months, bulk −3%; transport $800 / kg outside California; two misses end an order (−10), cancel −3; Luis's draw 0 / 5 / 10 / 20%.
- [ ] **v35:** notary $25,000, Head of Board $25,000 once, Board Feast $1,500 a guest (+2 / +4 trust, Legal +2), leader +5% (labs +2% per science point), heat −1 for HQ / warehouse leaders, security 12% per tier above the minimum, the 10 / 5 split replacing the flat seat salaries.
- [ ] **v34:** tribute $5,000 × tier (+6, protector +2), protector −4 per hit, arrears owed × 1.5 + $100,000, half renta $250,000, blackmail 58% − 6 × rank (a quarter of the price, 4% a month exposure), frame 62% − 7 × rank, promotion 60%, head counts on the rungs outside LA.
- [ ] **v33:** level boundaries ($2,000 / 15,000 / 75,000 / 400,000 / 2M), name per night by level (0–1 … 15–30), 40 a month per side, open party +50%, shared night +5% (max +15%), Mass Legal +1, asks +3 / +1 / −2 over 35 days.
- [ ] **v32:** contact actions (talk weekly +1–3, dinner $500 +4, favour at trust 70 −3, talk them in 5–90% with −4 on a no); storyline help $2,000 × chapter, +15 progress (max +60), trust +3, finished +8.
- [ ] **v31:** hub trucks 900 km a day, $60 a kg, 3% loss, AUTO to 3 weeks (LA keeps 2), 30 days' grace for old saves; quiet autosave every 30 s.
- [ ] **v30 affiliates:** prices (20,000 × strength, hubs 30,000), chances, 0.08 kg a man a week, our 55% cut, 30% of the gang per flip / four sets, growth to twice the size, loyalty (+3 supplied, −6 starved, −3 while their gang is in a coalition against us; a starved set leaves after about five months).
- [ ] **v29:** CEO $25,000 / Padrone $15,000 (15 properties); trap-house space 4.5 / 6 / 7.5 kg a week, safe house 3, seats of 1.5 kg; warehouses 500 / 2,000 / 10,000 kg; auto-route; the 46 conquest cities and their cartels; the price pins. TBA to fill: districts of cities outside Los Angeles, estates outside Los Angeles, Farm Atlas places without buildable land.
- [ ] **v28:** which filters each map level opens with (world = Empire + Logistics, LA = Empire + Street Crews, others = Empire); layer colours; whether "idle" buildings are too noisy in Problems.
- [ ] **v27:** goals (168 steps, + 11 from v30) and rewards; robbery tiers by Underworld name (25 … 900) and loot; contract odds and frequency (the 2nd, up to 3); temptations once a month; seizure glow 60 days.

**4. Older open points (kept from earlier handovers)**

- **Audit (Session 9):** ✔ Bribes & Law fixed in v30 (0.5 → 0.08 s; the hacker discount was O(n²)); ✔ Warehouses / Recruit fixed by lazy menus and 150-row tables (v30); the Upgrades page is gone (v29: a button on every box). ✔ Temptations are gated by stage since v27. Still open: The autopilot still stalls at a few buildings (it overuses fall guys: 475 in 12 years; the bank overdraws without interest) — needs a v25-era strategy before the next balance pass. the v24–v26 systems still have no story beat of their own (v27 envelopes cover some).

- **v26 to judge after playing (all [PROPOSED]):** the merged tabs (which sections belong together); the resting heat (projects 55–62, others ≤ 45 / ≤ 35); police cars from 60 (two from 80); route prices and odds; the first-Sunday dinner tile; the conquest steps per city.

- **v25 to judge after playing (all [PROPOSED]):** the debt ladder pace (a step a week, +10% a week); who starts warm (Adri's Italians 28, Dominicans 22, F13 18, White Fence 10, 18th Street 6) and how cold strangers are; when known gangs start buying (Underworld 150 / 300); order prices; armament prices, protection and heat; the corner test (5% + control ÷ 10 a week); lab purity factors (×0.8–1.3); atlas prices and odds; press payroll prices; the reminder threshold (40 pre-made left).

- **v23 to judge after playing (all [PROPOSED]):** first-contact cost, days and chance; reputation speed (1% of the gap a month, max ±8, event points max +25 a month with diminishing returns); old-age death rates (real life tables) and rival attacks on relatives (0.4% a month per gang at −60 or worse); the night quarter of each month.
- **v24 to judge after playing (all [PROPOSED]):** corners per district and the rival share; the crew split (hustler 12%, dealers 6% each, lookout 4%, driver 5% of the gross inside the doc's 45%), lieutenant 5% / commander 3%; crew levels (8 / 26 weeks, +15% / +30%); deal sizes by name (10 / 25 / 100 / 300 kg) and trust; cartel −20% and bulk; middlemen +15%; pickup risk; 10% a week on overdue debt; loans (8 / 12 / 15% a year; Legal −300 / 150 / 400; earmarked within four months); gang loans 10% a month.
- **Next (owner):** go over the tabs one by one, starting with a finished city (Los Angeles): tweak and optimise it.


## Files in the repo (main)

| File | What it is | Edit rule |
|---|---|---|
| `GOLDEN_GLOBE.html` | THE game (single master, ~3.5 MB with its data). Name never changes. | Edit in place only (exact-string patches). Each version is a new `<script>` block before the data block. |
| `GOLDEN_RULES.md` | The owner's most important rules and how he likes the file. | Read first. Adjust only when a rule is truly new or changed. |
| `CLAUDE.md` | Short project rules: master file, architecture by name, invariants, verification, standing rules. | Keep short — it is re-read every step. |
| `HANDOVER.md` | This file: where we are and what to do after each request. | Rewrite the header line, Open points and the text for the new chat. |
| `docs/SESSION_NOTES.md` | Archive of every version's notes (v1–v36). | Append a `## Session N` entry (next free: **18**). Search it by version or system; never read it whole. |
| `docs/TABS_GUIDE.md` | Every tab and sub-tab in a paragraph and a table (for the owner). | Update when a tab or sub-tab is added or changes. |
| `docs/DECISIONS.md` | Dated decisions, what the owner loves, story hooks, source-folder digest. | Append dated lines; never silently delete a decided rule. |
| `docs/DESIGN.md` | The full design by system. | Update the section a change touches; tag [DECIDED] / [PROPOSED]. |
| `data/*.json` | Data embedded in the HTML's data block (`MEASURED`, `BUILD_TEXT`, `HUBS`, `LORE`, `GEO_WU`). | After changing a json, replace its line in the HTML. |
| `images/maps/los_angeles.webp` | The owner's painted LA map (the map IS the painting). | Never trace or replace without the owner. |
| `tools/pack.py` | Builds `dist/GoldenGlobe.zip` (HTML + images + README). | Run after every change and send the zip. |
| `tools/build_world.js`, `data/world21.json` | Country and US-state borders for the world → continent → state maps (Natural Earth, public domain). `GEO21` in the data block is this json. | Rebuild only to change the borders: `npm i world-atlas@2.0.2 us-atlas@3.0.1 topojson-client@3.1.0`, then `node tools/build_world.js node_modules` and replace the `GEO21` line. |
| `tools/build_admin1.py`, `data/admin1_23.json` | Province / state borders of every country for the country maps (Natural Earth admin-1, public domain; very fine units merged into regions). `ADM23` in the data block is this json. | Rebuild only to change the borders (steps in the script's header), then replace the `ADM23` line. |
| `data/recruits25.json`, `tools/build_recruits25.py` | The pre-made recruit supply (`PRE25`, 716 people with 8-sentence backgrounds; batch 2 = 500 more, 200 undocumented). | When the game says "The well runs dry": raise the counts or the seed in the script, run it, replace the `PRE25` line. |
| `data/bios25.json`, `data/world25.json` | Hand-written 8-sentence backgrounds of the file people (`BIO25`); reporters, the Farm Atlas and the scientists (`W25`). | Edit the json, then replace its line in the data block. |
| `tools/backtest.js`, `tools/autopilot.js` | The balance backtest: an autopilot plays N games of M years headless (`node tools/backtest.js 3 20`). | Rerun after balance changes; it is not part of the game or the zip. |
| `tools/tests/*.js` | The Playwright test battery (Session 11): `tabs2` every page, `clickall` every button, `link30` 16 link checks, `audit30` heavy speed audit (pages + clicks + map fps), `sim30` the 20-year run, `aff30` affiliates, `v31` v31 features (21 checks), `v32`–`v36` the dossier steps (people, social life, powers, business, money and trade), `prof31` profile a big save, `v28` / `v29` features, `old` old save, `mapcmd` / `mw28` map window, `perf` / `fps` / `fps30e` speed, `align30` the moving layer. `scan_dead.py` + `dead_code.js` find and remove dead code. | Run from `tools/tests/` (`mkdir -p shots` first); they open `file:///home/user/Golden-Globe/GOLDEN_GLOBE.html`. Add a test for every new system. |
| `tools/measure_districts.py`, `tools/extract_lore.py` | Re-measure district outlines; extract lore from the Word files (filters Hard rule 6). | Only when the map or the source text changes. |
| `BUSINESS/`, `CONNECTIONS/`, `GANGS/`, `ORGANIZED CRIME/`, `SCOUTING AND LOOTING/`, `STORY/`, `US DISTRIBUTION TAB/` | The owner's Word files: the source of truth for data (`STORY/` is tone only). | Read with `pandoc -t gfm --wrap=none` into the scratchpad, then grep. Never edit. |

Work happens on the session's work branch; `main` is updated only when the owner says "push and merge".


## After each request, update

1. **Game change:** smallest safe change as a new version block in `GOLDEN_GLOBE.html` (next: **v37**, a new `<script>` block placed after the v36 block and before the data block; wrap older functions, never rewrite them). The v25–v31 blocks were built from scratch files that are gone — edit the HTML directly from now on. New state gets a default in `newState` and in `upgrade` (old saves must load by themselves).
2. **Test** in headless Chromium from `file://` (main window and `#map` window): no page errors on any tab, the changed screens screenshotted, a month run (`dayTick` over 30+ days), an old-save load. Check speed after big changes (open < 1 s; a day ≈ 3 ms early, < 40 ms at 19,000 people; maps 55–60 fps) with `tools/tests/audit30.js` for a heavy game.
3. **Pages:** every new page follows the Bribes & Law pattern and has a TUTOR ⓘ entry (`TUTOR["tab|Sub"]`); new actions started in the map window go through `CMDS`.
4. **Docs:** add a `## Session N` entry to `docs/SESSION_NOTES.md`; dated decisions to `docs/DECISIONS.md`; the touched section of `docs/DESIGN.md`; GOLDEN_RULES only for a new rule.
5. **Zip:** `python3 tools/pack.py` and send `dist/GoldenGlobe.zip`.
6. Commit with the trailer lines, push the work branch; merge into `main` only on the owner's OK.


## Text for the new chat

> Golden Globe — next chat. Repo `crazytstylez93-bot/Golden-Globe`; v36 is the latest and merged into main (all five La Cattedrale dossier steps v32–v36 are built) — work on the session's branch. Read `GOLDEN_RULES.md` first (every request), then `CLAUDE.md` and `HANDOVER.md`. **Start with HANDOVER › "Open points — check these first": go through them in order, tell me in short what each is and what you recommend, then wait for my go.** Search `docs/SESSION_NOTES.md` and `docs/DECISIONS.md` by version or system ("v31", "Session 12", "affiliates", "MERGE26"), never read them whole; `docs/TABS_GUIDE.md` describes every tab. The game is `GOLDEN_GLOBE.html` (edit in place; the next version is v37 — a new `<script>` block after v36 and before the data block that wraps older functions; new state gets defaults in newState and upgrade so old saves load by themselves; every page follows the Bribes & Law pattern with a TUTOR ⓘ; screens are compact boxes you click through; new numbers are [PROPOSED]; big empires must stay fast). Tests are in `tools/tests/` (run `tabs2`, `clickall`, `link30`, `old`, `mw28`, `v31`–`v36` and `audit30` after every change). After the work: update the docs, send me the zip, and commit and push only when I say so.

---

## History (built — kept for reference)

## v25 — the owner's list (Session 6) ✅ built in Session 7 (details: SESSION_NOTES › Session 7)

**Deals (bugs + rules)**
- A single deal shows its cost up front; you can only take it with the cash. It happens once; it must be paid by the **end of the next month** (time to sell the product); paid → it disappears.
- Not paid: interest grows, the row turns redder the more you miss, and they keep coming — threats, lost reputation, a man hurt, a man taken, a man killed — until it is paid (own people in the business only, never minors or family outside it).
- Check every date (a drop was shown in "2053": a failed payment pushed `next` by 9999 days). Every deal gets CANCEL (relation penalty). A failed drop says why.
- The gangs we already know through contacts (F13 via Diego "Little Saint", 18th Street via Emilio, the Dominicans, Adri's Italians …) offer product first; once we have reputation and our own product, they and new ones buy from us.

**Relations** — strangers (gangs and cartels) start negative; gangs where we know people start where it fits.

**Story** — pop-ups random but fitting (F13's "renta" every game must go); a buyer only comes with product, a name and the right contacts; every offer names its product.

**Map** — favourites pins lower (they cover the zoom buttons top right); Build tab: hovering fits / no explains why.

**Profiles** — exactly the owner's sketch: big picture + ADD PICTURE; beside it the rank / level box and the skill list; loyalty under the picture; background; a column of buttons (Gift, Appoint, Meet, Scout, Bribe if official); Abduct / Kill attempt → pop-up with team, how and location; Appoint → Bone 17 / La Cattedrale / Legal holding & asset boxes with vacant seats and YES. Every background a paragraph of **8 sentences**: hand-written for everyone in the files, built from details for generated people.

**People supply** — the more we grow, the more people we need: fresh recruits every month from a large pre-made pool. Read the CONNECTIONS / GANGS / ORGANIZED CRIME files and add people from our closest connections (and where they fit the lines) into the recruit sources; **remind the owner when the pre-made pool runs low** so he can add more.

**Crews**
- Pick only the leader; the rest auto-fill from the recruit pool (best fits, highest loyalty first).
- No product in the stash (or no running deal for it) → no street crew.
- Pick the start location: street crews from a trap / stash house; pilots and ships from an airstrip, dock or port warehouse (our fronts).
- No start-up fee for a plain crew; **4 armament tiers** cost money and add protection and heat: low (bats, brass knuckles, one hidden gun), medium (a 9mm each, an Uzi, some vests), heavy (several fast guns, a shotgun, a rifle, all in vests), very heavy (fully automatic, vests, hidden flash-bangs and grenades).
- Pickup crews for deals: pick crews instead of a number of guns; risk by size and armament; driver and people by the car's seats.
- Crew page: crew size, change the leader, fill empty seats, move people between crews. No 2-person starter lines any more: always full crews.

**Buildings** — Assign lists best fits first (highest loyalty on top); auto-fill picks the best. Trap-house bagging crews: cheap undocumented workers (new recruit source; nationality follows our connections abroad, Mexican first); guards from the pool. Farms: local workers + one of ours flown over to oversee + guards (ours, local military or security). Labs need a **science skill**: 1–4 stars → 25–100% purity; scientists can be found and recruited.

**Media** — bigger gazette and media pop-ups with a reporter's byline; a pool of named journalists who can be investigated later for intel.

- **v22 to judge after playing (all [PROPOSED]):** recruit pool size and churn; family growth rates (births, weddings, Italy); holding owners' salaries, skills and the boss bonus; rental yields and estate managers; arrangement loyalty and walk-outs; biker route fees. Old people never die yet (Nonna would reach 100 in a long save) — decide if the family should also lose people.
- **Master plans:** the owner's LA step lists add up to 13 safe houses, 30 trap houses and 28 fronts, the final tally says 6 / 10 / 11; titles say 15 and 12 steps, 14 and 10 are written. Tracked as written until the owner decides. Neighbourhoods outside the 24 districts use the nearest district (`NB22`).
- California cities other than LA have a build list but no street map; the owner decides which city map comes next.

- **Next for the maps:** city maps beyond Los Angeles and regions inside other countries are locked placeholders; they need their own maps (the owner decides which city comes next).

- **Backtest findings to decide on (Session 5, numbers in SESSION_NOTES):** a violent style still triggers ~5 crackdowns a year; own heat sits near 100 in big empires; late-game costs track income closely; clean money can go negative (the bank overdraws with no interest); a day costs ~50 ms with 700+ buildings (fine at ×1, heavy at ×8); the autopilot stalls at Regional Boss (land rights abroad) and never finishes quests — balance pass after the owner has played.
- Rerun the balance backtest any time: `node tools/backtest.js 3 20` (autopilot in `tools/autopilot.js`).


- All new numbers (projects, vehicles, build times, recruits, crew bonuses, deal prices, reputation weights) are [PROPOSED] and wait for a balance pass after the owner has played.
- Pictures exist for projects only; buildings, people and the story could get the same picture editor (`picBox` / `picEditor`).
- The save is not compressed yet (Vespara uses LZ + a storage guard); not needed below ~2 MB of save.
- Fill the thin LA districts (Santa Monica, Marina del Rey, LAX, El Segundo, Hawthorne, Gardena, Inglewood, Compton) with gang data.
- Delete the leftover Word lock files (`~$*.docx`, `~WRL*.tmp`) in the source folders (ask first).

---
## The dossier — steps (Session 13 plan, owner-approved) — all built

| Step | Version | Content | State |
|---|---|---|---|
| 1. People | v32 | Skills for everyone; dossier people; family households and icon legend; Who We Know and contact cards; personal storylines; stacking popups | ✅ built (Session 13) |
| 2. Social life | v33 | Activities in 6 price levels (boxed folds with counts; solo / random people / chosen guests; parties hosted by Luis, open parties bring random guests); rewards by level (Legal or Underworld name, or other rewards); convincing neutral friends; the monthly dinner as a popup with rumours and small talk (expansion, contacts, Italy, the Italian cartels) and a to-do list of dinner items; the Sunday church card (no pause) | ✅ built (Session 14) |
| 3. The powers | v34 | Who's Who organisation profiles (compact sets → ladder on click); city chips with allies and enemies; La Eme renta; rank ladders for gangs, cartels, biker clubs and officials (city police and sheriff per city, judges and prosecutors per state, FBI / DEA / ATF / CIA across the USA, politics from city council to governor) on the payroll system's cost / heat / influence; replacement from below or another state; framing and blackmail; org popups that stack | ✅ built (Session 15) |
| 4. Business | v35 | Operations buildings catalogue (types, folds, popup with full info and BUY, then setup); Holdings with the Head of Board (renamed from CEO), the Construction holding, the Virelli Administrative Trust holding the HQs; branch heads; the signed trust document (parchment icon); the monthly board feast a week before the family dinner (profits per holding and branch); HQ / farm leader, crew and security; farms linked to warehouses | ✅ built (Session 16) |
| 5. Money and trade | v36 | Deals (monthly orders auto-renew, unaccepted offers 3 months, 30 listed high → low, haggle); Distribution (USA → state → city → district, TBA) and Drug Prices; the monthly ledger popup (La Cattedrale / Holdings / Luis), pies, transfers, offshore dirty money → laundered into a holdings account; month-end report | ✅ built (Session 17) |

## Next (owner's list — build in this order, ask before anything big)

**Version plan [DECIDED, Session 4]:** v13 lieutenants, monthly briefing, map corner, Empire health ✅ · v14 cash vans, crackdown, street prices, money chart ✅ · v15 heists, investigation, suggested targets ✅ · v16 rival AI, framing, the wire, war overlay ✅ · v17 cases, people, bodies, media ✅ · v18 fall guys and prisons ✅ · v19 personal quests, building upgrades, home ladder, badges ✅ · v20 stock market, temptations, achievements, epilogue, tab tweaks, capos and the council, balance from 3 × 20-year backtests ✅ · v21 the world first (world → continent → USA → state → LA with locks), bodies on the world map, 164 more news texts ✅ · v22 members and recruit pool, family tree with roles, Holdings and Estate, two master plans, arrangements, biker contracts, Queen's Night codex ✅ · v23 family deaths, reputation on a 1,000 scale, one drill-down for every country with provinces, back / forward, favourites, first-contact talks, the Logistics world map, the ten visual ideas ✅ · v24 map fixes, profiles for every name, street crews (corners, levels, lieutenants, commanders, best earner, scouting and raid crews, seats), Luis's house as the first trap house, the Plug (small deals, cartel access, contacts, escalation, drop points, word on the street, the scale, debt clock, collector, ransom note), loans ✅ A10 stock market, A11 temptations, A12 achievements, A13 epilogue, Fleet diagram, Dossier bars, Codex links.

**A. Fun and automatic (from the genre research: Cartel Tycoon, Empire of Sin, Torn, Schedule I, Stellaris / Crusader Kings)**
1. ✅ v13 **Lieutenants automate** (as Laundering / Street / Crews / Scouting). A made man on a system with standing orders: keep lines stocked, re-buy when a building falls, wash all dirty cash over $X, scout new districts weekly. He works alone and reports in the Log. (Schedule I: employees run the work.)
2. ✅ v13 **Monthly briefing** (owner: monthly, not daily — pop-up + alert tile). Every month one card with 3–5 items: what needs you, what earned most, the biggest threat — each with a button. (Stellaris / CK: "what needs my attention".)
3. ✅ v14 **Cash moves physically.** Dirty cash travels by car from trap houses to fronts; a cash van can be robbed. A city-wide **crackdown meter** driven by citizens' anger. (Cartel Tycoon.)
4. ✅ v14 **Prices that move.** A street price chart per drug and city, reacting to your sales, rival busts and shipments — sell when prices peak.
5. ✅ v15 **Heists / organized crimes.** Multi-week jobs (armoured truck, port container, casino vault) with roles to fill (driver, hacker, muscle, inside man) and a planning board with photos and red strings. (Torn.)
6. ✅ v15 **The investigation ladder.** Detective → task force → grand jury → RICO; you see which evidence they hold and can bribe, scare or plant evidence at each step.
7. ✅ v16 **Rival AI that plays too.** Gangs expand, open lines, make alliances and war with each other; a news ticker reports it.
8. ✅ v19 **Personal quests and upgrade paths.** A short personal quest for every made man; every building gets its own upgrade path so no two feel the same. Missions keep auto-resolving. (Empire of Sin.)
9. ✅ v19 **Luis's home ladder.** Florence house → apartment → villa in the hills, with perks and family events. (Torn homes.)
10. ✅ v20 **A stock market** where the projects' companies trade. (Torn.)
11. ✅ v20 **Weekly temptations.** One timed offer a week that is too good to be true: a cheap tonne of cocaine, a judge for sale.
12. ✅ v20 **Achievements and a hall of fame.** "First $1M", "No arrests for a year", "A district with zero heat".
13. ✅ v20 **Endgame.** "Sovereign World Order" unlocks a short victory epilogue story.

**B. Make each tab easier to read**
- ✅ v13 Map: a mini-overview corner ("3 alerts · 1 threat · 2 builds ready").
- ✅ v13 Operations: one "Empire health" card on top — net a month, the bottleneck, buildings that lose money.
- ✅ v15 Missions: a "Suggested targets" list ranked by loot ÷ risk.
- ✅ v20 Logistics: a mini distribution diagram on Fleet showing where each vehicle is used.
- ✅ v19 Family & Crew: portraits or initials badges for each person, loyalty as a coloured ring.
- ✅ v16 Underworld: a war-map overlay showing who fights whom.
- ✅ v14 Finances: one "where did my money go this month" bar chart.
- ✅ v20 Dossier: a story progress bar per chapter.
- ✅ v20 Codex: every ⓘ in the game links to its Codex entry.
