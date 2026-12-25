# The jobs: prices, difficulty, links (asked 2026-12-23, Session 117 — ✅ BUILT WHOLE: v242, v243, v244; what follows is the plan as it was agreed)

**His words:** "look at picture 1 jobs but also heists because i think the numbers are way to low, like i undrsatnd a corner shop current payouts and these seem good but as soon as we implement drug and trap houses and evidence rooms and anything drug related then the price of those drug seem off like how can a trap house bring in 70k if cocaine is allready approx 35-50k per kg?? the prices really need to go up to make it worth it. And some trap locations should be more easuy tehn others and the more difficult the higher teh reward. Check how this is, check fully how these jobs and heists work and what we can do better, idea's and also prices.... How it is linked with everything and what we miss here"

## Measured in v241 (one game, day 1)
- `price92(prod)` = `PRODUCTS[…].tiers[0][0]`: every kilo in a job counts at the price of the WORST purity (coke $24,000; the four purities are $24,000 / $36,000 / $52,000 / $78,000), whatever the place, the city or the day's price (`pxIdx`).
- Of that the buyer keeps 40 % (`FENCE92.d`) and the crew 25 %: a kilo of coke brings $10,800. The same kilo through our own corner crew brings $49,500 (`CREW_LINES`: 3 kg a month = $148,500). `TO THE STASH` exists, asks nothing for the crew and forgets the purity.
- What is left with a full crew, all scouting and gear (middle target of each kind, worth → we keep → costs → profit): trap house street 49,690 → 30,068 → 15,100 → **14,968** · trap small 145,440 → 84,439 → 62,545 → **21,894** · front small 68,080 → 51,060 → 53,845 → **−2,785** · count house medium 1.19M → 703,642 → 600,850 → **102,792** (36 days) · lab medium 1.55M → 731,241 → 602,850 → **128,391** (36 days) · depot medium 4.36M → 2.03M → 557,780 → 1.47M · motherlode 64.3M → 28.9M → 10.6M → 18.4M · Federal Reserve 248M → 186M → 12.4M → 173M.
- Risk and reward are not linked: correlation −0.08 (street traps), 0.26 (small traps), −0.26 / −0.07 (count houses). The loot comes from the place's level (`.8+.1*lvl`), the risk from the gang's tier and its hold on the district.
- No evidence room exists among the 152 heists; the nearest is `h92_145` (the seizure warehouse in Sydney).
- After a raid the spot is out of work for 14 to 45 days and the gang loses power in the district. We cannot take the house, the market price does not move, the loot is the same on every day of the year (`yr92`).

## Proposed (every number [PROPOSED])
1. **The price of a kilo** = its purity × the city's price of the day. Trap houses sell the two lower purities, count houses the middle ones, labs and depots the two best. The buyer takes 15 % instead of 40 %, the crew 15 % of product (25 % of cash stays). The purity goes with it into the stash.
2. **The kilos** follow the house's own trade: a corner crew sells 3 to 12 kg a month.
3. **Five grades of difficulty**, one to five locks, seen on the card and in the list, that move risk AND reward: × 0.6 / 1 / 1.6 / 2.6 / 4, risk −10 / 0 / +7 / +14 / +22. Out of: who guards it, door and cameras, the gang's hold on the district, how near the police is, how often it was hit.
4. **What a job is worth** (total worth before cuts): front street 20–50k, small 120–300k · trap street 60–350k, small 250k–1.2M · count house small 0.4–1.5M, medium 1.5–6M · boss's house medium 2–7M, large 15–45M · lab medium 3–10M, large 20–70M · depot medium 8–25M, large 50–180M · shops, tills and museums stay.
5. **Evidence rooms** (new, 8 to 12 targets from a precinct locker to a federal vault): product, cash, guns, and the files of our own cases; what the police seized from us lies in a room with a name and can be fetched back.
6. **Links:** the re-up day (the loot fills up and is highest before the money run; scouting tells the day) · the house after the raid: burn it, leave it, or keep it as ours with its corner crew · the city's price rises for some weeks after a large product raid · the robbed gang looks for its kilos (v138) · a kilo of theirs sold on their own corner may be recognised.
7. **The card tells the truth:** worth, what the buyer and the crew take, the costs so far, WHAT WE KEEP.

# His answer, and the second half: what can be raided from us (2026-12-23)

**His words:** "New ideas love them all but also if you look at what our own fronts, labs, warehouses can hold for each size then give me the idea of what can be raided from us? And take better purity here"

**Decided:** all six new ideas (evidence rooms, the re-up day, the house after the raid, the market reacts, they want it back, the honest card). Better purity than proposed: trap houses the 2nd and 3rd purity ($36,000 to $52,000 a kilo of coke), count houses the 3rd ($52,000), labs, depots and evidence rooms the best ($78,000).

## Measured in v241: what ours hold
- Street houses (kg, `HOLD37`, before upgrades): apartment 30, row house 50, duplex 80, whole block 200; safe houses 60 % of it (18 / 30 / 48). Warehouses 500 / 2,000 / 10,000 (`WHCAP`). Labs store 1,500 / 6,000 / 20,000 (`V87B.lab`), cook 72 / 270 / 630 a month (`LABCAP`). Farms 80 / 270 / 630 a harvest. Fronts and headquarters hold no product; dirty cash waits per trap house in `G.cv14.held[id]`.
- What a front washes a month: Pizzerias 65,725 · Cuts 69,540 · Saints 43,360 · Pace 143,160 · Silk 190,500 · Club 273,900 · Hotel 536,025; headquarters 84,510 / 151,380 / 364,225 / 627,750.
- **Today a strike does not look at the house:** `strikeBack` takes $5,000 to $30,000 and a FIFTH OF THE WHOLE LA STASH, also when it hits a pizzeria. A police raid (`raidGo42`) takes all of a street house, but 15 % of the whole stash for a warehouse and 10 % for a lab. A search of an HQ (`res86`) takes a tenth of the stash and 8 % of the dirty cash.

## Proposed (every number [PROPOSED])
1. **They take what lies in that house, and no more than they can carry.** Two men with a car 20 kg, a crew with a van 150 kg, a cartel with trucks 1,000 kg.
2. **At most, of a full house:** apartment 15 kg, row house 25, duplex 40, block 60; safe houses 12 / 20 / 32; warehouses 50 / 200 / 1,000; labs 75 / 300 / 1,000 and 10 to 30 days still; farms a third of a harvest; a front one week of its washing in cash; a headquarters one week and papers on us. Plus all the cash that waits in a trap house.
3. **Who comes for what:** stick-up crews: fronts and corners; gangs: trap and safe houses; motor clubs: warehouses and trucks; cartels: labs, large warehouses, farms.
4. **How they find it:** only what v138 / v139 let them find; one of ours who talks gives the re-up day away.
5. **What we do:** guards and upgrades (already there), split the goods, move them on a warning, a false stash that they take instead, a trap for them.
6. **After it:** who did it (sure, a guess, nobody knows); OUR GOODS stand as a marked target on the raids page with exactly our kilos, for 30 days, until they are sold.
7. **Fair:** nothing in the first 90 days, never the two family pizzerias, one raid a month at most, never more than a quarter of all we hold.

**The order:** v242 the prices, purity, difficulty and the six ideas; v243 what can be raided from us.

# His corrections (2026-12-23, third message; these win over what stands above)

**His words:** "i think anyone can try anything against us as long as we created the grudge and they gathered enogh intell to try it, then of course if we have rats we get notified and we can always but especially then add security (we should be able to add as much security of each class as we want and it will stack up against them together with the building upgrades themself) Meanwhile also moving good or even leaving some as bait. Or send out empty trucks as bait.... never the two family pizzerias This is not plausible, gangs dont care for this, they will hit the pizzaria's but only if they link bone 17 or la cattedrale to the holdings, wich they should not of course unless there is a reason (like someone tehy have seen from bone 17 (commander or luitenant or any position, or la cattedrale who has a position as holding or branch then they can link it) Also i asked you to give the table of what everything holds because it should be exactly the same when we raid somewhere.... and so the gains will go way up and wbe worth the risk, also we can chose to keep the product to sell it ourself (and so appoint it to a trap house) or fence it. it whould be a clickable list that then gives the total profit we have of whats being fenced, also different products and different purities can be combined in a raid, depends on the gang activity. tell me you understand and give me a few idea's to dfinish this off, then we can do this."

**Decided by him:**
- No fixed roles and none of the fair-play limits (90 days, one a month, a quarter): anyone may try anything once there is a grudge AND enough intel.
- A rat of ours warns us; without one there is no warning. Security can be added at any time, any number of each class, and stacks with the building's upgrades (today: 2 or 3 guards a building, `V87.gSlot`; the twelve teams `SEC86` only at an HQ).
- Move the goods, leave some as bait, send empty trucks as bait.
- Fronts, the pizzerias too, are hit only when they are linked to Bone 17 or La Cattedrale: somebody seen with a seat there who also holds a post in the holding or branch.
- **One table for both sides:** a place of theirs holds exactly what the same place of ours holds.
- The haul is a clickable list, a row for each product and purity: FENCE (with the running total) or KEEP for a trap house we choose. One raid can hold several products and purities, by what that gang does.

**Offered to finish it [PROPOSED], waits for his yes:** what lies in a street house by the gang's activity 15 / 35 / 60 % and 90 % on the re-up day, warehouses 10 / 20 / 40 %, a lab one month's cooking, a farm one harvest; our vehicles decide what we carry (car 100 kg, SUV 300, van 800, truck 2,800: `VEH92`); a buyer takes only so many kilos a week; a tracker in a bait truck; stamps on the bags; a hit under a false flag; many guards draw eyes; Luis himself links the pizzerias only once his name is known.

# The three sessions (2026-12-23, fourth message; approved ideas; ✅ built as v242, v243 and v244)

He agreed to the six finishing ideas with the changes below. What stands here wins over everything above.

**His changes to what was proposed**
- "There are no first raids, these gangs have been operating for a long time, its only the power of the gang": how full a place is follows the gang's POWER only. The same for cartels: more power = more and larger warehouses, labs and farms, fuller, with more security and more risk.
- Their farms and labs make other drugs than ours. When they hit a farm AND a lab of ours they can take a SCIENTIST: he cooks for them with the pure goods they took, only the recipe he knows (a rocks lab = rocks), and from then on that cartel can build its own farms and sell its own product. We can fetch him back: a new job type, SCIENTIST RETRIEVAL, like a prison break.
- Fences: a number per city; each has a risk % that he talks; several options (bribe, threaten, more) lower that risk bar.
- Bait: a tracker truck, also cars and vans sent on purpose where other gangs hit loads, to scout them; low-quality product can be laid in as bait instead of fencing it. After building it: TELL HIM HOW IT IS DONE.
- Stamped kilos in a trap house are LOCKED; a click starts the repacking; they come free kilo by kilo, as fast as the bagging crew works; the rest stays in stock.
- False flag: needs ways to find out; leads to sit-downs with the gang whose colours were seen: it admits, denies, says who it thinks it was, or knows.
- Link warning: ONE ⚠ left, behind the name of the building (picture 5) and of the branch (picture 6), until solved. Being a target: ONE red warning with a 30-day countdown, on the branch and, after OPEN, on the front; its file holds the actions. Both flash slowly.

**The screens he drew**
- The organisation's file (picture 2, everywhere): THE TREE and BRANCHES become two upright click boxes side by side under the story box, together as wide as that box; HISTORY a small click box top right, under STREET GANG.
- The enemy file is a part of that faction file: the grudge bar, what they know, and a list of what we did (raid, killing, abduction, corner, stash and so on), each with its number, added up. A higher grudge makes them target us and lowers their respect.
- "Warmest to us" is called RESPECT TOWARDS US everywhere. A gang, cartel or MC always starts low to hostile (measured: the gangs outside the LA list start at 0).
- A connect in a gang, once used in The Plug's Deal Book, opens small deals with it.
- Offers (picture 1): no TERM (always monthly), PLACE becomes DROP-OFF POINT. The Telegrams tab goes; everything stands in Offers as the telegram cards (picture 4): border and stamp in the drug's colour (cocaine white, meth blue, heroin brown ...). Card, top to bottom: the main gang · their person (shot-caller, commander or lieutenant) · our connect · kilos / purity / price · the total · the day it comes back (last day of each month) · drop-off point + city, chosen as now · the calculation. "of course the calculation does not hold how crews actually work and distribute and sell".
- Sit-downs (picture 3): only shot-callers, only those in the deal, now and then others linked to the reason of the sit-down.

**Session 1 = v242, our raids and heists pay.** One table of what a place holds; full by power; better purity; several products and purities; the five difficulties; the honest card; the clickable haul (FENCE with a running total, KEEP for a chosen trap house); fences per city with the risk bar; a buyer's weekly limit and the price that falls; stamps, the lock and the repacking; evidence rooms; the re-up day; the house after the raid. Every raid is written down from here on, so that session 2 can show it.

**Session 2 = v243, the gangs and the table.** Respect towards us and its low start; the grudge ledger in the faction file; the file's new layout; the connect; the Offers cards; the sit-downs.

**Session 3 = v244, they come for us.** Grudge + intel; the link and the ⚠; the red 30-day countdown; security without a limit, stacked with the upgrades; moving goods; every bait and the tracker; what they really take; the scientist and his retrieval; the false flag and its sit-down; they want it back.

**His answers to the three readings (2026-12-23, fifth message; "First start on session 1"):**
1. (session 2) **A deal with a gang, cartel or MC has NO end date** (this supersedes v82's end date for them): it recurs every month until we stop it, or it stops by itself through bad respect towards us, too high a grudge, or a war. The CONTACT can still choose to deal with us behind his boss's back, even at war or with bad respect; that is very bad for him when his boss finds out.
2. (session 2) **The calculation on the card** follows the trap house chosen for that deal: the drop-off point belongs to a trap house, the trap house to the crews that deal from it; take the average of all crews there together.
3. (session 3) **Rats really tell us things**, by rank, low to high: places, people, stacked drugs and cash at a place on a date, and in time who wants to hit us. **We feed them too:** a fake run (cars, vans, trucks) on a date we choose, our rat spills it on purpose; we choose how much cash, which product, how much and which purity rides along; more vans = more of their places scouted. Risk: a driver can be hurt or killed, and that is a REASON: for a sit-down or for a war without other gangs or their allies thinking less of us, because they hit first. How far the right goes depends on our reputation, the respect and how bad it was: one man killed = we may ask for a man or a payment; a trap house hit, a few hundred thousand gone and several dead = the full right to war, though they may still be backed up by others.

**Added to session 1 (sixth message, with a picture of the plan window):** "first car and then by the seats it has how many muscle and other positions required for the job (1 seat for the driver) a plus icon box for another car with driver and this adds more muscle) we can add as many people as we want wich makes the chance of success higher but of course more cars means more difficult escape from cops if they are there on time". So: the board of the plan window is drawn as CARS with their seats; ＋ another car; more people = a better chance; more cars = a harder escape from the cops.

And (seventh message): "more lookouts also give more chance of escape and faster gone so the cops cant get us" — every lookout raises the escape AND lowers the chance that the cops are there in time.

**The board stays (eighth message, with a picture of the plan board as it was):** "i did not ask to remove the middle board type of screen just make each car clickable wit ha pop up of to be filled in spots". So: the target in the middle, the jobs around it, the cards top right, THE PLAN and the bill at the right, all as before; only the crew boxes are cars, a click on a car opens its seats.

**The middle (ninth message):** "everything we do adjsuts the middle numbers of profit". So: the money in the middle card is the PROFIT and moves with every choice.

**SESSION 1 = v242 IS BUILT (2026-12-23).** What was set for it: `docs/DESIGN.md` › v242. Next: session 2 = v243, on his word. For it stand ready: `G.v242.rd` (every raid: day, organisation, place, kilos, worth, result, whether they know), `pw242(T)` (power 1 to 5), `holds242` (one table for both sides).

**SESSION 2 = v243 IS BUILT (2026-12-23).** What was set for it: `docs/DESIGN.md` › v243. Next: session 3 = v244, they come for us, on his word; after building the bait, tell him how it is done. For it stand ready: `grudge243(id)` and `deeds243(id)` (what we did, by deed), `know243(id)` (which of our places and people they know), `rat243(id)` (who tells us, and how many days ahead), `warn243(day)` (the warning before a move of v138 / v139).

**SESSION 3 = v244 IS BUILT (2026-12-23): the plan is complete, all three are in `main`.** What was set for it: `docs/DESIGN.md` › v244. How the bait is done, as told to him: `docs/DESIGN.md` › v244 › "How the bait is done".
