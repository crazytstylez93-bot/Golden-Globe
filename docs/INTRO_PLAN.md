# Golden Globe: intro tutorial, buyout and shop window

For the chat that works on the game. Follow the repo's GOLDEN_RULES.md.
Numbers marked (new) are proposals; the game has no rule for them yet. The money targets per step are new too.

## 1. Shop window (both pizzerias and Nonna's Cuts)
- Things overlap now. Replace the two long lists with three small boxes in the style of the TOTAL PROFIT A MONTH box: INCOME (total), COSTS (total), TOTAL PROFIT A MONTH.
- Clicking INCOME or COSTS opens a pop-up with every line and the total.
- Make Value, People, Jobs on a job, Guards, City, The family, Jobs and Vehicles clean small boxes in the same style. Details go in their pop-ups.
- No overlap and no cut-off titles.
- Bug: Nonna's Cuts shows a pizza slice as its picture.

## 2. Buyout
- The pizzerias and Nonna's Cuts are active from the start. La Cattedrale takes no profit yet.
- Nonna is head of the holding (not Luis), with another elder as co-founder (suggested: Uncle Paolo).
- Luis can buy the head position. From then on the profit goes to La Cattedrale.
- Price (new): Nonna's 80% share $169,000, pizzeria head $14,000, Nonna's Cuts head $7,000, notary $25,000. Total $215,000.
- Branch heads and operational managers keep their positions.
- Monthly split of each branch's profit (already in the game): head 10%, operational manager 5%, holding 85%.

## 3. Intro tutorial (before the first story pop-up)
Raids and heists pay exactly what they pay in the game. No fixed tutorial payouts. Buildings are ready at once, so the player never waits.
The NEXT button stays locked until the step's jobs are done AND the money target is reached. The target counts all money EARNED in the tutorial, so buying things never lowers it. If the player is short, offer another raid or heist. The pizzerias and Nonna's Cuts pay Luis nothing here.

| Step | Do | Total earned to unlock next |
|---|---|---|
| 1 | One heist | $10,000 |
| 2 | One heist, one raid | $50,000 |
| 3 | Two raids | $150,000 |
| 4 | Trap house, guards, bagging crew, car, first corner crew, one raid | $250,000 |
| 5 | Raids, second corner crew | $375,000 |
| 6 | Raids, third corner crew, ongoing drug deal through the trap house | $500,000 |

Real payout ranges in a new game (before scouting):
- Small heists: liquor store on Crenshaw $9,562 to $32,319; food-truck safe $7,307 to $33,354; boat-rental cash box $2,493 to $24,360.
- Front raids: about $5,000 to $60,000.
- Trap house raids: about $17,000 to $190,000.
The exact amount differs per new game. A crew cut or a car that is too small can lower what comes home.

Costs from the game:
| What | Cost |
|---|---|
| Trap house (apartment or row house) | $115,000 |
| 2 guards | $3,000, then $5,000 a month |
| Bagging crew of 4 | $2,000, then $3,200 a month |
| Stock car | $4,000 |
| Each corner crew (crack line $12,000 + 5 hands $2,500) | $14,500 |

Step 4 costs $138,500 in total. The two later crews add $29,000. After $500,000 earned, all purchases and the $215,000 buyout, about $117,000 is left, before monthly wages.

## 4. Each step: picture prompt and text
Add to the END of every prompt:
"Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces."

### Step 1: The First Score
**Prompt:** A young man and two friends in a parked 2026 sedan at night in South Los Angeles, watching a loading door, a phone glowing on the dashboard.

Four hundred dollars is all you have. The ovens are cold and the rent does not care. Adri, Silk and Vic wait in the car with the engine off. Across the street a door is left open every night at the same hour. You have watched it long enough. Tonight you stop watching.

### Step 2: No Going Back
**Prompt:** A crew in dark hoodies moving through a back alley at night toward a lit stash house, one carrying a duffel bag, a lookout on the corner with a phone.

The first money is hidden under a floor tile. It did not last one night without making you want more. A second job is waiting, and this one has a safe. After it comes a house where other men keep their cash. They will know someone came. Make sure they do not know who.

### Step 3: Two Doors in One Week
**Prompt:** Two black 2026 SUVs stopped in a wet street at night, men stepping out toward a row house with barred windows, warm light behind the curtains.

Word travels fast on Florence Avenue. Two crews have heard that somebody new is taking things. You can wait for them to find you, or you can knock first. Two houses, two nights, no mistakes. Your people look at you before they open the car doors. That look is worth more than the bags.

### Step 4: A House of Our Own
**Prompt:** Inside a modest trap house at night, a kitchen table with scales and sealed bags, two baggers at work, a guard by a reinforced door, one young man at a street corner seen through the window.

Cash in a shoebox earns nothing. You buy a house with a strong door and put a man behind it. Four pairs of hands sit down at the kitchen table. On the corner your first crew starts to sell. By morning there is money you did not have to steal. This is no longer a job, it is a business.

### Step 5: The Second Corner
**Prompt:** A South Los Angeles street corner at dusk, a new crew of young men under a streetlight, a 2026 delivery car waiting at the curb, a pizzeria sign glow far behind without lettering.

One corner feeds the house. Two corners feed the family. The crews you hit want their money back, so you take more of it first. Your second crew stands under a light that used to belong to someone else. The baggers work late and nobody complains. You start to count in weeks instead of nights.

### Step 6: The Operation
**Prompt:** A young man at a window of a dark upstairs room at night, three street corners visible below, a ledger and a phone on the table, stacks of cash under a warm lamp.

Three corners now answer to your house. The product goes out in the evening and the money comes back before dawn. A buyer wants the same order every week, and you shake on it. There is enough in the bag to sit at any table in this family. Nonna has said nothing, which means she knows. On Saturday night she asks you to come to the pizzeria after closing.

## 5. Finish
The button on step 6 opens the current first story pop-up, "The Family Table" (Chapter I).
Change needed there: today it signs Virelli Cultural Holdings that night. Nonna must sign as head with the elder co-founder, and Luis buys the position with the tutorial money.

## 6. The six picture prompts, ready to copy
Save each as WebP, 1920x1080, in `images/banners/`. The game shows it by itself.

*The six pictures are in the game since v324.*

**`intro_1.webp` · The First Score**

```
A young man and two friends in a parked 2026 sedan at night in South Los Angeles, watching a loading door, a phone glowing on the dashboard. Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces.
```

**`intro_2.webp` · No Going Back**

```
A crew in dark hoodies moving through a back alley at night toward a lit stash house, one carrying a duffel bag, a lookout on the corner with a phone. Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces.
```

**`intro_3.webp` · Two Doors in One Week**

```
Two black 2026 SUVs stopped in a wet street at night, men stepping out toward a row house with barred windows, warm light behind the curtains. Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces.
```

**`intro_4.webp` · A House of Our Own**

```
Inside a modest trap house at night, a kitchen table with scales and sealed bags, two baggers at work, a guard by a reinforced door, one young man at a street corner seen through the window. Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces.
```

**`intro_5.webp` · The Second Corner**

```
A South Los Angeles street corner at dusk, a new crew of young men under a streetlight, a 2026 delivery car waiting at the curb, a pizzeria sign glow far behind without lettering. Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces.
```

**`intro_6.webp` · The Operation**

```
A young man at a window of a dark upstairs room at night, three street corners visible below, a ledger and a phone on the table, stacks of cash under a warm lamp. Present day, 2026, with 2026 cars, phones, clothes and lamps. A vintage oil-painted film poster in the mood of The Godfather, dark espresso, bordeaux and antique gold, wide 16:9 (1920x1080). Main subject in the middle third, darker edges, no text, logos, watermark, flags or recognisable real faces.
```

## 7. How it was built (v321b), and where it differs from the brief
- The cheapest car the game sells is $3,500, so the stock car costs that instead of $4,000. The guards cost what the game asks (about $1,900 to $2,400).
- A job can fail: the chance stands on the button's row. Never the first job, never two in a row, nobody is hurt, only the price of the job is lost.
- What a job does to gangs, police files and heat does not carry over into the game: the game starts clean. What stays is the money, the friends (since v337 Adri, Silk and Vic, nobody else), the trap house, the guards, the bagging crew, the car, three corner crews and the weekly order.
- SKIP THE INTRO was added (not in the brief). The chair can also be bought later, in the file of a shop or of the holding.
- The money boxes INCOME, COSTS and TOTAL stand in every building file, not only in the three shops, so all files look the same.

## 8. Since v327: played freely
His words: "i want to do the raids or heists myself so when i finish one it gets linked to the story". This replaces the target list and the buying in the window (section 7, points 2 and 3).
- The window shows the story, the list, the jobs and the money earned. It can be closed; the button bottom right opens it again, and it comes by itself when a step is done.
- A heist, a raid, a trap house, guards, a bagging crew, a car, a corner crew or a deal counts the moment it happens, wherever it was done; what was done early counts for the next step.
- Money earned = cash from jobs, the fence, the corners, deals, rewards. Buying never lowers it.
- The jobs are real: time runs, heat, police files and angry gangs stay. The first job never fails, never two in a row; a failed one is called off, only its price is lost.
- The family's stories and dinners wait until Nonna's table.
