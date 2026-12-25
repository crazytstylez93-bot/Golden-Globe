# Crime systems plan — murder and framing, cleaning money

**Status: APPROVED by the owner (2026-12-23, Session 118): "lets do the whole plan". Built so far: the family shops wash (v247); the scene board, several bodies and the coroner (v250); the named man, trials, death row, appeals and the return (v251): the murder part is complete; where shall it go, the mix, gifts as cover and the reporter, shops that live, a bad month (v252); projects that wash, the auditor, the partner, the manager, Serrano Vista (v253). THE WHOLE PLAN IS BUILT.** The source is the owner's Word file "Golden Globe Crime Systems Guideline" (written with Grok); it stands whole at the end. His words: "should be fully implemented, do not skip stuff", "you will have to invent dynamic stuff for these too", "we might need two more sessions". Everything marked [IDEA] is the session's own; every number is [PROPOSED].

## 1. The document, line by line, against the game (v246)

| # | The document says | The game today | To build |
|---|---|---|---|
| 1 | Evidence planting quality is the main choice at disposal | `DISP17` has 38 ways to get rid of one body, five of them staged; "made to look like a rival gang's hit" asks only 20 % intel. The materials and the belief line by line exist since v246, for a JOB, not for a disposal | **BUILT, v250:** one thing on each of the dead, quality with its reasons |
| 2 | Framing with several bodies at disposal time | one body at a time (`dispModal17`); up to four dead in a scene of v246 | **BUILT, v250:** one to four |
| 3 | Arrests and sentences of the framed run by themselves | v246: "somebody of theirs is charged" after 150 days, no name, no sentence | **BUILT, v251** |
| 4 | Death penalty for 4 bodies or more | does not exist | **BUILT, v251:** theirs, ours and Luis |
| 5 | Appeals run by themselves; we are asked only when something is about to turn | only a paid appeal for a man who sits for us (`inAct18`, 30 % off) | **BUILT, v251:** for both sides |
| 6 | Corrupt coroner at disposal or early in a case | v246: "A word at the coroner's" $9,000, for a scene only; no such official exists as a person | **BUILT, v250:** three in office, five favours, a signature at a disposal |
| 7 | Good planting keeps the background risk low | v246 `risk246` for scenes | **BUILT, v250** |
| 8 | Fronts wash up to the monthly revenue, 10 % fee, less with managers, own heat | built (`launder`, `launderCap`); since v188 also "what the books explain" | **BUILT:** the family shops (v247), how full every shop is (v252) |
| 9 | Projects: shares S to MEGA, dirty slider 0 to 100 %, dirty money first in the down payment and the calls, clean income, clean sale | built (`prjJoin`, `prjMonthly`, slider `pjD`) | **BUILT, v253** |
| 10 | Some projects wash a little every month | built (perk `wash`: 1.2 % of what was paid, 8 % fee) | **BUILT, v253** |
| 11 | Audit risk: dirty share × federal heat; fine, income frozen, Legal reputation; judges, some projects and favours make it rarer | built, except favours: fine 3 % of the dirty part, one month frozen, −6 for a year | **BUILT, v253** |
| 12 | Community, health, culture and government projects raise Image and Legal as cover | perks `standing`, `image` | **BUILT, v252:** they count in "Cover" of the mix |
| 13 | Gifts and charity take dirty money first, raise Image and Legal, open no case when reasonable; riskier under a heavy investigation | dirty first: yes (`payAny`) in the gifts looked at; no risk under investigation | **BUILT, v252:** the line of what is reasonable, the reporter |
| 14 | Combine: small sums fronts, large sums projects at 30 to 60 %, gifts as cover, never one front too full or all projects at 100 % in federal heat | the parts exist, nothing ties them together | **BUILT, v252** |
| 15 | Serrano Vista is legacy or optional | built (`invest`) | **BUILT, v253** |
| 16 | The player picks the way and how dirty; the rest runs in the background, no extra screens | | **BUILT, v252 and v253:** pop-ups only, no new tab |

## 2. The owner's question: why does Laundering say "No front yet"?

The two Virelli pizzerias and Nonna's Cuts are ours and earn, but they are not rows of `G.own`: they are the family companies `home:piz1`, `home:piz2`, `home:nc43` (`HOMECO22`). `PAGES.fin` › Laundering, `launder`, `fronts188` (books, inspector, feast days) and the standing order `LT_DO.wash` read `G.own` only. The old design says washing in the pizzerias "comes through the story with Uncle Paolo" (`docs/DESIGN.md`); no step in the game ever does it, so it is a gap. `launderCap({id:"home:piz1",spec:"piz"})` already answers: 56,705 + 56,705 + 59,280 = about $172,690 a month at the start.

**Proposal:** the three stand on the page from day one, locked with one button "ASK PAOLO" (Nonna for the butcher). A short story choice; his yes depends on loyalty and heat. After the yes they wash like any front. Overfill them and it is the family's name in the papers: his loyalty falls and he can close his till to us.

## 3. What makes it alive [IDEA]

**Murder and framing**
1. **BUILT (v250). THE SCENE BOARD** in the popup of a body: pick one to four bodies, the culprit, what is planted on whom; the quality 0 to 95 with its reasons (the engine of v246, one table for both).
2. **BUILT (v250). The coroner is a person**: name, face, price, nerve. He can shift the hour, change the cause, lose a sample, swap two files, sign fast. Each favour makes him more nervous; a nervous one asks for more, retires, or talks.
3. **BUILT (v251). A named man falls**: from the framed house, somebody real who fits (rank, record, where he was). Arrest, charge, trial, sentence in the news. His seat is empty, a younger man takes it, his house weakens.
4. **BUILT (v251). Bodies weigh:** 1 = years, 2 to 3 = life, 4 and more = the death sentence, with years on death row before it.
5. **BUILT (v251). Appeals in the background:** every year a small chance by the quality of the planting. We are asked only when it is about to turn: pay the witness again, a judge of the appeals court, let it go, or give them another name.
6. **BUILT (v251). He can come back:** a man set free after eight years knows somebody laid it. Grudge and a scar on his file (joins the one who comes back, `ACTION_PLAN.md` › F).
7. **BUILT (v251). He talks before he goes:** on death row he offers names. Ours, when he guesses right.
8. **BUILT (v251). His people:** a brother who does not believe it, a wife who hires a detective, a reporter who writes a series.
9. **BUILT (v250). The habit:** the police know a hand after the third scene with the same trick (the file "one hand").
10. **BUILT (v251). It happens to us too:** rivals plant a body on a man of ours by the same rules; our coroner can catch it.

**Cleaning money**
11. **BUILT (v252). WHERE SHALL IT GO?** one popup from Laundering and Dirty Cash: a sum, the ways beside each other (fronts, projects, gifts, shells), how long, what is left clean, how loud. A ready mix for careful, even and fast.
12. **BUILT (v252). THE MIX:** one line 0 to 100 "how easy to follow". One way only, a full front, or many projects at 100 % in federal heat raise it; managers, cover and patience lower it.
13. **BUILT (v252). Shops that live:** a full pizzeria with an empty dining room is seen by the neighbours; a real busy week hides more.
14. **BUILT (v253). The auditor is a person**: honest, tired, greedy or ambitious. He writes first; answer with clean books, a favour, a judge, or a good dinner.
15. **BUILT (v253). The co-investor who asks:** one of the project's own partners sees too much cash: wants a larger share, wants out, or can be made a friend.
16. **BUILT (v252). The plaque and the reporter:** a gift brings a plaque and Image; under a heavy file a reporter asks where it comes from.
17. **BUILT (v253). The manager who steals:** the one who washes knows the numbers.
18. **BUILT (v252). A bad month:** a crackdown, a bank strike or a closed street shifts the money by itself to the next way, and one line tells it.

All of it speaks up only when something turns (point 16 of the table).

## 4. The order [PROPOSED]

- **Approved by the owner on 2026-12-23, all of it.** v247 became the family table (his new opening; the family shops wash since then), so every number below moved on by one.
- **Session 2** as planned: v248 who knows us, v249 the Crime Book and the talker.
- **Session 3, murder and framing:** v250 the scene board, several bodies, the coroner (**built**); v251 the named man, trials, death sentence, appeals, the return (**built**). It stands on the Crime Book, so it comes after it.
- **Session 4, cleaning money:** v252 WHERE SHALL IT GO?, the mix, gifts and cover (**built**; the family shops since v247); v253 projects, the auditor, the partners, Serrano Vista folded away (**built**).
- **Session 5:** v254 talents, trophies, the one who comes back; v255 the 250 small events (they were v249 and v250).

## 5. Open, the owner decides

1. The family shops: after a yes from Paolo and Nonna (recommended), or washing from day one?
2. Can the death sentence fall on OUR men? **Answered on 2026-12-23: yes for our men, and also for Luis himself, if he is caught with enough evidence.**
3. The order of section 4.

## 6. The document itself (whole, unchanged)

Golden Globe — Crime Systems Design Guideline

*Murder, Framing, Evidence Planting & Financial Cleaning*

Updated design brief. Core player choices stay focused (especially evidence planting and how carefully money is cleaned). Most legal, appeal, audit, and detection consequences run in the background and only surface when meaningful.

Part 1: Murder, Disposal, Evidence Planting & Framing

Core interactive focus remains evidence planting quality and multi-body framing at disposal time. Downstream arrests, sentences (including death penalty for 4+ bodies), and appeals run mostly automatically with occasional notifications and optional intervention points only when something is about to reverse.

Corrupt coroner actions available at disposal or early case stages. Good planting keeps background risk low.

Part 2: Cleaning Money — Practical Methods Using Existing Systems

1\. Front Business Washing (Baseline)

Existing system: fronts wash up to monthly revenue at 10% fee (lower with managers). Generates self-heat. Best for steady smaller amounts when kept under capacity and paired with managers/accountants.

2\. Operations Projects Board (Primary Recommended Method)

The main Projects tab (Operations → Projects / the board shown with Residential, Commercial, Industrial, Community, Health & Care, Government, Culture, Hospitality, Gaming, etc.).

- You buy shares in generated projects (S / M / L / H / MEGA).

- There is already a Dirty Money slider (0–100%). prjJoin accepts dirtyPct and spends dirty money first on the down payment and later monthly calls.

- Income once operating is clean. Selling a stake returns clean money.

- Some project kinds have “Washes cash” perks that automatically clean a small additional amount while operating.

- Audit risk is background: based on dirty share of what you paid × federal heat. Triggers a fine + income freeze + Legal reputation hit. Judges/DAs on payroll, certain project types, or favours make audits rarer.

This is the strongest existing long-term cleaning vehicle. Higher dirty percentage = more cleaning power but higher background audit risk. Mixing with clean money and keeping federal heat low keeps it very safe. Community, Health, Culture, and Government projects also boost Image / Legal reputation as cover.

3\. Gifts, Charity & Foundation-Style Spending

Many gifts, hospital/parish/community payments, and charity actions already use payAny (dirty money first). These raise Image and Legal reputation (Virelli Cultural Holdings flavor) and do not auto-open cases when kept reasonable. High-visibility public donations while already under heavy investigation are riskier.

4\. Combining Methods

- Everyday amounts → front washing with managers.

- Larger sums → buy project shares with a moderate dirty percentage (e.g. 30–60%).

- Reputation cover → regular gifts / charity / community & health projects.

- Avoid overloading any single front or suddenly maxing dirty % on many projects at once while federal heat is high.

Note on Serrano Vista

The older Project Serrano Vista (explicit dirty investment with lock-up) can be treated as legacy or optional. The main recommended path is the general Operations Projects board with its dirty money percentage and audit risk.

Design Principle

Player chooses the method and how dirty/aggressive to be. Detection, audits, and case progress stay mostly automatic in the background. Careful combinations (volume control + managers + moderate dirty % on projects + reputation-building gifts) make tracking very difficult for the cops without requiring the player to micromanage extra screens.

This updated guideline prioritizes the existing Operations Projects system as a core cleaning tool alongside front washing and reputation-building spending.
