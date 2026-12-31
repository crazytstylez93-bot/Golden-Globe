# Professional Upgrades for the six Virelli Records buildings

*A plan, nothing is in the game yet. Owner's words, 31 December 2026: "Make sure that everything in the virelli holding in upgrades also has enough Professional Upgrades, check costs, some prof equipments cost a lot of money. Give me 20 ideas for each branch and look if they are not already in specialities", then: "only for the virelli record buildings". This replaces the older plan for all 27 branches.*

*The list is `tools/proups/ideas.txt` (one line = icon, name, basic price, top price, effect, what was found). `check.py` compares it with the game, `build.py` writes this file and `docs/PRO_UPGRADES.html`. Function names below were read in v367.*

## What the player sees

- **Where:** the ⬆ upgrade window of a building (`upg29`). A drop-down at the top chooses the list: GENERAL · ITS OWN · 🛠️ PROFESSIONAL. The upgrades of today stay as they are.
- **Only six branches have it:** `silk`, `club`, `sound`, `atel`, `talent`, `saints`. Elsewhere the drop-down does not show PROFESSIONAL.
- **One table, 20 rows, with column titles:** EQUIPMENT · GIVES · OWNED · BASIC · PROFESSIONAL · TOP. The three prices are the buttons: green when we can pay, red when not (`no282` with `data-p282`), ✔ when owned.
- **No explaining lines.** One hover on the name: what it gives in numbers, one sentence.
- **The Upgrades page** (Operations › Upgrades) gets one column, PROFESSIONAL: "7 / 20".

## How it works [PROPOSED]

- **Real prices.** A machine costs what the machine costs, wherever the building stands (not a share of the building's price, as `cost38` does).
- **Three versions:** basic, professional, top; the dearer one works better. Any version can be bought at once. A better version later: only the difference is paid.
- **Delivery:** 2 days up to $25,000, 7 days up to $250,000, 21 days above. It needs no work crew.
- **Paid like an upgrade of today:** the deal sheet, from the pot of Virelli Records or from cash, with the bar for clean and dirty money.
- **It does not count for the stars** of a building (1, 8, 20 levels), for blueprints or for "cheapest next".
- **The value of the building** rises by what was paid.
- **It works only in its own building**, when the building is ours, ready and not rented.

| Gives | Basic | Professional | Top | Together at most | Where it goes in |
|---|---|---|---|---|---|
| Earns more, Saves costs | price ÷ 30 a month | price ÷ 30 | price ÷ 30 | no limit | `bonus38(o)` |
| Better songs (`sound`) | +0.3 | +0.6 | +1 | +10 quality | `qual290(n, room, …)`: songs recorded in this studio |
| Better nights (`silk`, `club`) | +1% | +2% | +4% | +15% | `opt365(x, branch)`, on top of its own limit: activities of our artists in this house |
| Better podcasts (`atel`) | +1 | +2 | +3 | +8 points | `pod364(house, artists)`, one more line in its list |
| Artists learn faster (`talent`) | +3% | +6% | +10% | +50% | `work365(artist, kind)`: a job counts as 1.03 to 1.5 toward the next skill point of the artist; the best agency counts, they do not add up (`learn365` is for the staff, leave it) |
| Image | +1 | +2 | +3 | once, on delivery | `G.rep.image`, a better version gives only the difference |
| Clean inspections | 0.05 | 0.1 | 0.15 | `CAP38.fed` | `fed` of `fx38` |
| Safety | 2% | 4% | 6% | `CAP38.guard` | `guard` of `fx38` |
| Heat down | 1 | 2 | 3 | `CAP38.heat` | `heat` of `fx38` |
| Legal name | 1 | 2 | 3 | `CAP38.repL` | `repL` of `fx38` |

## For the builder

- **State:** `G.vNN` through a lazy `vNNFix()`: `{building id: {lv: {key: 1 to 3}, job: [{k, l, ready}], paid}}`. The list is a constant in the version's block, never in the save.
- **Never put these rows in `ups38`.** `max38`, `grade38`, `level39b`, `best38` and the blueprints (`todo180`) all read it, and the stars would go wrong.
- **`fx38` hands out a stored object:** the wrap must copy it before it adds. Raise `G.v38.seq` when something is delivered, or `fx38` and `glob38` keep the old numbers.
- **`glob38` skips a building without `o.up38`:** a building with only professional equipment needs an empty `o.up38 = {lv: {}, job: []}`.
- **`bonus38` returns 0 for a building without `o.up38` as well.** Its result already reaches the month, the branch money and the ledger row "⬆ What the upgrades bring", so add the money there and nowhere else.
- **The payment:** one `DEAL72` row next to `[data-ub38]` (`pot: hOf347(o.spec)`), its key in the `KD300` line of "gear", its action through `CMDS` for the map window.
- **Two items have the same name in two branches** (passport scanner in `silk` and `club`): keys are `branch.number`.
- **Test of the version:** 20 rows in each of the six, none in a pizzeria; a price is the same in two cities; the difference is paid for a better version; stars and blueprints unchanged; one check for each row of the table above; an old save loads. Then the older tests `v38`, `v180`, `v239`, `v290`, `v364`, `v365`.

## How it was checked

- **Not already there:** each idea was compared with the general upgrades, the own upgrades, the options of a place, the specialities, the campaigns and the season events of its branch, read out of v366 (v367 changed none of those lists). A machine may serve a speciality (a tape machine and "Old tapes made new"), but it is never the speciality itself.
- **Prices:** each price that was found has a note in the last column. The middle version is always calculated between the two ends. The rest are estimates, because many makers only give a price on request.

