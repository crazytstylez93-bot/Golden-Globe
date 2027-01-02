# The check of everything (Session 153, his words of 1 January 2027)

"check the coding and mechanics and all the links of the bribing system, the blackmail system. The raids and jobs and everything of everything is correctly linked and the whole entertainment tab and holding Virelli check"

**This is a check, not a new version with new features.** A broken link, a wrong sum, a button that does nothing: repaired at once, in one version (v384), each with a line in a test. A rule, a price or a number that only looks strange: written down and asked, never changed alone.

## What "correctly linked" means, for every action

1. **It can be reached:** from its page, from the person or place it is about, from the alert or the calendar that names it.
2. **It does what the button and the hover say:** the price on the button = the deal sheet = the money that leaves, to the dollar, from the right purse (dirty, clean, holding, Luis).
3. **It leaves its marks everywhere it should:** the ledger (The Books, the holding, the ledger of the person), heat and evidence, loyalty, fear and respect, the log, the calendar, the file of the person.
4. **The marks count later:** grep who reads each value. A value that is written and never read, or read and never written, is a broken link.
5. **Every way out is there:** yes, no, caught, dead, in prison, seat empty, money too little, the person already busy. Nothing stays hanging.
6. **Every name and picture opens its profile, every ◀ BACK goes back**, and it survives save, reload and an old save.

Method for each part: a table `action → what it costs → what it writes → who reads it → what comes back → how checked`. First from the code, then played with real clicks in Chromium, then 120 days run with the numbers before and after.

## Part 1: bribes and bought officials

Bribes & Law, payroll `W2.bribes`, `bprice`, seats `seats90`. Code map: v41, v42, v90, v270, v271, v301 to v304, v322, v323, v342, v343, v349. Plans: `docs/DOUBLE_PLAN.md`, `docs/OPTIONS_PLAN.md`.
- Every kind of official: does paying them change what the hover promises (heat, raids on us, cases, ports, trials)? Does it stop when they are dead, moved, arrested or no longer paid?
- The monthly pay in the overview and The Books; an envelope for the right rank; the trail `ent270`; found out, FLIP, the lie, the ambush; a detective who digs through our payroll.

## Part 2: blackmail, threats, fear

Code map: v264, v269, v301 to v304, v341, v342, v360. 
- Where material comes from, where it lies, which material is used up, what it gives, what happens when it fails or comes out.
- Fear grows and fades; threats, love, gifts and blackmail on the same person work together and never cancel each other by accident. Children of a target: threat words only, never acted on.

## Part 3: raids, heists, contracts and every other job

Code map: v92 to v96, v99, v138 to v144, v242 to v246, v249 to v251, v261 to v265, v309, v331, v345, v352, v357, v376, v377, v379.
- From finding the target to the last reward: crew, cars, gear, price, chance, the night, the loot, who gets which cut, kilos into the store, heat, the case, wounds and deaths, the grudge of the gang, Completed Jobs, Bait Run.
- The chance on the screen against 300 seeded runs. The profit on the screen against what really comes in. Who shares in the haul costs no hiring fee (v379). A job linked to the story counts by itself.
- The rivals' moves against us answer to the same rules.

## Part 4: the whole Entertainment Business tab

The Label, Tour Ledger, Talent Pool, Label Reputation, and every window behind them. Code map: v287 to v296, v306, v317 to v319, v325, v335, v346, v361 to v383. Plans: `docs/MUSIC_PLAN.md`, `docs/STARS_PLAN.md`, `docs/ARTIST_AGENDA_PLAN.md`.
- Every button of an artist, a manager, producer, trainer, director, marketing expert, hunter, musician and group.
- Song → chart → record → award; album; video; tour (cars, buses, jets, hotel, security, tech); streaming; signings and merch in a shop; podcast, talk shows, nights; promises; contract; label war and disses; BOOK opens the calendar and no day is taken twice.
- Groups and the band: places, jury, audition, switch, stand-in, solo, live band, casting, leaving, splits.
- Every dollar of the label in the ledger of the artist, of the building and of the holding.

## Part 5: the Virelli holdings

Code map: v35, v45, v238 to v241, v347 to v351, v363, v365, v368, v378. Plan: `docs/SHARES_PLAN.md`.
- Every branch of every holding: building, earnings, upgrades and equipment (each one really counts), activities, specialities, manager, Head of Board, co-founder, security.
- Profit of the branches = the ledger of the holding = the monthly overview. Board shares split right. Going public, shareholders, dividend, the shark, buying back. Washing money through a branch.

## Part 6: everything else, short

Map and district panels, drugs, The Flow, crews, seats and ranks, family, gifts, cases and trials, banks abroad, churches, story and the Path, alerts, save and load, both windows. Run `clickall`, `link30`, `tabs2`, `old`, `mw28`, `audit30`, then the big test once at the end: `BOTH=1 node run.js full`. **It did not run on v382 and v383 yet.**

## Small things already known

- The Books: "Not itemised $26,450".
- The tile "Security crew 0" touches its border.
- The houses `piz1`, `piz2` and `nc43` have no upgrades.
- On the Golden Night page the last row of chips touches the bottom edge.
- The name of Assunta Russo: his call, ask him.
- Pictures still to come from him: (fleet, jet and yacht interiors, polaroids: in since v388) the group poster, the casting picture.

## The report

One table for each part: **works / repaired / ask you**, each line with how it was checked. Then the list of questions, one sentence each, with a recommendation. What was not tested stands there plainly.
