# GOLDEN GLOBE — THE GOLDEN RULES

The short list of what matters most. If anything in another file disagrees with this one, ask the owner.
Read it together with `CLAUDE.md` (how the file is built), `HANDOVER.md` (files, the after-each-request checklist, where we are) and `docs/DESIGN.md` (the full design). Version notes live in `docs/SESSION_NOTES.md`, dated decisions in `docs/DECISIONS.md`.

---

## 1. The game in one breath

You are **Luis Virelli**. You start with **nothing but the two family pizzerias in South Los Angeles**. Step by step, through goals, missions and story, you grow:

1. **Bone 17**: the street arm. It wins corners, then districts, then the whole of LA.
2. **La Cattedrale**: the cartel that Bone 17 answers to. It wins California, then the USA, then the world.
3. **Virelli Cultural Holdings**: the legal face that washes the money.

Bone 17 and La Cattedrale are two separate organisations. The end goal is to compete with Sinaloa and the 'Ndrangheta for the world crown. The look and feel is **The Godfather**: a vintage night map, a dark mafia mood, gold and blood red.

## 2. Hard rules (never break these)

1. **Start from zero.** At the start you own only the two pizzerias. Everything in the source files is a catalogue or a pool of options, not property.
   - *(2026-12-01, Session 6)* Luis's small rented house on Florence Ave is the first trap house (rented, not bought).
   - *(2026-12-06, Session 26)* Nonna's Cuts, the family butcher, is family property from day one, like the two pizzerias (it came with the owner's ChatGPT update). It is family business: no crime there, no profit to Luis at the start.
2. **Everything can be built on the map**, wherever the region suits it and has a free slot. The map drills down: World → continent / US state → city → district / region.
   - *(2026-12-01)* The game always opens on the world map: World → continent (countries) → United States (states) → state (cities) → Los Angeles (districts). What has no contacts yet stays locked.
   - *(2026-12-01, Session 6)* Every country drills down the same way: world → continent → country (provinces / states) → province or state (places, hub cities) → city. A locked country shows one lock in its middle; circles only where you have presence, an open hub or an active deal. A locked hub opens by sending a high-ranking man to meet the clans (first contact).
3. **Time**
   - Play and ×1/×2/×4/×8 sit to the left of the date and time, top right. Normal speed (×1) is 4 seconds a day.
   - *(2026-12-03, Session 19, owner — from v47)* The date, ◄◄ ×1 ×2 ×4 ×8, options and full screen move to the bottom right of the new main screen (rule 12).
   - **Story pop-ups pause** the game. Reports (raids, earnings) go to the Log and the alert tiles, and do not pause.
4. **Missions are sent, not played.** Pick a team and a leader, watch the risk meter, and the team travels on the map. The mission resolves on its own and a report arrives. Missions breed new missions and story.
5. **Power is linked.** Gangs answer to patrons (La Eme, CJNG, Triads, Bratva…). Hitting a gang lowers its ⚡ and its patron's.
6. **Family Firewall**
   - No open crime talk in front of family who are not in the business.
   - **Minors are family background only, never part of crime.** Source text that puts children in crime is filtered out (`tools/extract_lore.py`).
   - *(2026-12-01)* Children of targets (witnesses, investigators) may be named only as an implied threat in text. They never appear and no action can target them.
   - **No explicit sexual content** in game text. Romance and parties are implied, never shown.
   - *(2026-12-01, Session 6)* Adults in the family can be brought in by choice. Legal roles (holding owner on paper, estate manager, company boss — Nonna too) cost no family trust. The crew or a Bone 17 rank splits the family and Nonna reacts. Minors become adults at 18.
7. **The maps are our own.**
   - The owner's painting `images/maps/los_angeles.webp` *is* the LA map, with district borders measured on it.
   - World and USA maps are our own SVG.
   - Never trace the reference picture. Never use the real city seal.
8. **Only Bone 17 and La Cattedrale are drawn on the map** (dots, lines, buildings). Rivals are reached through the district panel: control % → gang → hierarchy and locations (`????` until scouted) → actions.
9. **Everything fits the screen — nothing overlaps.** *(2026-12-03, Session 19, owner: "very important golden rule")* The main screen layout always stays; every page, panel and popup fits inside the monitor (2560×1440) with nothing hidden behind something else and nothing scrolling sideways. *(2026-12-06, Session 29, owner: "NO MORE SCROLLING FOR INFO. Put every tab on one page to view.")* **No scrolling for information, anywhere: every tab and sub-tab shows on one view.** A page that would be taller turns its blocks into tabs, draws a diagram smaller, or turns the pages of a long list with ◀ ▶ (the mouse wheel flips them) — it never scrolls, up-down or sideways. Anything new must fit one view by itself and must not add more text to a page: the player should see what to do without reading. *(2026-12-06, Session 32, owner: "Please stop using like 1/2 page or 1/3 … find a way to place it on one page"; supersedes "turns the pages of a long list with ◀ ▶")* **No page numbers either.** Nothing is ever on "page 2". A long list shows on one view: all its rows when they fit (drawn a little smaller if that is enough); otherwise its names stand as a grid of small boxes with the open rows under them, and a click on a box shows that item. A button that belongs to a block sits under that block, never on a next page. A tree is fitted to its box in width and height: **no inner scrollbar, ever.** *(Built in v78 — `pages71` / `box78`, `zFit53`; a new list needs nothing.)*
   - *(2026-12-06, Session 32, owner)* **Nothing floats over a button.** A card that sits on the frame (the Path card, Sunday Mass, a stuck hover card) never covers something clickable: it moves aside, folds to a seal with ✕, or lets the click through.
10. **Popups layer, never replace.** *(2026-12-03, Session 19, owner's sketch `docs/reference/popup_rules_sketch_2026-12-03.jpg`)* A popup never removes the page or popup behind it: it lays over it, and its ✕ closes only that one. A hover card that stays open for 3 seconds sticks, so the mouse can move into it; ✕ closes it. *(2026-12-06, Session 31, owner: "the hover and pop-up stay rule — a 3 second hover makes the pop-up stay" — confirmed; every new hover card must follow it.)*
11. **Colours: dark espresso, bordeaux, antique gold.** *(2026-12-06, Session 29, owner: the title below is the old one — the dated line at the end of this rule is the one that counts)* ~~Colours: beige, bordeaux, olive.~~ *(2026-12-03, Session 19, owner)* The whole interface uses beige / parchment, bordeaux and olive (with gold for frames and ink-dark text); no bright colours anywhere. The house style is **Old-World Heraldic** (the Godfather poster: cream parchment, ribbons, gold frames, engraved serif), each tab with its own touch — Finances gold and banknote-engraved, Operations business-like, Logistics manifests and route maps, and so on. Traits are small round SVG icons: red = bad, green = good, green with gold = maxed (level III). *(2026-12-03, Session 19, owner)* Every trait has a three-sentence hover text: what it does to the skills, which boost it eases or rules out, and how it sits with other people (traits that clash give − opinion, traits that go well together give + opinion) — and all of it works in the mechanics, not only in the text. *(2026-12-06, Session 22, owner — supersedes the parchment above)* The interface now uses the **Underworld look in every tab**: dark espresso and bordeaux surfaces, antique gold for frames and buttons, warm ivory text, serif type. Still no bright colours. Summary boxes are always the wide cards of The Flow.
12. **The main screen (Crusader Kings layout, mob style).** *(2026-12-03, Session 19, owner's sketch `docs/reference/main_screen_sketch_2026-12-03.jpg`)* Top left: the La Cattedrale crest with the smaller Bone 17 crest (both clickable); along the top the important alerts (they stay until handled) and a ＋ for all other alerts; a game-info bar (dirty, clean, legal name, underworld name, people). Right edge: a vertical bar with every tab as an icon — it always stays on the right and is see-through (translucent, the map shows through it), like the bottom-right bars; a tab opens its page inside this layout. The map opens inside the page; then the map panel (`docs/reference/map_panel_to_left_2026-12-03.png`) moves to the left as a clickable oval at the top that drops open. Bottom right: the date, ◄◄ ×1 ×2 ×4 ×8, options and full screen, see-through like the icon bar. The second map window stays as an option (two monitors).
13. **The map window is the same map.** *(2026-12-06, Session 30, owner: "when I open the map in another window it is the same as the normal map in layout and changes — every change, this should be a golden rule")* The second map window always has the same frame, the same pieces and the same behaviour as the map on the main screen: crests, Needs you, the Path card, the info bar, the rail with its hover menus, the dock, the search, the panel under the oval. Every change to the map or its frame is made for both windows in the same version, and that version's test compares the two. The only difference: a page chosen in the map window opens on the main screen.
14. **Every tree folds.** *(2026-12-06, Session 30, owner)* Any tree (family trees, the Organigram, a person's own tree) has a − between its ladders that folds the branch from that point and a ＋ (with the count inside) that opens it again.
15. **Every person has a background.** *(2026-12-06, Session 31, owner)* Whenever people are made (hand-written or generated), each one has a background of exactly six sentences. It sits behind a small click on the person page (📜 BACKGROUND under the picture) and opens as a popup that lays over the page (rule 10).
16. **Names in a text are links.** *(2026-12-06, Session 31, owner)* When a person, an organisation, a connection, a district, a city or a region is named in a background or any other written text, the name is a clickable link: a person opens the person page, an organisation its file, a place the map.
17. **Scars are earned.** *(2026-12-06, Session 31, owner: "our normal family does not have scars")* A drawn portrait shows a scar only for the ruthless, people who did time, gang members, bikers and some cartel men. Ordinary family, officials, priests and children never have one.
18. **Every new place is opened from the checklist.** *(2026-12-07, Session 41, owner: "when we generate a new piece we miss many things … make a list per thing, so we have the same way of working always")* When the owner says "open <continent / country / state / city>", the work follows `docs/GENERATION.md` for that level, top to bottom. Each level does everything the level above does, one step deeper: continent → syndicates, names, routes, farms, holiday places; country / state → build places, conquest rows, gangs, officials, story; city → districts with leaders, outlines, streets, officials, jobs, projects, estates, the map level in both windows. Nothing is added in the middle of a list (payroll ids still depend on position): **append only**. The report ends with the lively check for that level (someone to meet, something to buy, somewhere to go, a job on the board).
   - *(2026-12-07, Session 42, owner: "put the template in golden rules")* **The opening template.** Every opening starts by filling this in, and for a city by asking the owner first: **a city with districts or without districts?** Since v90 new officials have stable ids (`seats90`), so a new place never moves a seat; the old lists `HUBS` and `DISTRICTS` stay frozen all the same.

     ```
     OPEN: <name> · level <continent | country | state | city> · parent <…>
     KIND (a city — ask the owner first): district city (painted, with districts) | open city (one unit, no districts)
     PLACE row: id · name · lon/lat · tags · wealth · population · kind   (append only: a new REGIONS / OC90 row, never in the middle of HUBS or DISTRICTS)
     Generated (seeded): cities · officials (seats90: ids p90_<scope>_<role>_<i>) · gangs + cartel · locals (6 sentences each) · streets · prices · dish · saint
     Hand-written: syndicate / gang names and bosses · 3 lines of lore · the opening event
     Connected: conquest row (CQ29) · build place · routes / ports / airstrips · farms · holiday places · projects · estates
     Checked by place.js: 0 gaps
     Lively check: someone to meet · something to buy · somewhere to go · a job on the board · a headline
     ```

   - *(2026-12-07, Session 42, owner: "after every new chat let the chat start with a reminder")* **Every new chat starts with the reminder:** "Shall we open a new place? We use the opening template (golden rule 18). For a city: with districts or without districts?"

## 3. How the owner likes the file

- **Player pictures** (projects, later buildings and people) are kept in the browser's picture store (IndexedDB), never in the save, so the 5 MB browser limit never blocks a save. Save now confirms them; Export save carries them in the file; Import save restores them.
- **One HTML file**, `GOLDEN_GLOBE.html`, which works offline from `file://`. The map paintings live in `images/` next to it and ship in the zip (`tools/pack.py` → `dist/GoldenGlobe.zip`). **Always send the zip after a change.**
- **Two 2560×1440 monitors.**
  - One window is the management screen; the other is the map (⧉ Map window, or `#map` in the URL), full screen (⛶).
  - The two windows are linked live. No phone layout is needed.
- **Every page follows the Bribes & Law pattern** (decided 2026-12-01):
  - filters and chips at the top; summary cards with totals; columns by category; highest rank or best value first;
    - *(2026-12-06, Session 32, owner: "too many boxes with info — make them a simpler clickable drop-down box or filter, and do that everywhere"; supersedes the rows of summary cards and chips)* **One toolbar line.** A page never opens with rows of boxes. Under its tabs it has one line: 📊 NUMBERS (the totals in a drop-down panel, each with its hover card and click), the filters as drop-downs, the search box. Chips stay only where several can be lit at once. *(Built in v77 — `tool77` does it for every page; a new page needs nothing.)*
  - long tables have sticky headers, click-to-sort columns and a filter box;
  - reference tables fold away (▸ details) or move to the Codex.
- **Rewards are collected, and seen from the map** *(2026-12-06, Session 32, owner; built in v78)*. Whatever is completed — a Path step, a master-plan step or line, a sealed chapter, a goal — waits with a green 🎁 REWARD button and shows as a number on the small **🎯 MISSIONS** tab of the main screen, left of the gold Path card (which sits directly left of DIRTY). A row of anything to do ends the same way: what it pays, then **GO** (to the right tab), **🎁 REWARD** or **✔ Completed** in green. The green ＋ on top always carries a number.
- **Nothing rebuilds a page under the mouse** *(2026-12-06, Session 32, owner: "many buttons don't work … I can really feel the lag"; fixed in v79)*. A page is drawn and fitted when something changed — a click, a new day — never on a timer. A redraw that runs while the player points at a box loses his click. `tools/tests/v79.js` counts the fits of an idle page (0) and clicks at a human's speed on three pages (all must arrive).
- **Missions page by page, the Circle on the rail** *(2026-12-06, Session 32, owner; built in v79)*. The rail: Map · Missions · The Circle · Operations · Logistics · Family & Crew · Underworld · Finances · Codex · Menu. Missions: The Path · Chapters · Conquest · Master Plans · Goals · Hall of Fame · The Ledger · Jobs. A page the player can only read is not a tab: it is a popup behind a button (Intel, Reports). No hover menu on the Map icon.
- **Heat is fires, a contractor is paid a cut, a risk follows the payroll** *(2026-12-06, Session 33, owner; built in v80)*. Heat is always shown as 1–5 🔥 with the sum on hover, and comes from what a thing costs and how it looks. Somebody who carries for us asks a % of the cargo's worth, never a flat fee. A chance to lose cargo on a road is shown per road and falls by itself with the people on our payroll in the states it crosses. Info pages that are only read (planner, lists, corridors) are boxes that open a popup, not tabs.
- **A main tab opens on its first sub-tab** *(2026-12-06, Session 34, owner: "whenever I go from a main tab to another main tab and return, or open the file anew, it should always open on the first sub-tab"; built in v81)*. Nothing remembers where you stood inside a tab; links and the hover menu still open their own page. This supersedes the remembered sub-tab and section of v26 / v65.
- **A place is drawn as the place, people as people** *(2026-12-06, Session 34, owner; built in v81)*. The dinner is a table with the family around it, Mass is the church from above with benches and candles, pairs are two portraits with a line between them, crews are rows by type, people stand under their rank, the calendar is a calendar. Prefer the picture of the thing to a table about it — still on one view, left to right, no scrolling.
- **What you keep doing is rewarded over time** *(2026-12-06, Session 34, owner, on the church: "give me things that get rewarded over time"; first built as the collection plate in v81)*. A standing choice (what you give every Sunday) pays a little each time and marks the long run with thanks that come once — by the total and by the unbroken row. Breaking the row costs the row, nothing else. [PROPOSED numbers are explained in its ⓘ.]
- **Lists of the same kind share one layout; kinds differ by look, not by layout** *(2026-12-06, Session 35, owner: "they should all use the layout I asked here … same pop up but for each type distinctively different"; built in v82)*. The three rankings are one card layout; the organisation file is one file with a look per kind. A new list of organisations or people uses the ranking card or the People card before a new layout is invented.
- **A deal has an end date and comes back to a table** *(2026-12-06, Session 35, owner; built in v82)*. Nothing runs for ever by itself: a deal ends on a fixed date, the other side comes back with an ask, and the player bargains with bars. Trust is built from small to large (a 1 kg taste first; a cartel one rung at a time).
- **A long bar under a list is a chip in the title row** *(2026-12-06, Session 35, owner: "that should be a right corner small info tab")*. Secondary lists ("still out there", "the ten searches", "recent nights") never take a row of the page: a small chip at the right of the title opens them in a popup.
- **Flair behind an ⓘ at the right of a small box** *(2026-12-07, Session 36, owner: "in the vacations and activities everything will need a flair description but place it as an info icon in the right side of their small box")*. A small box (a night out, a vacation pick, a research) keeps its face short; its flavour text sits behind a round ⓘ at its right edge, and a click on the box does the action. Built for Activities and Research in v83; Vacations follow in v84.
- **Purity is a choice in the lab, and it sells** *(2026-12-07, Session 36, owner)*. A production lab picks its purity; the purer, the fewer kilos, and only a good scientist reaches the top. What we sell carries its purity: buyers pay more, want more and warm to us. Research unlocks products and trains people; it never raises purity.
- **Tutorial ⓘ, not small print.** Every page has one ⓘ next to its title: what the page is, how to use it, one tip. Other ⓘ explain a number or a lock. Never leave a paragraph of grey small print on a page.
- **The map and the management screens are one system.**
  - Everything you own has 📍 (show on map) on the management screens, and the map's district panel and location files have buttons back to the management screens (Operations, Crews, Fleet, Distribution, Payroll).
  - New actions started from the map window go through a command (`CMDS`), so they work in both windows.
- **Things take time and people.** Buildings have a build timer; vehicles need drivers, truckers, captains or pilots; buildings run better with your own crew. Travel time is calculated from distance and speed.
- **Numbers that are not in the files are marked [PROPOSED]** in the docs and explained in an ⓘ in the game, so the owner can change them.
- **Compact, boxed drill-down** *(2026-12-01)*. Screens are small boxes you click through, not long pages. Example: Operations › Holdings → click a CEO → a box with his holdings plus the holdings you can add → click a holding → its full info, also in a compact box. Everything is one or two clicks away.
- **Plan long-term, wide and concrete** *(2026-12-01)*. When the owner names a system ("let's make farms"), think it out on a world scale: about 20 candidate locations, which cartels have ties there, and the ways to get each one (contacts, partners, bribes, force), so it becomes a long build plan, not one feature.
- **Gamey, dynamic and mafia-like.**
  - ⓘ info icons instead of small print.
  - Big green/red BUY buttons, with fits / does-not-fit hints.
  - Stamps ("ACQUIRED", "ON THE PAYROLL"), moving lines and money floats.
- **Colour code**
  - On the map: yellow = farms, gold = labs, blue = transport, red = other buildings.
  - Each building type and specialisation has its own icon.
- **Alerts are Stellaris-style square tiles** along the top.
  - Left click opens one; right click removes it.
  - Important tiles stay and are red.
- **Map interaction on every level.** Hover lights the border, click opens the info panel, and a locked area shows a LOCKED pop-up.
- **Story pop-ups**
  - Every pop-up has poster art and four choices: 🟩 A safe, 🟩 B smart, 🟧 C dangerous, 🟥 D extreme.
  - Choices have consequences that the game remembers (Story Paths).
- **Old saves always keep working.** The owner plays one long save while the game grows; every new feature upgrades old saves by itself.
- **How the file grows.** Each version is its own `<script>` block (v9, v10, v11 …) placed before the data block at the end. It wraps the earlier functions (`const _x=fn; fn=function(){…_x()…}`) instead of rewriting them, and adds its CSS to the `<style>` block. New state fields get a default in `newState` and in `upgrade`.
- **Navigation like a browser** *(2026-12-01, Session 6)*: ◀ ▶ back and forward top right; a ☆ on every map (top right) puts it in Favourites (the world panel and brass pins along the map edge).
- **The map's right panel** *(Session 6)*: no "Status" rows; Legal and Underworld reputation bars under each other; "Who rules here" with two bars per name (power and money); lists (countries, provinces, cities, rulers) fold open and are closed by default; a state shows reputation, population, then every drug with the market and your share (x / y).
- **The mafia look moves** *(Session 6)*: brass metallic headers with a slow shine, pulsing heat rings on hubs, moving routes that glow red when risky, gold ink spreading where you are (red where the syndicates are), wax seals when something opens, telegraph talks with a burning candle, chip bars, hover cards with a polaroid and one action, a monthly day and night (the last quarter of each month is night). Only transform and opacity animate; reduced motion is respected.
- **Slow, earned reputation** *(Session 6)*: Legal and Underworld from −1,000 to +1,000; it takes many years of small and large deals, takeovers, kills, alliances and expansions to become a major power.
- **A living family** *(Session 6)*: people age, are born, marry, arrive from Italy and die (old age, in action, or targeted by rivals — adults only).
- **Start small, earn it** *(Session 6)*: deals start at 1–10 kg; cartels only through the gangs that buy from them or through contacts you send people to meet; missing a payment hurts, then takes, then kills one of your people.
- **Every name is clickable** *(Session 6)* and opens a profile: picture, loyalty, background, skills, titles and the actions that fit (gift, appoint, bribe, meet, scout, abduct, kill attempt).
- **No global clutter** *(Session 6)*: only what concerns you pops up; other people's business goes to the log and the wire.
- **Tooltips and hover cards open to the top right of the cursor** *(Session 6)* — the owner uses a custom cursor.
- **Fold-out lists are closed by default** *(Session 6)*.
- **Few sub-tabs, brass tiles** *(2026-12-02, Session 8)*: a tab has at most about five sub-tabs; a sub-tab holds several sections opened by a row of brass tiles with a live number (red and pulsing when it needs you), and the sub-tab buttons carry a red badge with the count. Never add a sub-tab when a section in an existing one will do.
- **Trees only where they are trees** *(Session 8)*: La Cattedrale's hierarchy and the family are portrait trees on old paper (the player's pictures in the frames); nothing else is drawn as a tree.
- **Every background is 8 sentences** *(Session 7)*: hand-written for the people in the files, pre-made for the recruit supply, built from details for everyone else.
- **People come from our connections** *(Session 7–8)*: a large pre-made recruit supply (716 people, each with a connection and a background) feeds the pool every month; the game reminds the owner when fewer than 40 are left so he can ask for a new batch. Mexican undocumented workers are always there in the early game. Gangs and cartels can send men for a price, on the 1st.
- **Who we know comes first** *(Session 7)*: the gangs and crews behind our contacts (Adri's Italians, the Dominicans, F13, White Fence, 18th Street) start warm and supply us first; strangers start cold; once we have a name and our own product they buy from us.
- **Deals keep their word** *(Session 7)*: the cost is shown up front and the cash is needed; product is fronted and a single deal is paid by the end of next month; a late debt grows and the ladder (warned, shamed, hurt, taken, killed) keeps coming until it is paid — only our own people in the business, never family outside it, never children. Every deal can be cancelled; every failed drop says why.
- **Crews need product and the right people** *(Session 7)*: pick only the leader, the seats fill from the pool (best fit, highest loyalty first); no product, no crew; corner crews sell from the stash every week, best earners first, leftovers to the weakest crew of that product unless there is more than two weeks' worth. Buildings list the best fit first.
- **The street feels watched, not bombed** *(Session 8)*: the projects rest around 60 heat, the rest well below; police cars drive districts at 60+ heat — no helicopters.
- **Missions grow with the empire** *(2026-12-02, Session 9)*: small robberies for a small crew, bigger ones as the Underworld name climbs (ten tiers, 100+ jobs); goal ladders for every kind of holding, lab, warehouse, farm, product, crew, scout and raid crew, with numbers that are reachable and keep going up. Heists unlock by the Underworld name, not by the Respect trait (supersedes the respect lock).
- **Rewards fit the mission** *(2026-12-02, Session 9)*: fronts bring legal name and political or law contacts; street work brings street name, product, hostages and the killing of a rival's ranking men from the gang it concerns; labs and farms bring product and scientists — and money, cars, intel and recruits where they fit.
- **The map filters follow you down** *(2026-12-02, Session 10)*: the same seven filter boxes on every map level; above the city things are bundled in seals you click into, in the city every item stands on its own and the best earners stand out; hover anything for its basic card. Nothing on the map without a filter to hide it.
- **The top bar is money and name** *(2026-12-02, Session 10)*: dirty and clean money with last month's result in brackets, and the Legal and Underworld names side by side — no heat, no goal chip.
- **One chain of command, one file, one button** *(2026-12-02, Session 10)*: companies run CEO → store managers → buildings *(2026-12-03, Session 16: the CEO is now the Head of Board, under one of five holdings)*, estates run Padrone → properties; every building has one compact file and one ⬆ upgrade button on its box; every list that can grow ends with the same ＋ box. Where the map has no detail yet, say TBA.
- **Big empires stay fast** *(2026-12-02, Session 11)*: long lists show 150 rows with "show more", long menus fill when opened, the open page follows the game by itself (throttled), and only light shapes move on the painted map. Test with a heavy game (hundreds of buildings, thousands of people) before calling a change done. *(2026-12-07, Session 41, v89)* A heavy look-up (control, power, reputation, conquest, who24) is worked out once per job through the memo `M89` (`memo89` / `scope89`): only read-only jobs open a scope (a page, the top bar, alerts, a daily check), never one that changes the world. A new version must not leave a replaced body behind: `node tools/tests/dup.js` lists them and must say 0.
- **Fast.** The file opens in well under a second; a game day costs about 1 ms; the map runs at 60 fps. Check this after big changes (headless Chromium).
- **Everything fits the screen** *(2026-12-03, Session 18)*: every tab, section and popup fits a 2560-wide monitor with no scrolling left to right; wide tables wrap or fold, they never push the page sideways.
- **Auto-fill every low seat** *(2026-12-03, Session 19)*: every lower-level position (crew seats, baggers, guards, runners, drivers, building crews, workers) has an AUTO-FILL button that fills it from the recruits. Clicking it opens a popup with who is chosen, what each costs and the total, with a green PAY (or red "not enough money"). Leaders are always chosen by hand: lieutenants, set commanders, city crowns, capos, the Underboss and Consigliere, every La Cattedrale seat.
- **A master plan for every city** *(Session 19)*: every new city we enter opens its own master plan in Missions › Master Plans (next to Conquest), tailored to that city by combining focuses (farms and farm expansion; farms + labs; farms + warehouses; labs; street dealing like LA). Every completed step gives rewards (one or more).
- **All recruiting in one place** *(Session 19)*: Family & Crew › Recruiting holds every kind of hire side by side: the recruit pool, lawyers, specialists (hitmen and the rest, v46) and the professionals who dig, blackmail and frame.
- **English only** in the UI, game text, code and docs.
- **Every person has a full profile and skills** *(2026-12-02, Session 13)*: everyone in the file and everyone added later gets a full profile (picture frame, background, loyalty, trust) and the same skill set — charisma, strength, melee, shooting, sneaking, lockpicking, explosives and the other skills that fit the theme. Randoms (immigrants, ordinary people) get plain, ordinary skill values; known people get skills that fit their background.
- **New contacts join the activities** *(Session 13)*: every connection added to the file is also added to the pool the activities draw their random guests, partners and gangs from.
- **Popups stack, nothing is lost** *(Session 13)*: clicking any name (person, gang, cartel, biker club, organisation, official) opens its popup on top of the one already open; closing it shows the previous one again. This holds everywhere in the file.
- **Three accounts, kept apart** *(2026-12-03, Session 13 point 12, built in v36)*: ⛪ La Cattedrale's offshore accounts hold every dirty dollar until it is laundered; laundered money lands in ⚖️ the Holdings' clean account, which pays for everything legal, assets and projects; 👑 Luis's own account stays separate. A large monthly ledger with pies (costs and income) per account, and transfers between them.
- **Every total has a card and a breakdown** *(2026-12-04, Session 21)*: every total on screen (a name, a sum, a count) shows a hover card with the bulk — this month, the biggest parts, the trend, what comes next and the fastest ways there — and a click opens the full breakdown (stacked, sortable). First built for reputation everywhere (v53); every new total follows it.
- **One design language, the Vespara way, in our colours** *(2026-12-06, Session 24, owner: "compactness without extra clutter text and dynamic colouring but in our type of file … simple good info and very nice looking")*. The owner's Vespara file is the reference for layout and look, never for content (`docs/reference/vespara/`, `DESIGN_BRIEF.md`); our finished screens are in `docs/reference/v62/`. Every new screen uses it:
  - **One popup frame:** a small typewriter kicker over a serif title, a ring or number on the right, ✕; a sticky head and foot (gold = go, bordeaux = danger, plain = close); gold corner brackets. Built with `pop62`, through `stack32`.
  - **Typewriter labels, big numbers:** labels in small UPPERCASE typewriter, numbers big in one state colour. Exception: the top money bar stays serif.
  - **One set of state colours:** HOT red, WATCHED amber, QUIET olive, CALM green, gold for ours, dim for the rest. Chips are outline pills in one colour.
  - **Cards for things, tables for numbers:** people, gangs, places and buildings are cards that open their file; months and money run in columns.
  - **The opinion bar** runs HOSTILE · COOL · NEUTRAL · WARM · FRIENDLY and fills up to its marker. **Ties** say how they are known: PUBLIC · RUMOURED · SECRET.
  - **Show little, click for more:** at most two lines of description; the rest behind ⓘ or a click; quiet things fold away.
  - **Movement:** a sheen and a 2 px lift on hover; transform and opacity only, off with reduced motion.
- **A calm screen** *(2026-12-06, Session 24, owner)*:
  - at most three "Needs you" cards on the main screen (the rest behind ＋);
  - one monthly briefing on the 1st (three numbers, three things that need you with GO, one rival line);
  - one meaningful choice a month with its price shown.

  Everything else goes to the Log. When everything blinks, nothing stands out. *(Built in v64 and v68.)*
- **Every empty page shows the next step** *(Session 24)*: what to do, what it costs and what it unlocks, with GO. The Path always says what to do next.
- **Small rewards you can feel** *(Session 24)*: money that counts up, a stamp when something closes (PAID, YES, NO, ACQUIRED), a gold flash when a Path step is done. Short, and off with reduced motion.
- **Budget and risk at a glance** *(Session 24, built in v62)*: The Budget shows income, costs or profit for 1 month · 6 months · 1 year · 5 years · 10 years · all time, split per pillar and clickable down to the branch or the crew. Risk & Heat shows every place as HOT · WATCHED · QUIET · CALM, with what draws the law and what keeps it off, and the officials there.
- **One version per session** *(Session 24)*: the road ahead is in `HANDOVER.md` (v63 Clean-up → v70 balance and the first hour). Each session builds one version, tests it, writes the docs and the zip, then commits and pushes. *(2026-12-06, Session 24, owner — supersedes this)* **Five chats for v63–v70:** the small versions go two to a chat (v63 + v64, v67 + v68, v69 + v70), and v65 and v66 get a chat of their own. Each version stays its own block with its own test, docs and commit, and the first version of a chat is pushed before the second starts. If the chat is past about 70% of its context before the second version, stop and leave it for the next chat.

## 4. How we work together

- **Read this file before every request** *(owner, Session 6)* — first, every time.
- **Confirm before committing.** Say what was understood and changed. Commit and push only when asked, and only to the session's work branch. `main` needs the owner's explicit OK.
  - *(2026-12-03, Session 19, supersedes the line above for the work branch)* **Commit and push when a version is finished** (tested, docs and zip done), to the session's work branch, without asking again. Merging into `main` still needs the owner's explicit OK.
- **Ideas in the owner's style** *(Session 7)*: when asked for ideas, give ten — simple, compact, boxed, dynamic and gamey (pulsing, metal, things that move) — plus at least one long-term plan on a world scale; then wait for the owner's go.
- **The build round** *(Session 7)*: after the work, test in headless Chromium at 2560×1440 (every tab and section, the map window, a month run, an old save), update the docs, send the zip and screenshots, and commit, push and merge only when the owner says so. *(2026-12-03, Session 19: commit and push to the work branch when the version is finished; merge only with the owner's OK.)*
- **Give a recommendation, not a list of options.** Ask before anything big or hard to undo.
- **Keep it cheap**
  - one chat per task;
  - read only what the task needs (grep first);
  - test what changed, in headless Chromium (page errors and screenshots);
  - give short reports.
  - If a tool fails twice, stop and say so.
- **The owner writes fast, with typos.** Read for intent ("hoover" = hover, "Chat GTP" = ChatGPT).
- **The source files are the truth for data.** The 7 folders of Word files hold prices, tiers, gangs, syndicates, buildings and people. `STORY/` is tone, not text to copy: in-game text is written fresh.
- **After every request, follow the checklist in `HANDOVER.md`:** a `## Session N` note in `docs/SESSION_NOTES.md`, dated decisions in `docs/DECISIONS.md`, the zip, the push. Keep `HANDOVER.md` and `CLAUDE.md` short (the owner's Vespara style). Never silently delete a decided rule; supersede it with a dated line. Tags: **[DECIDED]**, **[PROPOSED]**, **[MISSING]**.

## 5. The systems in one line each

| System | The rule |
|---|---|
| Growth ladder | Bone 17 turf T1–T5 → La Cattedrale T1–T5 (13 / 36 / 56 / 86 / 100⚡) → global T6–T15, ending at the Sovereign World Order. Each tier is a set of goals, and every tier-up is a story beat. |
| Story engine | Events with conditions, priority and follow-ups. At most one every 3 days (follow-ups can come sooner). They run on the main window only and pause the game. |
| Story on the map | Events wait as a 🕯️ candle on the map: click it to zoom in and open the event. Rivals' counter-moves pulse red; helicopters circle hot districts *(superseded 2026-12-02: police cars drive every district at 60+ heat; no helicopters)*; front pages follow big events; every new state starts a 10-step city chain. |
| Activities | 102 events in three kinds (gang, cartel, extravagant) and five sizes, from a district to the world. They build ⭐ standing in that place, relations with invited powers, intel, contacts and opportunities. The price rises with repeats and guests. |
| Payroll (bribes) | About 1,100 generated people, filtered World → continent → state → city → district, in 4 columns (political, military, law, working class). Low ranks cool a district; high ranks cool the federal heat; working-class people help cargo and intel. |
| Crews | Recruits come from 10 sources with pros and cons. They work corners, missions and building crews (division, cooking, security, plantation, front, council); crews are dots on the map, and a supply car runs stash → trap → corner. |
| Distribution | Logistics › Distribution shows plantation → lab → transport → warehouse → trap house → corner, filterable. |
| Vehicles | 57 vehicles with price, crew seats, monthly cost, cargo and heat ★; each needs its driver, trucker, captain or pilot; garages come from buildings. Travel time = distance ÷ speed. |
| Building | Every building has a build timer before it works; Operations › Farms/Labs/Warehouses build and link the chain. |
| Trade deals | Monthly buy/sell contracts with syndicates and gangs (Diplomacy). *(2026-12-03, v36: the Deal Book — offers fill by themselves, 30 at most from the highest price down, gone after 3 months, haggling, accepted deals renew every month.)* |
| Projects | Legal projects backed with (dirty) money: 38 types in 6 groups, 5 sizes from $5M / 1 year to $12B / 10 years, unlocked by growth level and Legal reputation. 25% down, monthly calls, clean income and a perk when open. Each brings legal and political contacts; the organiser likes you as you pay. |
| Reputation | ⚖️ Legal and ☠ Underworld reputation, each −100 to +100, with the rows that give the number (★ Reputation tab). They pull against each other. |
| Heat | 🔥 local heat (per district, plus your own) and 🦅 federal heat. Kills, drive-bys and seizures raise it; the payroll lowers it. |
| Money | Dirty and clean cash. Fronts launder up to their revenue (10% fee). Prices follow the US DISTRIBUTION tables; market saturation is reset monthly. |
| Lab purity | *(v83)* A production lab picks 25 / 50 / 75 / 100%: fewer kilos the purer, the top rows need a ★2 / ★3 / ★4 cook; purer stock sells for more, in bigger deals, and warms the buyer. |
| Randomness | Seeded (`frac(seed…)`, `rng(seed)`), so loot, events, people and regions can be reproduced. Never bare `Math.random()`. |
