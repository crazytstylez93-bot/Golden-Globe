# Going public: one co-founder, investors, the shareholders' table (🔲 PLAN, his answers worked in, waits for his go)

Session 125, 30 December 2026. His words, in short: one co-founder only (also on the signed papers), who buys himself in; founding a new holding costs money; a holding that makes enough a month can go public with a button to the right of the founders; a click tells what it means, the price of a share and the investment it needs; at most ten major shareholders meet every quarter, their opinion rises and falls, the share moves every month; founder, co-founder and heads always keep 51%; about 1,500 investors from small to very large, each drawn by the kinds of branches and how much of the holding they are.

**His answers, 30 December 2026 (they replace the first proposal):** Luis 71%, co-founder 9%, 5% for each Head of Board; after the bell Luis never under 21%, the co-founder 5%, the public 49%, and the heads share the other 25%, a head with more profit slightly more. Worth = yearly profit × 10, if plausible: it is (› 3). **Shareholders never know that we wash, and the washing goes on.** The money of the bell builds inside the holding. Every holding has its own pot, filled by its branches; once a quarter 10% can go to another holding, counted by the game, and that lowers the profit the table sees.

**Every other number here is [PROPOSED].** Pictures: `tools/mockups/going_public.html` (four screens).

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
- **Founding price**, by what the holding does. The co-founder pays 9% of it, for 9% of the shares, from their own pocket:

| Holding | Founding | Co-founder pays |
|---|---|---|
| Santo Nero Record Label | $150,000 | $13,500 |
| Virelli Construction | $200,000 | $18,000 |
| Sangue Verde Agrotek | $250,000 | $22,500 |
| Del Mare Import Group | $300,000 | $27,000 |
| Virelli Administrative Trust | $900,000 | $81,000 |

- The picker shows what each person can pay. Not enough: we lend it, and they owe Luis (loyalty up, a favour open).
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

- **One pot a holding**, from the day its papers are signed. Every month its branches put in what is left after board pay; the pop-up shows what each branch brought. The money of the bell goes into the same pot.
- **Three ways out, no fourth:** 🏗️ build (buy, upgrade, open a branch of THIS holding) · 🤝 10% to a sister · 💵 a payout by the shares. A private holding pays out whenever Luis wants (71 / 9 / 5 / 5 / 5 / 5), a listed one only at the table.
- **The 10%, once a quarter, counted by the game:** 10% of the profit of that quarter. It is taken before the dividend and the table sees the profit without it: test holding $1,407,095 → sent $140,710 → they see $1,266,386. GROWTH and DIVIDEND do not like it, CALM does not mind, and the share price feels it for that quarter.
- **Why of the profit and not of the whole pot:** after the bell the pot holds $24M; 10% of that is more than the whole profit of the quarter, so the table would see a LOSS of $1.1M. The investors paid to build here.
- The sister may build with it, but it never counts as HER profit: else two holdings push each other onto the exchange.
- **What changes for the rest:** the profit no longer lands in the shared Holdings account by itself. That account lives on the washing, the rents, Luis's payouts and what else comes in. Old saves: the pots start empty, the shared account keeps every dollar.
- Buying from the pot is one choice in the pay window (`sp137` / `MIX300`): FROM THE POT · CLEAN · DIRTY.
- **Trap (measured):** what the month books for all buildings and the sum of the branches are not the same number (a test month booked $4.4M, the branches say about $3.5M). The pot must take what was really booked; the test proves shared account + pots = the same total as before.

**The washing stays ours alone (measured).** $628,236 washed through a hotel: $571,694 landed in the shared account, the profit of the hotels stayed $381,362 to the dollar. So the washed money already stands outside the profit, and it never goes into a pot:
- **The open book:** sales, costs, profit, pot. That is all the table ever sees.
- **Our own book:** the washing, for Luis and his money people. The page Laundering stays as it is: same shops, same room, same fee. A listed holding washes as much as before.
- **The auditors of the first proposal are gone.** No shareholder asks, finds out or loses trust because of washing. One old small event does the opposite (`EV255_S`, "A shareholder asks … why {shop} earns more than it can sell"): it is taken out.
- The police stay what they are today: they can still follow money. When a case opens, the table hears "trouble with the law", never which kind.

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

## 9. How it is built: four versions

| Version | What | Touches |
|---|---|---|
| **v340** | One co-founder who buys in, founding prices, the papers, old saves, Construction counts its rent and projects, the old button closed, **the pots and the 10%** | `monthlyBuildings`, `sp137`, `acc36`, `hd35().f`, `founder35`, `sign35`, `trust35`, `holding35`, `drill45`, `luisShare35`, `bornB228`, the first hour (v321b) |
| **v341** | 1,500 investors, tastes, purses, their page | the late name book, `fill128`, `same25.js`, `place.js`, `rete.js` |
| **v342** | GO PUBLIC, the three steps, the price, SHARES, Stock Market, dividend | `px20`, `trade20`, `stocks20Daily`, `OUT14`, `IN36`, `EV255_S` |
| **v343** | The table, papers, voices, motions, sharks, fronts, flavours, the show | `show245`, `needsAll64`, `gift` and dinner of the person page |

The hole of fault 1 can be closed by itself today.

## 10. What he decided, and what is open

1. ✔ 71 / 9 / 5 a head before; 21 / 5 / 25 / 49 after (› 2).
2. ✔ Checked against real companies: $260,000 a month (› 3).
3. ✔ × 10: plausible, on the careful side (› 3).
4. ✔ Shareholders never see the washing and it goes on as today (› 3b).
5. **Open:** is the 10% taken from the profit of the quarter (proposed) or from the whole pot, the money of the bell included?
