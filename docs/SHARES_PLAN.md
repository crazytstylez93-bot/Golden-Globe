# Going public: one co-founder, investors, the shareholders' table (🔲 PLAN, his answers worked in, waits for his go)

> **Version numbers (31 December 2026):** the game stood at v346 when the building began, so every number in this plan and in `docs/briefs/` moves by seven: v340 = **v347**, v341 = **v348**, v342 to v344 = v349 to v351, v345 = **v354**, v346 = **v355** (built), v347 = **v356** (built) (v352 became the pay bar of a hit, v353 the pictures).

Session 125, 30 December 2026. His words, in short: one co-founder only (also on the signed papers), who buys himself in; founding a new holding costs money; a holding that makes enough a month can go public with a button to the right of the founders; a click tells what it means, the price of a share and the investment it needs; at most ten major shareholders meet every quarter, their opinion rises and falls, the share moves every month; founder, co-founder and heads always keep 51%; about 1,500 investors from small to very large, each drawn by the kinds of branches and how much of the holding they are.

**His answers, 30 December 2026 (they replace the first proposal):** Luis 71%, co-founder 9%, 5% for each Head of Board; after the bell Luis never under 21%, the co-founder 5%, the public 49%, and the heads share the other 25%, a head with more profit slightly more. Worth = yearly profit × 10, if plausible: it is (› 3). **Shareholders never know that we wash, and the washing goes on.** The money of the bell builds inside the holding. Every holding has its own pot, filled by its branches; once a quarter 10% can go to another holding, counted by the game, and that lowers the profit the table sees.

**Every other number here is [PROPOSED].** Pictures: `tools/mockups/going_public.html` (four screens) and `tools/mockups/money_and_exchange.html` (four more: who has what, sponsor, the 500, a person's ledger).

## 1. How it works today (read in the code, measured in a running game)

| Piece | Today |
|---|---|
| Owners | Luis 80%, two co-founders 10% each (`hd35(h).f`, two places). Both are needed to sign (`sign35`). |
| What a co-founder pays or gets | Nothing. The 10% stands on paper; only heads (10%) and managers (5%) are paid (`monthly35`). |
| Founding a holding | $25,000 for the notary (`FOUND35`), the same for all six. |
| Profit a month | `brMoney35(branch)`, the last 13 months a branch are kept (`G.v238.h`): enough for a 3-month average and for growth. |
| Going public | One button in Finances › Stock Market, only for Virelli Cultural Holdings (`ipo20`, from v20). It counts the sales of ALL fronts and HQs, of every holding. |
| The share price | A wave from the seed (`px20`). Nothing we do in the holding moves it. |
| Shareholders | None. |
| Investors | 10 people in the whole world have that job. |

**Three faults found on the way:**
1. **The old button is a money machine.** Test: 103 buildings that leave $3.5M a month. The bell paid $285M, and then the "70% we keep" could be sold as ordinary shares for another $760M. All clean, and 0% left.
2. **Virelli Construction always shows $0 profit**, whatever its houses and projects earn. As it is now it could never go public.
3. **Nonna stands twice** in the first hour: as the head (80%) and as co-founder (10%).

## 2. One co-founder who buys in

| Holding | Heads | Luis | Co-founder | Heads together | After: Luis | Co-founder | Heads together | Public |
|---|---|---|---|---|---|---|---|---|
| Cultural Holdings | 4 | 71% | 9% | 20% | 21% | 5% | 25% | 49% |
| Administrative Trust | 3 | 76% | 9% | 15% | 21% | 5% | 25% | 49% |
| Del Mare | 7 | 56% | 9% | 35% | 21% | 5% | 25% | 49% |
| Sangue Verde | 5 | 66% | 9% | 25% | 21% | 5% | 25% | 49% |
| Construction | 1 + Luis | 86% | 9% | 5% | 33.5% | 5% | 12.5% | 49% |
| Santo Nero | 6 | 61% | 9% | 30% | 21% | 5% | 25% | 49% |

- His rule read literally: 5% a head, so Luis is what is left. In Construction Luis is the head of the Projects branch himself, so that part is his as well.
- **After the bell, "slightly more":** the heads stand in order of their branch's profit, half a per cent between two places, together always 25%. Cultural Holdings: hotels 7 · funerals 6.5 · pizzerias 6 · butchers 5.5. The order is made again every January.
- We may sell less than 49%: what is not sold stays with Luis.
- **Luis alone no longer has the majority** (21% of 51%). So the share belongs to the SEAT, not to the person: who loses the seat, leaves or dies hands it back, and until somebody new sits there Luis votes with it. That is how the 51% stays ours for good.
- The heads keep their monthly 10% of their own branch and the managers their 5% (`monthly35`); the share pays only when the pot pays out.
- **Founding price**, by what the holding does. **Luis pays all of it first**, with the dirty / clean slider that is in the game already (`DEAL72` row, `KD300` kind "deal": the slider, the chance to be found out in a year, the ways to hide it). The co-founder's 9% is a debt.

| Holding | Founding | Co-founder owes (9%) | Back to Luis a month, 12 months, clean |
|---|---|---|---|
| Santo Nero Record Label | $150,000 | $13,500 | $11,375 |
| Virelli Construction | $200,000 | $18,000 | $15,167 |
| Sangue Verde Agrotek | $250,000 | $22,500 | $18,958 |
| Del Mare Import Group | $300,000 | $27,000 | $22,750 |
| Virelli Administrative Trust | $900,000 | $81,000 | $68,250 |

- **Two streams bring it back, together exactly the price:** the holding pays its 91% in twelve equal months out of its pot; the co-founder's 9% of each month's profit goes to Luis until the debt is gone. A holding with $100,000 a month: a debt of $27,000 is gone in three months. Too little in the pot: it pays what it has, the rest moves to the next month.
- **It lands on Luis's secret accounts** (› 3c), like everything that is for Luis. So a holding founded with dirty money comes back clean once, without the 10% fee; the price for that is the chance on the slider.
- The co-founder can be anybody who may be one today; nobody has to be rich first.
- The co-founder now earns: 9% of every payout, 5% after the bell.
- **Papers:** one signature line for the co-founder, "bought in for $X on (date)"; every Head of Board is named with their 5%.
- **Old saves:** the first co-founder stays, the second is bought out and gets the money and a thank-you. In Virelli Cultural Holdings that is Nonna: her part goes with the $215,000 chair, Paolo stays.

## 3. Going public

**Where:** Operations › Business › Holdings. In the page and in the window of a holding, to the right of the co-founder: 🔔 GO PUBLIC. Not ready: a grey button that says what is missing.

**When:** $260,000 a month left after board pay (average of 3 months) · 2 branches open · 3 months without a loss · Legal name level 3 · a co-founder and all heads seated.

**What it is worth:** profit a month × 12 × 10. The holding of the test (19 buildings) leaves $469,032 a month after board pay:

| | |
|---|---|
| Worth | $56.3M |
| Shares | 2.8 million, so a share starts around $20 ($20.10) |
| 49% sold | $27,579,064 |
| The bank that sells them, 7% | −$1,930,534 |
| Auditors, lawyers, the exchange, paid first | −$1,500,000 |
| **Left, clean** | **$24,148,529** |

**Checked against real companies (searched 30 December 2026):**

| | Places | Profit a year | Raised |
|---|---|---|---|
| Lowest door of Nasdaq (Capital Market, net income rule) | | $750,000 | the public part must be worth $15M (since January 2026) |
| Kura Sushi, 2019 | 22 | $1.7M | 2.9M shares × $14 = $40.6M |
| GEN Korean BBQ, 2023 | 34 | $11.4M | $43.2M |
| Portillo's, 2021 | 67 | $12.3M | $405M |
| **Ours at the lowest door** | about 11 | $3.1M | **$15.3M** |
| **The test holding** | 19 | $5.6M | **$27.6M** |

- **Why $260,000:** at × 10 and 49% the public part is then worth $15,288,000, just over the real $15M. The first proposal ($250,000) gave $14.7M: just under. After the bank and the papers $12.7M is left. A holding of only small shops needs about 11 buildings, four hotels reach it alone (the second branch is still needed).
- **× 10 is plausible, on the careful side:** GEN sold at about 34 times its yearly profit (4.14M shares were 12.8% of the company, × $12); listed restaurants and hotels stand near 30 times the profit expected next year, food makers 17 (Damodaran). Ours is a small family business that keeps the last word, so it starts lower and can climb to 18.
- **Costs:** a bank took 7% on more than 90% of the IPOs of $20–80M (1995–98); all costs together averaged 7.2% in 2025, over 20% for some small ones. Ours: 12.4%.
- Real companies sell less at once (GEN about 13%). 49% is his choice; the slider may stand lower.
- Today's rule (8 × yearly SALES) would say $299M for these 19 shops.
- Not read: Ritter's tables of all IPOs (the site is blocked in this session).

**Three steps:** ① the papers (30 days; the auditors read the open book, › 3b) → ② the tour (three dinners in three cities, choose whom to charm; each good one lifts the price up to 15%) → ③ the bell (a show, the first price on the board).

**The price each month:** it walks a third of the way to "profit × 12 × how much they believe in us". That last number starts at 10 and lives between 6 and 18: growth −3 to +4 · the table −2 to +2 · the name of the branches 0 to +2 · trouble (raid, closure, case, death) −4 to 0 · the wind of the sector ±1 (hotels, media, pharma … the sectors of our Stock Market).

**What it costs us, so that it is a choice:**
- A dividend every quarter (0, 25, 50 or 75% of the profit), and Luis gets 21% of it instead of 71%. A quarter of the test holding, 10% sent away, half paid out: Luis $132,970, the co-founder $31,660, the heads $158,298, the public $310,264.
- The shareholders look at growth and trouble, **never at the washing** (› 3b).
- Bad news is public: a raid costs money and price.

## 3b. The pots

- **One pot a holding**, from the day its papers are signed. First thing out of it: the founding money of Luis (› 2). Every month its branches put in what is left after board pay; the pop-up shows what each branch brought. The money of the bell goes into the same pot.
- **Three ways out, no fourth:** 🏗️ build (buy, upgrade, open a branch of THIS holding) · 🤝 10% to a sister · 💵 a payout by the shares. A private holding pays out whenever Luis wants (71 / 9 / 5 / 5 / 5 / 5), a listed one only at the table.
- **The 10%, once a quarter, counted by the game:** 10% of the profit of that quarter. It is taken before the dividend and the table sees the profit without it: test holding $1,407,095 → sent $140,710 → they see $1,266,386. GROWTH and DIVIDEND do not like it, CALM does not mind, and the share price feels it for that quarter.
- **Why of the profit and not of the whole pot:** after the bell the pot holds $24M; 10% of that is more than the whole profit of the quarter, so the table would see a LOSS of $1.1M. The investors paid to build here.
- The sister may build with it, but it never counts as HER profit: else two holdings push each other onto the exchange.
- **What changes for the rest:** the profit no longer lands in the shared Holdings account by itself. That account is from then on **La Cattedrale's clean account** (› 3c); it lives on the washing, the rents and what else comes in. Old saves: the pots start empty, and every clean dollar of today stays there.
- Buying from the pot is one choice in the pay window (`sp137` / `MIX300`): FROM THE POT · CLEAN · DIRTY.
- **Trap (measured):** what the month books for all buildings and the sum of the branches are not the same number (a test month booked $4.4M, the branches say about $3.5M). The pot must take what was really booked; the test proves shared account + pots = the same total as before.

**The washing stays ours alone (measured).** $628,236 washed through a hotel: $571,694 landed in the shared clean account (La Cattedrale's from now on), the profit of the hotels stayed $381,362 to the dollar. So the washed money already stands outside the profit, and it never goes into a pot:
- **The open book:** sales, costs, profit, pot. That is all the table ever sees.
- **Our own book:** the washing, for Luis and his money people. The page Laundering stays as it is: same shops, same room, same fee. A listed holding washes as much as before.
- **The auditors of the first proposal are gone.** No shareholder asks, finds out or loses trust because of washing. One old small event does the opposite (`EV255_S`, "A shareholder asks … why {shop} earns more than it can sell"): it is taken out.
- The police stay what they are today: they can still follow money. When a case opens, the table hears "trouble with the law", never which kind.

## 3c. Who has what: La Cattedrale, the holdings, Luis

- **La Cattedrale has the first money, in two purses:** dirty (`G.dirty`) and clean (`clean()`, the shared account of today). Washing moves money from the first to the second; nothing washed ever lands in a holding.
- **The bar on top:** DIRTY · CLEAN (both La Cattedrale) · HOLDINGS (all pots together) · then what is there now. A click on any of them opens one pop-up (today `n67|clean` / `n67|dirty`): La Cattedrale dirty and clean, Luis's secret accounts, and a row for each holding: in the pot, and of that the part in $ and % of Luis, the co-founder, the heads together (click: each head) and the public; under it the founding money that still comes back.
- The parts are what each would get if the pot paid out today. They become real money at a payout; Luis's part goes to his secret accounts.

**Luis's secret accounts ("the money for Luis always goes to secret bank accounts").** "Luis's own account" of today becomes numbered accounts abroad.
- **Everything for Luis goes there by itself:** his share of every payout and dividend, the founding money that comes back (from the holding and from the co-founder) and the monthly draw (`V36.draw`). Nothing for Luis ever lands on a clean account that others can see.
- **The bell is not for Luis:** what the public pays goes into the pot of the holding, to build with (› 3b).
- **`G.v36.luis` stays the one total,** so the bar, The Books and the month's closing keep working; `G.v340.sec` says how it is divided {bank: balance}. Always: the sum of the accounts = `G.v36.luis`.
- **The first account opens by itself** with the first dollar for Luis, or in an old save with his whole balance of today. More through a lawyer, at today's price (`openCost190`: $20,000 with a lawyer for it, $40,000 without). Banks [PROPOSED], only a name in a table, no city or outfit needed there: Switzerland, Liechtenstein, Portugal, Monaco, Cayman Islands, Panama, Singapore. A drop-down says where new money goes: one bank, or spread over all.
- **BRING HOME:** a loan of the bank to La Cattedrale's clean account, the way of Banks Abroad: 2% fee, 3 days [PROPOSED]. It replaces the free and instant button "Luis → Holdings". It is clean money, so without the monthly limit of `loan190`.
- **Secret means:** the table, the public, the co-founder and the heads see Luis's share in %, never the accounts. The organisation cannot spend from them. The police can find one, but almost never (› 3f, v345); until that version nobody can seize them, as today. They are NOT the accounts of Banks Abroad (`G.v190.acc`): those hold parked dirty money of La Cattedrale, and the letter of the prosecutor (`subPop190`) goes only to those.
- Shown: in Who has what, and as a block on top of Finances › Banks Abroad.

**Sponsoring: La Cattedrale gives a holding clean money.**
- One slider, 0 to 100% = the chance that it looks weird on the numbers; under it the amount. chance = 1 − e^(−1.2 × what we gave this holding in twelve months, this gift included ÷ its sales of a quarter). Many small gifts count together.

| Holding | Sales a month | 5% | 10% | 25% | 50% |
|---|---|---|---|---|---|
| Three pizzerias | $197,175 | $25,284 | $51,936 | $141,809 | $341,678 |
| Cultural Holdings (test) | $3,120,690 | $400,176 | $821,994 | $2,244,416 | $5,407,744 |
| Sangue Verde (test) | $6,210,040 | $796,334 | $1,635,733 | $4,466,293 | $10,761,179 |

- The $821,994 that is 10% at Cultural Holdings is 81% at three pizzerias: the size of the holding decides, as he asked.
- Looked weird: within a year the tax office finds it, like the trails of v300 (`month300`): a money case, the gift itself stays. The table hears "trouble with the law", never that it was a gift of ours (› 3b).
- The gift is money in the pot, never profit: it lifts neither the worth nor the moment to go public.
- **Buying a building for a holding:** the pot pays first. Too little in it: La Cattedrale pays the rest; the clean part counts as sponsoring, the dirty part keeps the slider of v300. A listed holding takes no dirty money.

## 3d. What everybody earned with us

- **One ledger a person**, for everybody of Bone 17, the holdings and La Cattedrale: date, for what, from whom, share, money; totals by kind; this month, this year, always. It opens from the person page (💰) and from the money pop-up; Finances › The Books has the list "who earned the most" with drop-downs (Bone 17 / Holdings / La Cattedrale, month / year / always). Names and faces open the person page.
- **What the game knows today:** wages, the corner shares of the crew above a corner (`pay308`), the pay of heads and managers (`G.v35.pl`) and the officials (Bribe Ledger) are already counted by name when they are paid. **The crew's cut of raids (40%) and heists (30%) is one lump sum**: from now on it is divided over the people who went, the leader a double part. Artists, lawyers, specialists and gifts get their line where they are paid.
- Kept small: totals by kind and by month for everybody, the last 40 lines a person.
- **It starts at zero in an old save:** what was paid before was never written down by name, and we do not invent it.

## 3e. The Pacific 500

- **Finances › Stock Market becomes a list of 500 companies:** the 16 of today plus 484 new invented ones (no real names), 14 sectors (food and technology are new). Number, places won or lost, share, month, year, worth; search, drop-down of sectors, "+ more".
- **We go public: ours comes in at the place its worth gives, and number 500 drops out for good.** A second holding: again one out. Ours never leaves the list; the worst that can happen is number 500.
- **All numbers move:** theirs from the seed (their own wave, the wave of their sector, a yearly drift, and the shocks of our jobs that the game has already), ours from what we really do (› 3).
- **Checked with a trial market:** worth by place = $300 billion ÷ place^1.48. The lowest door ($31.2M) comes in around number 490, the test holding ($56.3M) around 350, a worth of $250M is 131, one billion is 50. In a month the middle company moves 8 places. All 500 counted three times over: 3 milliseconds.
- It is an exchange of our own: on the real Fortune 500 the last one has sales of $7.5 billion, no holding of ours would ever get in.
- Nothing about them is stored (seed and day); shares can be bought in all 500, as in the 16 of today.

## 3f. The long hunt: can the police find a secret account? (v346)

His words, 30 December 2026: "the cops could find it but it should take much linking and research? Like real life? Almost impossible?" [DECIDED: possible, almost impossible.] The picture: `tools/mockups/case_boards.html` › Zürich (the first draft: `secret_accounts.html`).

**His answers, 30 December 2026 [DECIDED]:** all six ideas.
1. The six links: yes, "make sure this is all possible". Checked in the code: the file, its step, the threads, the early warning and the choices exist. New are only the numbered accounts with a bank and a banker (v340) and the six links themselves.
2. The habits: yes. 3. The hunter with a face: yes.
4. The banker dinners go into the **agenda by themselves, as ready-made three-day trips there: "Strictly business with the Notario"**. Luis and Dott. Belardi, nobody else; one a year for each account; a click moves or skips one. Reuse: trips `G.v43b.trips`, `plan43b`, `ACT43B.book`; the date in the agenda. Costs [PROPOSED]: Zürich $22,400, Lisbon $17,900, Panama $11,300 (two flights in business class, two rooms, one dinner).
5. The false trail is **found and laid automatically**: by our Notario and the fraud lawyers on the payroll. Officials of anti-fraud departments whom we bribe or blackmail raise the chance. This supersedes "a false trail" as a choice of ours; what is left to choose is CUT IT or WAIT.
6. The last night **pauses the game, with an alert, a stamp and a picture**.

**The numbers of the false trail [PROPOSED]:** once two links are known, our side tries every month: Notario 8% · the best fraud lawyer 5% · a tax official 4% · an FBI fraud agent 4%, together 21% at most. A false trail holds for twelve months: their tries count for nothing, the links stay. Tried out (12,000 runs of ten years):

| | Nobody looks | Only the Notario and a lawyer (12%) | All four (21%) | If it were 35% |
|---|---|---|---|---|
| Normal: found | 1 in 260 | 1 in 900 | 1 in 1,700 | 1 in 10,000 |
| Careless: found | 1 in 14 | 1 in 55 | 1 in 120 | 1 in 600 |
| Normal: sees the last night | 2.8% | 1.2% | 0.7% | 0.2% |
| Careless: sees the last night | 24% | 10% | 5% | 2% |

More than 21% and nobody ever sees the last night. Anti-fraud officials: today tax inspectors (`taxin`), tax directors (`taxdir`) and FBI agents (`fbiag`, `fbi`) are in the game, no fraud desk of its own; the title comes with this version.

Everything under this line is [PROPOSED].

- **Six links, one after another:** a file (a federal money case at the grand jury) → the company that pays Luis → one payment that stands out → the banker → the bank → the signature of a judge abroad. No link can be skipped.
- **They try once a month,** and only while such a file is open. Chance a month for link 1 to 6: 20, 18, 15, 13, 11, 10%. Careful Luis × 0.6, careless × 1.6. Nine months without a new link: the last one is lost. The file closes: two are lost.
- **Tried out in a small model outside the game (30,000 runs of ten years):** careful: practically never. Normal, and never answering: 1 in 300. Normal, and answering: 1 in 1,000. Careless and never answering: 1 in 14. In the normal game somewhat under half of all players see three links or more in ten years, so there is a hunt to feel without a loss.
- **Careful or careless is three habits, told in one word on the account (ASLEEP / QUIET / WARM):** bringing home more than a quarter of an account at once · moving money again within 90 days · more than $500,000 in one arrival. BRING HOME has two ways: IN PARTS (six months, no trace; the standard) and TONIGHT.
- **One choice for each link, never a page to manage:** when a source of ours hears of it (the early warning of v322): CUT IT (the person of that link: talk, pay, move away; `do323`) · WAIT. The false trail goes by itself (his answer 5 above).
- **One hunter with a face:** a federal money investigator who comes back in every file, remembers, gets promoted, retires. Friend, enemy or never met.
- **One banker with a face for each account:** a dinner once a year; a neglected banker is the weak link.
- **What it is for:** the secret money is what is left when La Cattedrale's accounts are frozen: bail, lawyers, a ransom, a new start.
- **The last night** (link 5): the banker calls before the bank opens its books. MOVE IT (5% lost, back to three links) · OTHER NAME (one of ours signs that it is theirs and carries the case) · BURN IT (the account is gone, the hunt ends).
- **Found (link 6):** only that one account: half is taken, the rest frozen for 180 days (the numbers of Banks Abroad), and a money case with Luis's name.
- **On the screen:** one line on the account, "2 of 6", nothing else. A click opens the red string.
- Reuse: the board with threads `links144`, the hidden files `see322`, the choices `WK323`, the paper trail `spread170`, the letter `subPop190`.

## 4. The 1,500 investors

Real people of the world like everybody else: a place, a job, a face, an age, a background, a tie, a person page. Late names, nobody renamed (rule 25), the job Investor.

| Kind | How many | Drawn by |
|---|---|---|
| 🍽️ Restaurants and food | 160 | Pizzerias, Nonna's Cuts, Formaggio, Oliva Blu, Fedele Wines |
| 🏢 Property | 150 | Construction, hotels, The Monarch |
| 🏨 Hotels and travel | 140 | Éclypse, The Monarch, clubs |
| 🎬 Music and film | 140 | the whole Record Label |
| 🏛️ Old money | 130 | hotels, funerals, wines, law offices |
| 🚢 Shipping and trade | 130 | Del Mare |
| ⚖️ Lawyers and bankers | 130 | law offices, calm holdings |
| 🌾 Farms and food makers | 120 | Sangue Verde, Nonna's Cuts |
| 🏘️ Small savers of the block | 120 | what stands in their own city |
| 👴 Funds: pension, union, church | 110 | calm, dividends |
| 💊 Doctors and pharma | 90 | Sangue Verde |
| 🦈 Sharks | 80 | whoever grows fastest, or whoever bleeds |

| Purse | How many | Puts in |
|---|---|---|
| Small | 600 | $25,000 – $250,000 |
| Medium | 500 | to $2M |
| Large | 280 | to $15M |
| Very large | 100 | to $100M |
| Giant | 20 | to $1B |

- **Who comes:** the branch's part of our sales × how much that kind likes it. The test holding is 60% hotels, 16% funerals, 12% pizza, 12% butchers: hotel people first, then old money and property, then food. Open three clubs and the next buyers are other people.
- Purse and size belong together: a holding of $30M gets medium and large investors, the giants look up at $1B.
- Everyone wants **one thing first:** GROWTH · DIVIDEND · CALM · NAME. Never more than 6% for one person; the ten largest sit at the table, the rest are "small holders".

## 5. The shareholders' table

**Every quarter, on the 20th of January, April, July and October.** The pop-up has the boardroom picture that is already in the game, five on each side, each with an opinion from 0 to 100.

1. **Papers.** What we really did in the three months lies ready as papers: 🏗️ new doors · 📈 profit up · 🕊️ no trouble · 👑 a flagship · 🏆 a medal in the Branch League · 🤝 outside clients · 📣 a bigger name · 💿 a gold record · 🎁 a promise kept. We lay **three** on the table. Trouble lies there by itself.
2. **Each reacts to what they want:** two new doors is +6 for GROWTH and 0 for CALM; a raid is −6 for CALM and −1 for a shark.
3. **Two of them speak.** Three answers each: show the books, promise something for next quarter, or let the co-founder or head answer (their Charisma and Negotiation count).
4. **The vote:** the dividend, and once a year one motion of theirs ("open in Miami", "sell the butchers", "replace the manager"). They cannot force it: our 51% decides, but a no costs opinion.
5. **The result:** ten arrows, the new mood, the price moves.

| Opinion | What they do |
|---|---|
| 75 and up | buys more, opens a door: a permit, a politician, a bank |
| 50 – 74 | quiet |
| 25 – 49 | asks for things, calls the press |
| under 25 | sells: the price falls, somebody new sits down |

Between the meetings every month moves them a little: growth up, a loss or a raid down. They are people: gifts, dinners, blackmail and favours of their person page work here too. Who goes: Luis, the co-founder or a head. Nobody goes: −4 with all.

## 6. Where it stands

| Place | What |
|---|---|
| Operations › Business › Holdings | 🔔 GO PUBLIC; after the bell a brass plate there: price, arrow, 🏛️ TABLE |
| The same page, a listed holding | two views: BRANCHES · SHARES (who owns it as a bar, the ten, the price of 24 months, dividend, buy back) and in the window of every holding 🏦 THE POT |
| Finances › Stock Market | our listed holdings on top of the list, with a real price; the old button goes |
| Finances › The Books | dividends, the bell, the cost of the papers |
| Family & Crew › People › 💼 Investors | the 1,500, drop-downs for kind, purse, city, wants |
| Needs you | "The table of Del Mare meets in 5 days", "Vittoria Sandrel wants to sell" |

## 7. Its own flavour for each holding

| Holding | The table meets | Who sits there | Its own twist |
|---|---|---|---|
| 🕴️ Cultural Holdings | the dining room of our best hotel | food, hotels, old money | Nonna cooks: once a year the meal itself is worth +3 with all |
| ⚖️ Administrative Trust | the law library of Meridiana | bankers, lawyers, funds | the church is never for sale: San Sepolcro stays outside the shares |
| 🏦 Del Mare | a ship in the harbour | shipping, wine and food trade | they want to see a warehouse; the wrong one is a risk, so we choose which |
| 🥩 Sangue Verde | a long table in the field | farms, pharma | an inspection comes with them: labs must be quiet that week |
| 🏗️ Construction | the top floor of an unfinished tower | property, unions | a finished project is the strongest paper there is |
| 🎵 Record Label | the VIP floor of Club Santo Nero | film, music, young money | an artist sings; a gold record makes the price jump, a scandal sinks it |

## 8. Ten ideas on top

1. **The bell:** a show in the style of the raids, with the ten faces on the balcony.
2. **The share as paper:** an engraved certificate with the holding's crest and the investor's name; it hangs in the trophy room.
3. **The man behind the name:** one in twelve is the front of a cartel or a rival. His money is too fast; an investigator finds out.
4. **The shark:** buys from everybody who sells, up to 15%, then demands a seat. Buy him out, charm him, or find something on him.
5. **A tip before the news:** we sell or buy other shares before our own bad day; the SEC reads along (the case exists already).
6. **Buy back:** cheap in a bad month, and the 49% becomes ours again. At 100% the holding is private and quiet.
7. **New shares:** a second round for a great plan, only above 60 at the table.
8. **The widow's share:** a shareholder dies and the heir sits down: another taste, another temper.
9. **Marriage at the table:** a son of a giant and one of our family; the parish families already marry.
10. **The front page:** the newspaper of the game prints our quarter, good or bad.

**The long plan:** after two listed holdings, exchanges in New York, London, Milan and Tokyo, each with its own investors; then Virelli shares in other companies up to a full takeover (Silverlake Hotels first); last the **Virelli Index**: six holdings listed at once, a legal way to the top of the world next to the street.

## 9. How it is built: eight versions in four sessions

His word, 31 December 2026: "in 4 separate sessions" [DECIDED]; the split [PROPOSED]: **1** v340 + v341 the money of the holdings · **2** v342 to v344 the stock exchange · **3** v345 the case boards · **4** v346 + v347 the long hunt and their wall. One after the other. The briefs: `docs/briefs/`.

| Version | What | Touches |
|---|---|---|
| **v340** | One co-founder, the shares 71 / 9 / 5, founding prices that Luis pays and gets back, the papers, old saves, Construction counts its rent and projects, the old button closed · the pots and the 10% · the bar on top and "Who has what" · Luis's secret accounts | `xfer36`, `xferBox36`, `V36.luis`, `monthlyBuildings`, `sp137`, `acc36`, `ACC36`, `n67`, `hd35().f`, `founder35`, `sign35`, `trust35`, `holding35`, `drill45`, `luisShare35`, `bornB228`, the first hour (v321b) |
| **v341** | Sponsoring with the slider · a ledger for everybody, the cut of a job by name | `month300`, `pay308`, `v9Daily`, `monthly35`, the five places that book `cuts` (`resolveMission`, `hResolve`, `haul92`, `after94`, `sell242`), `pf40` |
| **v342** | 1,500 investors, tastes, purses, their page | the late name book, `fill128`, `same25.js`, `place.js`, `rete.js` |
| **v343** | GO PUBLIC, the three steps, the price, SHARES, dividend · the Pacific 500 | `px20`, `COMP20`, `trade20`, `stocks20Daily`, `OUT14`, `IN36`, `EV255_S` |
| **v344** | The table, papers, voices, motions, sharks, fronts, flavours, the show | `show245`, `needsAll64`, `gift` and dinner of the person page |
| **v345** | The case boards: every kind of case, the wall of all cases, what if, the big moment, play, the drawer (`docs/CASE_BOARD_PLAN.md`) | `board42`, `dress144`, `links144`, `sus42`, `GEO21` |
| **v346** | The long hunt for a secret account (› 3f) | `links144`, `see322`, `WK323`, `spread170`, `subPop190` |
| **v347** | Their wall: the cases against a rival (`docs/CASE_BOARD_PLAN.md` › 6) | `onPay`, `frameDaily16`, the rivals' war |

The hole of fault 1 can be closed by itself today.

## 10. What he decided, and what is open

1. ✔ 71 / 9 / 5 a head before; 21 / 5 / 25 / 49 after (› 2).
2. ✔ Checked against real companies: $260,000 a month (› 3).
3. ✔ × 10: plausible, on the careful side (› 3).
4. ✔ Shareholders never see the washing and it goes on as today (› 3b).
5. ✔ The 10% is taken from the profit of the quarter ("I like the rest").
6. ✔ Luis pays the founding first, dirty and clean, and gets it back clean in 12 months; the co-founder pays from their monthly profit (› 2).
7. ✔ Clean money on top by holding and by person, La Cattedrale with the first and the washed money, sponsoring with a slider (› 3c).
8. ✔ A money ledger for everybody (› 3d). 9. ✔ The Pacific 500 (› 3e).

10. ✔ Money for Luis always goes to secret accounts (› 3c). The brief for the chat that builds it: `docs/briefs/` (one for each session).

11. ✔ The police can find a secret account, but almost never (› 3f). The pictures he makes: `docs/briefs/picture_prompts.docx`, for the chats `docs/PICTURE_PROMPTS_HOLDINGS_CASES.md` (110 pictures).

12. ✔ All six ideas of › 3f, with his changes. 13. ✔ The look for every case and one wall for all cases: `docs/CASE_BOARD_PLAN.md`.

14. ✔ All five extra ideas of the case boards (› 6 there). Nothing is open; the [PROPOSED] numbers wait for his play-test.
