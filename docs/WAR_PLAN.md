# The war plan (War · War Room · Claimed Turf)

The owner's plan, second edition, 27 December 2026 (his file `WAR_ROOM_PLAN_1.docx`), word for word below. **Built: all five versions of section 12 (v285 and v286, 28 December 2026).** It replaces the short idea THE WAR in `docs/COMBAT_PLAN.md`.

## 0. What came after the plan (read this first; it wins over the text below)

**His words, 27 December 2026 [DECIDED]:**

- **Goals are a button, not a list in the middle.** On our side a button GOALS (done / all); a click opens a pop-up with the list; a goal that is taken or done is **green**. On the enemy's side the same button; a goal of theirs is **red** when they have taken it from us. So the middle of the War Room keeps the targets and the running jobs only.
- **The War Room opens in a window of its own**, linked to the game, so that he works on two monitors: the war on one, the rest of the game on the other, while the clock runs.

**How the second window is built (from what the game has):** the map window does this already (`MAPWIN`, `openMapWindow()`, `MAP47`, `CMDS`, `PAR75`): the main window owns the state and the clock, the second one shows it and sends commands. The war window is a third kind of page on the same road: a button ⧉ on the War Room, every action a row in `CMDS`, every pop-up of the war (targets, planner, goals, letters) opens in the window where he clicks. Closed, the War Room is a normal page again. Both windows are tested, as golden rule 13 asks for the map.

**Two sessions, not five [DECIDED, 27 December 2026: "we will do the war in two session"].** The five versions of section 12 stay as the order of the work:

- **Session 1 (v285):** first measure (does paying beat fighting, how fast comes Respect), then versions 1 and 2: claims, goals, exhaustion, letters, truce, peace; leaders, stars, five clicks, allies; the War Room and its own window.
- **Session 2 (v286):** versions 3, 4 and 5: the hunt, corner fights, driving a gang out, balance and the book of wars.

**What changed in the game since the plan was written (it names v280):**

- The first war version is the next free number after v284, not v281.
- **v283 already made the corner attack**: a crew of a rival gang opens as a pop-up, with place, strength and three ways in (sneak, drive by, noisy), losses on both sides, influence, a battle report, and rivals who attack our corners. The plan's version for corner fights (section 12) builds on `v283` (`calc283`, `find283`, `WAY283`) and adds only what is missing: exhaustion, goals, "nobody left", placing our crew.
- A rival crew has 4 to 8 people in v283; the plan says six (a boss, four dealers, a lookout). The plan wins when the war is built, or he decides otherwise.

**To watch while building (remarks of the check, no decisions):**

- The first war goes slowly: 18 🎩 Respect for the smallest gang, at about 2.3 a month, is about eight months of saving. Deeds bring more, but measure it (`tools/balance.js`) before the price table is fixed.
- Measure that fighting pays a little less than trading, but not nothing: a war costs people, police heat and time.
- Seven actions at the same time need many people; the War Room must say in one word who is free.

---

Golden Globe · the full plan for the chat that builds it · second edition, 27 December 2026

### Built in v285 (session 1), and what was measured

- **Built:** claims and Claimed Turf, Ongoing Wars, the War Room with the two GOALS buttons, declare, goals of both sides, points, exhaustion, the bar, letters, truce, peace with terms, full offer, giving up, the last pop-up, the history, rivals and the year of rest; leaders by themselves, stars, five clicks, the police, name and skill, allies; the War Room in its own window.
- **Paying against fighting (v284, 240 days, `tools/tests/balance.js`):** paying was nearly always the choice: 12 threats of 12 paid in a middle game, 21 of 26 in a large one, one attack held and two that struck. In a declared war nobody can be paid off: only a letter, a truce or peace ends it.
- **Respect:** 2.3 a month is slow for a war of 18. So a goal that is done gives some back: corner 0.5, place and lieutenant 1, commander 2, boss 4; a full win 8, a win by peace 4 [PROPOSED].
- **Built in v291** (28 December 2026, his word: "Do the small war idea's"): a claimed place, corner or boss is 5 points harder, also after the war has started; a CLAIM button on the card of a raid and on the file of a boss, a commander or a lieutenant we know.

### Built in v286 (session 2), and what was measured

- **Built:** hiding places for our leaders, moving, being found, guards that count; clues for their boss and commanders, HUNT FIRST; empty corners, our crew on one, they take it back, their tries after the war; driving a gang out of a city, a loose crew later; the book of wars; our claims as a map colouring.
- **New in v286, not in the plan [PROPOSED]:** a second scout on the same man after 45 days (else the hunt on a small gang could stop at two clues); a gang that is 20 or more points behind hits back in 60 % of the time.
- **Measured with a simple scripted player in the real game** (15 wars, a few of each, not a proof). Day of the first letter or offer:

| War | First offer | How it ended |
|--|--|--|
| Big player against a big gang (3 wars) | day 33, 45, 59 | full win after 64 to 120 days |
| Big player against a cartel (1) | day 74 | full win after 105 days |
| Middle player against a middle gang (3) | day 88, 113, 118 | one full win after 174 days, two still open after 127 and 216 |
| Middle player against a big gang (2) | day 63, none | full win after 124 and 205 days |
| Middle player against a cartel (1) | day 158 | full win after 249 days, 88 exhaustion of ours |
| Small player, 8 to 11 men, against a small gang (5) | one on day 182, else none | slow: open after 200 days, or they send a demand (one on day 120) |

- **What it says:** close to the rough model for big and middle players. A small player should hire first, or claim a few corners only.

## 1. For the chat that reads this

**This edition replaces the first one.** The owner has answered the six questions. His answers are worked into every section.

The owner wants a real war system. This file explains the whole thing. Nothing of it is built yet. The newest version of the game is v280, so the first version of this plan is v281, unless another version came first.

- **[DECIDED]** means: the owner said it. Do not change it.

- **[PROPOSED]** means: a suggestion. All numbers are proposed. The owner may change them.

- Section 13 compares the plan with Stellaris. Section 14 holds his last two answers. No question is open.

- This plan replaces the short idea THE WAR in docs/COMBAT_PLAN.md (four fronts in a fixed order). That idea is dropped.

- First read GOLDEN_RULES.md and HANDOVER.md, as always. Then read sections 11 and 12 here for the code.

## 2. The idea in one minute

Today a war is only a bad mood: a gang hates us, so it hits us more often. It has no goal, no score and no real end. The War Room gives a war all three.

1. You declare war on a gang, a cartel or a club, and choose what you want: places, people, corners, or all of them. Each goal costs 🎩 Respect.

2. The capo of that state and the Underboss lead. They hide in an HQ or a safe house. Luis stays out of sight.

3. **You** choose every raid, corner fight, killing and abduction, and who does it. The game never does this for you.

4. Every success makes the enemy more tired. This is called **exhaustion**. They do the same to us.

5. A bar from −100 to +100 shows who is winning.

6. When a side is tired enough, it sends a letter and asks for a truce or for peace. You may accept, or go on fighting.

7. After the war they are our **rival**, for years.

## 3. What the owner decided

| **Subject** | **His decision [DECIDED]** |
|--|--|
| Several wars | Several wars can run at the same time. The warboard has a tab for each war. |
| Exhaustion | It is counted **per war**. It is never added up over all wars. |
| Who leads | The capo of the state and the Underboss. The City Crown, commanders and made men take part, because they gain reputation, skill and a name that way. |
| Hiding places | Real HQs of ours that exist in the game, or safe houses when we have no HQ. You choose them in the war. Several are possible. The two leaders hide in one place together, or each in his own place. |
| Finding them | You can guard more than one place. One find is one find: when the leaders hide in two places, the other side has to find both. The same is true for us when we look for theirs. |
| Goals | Click Locations, People or Corners. A list opens with a search field. Search, click, choose several. Goals cost points that the game already has. **There is no limit:** the enemy must have it, and we must have enough points. They are fixed when the war starts: **no new goals during a war**. |
| Claims | We can claim corners, places and heads **ahead of a war**. The gang likes us less for each claim. When we start the war, these goals are already there. |
| Claimed Turf | A page of its own beside the War Room. It shows everything we claimed, by gang, motor club or cartel: locations, crew corners and heads. |
| Who chooses | The owner chooses the raids, the crews, which rival crews to attack and which people. Not the AI. |
| The enemy | They can only hit what they have found. They get points for it too. Our power in a city (crews, places) makes each loss count less. |
| Targets | The target list can be filtered by gang. When the enemy has allies in the war, their places and people are in the list too, and can be filtered. |
| No tricks | Each place or seat pays points once a war. Places outside the war cities pay half. |
| Corner crews | They can be hit again and again, until all their people are dead. They can be goals, because corners are very important. Killing a crew does not give us the corner: during and after the war the gang fills it again by itself, with new people. When we place a crew of ours there, during or after the war, the gang is gone from that corner. It can fight back. |
| Killing | Killing people must really help with exhaustion. In a war it is also easier for the police to make cases against people. That is the price of the higher reward. |
| Actions | The stars of the Underboss, the capo of the state and **every made man who leads a war city** count. 15 stars give 7 actions at the same time. |
| Choosing the leaders | The capo of the state and the made man of the city are chosen automatically. You can put another one in his place, but the man who is passed over will not like it. The Underboss sits in **every** war. |
| No automatic end | At 100% exhaustion the fighting can go on. The tired side sends a peace offer and gives whatever is asked. When a truce is possible, they send truce requests with what they want. You decide. The same holds for us: **at 100% we simply keep going**, with no fewer actions and no loss of loyalty. |
| What you win | Your goals, and also everything extra you took. You get it when you accept that the enemy has lost. |
| After the war | The enemy becomes a **rival**, until we have a good standing again. That takes years, many gifts and cooperation. A countdown runs before the next war. You can always break it, but that costs face in the underworld. |
| A gang with nothing left | When we have all its corners and places and all its people are gone, it is no longer active on that city map. It stays active in its other cities and states. It does **not** come back by itself. |
| Truce | Only when they are tired enough and we are less tired than they are. Their willingness must go from below 0 to above 0. |
| Give up | Stopping a war is giving up. |
| The end | A pop-up shows what we won or lost and the history of the war, with clickable places and people. |

## 4. How a war runs

### Before the war

- You start it with + DECLARE WAR, or from the file of a gang. You choose the enemy, the state, the war cities, the goals, the leaders and the hiding places.

- The page shows the strength of both sides before you confirm. A small player almost never beats a big gang, so this must be visible.

- **Goals are unlimited:** places, people and corners. Only two things count: the enemy must really have it, and we must have enough 🎩 Respect. [DECIDED]

- Together the goals must be worth at least 40 points. Otherwise one easy goal wins a war. [PROPOSED]

- **Goals cost 🎩 Respect.** This is the purse the game already has (v228). It fills every month and by deeds, and holds 150 at most. You pay each goal once: when you claim it, or when you declare. The screen shows what is left. The table shows the price. [PROPOSED]

| **Goal** | **Price in 🎩 Respect** |
|--|--|
| A corner crew | 2 |
| A place | 3 |
| A lieutenant | 4 |
| A commander, made man or City Crown | 8 |
| The boss | 15 |

Example: two trap houses, a commander and the boss cost 3 + 3 + 8 + 15 = 29. A one-house gang costs 3 + 15 = 18.

- Goals are fixed from that moment. All sums of the war are made on these goals.

- The enemy can declare war on us too. That opens a tab by itself. Our claims on them are our goals at once. We then have 30 days to choose and pay more goals. After that they are fixed. [PROPOSED]

### Claims: goals ahead of a war

A claim says: this will be ours. You can claim a corner, a place or a person at any time, without a war. [DECIDED] The details below are [PROPOSED].

- **Where:** a CLAIM button on the corner, the place and the file of the person, in the file of the gang and on the page **Claimed Turf** (section 10), which shows every claim by gang, motor club or cartel.

- **Price:** you pay the 🎩 Respect of the table at once. In the war that goal is then free and already chosen. So you can build up a war bigger than the 150 the purse holds.

- **Bad blood:** the opinion of that gang falls at once, and it is written in its ledger as a grudge.

| **Claim** | **Opinion of the gang** |
|--|--|
| A corner | −3 |
| A place | −5 |
| A lieutenant | −6 |
| A commander, made man or City Crown | −10 |
| The boss | −20 |

Example: five corners and a trap house cost 13 Respect and 20 opinion.

- **The risk:** the more you claim, the angrier they get. They start to threaten and hit us as they do today. At −70 they are Hostile. They may declare war first.

- **They know what we want:** the claimed places get more guards and a claimed boss hides better. Small: a raid or a killing there is 5 points harder.

- **Taking it back:** you can drop a claim. Half of the opinion comes back, the Respect does not.

- **It stays:** a claim has no end date. A corner stays claimed when a new crew comes. When the person dies or the place is gone, the claim closes and the Respect comes back.

- **At the start of a war** all claims on that gang are chosen. You may add more goals and pay for them. Then the goals are fixed. During the war you cannot make new claims on that gang.

- **They can claim too:** a gang that hates us can claim our corners and places it has found. You see it on Claimed Turf, so you know what they will come for.

### During the war

- There are no fixed steps or phases. You raid, fight for corners, kill and abduct as long as you want, in any order.

- Small attacks on us are handled by the man on the spot, as today. Large attacks ask you.

- Every deed is written in the history of that war, with the man who led it.

### The letters

- **Truce request:** they are tired enough for a truce. The letter says what they want, for example a prisoner back, a place back, money, or only peace.

- **Full offer:** they are at 100% exhaustion and more tired than we are, or all your goals are done. They accept their loss: you get every goal **and** everything extra you took.

- A letter waits on the warboard. It never stops the game and never ends the war by itself. If you go on fighting, a new letter can come after 30 days. [PROPOSED]

- They also send demands when **we** are the tired side.

## 5. Exhaustion and the war bar

Each side has an exhaustion from 0 to 100, for this war only. **The war bar is their exhaustion minus our exhaustion.** Example: they stand at 62, we stand at 28. The bar shows +34.

- **All our goals done:** the bar goes to +100, and they send the full offer.

- **They are at 100 and the bar is above 0:** they send the full offer too.

- **All their goals done, or we are at 100 and the bar is below 0:** they send us their demand. Nothing else happens to us. We keep all our actions and our men stay loyal.

- The war goes on until a letter is signed or somebody gives up.

- After 100 the game keeps counting out of sight. Otherwise both sides stand at 100 in a long war and the bar sticks at 0. [PROPOSED]

### Points

The number is added to the exhaustion of the side that was hit. All [PROPOSED].

| **Deed** | **Normal** | **When it is a chosen goal** |
|--|--|--|
| Corner fight won | 1 | 1 |
| Corner crew wiped out (extra, once a corner) | – | 3 |
| Our crew placed on that corner (extra, once a corner) | 2 | 2 |
| Place raided | 2 | 4 |
| Place burnt or captured (in total) | 3 | 6 |
| Lieutenant captured / **killed** | 2 / **3** | 4 / **6** |
| Commander, made man or City Crown captured / **killed** | 5 / **8** | 10 / **16** |
| Boss, capo or Underboss captured / **killed** | 12 / **18** | 24 / **36** |

- **Killing** gives half as much again, or more. The price is the police: a killing in a war leaves more traces, so a case against the man who did it is more likely. **Capturing** gives fewer points, but he can talk (section 8).

- A place or a seat pays once a war. A raid that is followed by a burning pays 3 in total, not 5.

- Corner fights are the exception. They pay every time, as long as that crew has people.

- Places outside the war cities pay half. A chosen goal always pays in full.

- **Time:** both sides get +1 every 15 days, 40 at most. Waiting does not win a war.

- **Asking much makes you tired:** every 7 goals of ours that are still open give us another +1 every 15 days. Goals are unlimited, and this is the natural brake. The same holds for them. [PROPOSED]

- **Losing ground makes you tired:** every 5 goals that we hold give them another +1 every 15 days. The same holds for us. [PROPOSED]

- **Where it comes from:** a click on an exhaustion bar shows the sum: people lost, places lost, corners, time, open goals, lost ground.

- Take a place back or free a prisoner: half of its points come off again.

- Money and gifts never lower exhaustion.

### Power counts

Count the places and crews of a side in the war cities, at the highest number it had in this war. Multiply the points it suffers. [PROPOSED]

| **Places and crews** | **1–5** | **6–14** | **15–24** | **25–39** | **40+** |
|--|--|--|--|--|--|
| Points count | × 1.6 | × 1.25 | × 1 | × 0.8 | × 0.6 |

Allies in the war count with their side. A cartel counts as 25 at least, and its gangs in the war state count with it. Example: a gang with one house. Its boss as a goal, killed, is 36 × 1.6 = 58 points. Its house, burnt, is 6 × 1.6 = 10. Together 68, so this is a real but short war.

## 6. The people

| **Who** | **What he does** | **What he risks or gains** |
|--|--|--|
| Underboss | Sits in **every** war. His stars count in each of them. Hides. | If he is lost, every war loses his stars. 12 or 18 points for the enemy, double as a goal. |
| Capo of the state | Chosen automatically for that state. His stars count. Hides. | The same, for the wars in his state. |
| Made men of the war cities | Chosen automatically, one for each city. The stars of **all** of them count. | They can also lead an action themselves. |
| Commanders, City Crown, made men | **You** pick them for each action. They lead the team and go themselves. | Reputation, skill and a name. They can be wounded, caught or killed. |
| Luis | Never on the board and never a goal. [PROPOSED] | He stays out of sight. |

- You can change every seat by hand, with the normal seat picker (golden rules 20 and 26). When you put another capo or made man in a seat, the man who is passed over loses loyalty: −8. [PROPOSED]

- An empty seat gives no stars. With no Underboss, capo or made man, your highest man leads and his stars count. [PROPOSED]

- Fear: the street reputation of the capo and the Underboss makes the enemy want a truce earlier (see section 9).

### Actions at the same time

Add the stars of the Underboss, the capo of the state and every made man who leads a war city. More than 15 counts as 15. In the game a man has 2 to 5 stars (lv40). [DECIDED: 15 stars give 7. The steps between are PROPOSED.]

| **Stars together** | **1–3** | **4–5** | **6–7** | **8–10** | **11–12** | **13–14** | **15** |
|--|--|--|--|--|--|--|--|
| Actions | 1 | 2 | 3 | 4 | 5 | 6 | 7 |

- An action is a raid, a killing or an abduction. It is taken when the team leaves and free again when the job is over.

- A corner fight takes no action, only a free commander or made man. [PROPOSED]

- After a job the leader and his team rest. Job and rest together take 15 to 25 days. [PROPOSED] With 7 actions and a shorter rest, big wars are over too fast.

- This number replaces the limit of 3 raids of today, for raids that belong to a war.

- A leader who is lost, wounded or moving gives no stars. With more made men you feel this less.

## 7. Targets, allies and corner crews

### The target list

- One search field, and drop-downs for gang, city and kind (golden rule 34).

- The gang drop-down shows the enemy and every ally of the enemy that is in this war.

- A place we have not found reads for example “a trap house in Compton, ????”. Its first action is SCOUT.

- People we do not know can be chosen by their seat: “their boss”.

### Allies

- Friends of the enemy can join his side, also the cartel above a gang. Our own allies can join ours and lend men, as they do in raids today. Two allies a side at most. [PROPOSED]

- The places and people of an ally pay the same points to the exhaustion of that side. They can also be goals.

- **An ally wants something too:** an ally of ours who fights with us names one goal for himself, for example a corner. If the war ends without it, he likes us less. [PROPOSED]

- **An ally can stop:** an ally of theirs who was hit hard can ask for his own peace and leave the war. [PROPOSED]

### Corner crews

- A rival corner crew has a boss, four dealers and a lookout. You send a commander with a crew of ours. There is one outcome, with no moves during the fight.

- A win gives 1 point and costs them 1 to 3 people. You can come back until all six are dead or gone. [PROPOSED]

- **As a goal:** the goal is done when the whole crew is dead. It stays done, also when a new crew comes. As many corners as you want. In the list you can pick them one by one, or all corners of a district at once. [PROPOSED: the district button]

- **Empty is not ours.** The gang fills the corner by itself, during and after the war, with new named people. This takes 30 to 60 days [PROPOSED]. The new crew can be hit again.

- **Taking the corner:** place a crew of ours on the empty corner, during or after the war. Then the gang is gone from it and sends no new crew.

- **It can fight back:** the gang may attack our crew there, also after the war. If it wins, the corner is theirs again and half of our 5 extra points come off. The goal stays done. [PROPOSED]

- The same happens to our corners. Our lost men are replaced the way the game does it now.

### Driven out of the city

- In a war city, the named seats of the enemy stay empty until the war is over. Corner crews do come back. [PROPOSED]

- The gang is **driven out** when it has no place and no named man left in the city and crews of ours stand on all its corners. Until then its empty corners fill again.

- It is gone from the city map and the lists of that city. It stays active in its other cities and states. It does not return by itself. A gang that lives in this city only is finished for good.

- A loose crew may still turn up without a corner. You can chase it away with a corner fight. It never makes the gang active again. [PROPOSED]

- If other war cities remain, the war goes on there. If not, the war closes as a full win. [PROPOSED]

## 8. Hiding places and the hunt

- **Ours:** choose one or more HQs or safe houses for the Underboss and the capo. In one place you guard one place, but one find shows both men. In two places they need two finds. The Underboss sits in every war but has one hiding place, shown on every tab.

- **Guards:** you can guard every hiding place, with the guards, teams and upgrades that exist today.

- **Being found:** the basic chance is the one of today: 20% for an HQ and 30% for a safe house, each time a scout searches. For every 30 days in the same place add 5 points. [PROPOSED]

- **Moving:** you can move a leader at any time. It takes 3 days, and what they learned is worthless. During these days his stars do not count. [PROPOSED]

- **Theirs:** at the start of a war their boss and commanders hide and read “????”. Clues lead us to the door. Three clues open it: the city, the district, the address. [PROPOSED]

- **Clues** come from a raided place or a captured lieutenant (one), or a captured commander (two). Dead men tell nothing. So you choose each time: kill for points, or capture for clues. [PROPOSED]

- If their boss and a commander hide apart, each needs his own clues.

- The enemy hits only what it has found. This holds for every place and every person.

## 9. Truce, peace and giving up

**Willingness** says whether they say yes. It is a number from below 0 to above 0, and it must be above 0.

| **End** | **When it is possible** | **What happens** |
|--|--|--|
| White truce | The bar is above 0 **and** they are at 50 or more. Fear of our capo and Underboss lowers this 50 to 40 at most. | Each side keeps the goals and claims it holds now. Everything extra goes back. Prisoners go home. |
| Peace with terms | Willingness = the bar, minus the points of what we ask, plus the points of what we give, plus up to 15 when we are much stronger in the war cities, plus 15 when we hold their boss. Above 0 they say yes. | Each side gets what is written: goals, streets, money, prisoners. |
| Full offer | They are at 100 and the bar is above 0, or all our goals are done. | We get every goal and keep everything extra we took. A man we wanted dead is handed over alive, and we decide. |
| We accept their demand | They send it when we are the tired side. | They get what they ask: their goals, a place, money or a prisoner. |
| Give up | Always. The price is shown first. | They keep what they took. We pay money and lose name. |

The numbers in this table are [PROPOSED].

### After the war: a rival

- Every ended war makes the enemy a **rival**. The word stands in its file and on the War Room page.

- Our standing with a rival rises slowly: only a quarter of what a gift or a deal gives normally. So a good standing takes years, many gifts and cooperation. At a good standing the word goes away. [PROPOSED: a quarter; good = +25]

- **The countdown:** one year without war between the two. In that year the enemy declares no war, and its old ladder of threats starts again from zero. [PROPOSED: one year]

- **Breaking it:** you can always declare war again. During the countdown it costs Underworld name, more when the countdown is young. [PROPOSED]

- The grudge of the enemy stays, as today.

### Quiet wars

- A war may last for years. After 90 days without a deed of ours it becomes **quiet**. The enemy then acts half as often, and time and open goals give no exhaustion. The first new deed wakes it up. [PROPOSED]

### The last pop-up

- WON or LOST in large letters, with two columns: what we got and what we lost.

- The history of the war, day by day. Every place and every person is a link.

- The dead and the prisoners of both sides, and who led the most successful actions.

- Old wars stay readable in the War Room.

## 10. The screen

The Underworld gets a sub-tab **War** with three pages: Ongoing Wars, War Room and Claimed Turf. The sketches show the layout only; names and numbers are invented.

### The War Room

A sketch of the layout. The look must follow the style of the game. An empty dot means that this action is in use.

![war_room](reference/war/war_room.jpg)

- **Top:** a tab for each war with its bar number, and a button to declare. The tab lights up when that war hits us.

- **Left:** our emblem and exhaustion. Under it the Underboss, the capo and the made men of the war cities with their name on the street and hiding place. Under them the commanders and made men with one word: free, out, wounded.

- **Middle:** the actions, the search with its filters, the goals and the running jobs.

- **Right:** the same for the enemy: exhaustion, leaders, goals we know, allies and their letters.

- **Bottom:** the war bar over the full width, with TRUCE and GIVE UP.

### Ongoing Wars

![ongoing_wars](reference/war/ongoing_wars.jpg)

- One line for each war of ours: enemy, days, the war bar, both exhaustions, goals, and what happens now. OPEN goes to its tab in the War Room.

- Under it the wars of others, which the game already has in Street War. You can back a side there.

- Finished wars stand in a list behind a button, each with its last pop-up.

### Claimed Turf

![claimed_turf](reference/war/claimed_turf.jpg)

- **Left:** every gang, motor club and cartel we claim on, with the number of claims. Drop-downs for kind and city. Under it: who claims on us.

- **Top:** the chosen one, its opinion, what we paid, what it is worth in points, and DECLARE WAR.

- **Middle:** three columns: Locations, Crew corners and Heads. Each line is clickable. **+ CLAIM** opens the search list.

- During a war the same lines show the state: open, burnt, taken, killed.

- **On the map:** a colouring that shows the districts where we have claims (a chip in row176, v176). [PROPOSED]

### The clicks in the War Room

1. Click a commander or a made man.

2. Click the action: Raid, Corner fight, Kill or Abduct.

3. Click the target. The list shows only what fits this action.

4. The normal screen opens with the man and the target filled in: the raid planner for a raid, the person’s pop-up for a killing or an abduction. Choose the team. A saved team is ready.

5. Send. You come back to the War Room, not to the jobs page.

You can also start with a target and then choose the action and the man. Both ways open the same window.

## 11. What the game already has

Use these parts. Look each one up with: python3 tools/codemap.py and the version.

| **Part** | **Version** | **Use it for** |
|--|--|--|
| Threat ladder of the gangs, scouting, found buildings | v138 | Enemy moves. Found = found138. A war replaces these moves for that enemy. |
| Threat ladder of the cartels, prisoners of theirs | v139, v139b | Cartel moves. What a captured man of ours gives away. |
| The news of a found house goes up their ranks | v248 | Who of them knows a hiding place. |
| They come for a house, security teams | v244 | Attacks on our places and the guards. |
| HQs, guards, stances, attack on an HQ | v86, v87 | Hiding places (hqs86). |
| Raid planner, targets, allies in a raid | v92, v94, v95 | Raids (open94, HSBY92, end92). Raid limit V94.board = 3. |
| Kill, abduct, prisoners, questioning | v46 | The person’s pop-up (blood46, res46, addPr46). |
| One strength, nerves, saved teams | v262 | Strength of both sides, quick teams (man262). |
| After a job, wounds, small attacks | v263 | Results of a job. The man on the spot. |
| The trees of all organisations | v118b | Named seats, the fallen, replacement, friends and enemies. |
| 🎩 Respect, the purse | v228 | The price of goals (add228 is the only way a purse moves). |
| Opinion and grudge of a gang | v82, v243 | What a claim costs with them (rel82, addRel82; by243 writes it in the ledger). The opinion in the ledger fades in 360 days, but the claim stays. |
| Rank and city of our men | v169 | Who is capo of the state and made man of the city (men169, capos43c). |
| Demands and the bar from red to green | v225 | A model for the peace letter. Now only for quarrels of our own people. |
| Seat picker, by my word, ranks | v98, v129, v50 | Every seat in the War Room. |
| Rival corner crews | v39 | Who stands on a corner (streetCrews39). Today they are bought or leaned on. A bought crew already takes the corner from the gang (G.v39.fl): use the same way for a placed crew. |
| Skill from a job, gifts to a name | v122, v50, v40 | What a leader earns (rep40 = street reputation). |
| Police traces and cases | v140, v142–v144 | Heat and cases. |

**New work:** the war record, points and exhaustion, goals, letters, clues, enemy goals, the fight between two corner crews, and the page itself.

### Facts measured in a new game

- 576 places to raid, over 234 organisations. **198 of them have only one place.** About 13 big gangs and clubs have 7 to 49. Each cartel has 4 to 6.

- All 266 organisations have a tree of about 10 named people or more. So goals about people work everywhere.

- In a measurement before v261 a middle empire paid 84 demands of 84 and never fought. It was not measured again.

## 12. Rules for the builder

- **Names:** the word “war” already means a bad mood (opinion −70 or lower), and “War room” is already an upgrade of an HQ. Call the bad mood **Hostile**. War means only a declared war.

- **Old saves:** a gang that is “at war” now becomes Hostile. No war starts by loading a save. State is made on first use (a vNNFix), never in newState.

- **No double attacks:** while a war runs, the old moves of v138 and v139 for that enemy stop. The war makes them.

- **Losing face:** the Underworld name is v115 (levels). The price for breaking the countdown goes there.

- **Jobs are sent, not played.** No cards or moves during a fight.

- **Where:** the sub-tab War in the Underworld, not as the first one [PROPOSED]. A new sub-tab or section brings the tests v65 and v81 in line. No city and no gang by name in the code.

- **Screen:** one view, no scrolling, a box = name + state, explanations behind an ⓘ of 1 or 2 sentences, filters as drop-downs, text about 22 px at 2515 × 1331. Both windows: actions of the map window go through CMDS.

- **Calm:** several wars must not flood the owner. Small hits go to the history and the gathered line. At most three urgent cards.

- **Police:** a war makes cases **more** likely, most of all killings. Raise the chance in v140 for deeds of a war. A new deed goes into the open case of the same man when he has one, so there are heavier cases and not fifty small ones. [PROPOSED]

- **Driven out:** never delete or change the gang’s own data, its tree or its cities. Names and seats are read by position, and old saves depend on it. Keep a mark “driven out of this city” in the war record, and let the readers of power, corners, targets and enemy moves respect it.

- **Family Firewall:** a child is never a target, a goal or a member of a team.

- **Tests:** only the test of the version and what it changed. The big test runs only when the owner asks. Say in the report what was not tested.

### The versions to build

These are versions of the work, one after the other. They are **not** steps in a war.

| | **Version** | **Contains** | **Done when** |
|--|--|--|--|
| 1 | The war | Claims and the page Claimed Turf, Ongoing Wars, declare, tabs, goals with search and their price in Respect, enemy goals, points, exhaustion per war, the bar, letters, truce, peace, give up, last pop-up and history, the rival and the countdown. The old “war” becomes Hostile. | An old save loads. A full offer, a truce, a peace with terms and a give up each work, and fighting on after 100% works for both sides. |
| 2 | Command | Leaders chosen automatically, stars and actions, the five clicks, more cases from killings, men earn name and skill, allies on both sides with the gang filter. | The limits hold with two wars. A second raid takes few clicks. |
| 3 | The hunt | Hiding places, moving, being found, clues, for both sides. | They never hit a place they have not found. We can find a boss. |
| 4 | Corner fights | Our crew against theirs, again until they are gone. The gang fills the corner, or we place our crew and hold it. Driving a gang out of a city. | A crew comes back later, but not when the gang is driven out. The gang is still active elsewhere. |
| 5 | Balance | Measure and set the numbers. A book of all wars. | Small, equal and big wars are all worth playing. |

- Version 1 is the largest. Split it in two if it grows: first the war itself, then the letters and the last pop-up.

- The owner should play after version 3. Without the hunt he cannot judge the idea.

- Before version 1, measure with tools/tests/balance.js if paying still beats fighting. If it does, nobody needs a War Room. Fix that first.

### What a rough simulation showed

This was a small model of the points only, with 800 invented wars a row. It is **not** the game. A job with rest takes 15 to 25 days here.

| **War** | **We get the full offer first** | **Middle day of it** |
|--|--|--|
| Small player, one leader with 3 stars, against a gang with one house | 92% | 222 |
| The same small player against a big gang (22 places) | 8% | 280 |
| Middle player (9 stars) against a gang with one house | 100% | 41 |
| Middle player (9 stars) against a big gang | 99% | 97 |
| Middle player (9 stars) against a cartel with its gangs | 30% | 108 |
| Big player (15 stars) against a big gang | 100% | 42 |
| Big player (15 stars) against a cartel with its gangs | 86% | 67 |
| Big player (15 stars) against a gang with 49 places | 96% | 60 |

- At normal speed a day takes 4 seconds, so 100 days are less than 7 minutes.

- **A war with only corner goals** is not too easy, only slower. A middle player who wants 7 corners of a big gang wins after about 143 days, a big player after 60. Wanting 15 corners takes the middle player about 265 days, and then he does not always win. A small player with one commander does not win it.

- **More goals, more risk:** a middle player who asked a big gang for 60 goals won 100% without the extra tiredness and 93% with it. Against a cartel with its gangs he won with 6 goals, but almost never with 15 or more.

- **To measure:** 6 small goals against a cartel were won every time, in about 95 days. All goals done is a full win, so a small list may be too easy against a strong enemy.

- **A cartel with its gangs is a real opponent.** A middle player loses most of these wars. So the cartel must bring its gangs.

- **Against street gangs it is still too easy** for middle and big players. The enemy must choose good goals and hit back harder. Only killing people is no trick: it wins about as often as mixed orders, and a little slower.

## 13. What Stellaris does, and what we take

The owner asked to compare. The official wiki could not be opened, so this comes from the makers’ dev diary 93 (2017) and from players. The game has changed since then. Exact numbers were not found.

| **Stellaris** | **Our plan** |
|--|--|
| Exhaustion from 0 to 100 for each side: losses, occupied places and time | The same. |
| A loss counts by the size of your fleet | The same: power counts (section 5). |
| More claims make you tired faster. Occupied claims make the other side tired faster | **New in this plan.** |
| At a status quo you keep only what you hold **and** claimed. The rest goes back | **New in this plan**, for the white truce. |
| Defenders may still claim during the war, attackers may not | **New:** when they attack us, we have 30 days to choose goals. |
| Exhaustion does not decide a surrender alone. Strength and occupied places count too | **New:** willingness also counts strength and their boss. |
| Players complain that allies have no say in how a war ends | **New:** an ally names a goal and can leave a war. |
| At 100% a side can be forced into peace after 24 months | **Not taken.** The owner decided: we can always fight on. |
| A truce of 10 years | **Changed:** a countdown of one year, and you can break it. |

## 14. The last two answers

- **A gang that lives in one city only** is finished for good when it is driven out. It stands in the book of wars. [DECIDED]

- **The goals are paid with 🎩 Respect.** [DECIDED] A new game earns 2.3 a month (measured), so a first war of 18 takes about 8 months.
