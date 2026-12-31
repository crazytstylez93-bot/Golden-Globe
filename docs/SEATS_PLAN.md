# Seats, crews and security: the build in two sessions

From the owner's file of 30 December 2026 (`docs/SEATS_SOURCE.md`, chapters 1 to 12, word for word). His words: *"read the docx file and make two sessions out of them but do not execute nr 13 because i want to fill in the positions myself from the start"*.

**Fixed for both sessions**
- **Number 13 is never built:** the start stays Luis with Adri, Silk and Vic (v337), every other seat is empty and he fills it himself. The forms of chapters 11 and 12 are his to fill in, in the game; no name of the file is seated by the game.
- A seat given by hand always works (golden rule 26). Minors get no seat, no crew, no second job and never go to a killing.
- Old saves load by themselves: who sat in a chair that goes stays a made man; guards and teams paid for become the security crew of their building; first kills stay.
- The file was written on v339. Before each step: check the claim "in v339" against the game as it is now (v340 to v343 came after it).
- A box shows a name and one short value; every name and picture opens the person; every list has column titles; no blown-up boxes (v343).

## Session 125: v344, the seats and the crews (chapters 1 to 6) — ✅ built 30 December 2026

| Step | What | Where in the game | Done when |
|---|---|---|---|
| 1 | **Seven chairs:** The Don, Underboss, Consigliere, The Chemist, The Farmer, Head of Muscle, The Money Man; the old Italian name in the hover | the rank pages `cands129` / `card129` / `seat129`, `LAD50`, `don195` | the council, the Path, the hall of fame, needs, alerts, organigram and hovers name no old chair |
| 2 | **The five bonuses move:** Brick Saint → hustler +3% on their corner crew; Flow Bishop → Set Commander +5% on the lines of their city; Stash Saint → lieutenant (an attack takes at most 10% at their trap house); Il Corvo d'Oro → City Crown 2% less seizure into their city; Sanctum Keeper → Head of Muscle, safe house guards +25% | where each old chair is read today | an empty seat really misses its bonus |
| 3 | **The City Crown:** a seat on the board and +5 fear in the crowned city for both names, gone when the crown falls | fear a city exists since v341 (`fcity341`): add to it, no second system | on the crown's card and in the city panel |
| 4 | **Second jobs:** council = co-founder or Head of Board; capo = Head of Board; made man = Head of Board or Operational Manager; associate = the same and experience on jobs; commander and lieutenant = leader of a raiding or scouting team; hustler = own corner crew; City Crown none. Never "busy" for the first job; an open place shows on the seat card, a click gives the fitting jobs | `G.hold22`, `POST134`, `match131` | both jobs stand on the person page |
| 5 | **Associates learn, made men are out:** an associate stands in every list for jobs and may lead a raiding or scouting team; a made man and higher leaves those lists and the teams (the oath pop-up shows who takes over); one exception, the first kill | `job130`, `FIT98`, the lists of raids, heists and teams, the oath (v339) | in an old save one alert lists the made men who still sit in a team |
| 6 | **Every crew has a leader:** overseers for bagging, warehouse, cooking, plantation; Transport Muscle; cooking crew = overseer, scientist, cook, 2 guards; the pill presser goes everywhere | `CREW` tables, `roles133`, recruits, texts | without an overseer the crew works without the crew bonus |
| 7 | **ADD SECURITY CREW** at every front, warehouse, trap house, lab, farm, safe house and HQ: one click fills head guard and guards, + GUARD, ✕, move to another building; Basic, Mid-Level, High-Security, Military-Grade with the prices of chapter 4; 🛡️ and ⚔️ on the building card before and after | `V87`, `UPG38`, the twelve kinds of team | guards one by one, guard places in bagging and warehouse crews and the six guard upgrades are gone; the other ten kinds of team can be added to it |
| 8 | **Fronts:** no Front staff, a local manager from the first day, the laundering fee 7% (The Money Man takes 1% off) | `SPECS`, `split137`, `sp137` | a manager of ours can still take the place |
| 9 | **🏃 MAKE RUNNER** in the job pop-up of somebody who is not ours yet, then the pop-up goes on with the job that was wanted | `seat98`, `word129` | closed for minors, the dead, prison and who does not want to join |

Test: `tools/tests/v344.js`; also `v134`, `v131`, `v130`, `v129`, `v122`, `v98`, `v106`, the crews and guards tests, an older save.

## Next: v357 (was v347; the holdings and the case boards go first), the kills and the crews on a job (chapters 7 and 8)

| Step | What | Where in the game | Done when |
|---|---|---|---|
| 1 | **WHO PULLS THE TRIGGER?** a 🎯 beside every name of the team of an order, an abduction, a drive-by; the button says CHOOSE WHO PULLS THE TRIGGER until then; one person alone does it; PERFORM FIRST KILL puts that person on it | the kill orders, the mission planner, `first kill` (v339) | the target is a kill and a first kill for the chosen person only |
| 2 | **Each dead person has one who did it:** how many die follows from numbers, strength, guns, who wins and chance; then a draw for each: tickets = Shooting + 2 (Melee without guns), a quarter for driver, lookout, hacker, safecracker; only who comes back alive | the ends of raids and heists (`end92`, `res94`) | seeded (`frac`), so a test can replay it; the table of chapter 7 is checked by counting |
| 3 | **Also when they come to us:** a name and one who did it for each of their dead at a corner or a building | the battle report, the building defence | head guard, guards, armed crew there and the person they came for are in the draw |
| 4 | **The ledger:** one line for each dead person, PRINCIPAL or ACCOMPLICE, on the person page (KILLS with two numbers, a list with DATE, WHO DIED, WHERE, JOB, HOW, STAMP), the Dirty Ledger and the report of a job | the kill ledger, `was265` | three dead = three lines |
| 5 | **The police:** the principal stands for the killing, an accomplice for helping, with a lower sentence | the cases, `guilt263` | the target counts on the chosen name |
| 6 | **＋ ADD A CREW** on the board of a raid and a heist, in place of ＋ ANOTHER CAR: raiding teams, scouting teams, saved teams and EMPTY CAR, columns CREW, LEADER, PEOPLE FREE, CAR, STRENGTH, CHANCE; added beside what is there, with their own car at no extra cost | the board with cars (max 12), 👥 TEAMS (max 24), the raiding teams (max 10) | a second raiding team fits (the limit of 4 extra muscle and 2 lookouts goes up) |
| 7 | **On the board:** LEADER, GUN and SCOUT as roles; ✕, ＋, ⟳ on every seat; 💾 SAVE CHANGES or SAVE AS NEW; an empty seat shows why and the best free person; six people need a car with six seats or a second car | the same board | the RAID button of a team opens this board with the team in it; a crew does one job at a time |

Test: `tools/tests/v357.js`; also the group `jobs`, the ledger and case tests, an older save.

## To ask him before v344
1. A made man leaves the lists for raids and heists. May he still put one there by hand (👑 BY MY WORD, golden rule 26), or is it closed for good, as his file says? *Built as his file says, unless he answers otherwise.*
2. A Basic security crew costs $27,500 a month, three guards today $7,500. At the start that is a lot. *Built with his prices, the monthly price stands on the button.*
