# The gifts plan (his document of 30 December 2026; built as v340, ideas 3, 4, 6, 7, 9, 10 and 11 are for v341)

Golden Globe · 30 December 2026 · measured on v336 and v339 · nothing of this is built yet

# 1. Start here

Gifts, bribes, trips, homes, church gifts, support, threats and blackmail give too little opinion (♥) and loyalty (⚜️) for their price, and a poor man and a governor react almost the same. This plan makes every one of them **weigh itself** against the person who receives it.

- **Next version: v340**, on top of v339 on main. Check first that main has not moved on.

- **v340** = the repairs (chapter 3), the scale (chapter 4) and ideas 1, 2, 5 and 8 (chapter 5).

- **v341** = ideas 3, 4, 6, 7, 9, 10 and 11 (chapter 6).

- The blood oath is done (v338, v339). Do not build or propose it again.

**Text to paste in the new chat, together with this file:**

> Build v340 from this document: the repairs, the scale that weighs itself, and ideas 1, 2, 5 and 8. Nothing new on the profile. Measure a test year before you give me the file.

# 2. The owner's words and decisions

- “It feels like the gifts, bribes and vacations do not give enough good opinion and loyalty and cost too much for some things.”

- “A bribe for a low class worker should weigh more (depending on how much) than for a high ranking person and it should show different in bribes numbers.”

- The same goes for houses, church gifts, parish families, the Foundation, events of the branches, threats and blackmail.

- “This really needs a better and fixed mechanic which we can trust.”

- “We already have filled profiles. I do not want to add more.”

**\[DECIDED\]** No word or label on the cards. Nothing new on the profile. The ♥ and ⚜️ numbers that are already there become right.

**\[PROPOSED\]** Every number in chapters 4 to 6 is ours, until the owner has played with it.

# 3. What is wrong now

All measured in a running game (seed GG-gift1). Line numbers in this document are those of v339.

## The main fault: the game shows 80 and calculates with 50

For somebody whose loyalty was never touched, the screen shows 80. The first gift, talk, dinner or bribe starts to count from 50. In the test, a \$12,000 watch promised Grace Nguyen 80 → 91, and after paying she stood at **61**. In v339 the same happens: a suit for Tamika Carter took her from 80 to **54**. In v336, 27,045 of the 33,337 people in the Registry had no value yet, so all of them have this fault.

Cause: v10LoyOf (line 6274) falls back to 80, trustOf32 (12464) to 50, and addTrust32 writes from 50. Some old contacts show 80 while they really stand at 95 to 97.

## Free buttons win from every gift

Men who start at loyalty 50:

| **What you do**                                                             | **Cost**  | **75 after** | **100 after** |
|-----------------------------------------------------------------------------|-----------|--------------|---------------|
| Seven free buttons (Mass, talk, time off, praise, advice, name day, candle) | \$0       | 7 days       | 30 days       |
| Sunday Mass only                                                            | \$0       | 56 days      | 112 days      |
| The dearest gifts, one a week                                               | \$261,000 | 21 days      | 63 days       |
| A bonus every month                                                         | \$45,000  | 120 days     | 240 days      |
| A good dinner every two weeks (180 days)                                    | \$6,500   | 112 days     | not: 89       |
| Cheap gifts, one a week (180 days)                                          | \$2,080   | 168 days     | not: 76       |

## The other faults

| **Fault**                                         | **What we measured**                                                                                                                                                 | **Code (line)**                      |
|---------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------|--------------------------------------|
| Rank does not count                               | A \$40,000 painting gives ♥ +14 and ⚜️ +6 to a runner and to a governor. A \$36,000 mortgage gives +6 and +9 to everybody.                                           | gain269 50006, mgain269 50147        |
| The card promises more than you get               | An official at his limit of 60 got a \$40,000 painting: the message said ⚜️ +6, the real gain was 0. The same with a \$13,500 bag of cash at limit 35.               | ACT269, cap269 49984                 |
| Loyalty never cools down                          | 240 days without contact: an official stayed at 60, one of our men went from 96 to 100. Only officials on the payroll above their limit lose 3 a month.              | month269 50041                       |
| Opinion does little for our own men               | We found only a place in the pews and the lists of who loves you. It does count for officials, clergy and stars.                                                     | op267                                |
| One small gift blocks the week                    | After an \$80 tray of cannoli no other gift is possible for 7 days.                                                                                                  | no269                                |
| Two prices for one thing                          | A watch is \$12,000 in the gift window and \$15,000 as a yearly gift. A car is \$60,000 and \$45,000.                                                                | GIFT269 49967, V220 41173            |
| The hospital bill of a healthy man                | You can always pay it, for anybody (\$14,000).                                                                                                                       | MON269 50138                         |
| The purse switches to dirty money                 | It happens by itself when you have more dirty than clean money. Dirty support to an official is 2.5 times the risk.                                                  | purse270 50206                       |
| Trips are too weak                                | Five people, a week in Paris: Cheap \$8,900 gives ⚜️ +3, First Class \$66,800 gives +5, Extreme \$2.7M gives +8. Opinion never moves. Time off is free and gives +8. | gain43b 16190, S40.leave 14519       |
| Homes are too weak                                | \$115,000 gives ⚜️ +5. \$2M and \$37.5M both give +15. No opinion, and nothing in the ledger.                                                                        | gift208 40551                        |
| Parish gifts reach one family                     | A \$2M school took the Caruso family from 20 to 61. The three other families got 0.                                                                                  | spread310 55196                      |
| Foundation, non-profits, feasts, branch campaigns | In the code we found no call that moves the opinion of one person or one family.                                                                                     | v188, v189, v192, v193, v238 to v241 |
| Blackmail costs you money                         | You pay to use what you already know: about \$4,000 for rank 1, \$214,500 for rank 6 (middle price).                                                                 | bmCost34 12955                       |
| Threats have one result                           | Our own people: always ⚜️ −8 and Fear +1, nothing else.                                                                                                              | S40.threaten 14509                   |

## Envelopes are far above their pay

| **Rank** | **Example**       | **Middle price now, a month** | **Proposed, a month** |
|----------|-------------------|-------------------------------|-----------------------|
| 1        | Patrol officer    | \$3,500                       | \$2,000               |
| 2        | Vice detective    | \$14,500                      | \$5,000               |
| 3        | District sergeant | \$36,000                      | \$10,000              |
| 4        | Mayor             | \$67,500                      | \$30,000              |
| 5        | Chief of police   | \$172,000                     | \$50,000              |
| 6        | Governor          | \$337,500                     | \$120,000             |

The proposed prices are a starting point. Look up what these jobs really pay before you fix them.

# 4. The scale that weighs itself

One function for every kind of giving. It asks two things: what did it cost, and what does this person earn in a month?

**♥ = 6 × log2(1 + 2 × price ÷ monthly income)**

What it gives in ♥, before taste and need:

| **Price** | **Runner** | **Council member** | **Sergeant** | **Mayor** | **Governor** |
|-----------|------------|--------------------|--------------|-----------|--------------|
| \$500     | +4         | +2                 | +1           | +1        | +1           |
| \$3,500   | +13        | +8                 | +5           | +2        | +1           |
| \$10,000  | +21        | +14                | +10          | +5        | +2           |
| \$36,000  | +31        | +24                | +18          | +12       | +7           |
| \$60,000  | +36        | +28                | +22          | +15       | +10          |
| \$115,000 | +41        | +33                | +28          | +20       | +14          |

## What people earn in a month \[PROPOSED\]

| **Who**                | **Income**                                                    |
|------------------------|---------------------------------------------------------------|
| Our own men            | their real wage in the game, at least \$2,000                 |
| Ordinary jobs          | \$4,000 to \$7,500 by job                                     |
| Officials, rank 1 to 6 | \$5,000 · \$8,000 · \$10,000 · \$25,000 · \$35,000 · \$60,000 |
| Captains and bosses    | \$15,000 to \$40,000 by rank                                  |
| Stars                  | what they really earn with us                                 |

## Opinion and loyalty by kind \[PROPOSED\]

| **Kind**               | **♥** | **⚜️**          | **Price that counts** |
|------------------------|-------|-----------------|-----------------------|
| Gift                   | × 1   | × 0.6           | the gift              |
| Trip                   | × 1   | × 0.8           | the bill per head     |
| Home                   | × 1   | × 1             | the price             |
| Bribe or bag of cash   | × 0.5 | × 1.2           | the sum               |
| Support for their work | × 1   | × 0.35 (as now) | the sum               |

- A favourite counts double, as now. The same thing again within a year counts half.

- The old minimum price by rank goes: the scale does that by itself.

- The most in one time is +60 ♥ and +40 ⚜️.

## Three steps to 100 \[PROPOSED\]

| **What** | **Up to ⚜️** | **Examples**                                                                                                           |
|----------|--------------|------------------------------------------------------------------------------------------------------------------------|
| Words    | 60           | Talk, Mass, praise, a walk, time off                                                                                   |
| Money    | 80           | Gifts, bonus, trips, a home, a bribe                                                                                   |
| Deeds    | 100          | A hospital or prison bill at the right moment, a promise kept, getting them out, a job done together, the oath, a seat |

- Nobody loses what they have now. The steps only decide how far a new action can lift somebody.

- 80 is above the 75 that the blood oath asks, so the path to the oath stays open with money.

- Officials keep their own limits: payroll 35, gifts 60, fear 90, love 100 (V269.cap).

## It cools slowly \[PROPOSED\]

- After 60 days without any contact: −1 ⚜️ a month, and never below 60.

- Never for family, made men, or somebody whose house, school or debt you pay.

## The number on the card is the real number

The deal sheet, the message and the ledger all show what will really happen, limits included. Use real269 (50009) everywhere. At a limit it shows +0, and the hover that is already there says why. No new line and no label.

# 5. Build in v340

## Repairs

1.  One loyalty for everybody: v10LoyOf, loy24 and trustOf32 read the same start value. Proposed: 80 for crew and family, their own value for contacts, 50 for a stranger. Check every place that asks for 60, 70 or 75.

2.  Rank and income count everywhere: gain269, dgain269, mgain269, sgain270, gain43b, gift208, V220 and star gifts (gifts296, V308) go through the one scale.

3.  The card, the message and the ledger show the real gain.

4.  The free buttons stop at 60.

5.  A cheap gift (\$500 or less) no longer blocks a real one. Proposed: one small and one real gift a week.

6.  One price for a watch and one for a car.

7.  The hospital bill only when somebody is really hurt or ill.

8.  The purse stays on clean money until the player changes it.

9.  Trips and homes also give opinion and write a line in the ledger (w269).

10. A parish gift reaches every family of that church, not one.

11. New envelope prices (bprice 5313). Other prices are made from it, such as mprice269 and bmCost34, so check those too.

12. Opinion helps our own men too: loyalty above 80 stays only with a good opinion.

## Idea 1. The right moment counts triple

**What the player gets:** help on the day it matters is worth far more than a watch on a normal day.

**How it works:** hospital, prison, a funeral, a birth, a wedding, a birthday. A gift, visit or bill within 7 days counts × 3 and is a deed, so it can go to 100.

**Where in the code:** the asks already know hurt, caught, freed and dead (V316.ev, 55576); births (line 9066), weddings wed220, family birthdays in the calendar (22934).

## Idea 2. What they really need

**What the player gets:** a debt, a sick mother or a child's school. Paying that counts double.

**How it works:** one need for each person, from the seed, never stored. In the money window it takes the place of the favourite that is drawn by chance now. The player learns it from a talk or a dinner.

**Where in the code:** mfav269 50146 (the favourite now), FAV301 54107 (college, hospital, mortgage, debt for double agents), college V297.

## Idea 5. Big gifts come back

**What the player gets:** a big gift, a trip or a paid debt can give a favour owed to you, as a home and the bonus of the month already do.

**How it works:** from ♥ +25 in one time: a small favour. From +40: a big one. At most one per person each year.

**Where in the code:** add207(name,"in",size,why,key) 40308; the example is gift208 at 40565.

## Idea 8. Blackmail costs no money, but wears out

**What the player gets:** you use what you know for free. Squeeze too often and it breaks.

**How it works:** the first time costs \$0. Each time within a year makes the next one riskier. At the end they resign, or go to the police and a case opens. Frames that need fake proof still cost money.

**Where in the code:** bmCost34, bmCh34 12955 to 12956, BMC41 14838, cases case17Add.

# 6. Build in v341 (built as v359, 31 December 2026)

| **Idea**                                   | **What it does**                                                                                                  | **Where to start**                              |
|--------------------------------------------|-------------------------------------------------------------------------------------------------------------------|-------------------------------------------------|
| 3\. The Underboss takes care of it         | One switch and a monthly budget. Birthdays, hospital bills and prison families are never forgotten.               | standing orders LT_SYS 7099, soWhere122 33305   |
| 4\. Living above their pay                 | A poor cop with a new \$60,000 car loves you, but the police notice. The risk grows with price ÷ income.          | the trail ent270, risk270 50205                 |
| 6\. Envy and pride                         | Partner and parents are happy too. A crew where one man gets everything grumbles.                                 | kin205 40136, the ledger of w269                |
| 7\. First the stick, then the gift         | A gift within 30 days after a threat counts double. Fear alone turns into hate and talk.                          | ACT269.threat 50027, V269.cap.fear              |
| 9\. The parish and the Foundation pay back | Help reaches real people who thank you. A child on your scholarship can become your doctor or lawyer years later. | run193 39675, BEN193, college V297              |
| 10\. Guests at branch events               | Your contacts in that city come by themselves. An official's visit counts as one of the dinners he wants.         | cgEnd238 42704, sponsor188 39086, need269 49996 |
| 11\. Trips bind people                     | Those who travelled together stay friends and back each other up.                                                 | fin43b 16229, who knows whom knows169           |

## Long-term, for the whole world

Every country gets its own pay and its own customs. The same envelope is a fortune in one place and an insult in another. The scale is ready for it: only the income of a person changes by country. Customs then decide what works best: a dinner, a gift for the family, a church, or cash.

# 7. Rules and traps while building

- Nothing new on the profile, no labels on cards. Explanations go in the ⓘ (TUTOR), one or two sentences.

- 👑 BY MY WORD stays: no loyalty number may block a seat, a promotion or the oath given by hand.

- A version is a new block before boot();. State in v340Fix(), numbers in one V340 table, no comments in the game file.

- Income and need come from the seed and are never stored.

- Old saves must load. Nobody's loyalty drops when a save is upgraded, except where the 80 on the screen was never real.

- The other boss: when another person leads, opinion is about that person (rel313, addRel313).

- Minors: only small presents and school, never bribes, threats or crime.

- Money leaves through the deal sheet (DEAL72).

# 8. How to check it

- New test v340.js: shown value = real value after each action, for a stranger, a contact, one of our men, family and officials of rank 1 to 6.

- The same price gives less to a higher rank, always. Dearer is never worth less for the same person.

- Free buttons alone never pass 60. Money alone never passes 80.

- A test year with the old and the new version, side by side: money at the end, how many officials on the payroll, how many men above 75. Lower envelopes leave the player more money, so show him the difference.

- Older tests to bring in line first: v269, v270, v208, v220, v43b, v310, v41, v339; then the group people and the group money.

- A real click test in the browser: open the gift window, give, and compare the sheet with the profile.

## How the old numbers were measured

Playwright opens the file at 2515 × 1331, then newState("GG-gift1"), start() and pause(). Give the test plenty of clean and dirty money. Add a man with loyalty 50 to G.crew and G.recruits, and set v130Fix().mig=1 first. Raise G.t day by day and do each action when st40 or no269 answers “g”. The church year and the 240 days ran through dayTick.

# 9. Questions for the owner

The new chat can start without these answers. It takes our proposal and tells him.

- Should loyalty cool down at all? Proposed: yes, but only −1 a month and never below 60, so the game does not become harder.

- Should the free buttons stop at 60? Proposed: yes. Otherwise no gift can ever compete.

- Are the lower envelopes right, or should the top ranks stay expensive?
