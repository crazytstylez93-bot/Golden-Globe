# The combat plan (Session 123, 2026-12-25)

**Status: his answers are in (2026-12-25, section 4): two sessions, v262 and v263. Section 4 wins over sections 2 and 3.**

## 1. How it works now (read in the code, measured with `tools/tests/balance.js`)

| Kind of fight | Where | How it is decided |
|---|---|---|
| Quick missions (raid, burn, drive-by, kidnap, hit) | the map, `ACTS`, `riskOf`, `resolveMission` | one roll against a risk (base 42 to 60) |
| Heists, raids, breakouts | Missions › Jobs, `risk92`, `hit92`, `chase92` | one roll on the night; only when it fails the chase asks something: run, fight or hide, with moves |
| Orders (kill, take) | `chance46`, `res46` | one roll |
| Gangs and cartels against a corner or a man | `pushCh138`, `hitCh138`, `resolve138` | our answer beforehand (pay, pull back, arm, guard, hit first), then one roll |
| They come for a house; an attack on an HQ | `def244` / `hold244`; `st86` / `res86` | our defence against their strength, then one roll |

**What the measuring showed:**
1. **There is no fight to see.** You prepare, press GO, and read the result days later. Only a job that fails asks something.
2. **It is too safe.** In three years of a middle empire 66 of 69 jobs went clean, the average risk was 6 %; in three years of a big one 62 of 66.
3. **Who you send hardly matters.** A scouted street raid with rifles: 7 % risk with good men, 19 % with the weakest that could be found. Rifles instead of pistols: 6 points.
4. **An armed raid that goes clean costs nobody a scratch**, on either side of the door.
5. **Five different sums.** Skill in stars, gear in four steps, guards in points, teams in points, risk in per cent: the same man with the same gun is worth something else in each.
6. **Paying is always the answer.** A middle empire paid 84 demands of 84, for about 6 % of its drug money, and never fought once.

**What is good and stays:** the preparation (scouting, roles, gear, disguises), the chase with its moves, the marks (v245), false scenes (v246), who knows us (v248), the grudge (v243), the tempers (v261).

## 2. Ten ideas

1. **One strength for everybody.** Men × skill × gun, plus the ground, plus surprise. Two bars against each other, the same on a corner, at a door, in an HQ and on a job. The hover shows every part.
2. **The night in three moments:** the approach, the door, the way out. At each you play one card out of three, and between two moments you may call it off.
3. **Storm, flank, hold.** Storm beats flank, flank beats hold, hold beats storm. The gang's temper tells you what it likes: the hot-headed storm, the patient hold, the quiet flank. Who knows his enemy wins with fewer men.
4. **You are only called for what matters.** Small fights the leader settles by his own character; you get one card in the evening. The big ones ask you. A switch says from which size on.
5. **Every man has his card.** The first through the door, the gunner, the lookout, the driver, the doctor: each brings one card nobody else has, and his talent cards (v254) count here.
6. **Nerve.** Both sides have nerve; the side whose nerve breaks runs. So a fight ends in flight more often than in a massacre, and fear (your name) is worth men.
7. **Wounds with a story.** A graze (3 days), hurt (3 weeks), badly hurt (a doctor the same night, or he keeps a scar for life), dead. Seldom, but it counts.
8. **An armoury.** Guns are things: so many pistols, rifles and vests in each city. They are lost, taken from the enemy, and a gun that killed is a trace for the detectives.
9. **The ground.** Eight kinds of place (corner, alley, club, warehouse, lab, villa, dock, motel), each with one thing to use: the lights, the back door, the crowd, the loading ramp.
10. **When the smoke clears.** One card: who fell on both sides, what was taken, how long until the police. Then one choice: spare them, take one along, leave a message, or lay the scene (v246).

<!-- superseded 2026-12-27: replaced by docs/WAR_PLAN.md -->
**The long plan, world size: THE WAR (replaced on 2026-12-27 by `docs/WAR_PLAN.md`).** A war has fronts and a goal: first the corners, then the supply, then the house, then the table. Each capo leads a front with his own plan; allies send men and want a share; both sides tire, and somebody has to ask for peace, with terms on paper (streets, money, a marriage). Whole cities change colour on the map, and the grandchildren still know who started it. The same engine from a corner in Watts to a cartel in Sinaloa.

## 3. Recommendation

Three versions, each playable by itself:
- **First: the fight** (ideas 1, 2, 3, 4, 6, 10) for raids and for the gangs' moves on us. It repairs the three largest faults at once: nothing to see, too safe, paying always wins.
- **Second: men and guns** (5, 7, 8, 9), and the other kinds of fight move onto the same strength.
- **Third: the war** (the long plan).

A fight never runs on a clock, asks at most three clicks, and old saves and running jobs load as they are.

## 4. His decisions (2026-12-25) and the two sessions

| Idea | His word | So |
|---|---|---|
| 1 One strength | "ok" | built (v262) |
| 2 The night in three moments | "no I want to do 1 preparation and then get the outcome" | dropped; golden rule 4 stays: jobs are sent, not played |
| 3 Storm, flank, hold; 9 The ground | no answer | left out: they need cards during the fight |
| 4 Only big fights call you | "idk what you mean" | explained again; with idea 2 gone only THEIR attacks on us are left: small ones the leader on the spot answers, big ones ask us (his yes, v263) |
| 5 Every man his card | "should be all ready able in jobs and heists" | it is: roles, job skills (v132), talents (v254); nothing new, the strength counts them |
| 6 Nerve | next to the success chance, a number that changes; a well-known gang makes our men nervous; as our name grows it goes down; it can turn a success into a loss | built (v262) |
| 7 Wounds | "ok" | built (v263) |
| 8 An armoury | "just use the teams chosen light to extreme provided with guns like they already have" | dropped; the gear levels stay |
| 10 When the smoke clears | "Love that, so on jobs we can abduct and do the other things" | built (v263) |
| New: saved teams | "a quick prep button or saved setting button (So I can prep raid teams and give them names like Trap Raid Team or bank raid Team)" | built (v262) |
| New: job risk | "Good for reality but make sure we can decrease it to close to 0" | `V92.sz` base +12, and a test that a fully prepared job of every size reaches 2 % (v262) |
| New: alerts | "I hope this is not pausing alerts?" | they are not switched off: the three kinds go into one monthly line that lists each one; everything else stays as it is (v262) |
| New: the rival's case | follow it, "not with all intel"; threaten or bribe their lawyer | built (v263) |

**Session 1 = v262, before the job.**
1. One strength (men × skill × gear level), two bars on the job card; the same sum when they come for a corner or a house.
2. 😰 Nerves beside the success chance [PROPOSED]: their name against ours, less for a good leader, for men who have worked together (v260) and for scouting. A part of it swings from job to job; the card shows the range, after scouting the exact number. Nerves that break on the night turn a success into a loss: they run without the loot. The hover shows the true chance of both together. A name that is big enough brings it to 0.
3. Base risk +12, still down to 2 % when everything is prepared.
4. Saved teams: men, roles, gear, vehicles and disguises under a name ("Trap Raid Team"); one click fills the plan; somebody away, hurt or dead is shown and the best free one is offered. GO stays his click.
5. The three alert kinds in one monthly line.
6. Measured again with `balance.js`: nerves and +12 together must not choke the small start.
7. The boat comes in the purity we have made, at a quarter under the market of that purity; La Cattedrale sells to Bone 17 in the purity it really is and he chooses the price when he makes a corner crew (his word, 2026-12-25).

**Built whole in v262 (2026-12-25).**

**Session 2 = v263, after the job.**
1. When the smoke clears: one card after a job that met people: spare, take one along (he goes to a cell, the prisoners' system), leave a message, lay the scene (v246). A default can be set in the saved team.
2. Wounds: a graze, hurt, badly hurt (a doctor or a scar), dead; on both sides, after good jobs too, seldom.
3. The rival's case: one place for every file we pushed onto somebody (tip and false scene), with only what we know: the stage always (it is in the papers), the chance, the judge and the lawyer only through an ear, a paid officer or scouting. Their lawyer: bribe, threaten, or leave alone; each can go wrong and tell them who did it.
4. **Their small attacks (his yes, 2026-12-25: "2 yes but only small ones"):** the man on the spot handles them, but the alert still comes and names the corner, and losses, wins, grudge, reputation and respect count. The lieutenant may let 1 to x attacks stack up and settle it himself, by his traits, his temper and his reputation. If they want that gang hit back, they ask for a sit-down like ours: not with the enemy but with their commander, the made men and the capo of that region.
5. **Luis stays out of sight:** his vote counts from a distance, he need not sit at that table ("The less he's seen the better"). Only made men, capo, consigliere and underboss of the criminal side know him; the rest goes through the underboss, capo, made men, Bone Crowns and Commanders, and the consiglieres, who are in contact with each other and with the other positions of La Cattedrale.

**Built whole in v263 (2026-12-25).** Left as it was: a dead man in a job stays as he was counted before; nobody dies of a job that went well.

**After v263, a talk, no building:** how the positions of Bone 17 and La Cattedrale are connected, who stands above whom, and who may know about whom.

**Not in these two:** THE WAR (the long plan).
