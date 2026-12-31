# The case boards (plan, 31 December 2026)

> **Version numbers (31 December 2026):** the game stood at v346 when the building began, so every number in this plan and in `docs/briefs/` moves by seven: v340 = **v347**, v341 = **v348**, v342 to v344 = v349 to v351, v345 = **v354** (built), v346 and v347 = **v355** and **v356** (built) (v352 became the pay bar of a hit, v353 the pictures).

Nothing is built. The picture that you can click: `tools/mockups/case_boards.html` (10 example cases). Belongs to `docs/SHARES_PLAN.md` › 3f: the secret account is one of the boards.

## 1. His words

30 December 2026, about the picture "Five ways to show it": "I like how this looks and I want this for each case (but personalized per type of case) and also for the total cases against us do we can visually see Wich ones we have against us and Wich ones are linked and when clicking on one we can see the case development itself." · "some cases can be bigger and have more info on the screen like witnesses on steps or rats on steps or other linked cases or invested people so the ledger and money thing should make space for a bigger case board. The map should still be there to pinpoint the case maps things (make a state, continent, city or world map like this depending on how much space is between case info." · "lines can go multiple ways in these cases of course of Wich the most developed and important ones (who really progress the case) are red and the polaroid thing also is red flashy bordered." [DECIDED]

## 2. The kinds of case

The game has **six kinds** (`CK`): 💊 drug · 🩸 murder · 🔥 violent crime · 💰 robbery · 🧾 money · 📁 general (a letter, a reporter, a grudge; `CK` still calls it "The old file"). Two boards come on top: 🏛️ the federal case (step RICO, which pulls other cases in) and 🔒 the secret account. So **eight looks**. How it looks: [PROPOSED].

| Kind | The board | Its own tile |
|---|---|---|
| Drug | a steel table | The weight: what they found, against 500 g, 5 kilos, 450 kilos |
| Murder | slate with a chalk outline, the victim in the middle | The last hours: a clock with what they know |
| Violent | asphalt with police tape | The street: numbered shell markers, where a witness stood |
| Robbery | a blueprint | The floor plan: the way in and out, the cameras, the minutes |
| Money | a page of a ledger | The money: deposits under $10,000, where they went |
| General | a paper folder | Who wrote it? the chances of each name |
| Federal | dark blue, Luis on top, the cases he is in at the bottom | How far they are: Bone 17, La Cattedrale, the holdings (`G.v170.k`) |
| Secret account | the cork wall | The vault, the black book, the agenda, our side |

## 3. All cases on one wall

- One polaroid for each open case: its kind, its step in small bars, the file in %. A string where two cases share something, with the reason on it ("same gun"). A click opens the case. Beside it a list with column titles and one map with every place.
- Red string: the link pushes both. Orange: the same person or thing stands in both. Dotted: the police do not know the link yet, we do.
- Red and flashing: a case at the grand jury or RICO, or above 55%.
- A case that we have not heard of (`hd322`) is never on the wall; read through `see322`.

## 4. One case

- **The steps on top** (Patrol report, Detective, Task force, Grand jury, RICO) can be clicked: the board shows what they had then.
- **Every polaroid has its own five steps.** Witness: heard of, named, talked, signed, in court. Rat: picked up, talks, wears a wire, signed, in court. Proof: found, at the lab, a match, on file, in court. Suspect: seen, photographed, followed, suspect, charged. A linked case shows its own.
- **Lines go every way.** Red and thick = it pushes the case (weight 12 or more, both ends alive); its polaroid has a flashing red border. White = known. Dotted = a "?" they still look for. Orange = also in another case. Green = our own work. Everything still with `prefers-reduced-motion`.
- **A click on a polaroid** gives the person or the proof, why it hangs there and what we can do (the game's own ways: bribe, scare, a lawyer, someone inside, a fall guy). Done: a stamp over the picture, its lines turn grey, the file falls. A linked case opens straight away.
- **Three sizes by the number of polaroids** [PROPOSED]: up to 11 = board, own tile and map · 12 and more = the board takes the whole screen, the own tile becomes a button, the map a small tile in the corner · a very long case is ordered by step: columns = how far, rows = rats, witnesses, proof, suspects, at the end the target.
- **The map picks its own level** from the largest distance between two places of the case [PROPOSED]: all in one city = the city's own map · under 950 km = the state · under 5,200 km = the continent · more = the world. Places that lie together are one pin with "+2". A click on a pin lights up its polaroids.

## 4b. The background changes with the case

31 December 2026, his words: "background pics for the case developments and maybe even changes in background as cases develop"; "Just make them shady like you already do in the html". [DECIDED] The files and numbers: [PROPOSED].

| Board | 1: cold, almost empty | 2: warmer, more things | 3: red creeps in from the edges |
|---|---|---|---|
| The six kinds `case_drug` `case_murder` `case_violent` `case_robbery` `case_money` `case_general` | Patrol report, Detective | Task force | Grand jury, RICO |
| `case_federal` (two pictures; the second gets the red shade) | below 50% | from 50% | |
| `case_secret` | 0 to 2 links | 3 or 4 | 5 or 6 |
| `case_wall` | no case at the task force | one or more | one or more at the grand jury |

- File = `case_<kind>_<1, 2, 3>.webp` in `images/banners/`. On top of the picture always the shade of the mock-up (`.bg.v1` to `.v3` in `tools/mockups/case_boards.html`), so the polaroids stay easy to read. The marks of a kind (police tape, chalk outline) are drawn over it.
- A click on an earlier step shows the background of that step. The change is one soft fade of 0.6 seconds, not with reduced motion.
- No picture yet: the drawn board of the mock-up with the same shade.
- More pictures: `case_drawer`, `case_rival`; the big moment `jury_<kind>`; the proof on a polaroid `ev_<thing>`, by what the proof is. All of them: `docs/PICTURE_PROMPTS_HOLDINGS_CASES.md`.

## 5. What is there already

| Needed | In the game |
|---|---|
| Cases, people, proof, weight | `G.cs17`, `per(id)`, `ev`, `caseRows(c)`; places `p.dist`, the building of a proof `o42` |
| Lines inside a case | `sus42(c)`, `lkLive42`, `lkKnown42` |
| Links between cases | `links144(c)` (same person, same place, tied files), `merge42` |
| The present board | `board42(cid)` with `dress144` (three columns): this one is replaced, name and opener stay |
| Steps | `CST`, `V142.fund`; witnesses and rats hold only free, held, bribed and so on: their five steps are **new** (`p.lv`), derived from known, `guard`, `star` and the step of the case |
| The first tile of each kind | kilos, deposits and the crew stand in the proof texts and the job; the clock, street and floor plan are drawn from the case's own seed: **new**, never stored |
| Maps | `GEO21` (countries, states), the city maps in `images/maps/`, `PLACE90()` |
| Ways to answer | `act17`, `motion42`, `loseEv42`, `WK323` |

Rules: children never hang on a board; every name and picture opens the person page; no timer redraws the board; the lines are drawn once per opening.

## 6. The five extra ideas

31 December 2026, his words: "I like all five ideas, add them to the brief". [DECIDED: all five] How each one works: [PROPOSED].

1. **What if?** The mouse on a polaroid: its lines and everything that hangs on it alone fade, and the new % stands beside the old one ("78% › 62%"). Nothing is paid or changed. The number comes from the same sum as `caseRows(c)`, run once without that person or proof; never written to the case.
2. **The big moment.** The day a case reaches the grand jury (`c.stage` becomes 3, in the daily step of `c.prog>=100`): `pause()`, an alert, a stamp GRAND JURY and the picture of its kind, one button that opens the board. Once for each case, one a day, not for a hidden case (`hd322`), not in the first three quiet weeks (`V334`). Through `show245` with its own `SC245` row.
3. **▶ Play.** The board builds itself from day one in ten seconds: polaroids in the order of `ev[].d`, strings after them, the steps on top move along. A click stops it. With `prefers-reduced-motion` it goes step by step.
4. **The drawer.** On the wall, one button "🗄️ Closed (7)": the closed cases (`c.closed`, `c.why`) hang in grey with their end as a stamp (FILED AWAY, WON, GUILTY). A closed file lives two years already (`V170.mem`), and the police can reopen one (COLD CASE REOPENED): then its polaroid flies from the drawer to the wall with the new string.
5. **Their wall.** With a bribed or blackmailed detective or better in the city of a rival (`onPay`), the wall gets a second page: the cases against that rival. HANG PROOF puts a proof on one: their case rises, ours loses that proof. If it comes out: the rival knows (as in `frameDaily16`), our case gets the proof back and more. **New:** the game keeps no cases against rivals. They are derived from the seed and from what the rival really did in the war, never stored; only what we hung there is stored.

## 7. Order

Sessions 3 and 4 of `docs/SHARES_PLAN.md` › 9; the briefs: `docs/briefs/`.

**v345** the boards, the wall and ideas 1 to 4 · **v346** the long hunt (it uses the same board) · **v347** their wall. The boards do not need the holdings and can be built earlier.
