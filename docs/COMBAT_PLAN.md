# The combat plan (Session 123, 2026-12-25)

**Status: PROPOSED. Not built, waits for the owner's go.** His words: "Then after this let's go into combat system and how it works and how we can improve it so it makes sense and it's fun."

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

**The long plan, world size: THE WAR.** A war has fronts and a goal: first the corners, then the supply, then the house, then the table. Each capo leads a front with his own plan; allies send men and want a share; both sides tire, and somebody has to ask for peace, with terms on paper (streets, money, a marriage). Whole cities change colour on the map, and the grandchildren still know who started it. The same engine from a corner in Watts to a cartel in Sinaloa.

## 3. Recommendation

Three versions, each playable by itself:
- **First: the fight** (ideas 1, 2, 3, 4, 6, 10) for raids and for the gangs' moves on us. It repairs the three largest faults at once: nothing to see, too safe, paying always wins.
- **Second: men and guns** (5, 7, 8, 9), and the other kinds of fight move onto the same strength.
- **Third: the war** (the long plan).

A fight never runs on a clock, asks at most three clicks, and old saves and running jobs load as they are.
