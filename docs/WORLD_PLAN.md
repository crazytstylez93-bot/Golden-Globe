# The living world — the session plan (agreed in Session 90)

The owner asked for a world that keeps itself alive **without new tabs and without lag**, plus governments with a reputation per government. One session = one version = one task (CLAUDE.md › Keep it cheap). The order matters: each session builds on the one before.

**Rules for every session below**
- Monthly on the 1st, or when a page opens; never a job per person per day. Derived from the seed; only what changed is stored (`G.vNN`, lists capped).
- Shown only in what exists: Needs you, the district panel, a person's file, the paper, the calendar, the whisper, the country / city page.
- Lag checked with the heavy game (`lag97`, the v157 numbers: a day about 50 ms median, the 1st about 750 ms) — no session may make them worse by more than 10 %.
- New people: golden rules 19, 25, 27 — the late name book, at the END, `same25.js` 0 changed, `place.js` 0 gaps.

| Session | Version | The work | Owner decides first | Tests |
|---|---|---|---|---|
| 91 | v161 | **Officials have careers** (option 2): promotion up the `BROLES` ladder, retirement, a lost election, a scandal; a bought man may rise with us or be replaced by a stranger. Shown in the person's file, the Law page, Needs you. | how often (my proposal: a yearly roll per official, scandals only with heat) | v161, group `money`, `v90` |
| 92 | v162 | **The underworld fights itself + succession** (options 1 and 8): gangs and cartels move against each other (v138 / v139 moves, rival on rival); a jailed or dead kingpin starts a fight for the chair in his tree. District panel, the paper. | can a rival vanish? (my proposal: no — it shrinks, an old organisation never leaves) | v162, group `jobs` |
| 93 | v163 | **Governments 1 — the structure and the people:** world bodies (a UN-like council, Interpol, a money watchdog), the blocs, every country's cabinet, the US federal chain; today's officials linked into their chain (patrol → … → President); new office-holders from the late name book. Shown: a Government section on the country panel and the city page, a filter on the officials page. | which blocs (NATO, EU, African Union, ASEAN, …); seats a country (proposal 8); which job list (2, 3 or a new list) | v163, `same25`, `place`, group `people` |
| 94 | v164 | **Governments 2 — the reputation meter:** −100 … +100 per government, made monthly from heat, open cases, the officials we hold there, Virelli Cultural Holdings' projects and the paper. Display only. | the weights (proposed, ⓘ explained) | v164, group `look` |
| 95 | v165 | **Governments 3 — the effects:** customs checks on routes, extradition risk, frozen or grey-listed accounts, port access, an ambassador's warning before a raid. | how hard each effect bites | v165, groups `money`, `jobs` |
| 96 | v166 | **Elections, scandals and the world calendar** (option 10): seeded elections per country, a new government resets part of the meter, a minister falls when a case links him to us; yearly events (a hurricane at a port, a border crackdown, a banking clampdown) on the calendar. | the election years (US: real cycle; others seeded) | v166 + **the battery** (`BOTH=1 node run.js full`, `audit30`) — then merge |
| 97 | v167 | **Police operations + the front page** (options 7 and 5): a task force picks the hottest organisation (ours or a rival's), runs some months and ends; a monthly front page made from what happened, big stories move our names. | — | v167, groups `jobs`, `money` |
| 98 | v168 | **Prices breathe + neighbourhood moods** (options 4 and 6): street prices follow supply and seasons; a district's mood drifts (crime wave, gentrification, the church), moved by our crews and our charity; mood feeds heat, rent, recruits. | — | v168, group `money`, `city` |
| 99 | v169 | **People live on + people remember** (options 3 and 9): marriages, births, old age, moves between cities, our men retiring; favours and slights remembered, a monthly ask, tip or betrayal. The riskiest for names — `same25`, `text119`, `rete`. | can people die of old age in the Registry? (proposal: yes, never someone in a seat without an alert first) | v169, group `people` |
| 100 | — | **The proof:** `BOTH=1 node run.js full`, `audit30`, `sim30` (20 years: does the world keep itself alive and balanced?), `lag97` against v160's numbers; fixes; merge into `main`. | — | everything |

**Why this order:** careers (91) give the officials a life before they get a government (93–96); the rivals (92) and the police (97) feed the paper and the reputation; prices, moods and people (98–99) touch the most code and the most names, so they come last, right before the 20-year proof.
