# The action plan — handover for a new chat (after v244)

Asked and decided 2026-12-23 in a side chat, while v244 ("they come for us") was being finished in the main chat. **NOT BUILT. Every number is [PROPOSED].** The code was checked at v243 (`c0957ef`); v244 (`dd152f0`) was pushed at the end: its design text (`docs/DESIGN.md` › v244) was read and its functions listed, not measured.

**What v244 already gives, and where this plan joins it:**
- *They watch a house 2 to 4 weeks, choose one, come 30 days later* (`eye244`, `pick244`, `mk244`, `foes244`). **D** hangs the named scout and the chain on exactly these: `eye244` creates the scout, `pick244` / `mk244` ask whether a lieutenant or higher knows. A house is also learned by the raid itself and by the stamps on our kilos (`stamp244`, mark `i:9`): then several men know at once.
- *Fronts are linked by a face that also has a seat there* (`links244`, `tied244`, `front244`, `hid244`): WHO KNOWS US shows faces and fronts too, not only street houses.
- *False colours are used against US* (22 in 100; `askGo244`, `sit244`, `believe244`, `truth244`). **A3** is the other direction: we do it to them. Use the same sit-down.
- *Bait and bait runs, OUR RAT LETS IT SLIP* (`bait244`, `sendRun244`, `runCh244`): way 10 of A3 ("two invited to one table") is a bait run told to two houses. A run whose load is false is also what the false informant sells to the police.
- *Our right* (`rgOf244`, `demand244`): a scene that comes out gives THEM such a right against us.

## 0. How to start

1. The base is the newest finished version: `main` when v244 is merged into it, else the branch `claude/wonderful-einstein-mt3v2a` (v244, `dd152f0` or later). This file lies on the branch `claude/busy-davinci-ze13aa` (docs only; take the file, not the branch: its game file is v235).
2. Build ONE session of section 4 a chat, in the order given. The next version is the one after the last built (v245 at the time of writing).
3. The working rules are in `CLAUDE.md` and `GOLDEN_RULES.md`: one game file, in place; English only; one popup frame; nothing rebuilds a page on a timer; old saves load by themselves; My rule first (26); the promise check (22).
4. Work that is the owner's own idea is marked **[OWNER]**, what was added by the side chat **[IDEA]** (he read the short list; the rest waits for his word where section 5 says so).

## His words (shortened, both messages)

**First message.** "when done i want them to be a fun thing that happens … a completed taken reward that flips and pops up with the reward and a successful heist or job or kill, or interrogation or hidden body or a made man being 'blooded' … a new drug agreement with gangs or cartels (of course they must be different) or a new important contact … maybe with pictures … look at how rpg's work" · "check for everything we do that can lead to cases (full leads) … spill info by evidence or telling our connections … randomly (neighbours, locals, random law enforcement or close connections to the target) or by our bribed contacts … a ledger with done criminal activities and evidence or not … link it to a person (by searching in the file) or on the person link evidence … if we leak it to a random and they keep it quiet we can still tip off our connects or someone else (… they will get blamed for being in the conspiracy unless they talk)" · "no extra tabs unless needed … as pop ups" · "when another gang, mc or cartel scouts our locations i want to know who scouted and has the info … track down the people who know … torture them to know who else they told … a ledger with known locations of ours and who knows about them … instead of killing we can use all other actions but this does not guarantee they keep quiet" · "around 250 small events distributed amongst many different location, quantity and profession".

**His answers.** Marks: "nobody hurt or nobody saw in combination or without more then expected give a perfect with no lead … killing but with nobody as witness gives us a clean getaway also … the bonus is when we hit two of three. and make sure we can on purpose make noise but this will be combined with false evidence leading to other people, or like a recently killed person (or more people from another gang dropping down at a new raid to make the scene look like a gang fight between them pulling the case away from us) … this is a very important tactic and i want more ideas like this" · Talents: "generate many talents for specific ranking growths, from dealer to commander, from made man to capo and so on, for drivers maybe also, so we can give them next to their perks special talent cards when they earn their ranks (talent cards always stay)" · Trophies: "in safe houses yes" · The rival who comes back: "ok" · Rare big shows: "ok. by the game pace think moving over a few generations, so once a day can be much also" · Shaders during a show: "ok" · Talking to the police: "Yes and much, someone who talks loses much honor and respect amongst la cattedrale and bone 17, but first always give a sitdown so we can decide to keep it quiet and maybe use them as informant to give the cops false info".

---

## 1. What was checked

| Question | Answer (v243) |
|---|---|
| Do sales rise with the branch's name? | **Yes.** Silk Lounge, Downtown LA, one month: name 0 → 189,900 · 25 → 205,650 · 50 → 228,750 · 75 → 244,500 · 100 → 262,500 (+38 %). |
| With the branch's level? | **Yes.** `V239.lvl`: city +5 %, region +10 %, country +16 %, continent +23 %, world +32 %. Measured: 228,750 → 236,250 → 245,250 for city → region → country. |
| With the specialities? | **Yes.** The six best: 228,750 → 261,450 on the first day (+14 %) → 277,800 after 400 days (+21 %). |
| Do moments have a show today? | **Partly.** A picture card in the corner (`card182`, 44 kinds, all 44 pictures are there) for raids, heists, ranks, weddings and so on; a 1.5-second word stamp (`celebrate`: DEAL, CLAIMED, PROMOTED …); a black screen before an interrogation (`cut46`). |
| Kill, abduction, interrogation result, hidden body, new connect | **No card, no picture.** A report line, a toast or a table. A cartel agreement gets the general "peace" picture; every buy deal the same stamp DEAL. |
| Is there a book of our crimes? | **No.** Each part keeps its own list (raids `G.v242.rd`, deeds `G.v243.led`, bodies `C17().bodies`, held men `G.v46.pr`, reports). The Evidence Ledger (Finances › Law) holds only things kept from heists. |
| Can we put a crime on somebody? | **In three narrow ways:** plant a heist's evidence on an official or a rival (`plantGo92`, one roll, prison at once); leave a gang's colours at a raid (`fr94`); hand the detectives a rival gang in a running case (`tip144`), which turns our file but does nothing to the rival. |
| Can we tell a neighbour, a local, a cop on the street? | **No.** |
| Do we see who scouted us? | **Only the gang**, never the man. A found place is `G.v138.fd[building][gang] = {day, known}`. It never goes away while we own the place. A cartel tells its gangs; nobody else passes it on. |
| Does killing the scout help? | **No.** The gang still knows. This is the largest gap against what he asks. |
| Can a prisoner tell us who else knows? | **No.** The six questions are his people, their houses, dirt, the police, their routes, their money. |
| How fast is time? | **4 seconds a day at ×1** (`G.secPerDay`): a year is 24 minutes at ×1 and 3 minutes at ×8; the clock stands still while a popup is open. A hundred years at ×8 is about 5 hours. |
| Blaming a raid on others? | Only on the raid board (`fr94`): six materials of a gang, one roll, and it moves only the relation between two gangs (`addR16`); the police never hear of it. No body can be left there. A man killed by order (`dead46`) leaves no body that can be used; only a person from a case does (`C17().bodies`). |
| What may a caught talker be? | `rat207`: spare · spare and turn (an ear) · banish · the Blood Rule. **No sit-down first, no keeping it quiet, no false stories to the police.** |
| Perks and ranks? | 14 perks (`BST40`), 40 traits (`TR44`), three ladders (`LAD50`: Bone 17 six rungs, La Cattedrale four, Holdings four). **Drivers, guards, cooks, truckers, pilots and captains have no ranks at all**; only a getaway driver has a training level (`G.v92.drv`). |
| Small events for drivers, guards, managers? | **No.** Five lines of street talk that ask nothing; the story events, the Don's monthly question and the crews' incidents of the 10th are all large. |

**Conclusion: everything he asks is possible without a new tab.**

---

## 2. Every lead that can become a case today

46 sources (`SRC42`): drugs 16, money 12, violence 6, murder 5, robbery 3, general 4. Six of them come only from something that really happened.

| What we do | How it becomes a file today | Who or what talks |
|---|---|---|
| Kill (order or mission) | by the way it was done; nearly always after a drive-by or a mission kill; a failed try always | body, shots, camera, ballistics, phone mast, a witness |
| Hide the body | the place's own chance to be found | the body, a staged death that is doubted |
| Abduction | 40 % the family reports him (mission); by the method (order); a failed try always | the family, a man who was let go |
| Interrogation | he dies without a cleaner: 20 % | the body |
| Holding somebody | the heat of the cell rises daily; found = a kidnap file | neighbours, the man himself |
| Raid | only when it fails (half of the time) | witnesses of the shootout |
| Heist | a caught man who talks; kept evidence that is found | our man, the evidence, the pawn shop |
| Burning | 50 % | the fire investigator |
| Beating a debtor | 55 % | an assault report |
| Selling drugs | monthly draw by what we own and the heat; arrests on a corner; the hunters of our own drugs | neighbours, undercover buy, trash, dog, informant, overdoses, wiretap |
| Labs, farms, warehouses | the same monthly draw | power bill, chemicals, air survey, port scan, parcel |
| Washing money | a front past its trail limit; an audit; large cash shares | bank report, deposits, tax office, accountant, whistle-blower |
| Shells, foundations, banks abroad | a nominee who turns, a scan, an invoice in a seized load, a subpoena | nominee, banker, newspaper, charity board |
| Bribing or scaring an official or witness | when it fails | the honest official |
| Buying a house in cash, inside trading | above a sum; 40 % | realty and SEC reports |
| Fence | the risk bar of the fence (v242) | the fence |
| Our own people | loyalty under 35; a man flipped in prison; a man who left; a ruling told (v223) | the rat |
| Rivals | "a rival's anonymous tip"; a crew in a feud calls the police (v223) | nobody tells us WHO |

**Gaps to close:** a clean raid or heist leaves no trace at all; a theft of a load neither; and when somebody tipped the police about us, we never learn a name we can go after.

---

## 3. Design

### A. MOMENTS — one stage, many shows

**One engine** (`stage`), three sizes, so it stays fun after a hundred times:

| Size | When | What it does |
|---|---|---|
| **Small**, under 1 s | everyday things: a sale, a delivery, a small claim | a stamp or a coin at the button itself; never stops anything |
| **Card**, 3 s, in the corner as today | a normal success | the card of v182, now turning over: back (red wax, LV) → front (picture, result) |
| **Full stage**, until a click | the FIRST of its kind, a large one, a perfect one | the room goes dark, the show plays, the reward counts up and flies to its place in the top bar |

**The pace [OWNER: "think moving over a few generations"].** Large shows are measured in minutes of PLAY, not in game days (only the picture is limited, never the result, so no seed is touched): at most **one full stage in ten minutes of play**, one card at a time, and results that come together become ONE card ("three jobs done", a click opens each). The first of its kind always gets the full stage. A generation later (25 years) the first of the new Don counts as a first again.

Rules: a click always skips · the picture and the reward are always the truth of the game, never a second roll · a loss has its own show, darker and shorter · nothing on a pay button.

**The shows, each different:**

| Moment | The show | The end |
|---|---|---|
| **Claimed reward** | a card face down with the wax seal; it shivers, turns over, light runs round the edge in the colour of its worth | the money counts up and flies to DIRTY or CLEAN |
| **Heist** | a safe door turns, a crack of gold light, the door swings open | the pieces of the haul land one by one, the best one last |
| **Raid** | a door is kicked in, dust, torches sweep the room | the bags stand in a row, coloured by drug |
| **Kill** | a candle under a name; it goes out; smoke | a black-edged card falls on the table with his portrait, crossed out |
| **Abduction** | headlights, a van door slams, dark | his portrait behind bars, the cell's name |
| **Interrogation** | one swinging lamp; the answers are typed letter by letter | what he said slides out as cards: green = true, orange = not sure |
| **Hidden body** | by the way chosen: earth, water, concrete, fire | a small cross on a map that fades: "nobody will find him", or a trace that keeps glowing |
| **Made man** | the table, the saint's picture burns in an open hand, one drop of blood on the paper | his portrait gets the gold frame; the seated ones raise their glasses |
| **Bone 17 rank** | spray paint, the bone, his street name | the patch lands on his chest |
| **Deal with a street gang** | two hands clasp, their colours run into ours, sprayed on a wall | their tag beside the bone |
| **Deal with a motor club** | engines, a patch thrown on the bar, a glass set down hard | their patch beside ours |
| **Deal with a cartel** | a long table, a case opened, a signet ring in hot wax; the light and the seal in the colours of that cartel | the contract, rolled and tied |
| **New contact** | a visiting card slides over the table, turns over: portrait, name, seat, what he opens; his rank decides paper, silver or gold | the door he opens lights up |
| **High official bought** | an envelope under a newspaper | his badge lies face down |
| **City or state taken** | the map lights up street by street | the crown on the city |
| **Verdict** | the hammer falls | NOT GUILTY in gold, or a cell door |

**About the word:** the ceremony of a made man is "getting made", "the books are opened", in Sicily *la punciuta* (the pricked finger). "Blooded" is the street's word for a man's FIRST kill. So both exist: **BLOODED** for a crew man's first kill, **MADE** for the oath.

**What role-playing games do that fits here** (ideas, his choice):
1. **The marks of a job:** section A2.
2. **Talent cards:** section E.
3. **Trophies in the safe houses:** section F.
4. **Sets.** Five rare pieces of one city or family together give a lasting bonus.
5. **He remembers you:** section F.
6. **Colour of worth.** Common grey, good green, rare blue, legendary gold: the light under the card says it before it turns.
7. **A row of successes.** The same crew winning again and again earns a crew name and a banner.
8. **First time.** The first kill, first kilo, first cartel: always the large show and a page in the album.

**Technique (keeps the rules):** movement and opacity only; smoke, sparks, gold dust and light on ONE canvas that exists only while a show plays and is removed after it. A real shader (WebGL) may draw candle light, smoke and wax on that canvas, with the drawn version when the computer has none. It never touches a page, so it cannot bring the lag back. The switches of v182 and v239 and reduced motion turn it off. Built on: `card182`, `art182`, `.rci26` (a card that turns), `celebrate`, `fx68`, `cut46`.

**Pictures to make** (1600 × 900, no letters; until they come, the show is drawn): kill · abduction · interrogation · body in the ground · body in the water · body in concrete or fire · the oath table with the burning saint · first kill (blooded) · deal with a gang · deal with a motor club · deal with a cartel · a contact's visiting card on the table · high official · evidence planted · an enemy arrested · the last man who knew. **Sixteen.**

### A2. THE MARKS OF A JOB [OWNER]

Three marks on every raid, heist, kill, abduction and fire, shown in the show and in the report:

- 🕊️ **NOBODY HURT** — nobody of ours, nobody of theirs, no bystander. On a kill or an abduction: nobody besides the target.
- 👁️ **NOBODY SAW** — no witness, no camera, no man of ours recognised.
- 💰 **MORE THAN EXPECTED** — the haul or the pay lies above what the plan board showed.

| Marks | What it is |
|---|---|
| 🕊️ or 👁️ or both, with or without 💰 | **PERFECT: no lead.** No case opens, no line in the Crime Book that can be found |
| a kill with 👁️ | **CLEAN GETAWAY**: the same, even though a man is dead |
| only 💰 | a good haul, not perfect: the police may have something |
| **two of the three** | PERFECT where it applies, **and the bonus** |
| all three | the bonus and the gold seal [IDEA] |

**The bonus** [IDEA, he did not name it]: Honour +1, the crew's experience half as much again, a trophy one time in four. Keep it small, it comes often.

**Police and house are two things.** PERFECT means the police have nothing. Whether the robbed house guesses who it was stays its own roll (`know94`).

**In the plan board** each mark shows its chance beforehand and what lifts it (masks, silencers, the hour, the empty house of v242), so it is a choice and not luck. The truth is read from the result (dead, hurt, known, the haul against `value`), never rolled again for the show.

### A3. LOUD ON PURPOSE — the false scene [OWNER: "a very important tactic"]

On the plan board of every raid, hit, fire and heist stands one choice: **🤫 QUIET** or **🔊 LOUD, WITH A STORY**. Loud gives up 👁️; it takes more (doors open faster, fear rises), it brings the police for sure, and **the story decides whom they go after**.

**A story has three parts,** all chosen in one popup *WHAT WILL THEY FIND?*:

1. **Who did it** — a house, a man, or nobody who exists (see 12).
2. **What lies there** — the six materials of `MAT94`, a gun, a phone, part of the haul, **a dead man of that house, or several**.
3. **What supports it afterwards** — a word from our contact, a neighbour, the press, an ear.

**Bodies.** Every man killed by our order or in our raids becomes a body that can be used, not only those from a case (one list: `C17().bodies`, with house, day, how he died). In the popup of a body stands next to the disposals: **🎭 KEEP HIM FOR A SCENE**. He fits for **3 days** (the blood tells the hour); in the cold storage of a warehouse 30 days, but a good coroner may see it. More men of the same house at one scene = more believed, up to four. A living prisoner can be let go there instead: he runs, and is seen.

**How much is believed** is shown line by line, 0 to 95: his house and theirs hate each other · his own gun was fired · the hour fits · the wound fits · his friends know where he was that night (−) · frozen (−) · the same trick twice in 180 days (−) · our contact at the coroner's.

**What happens.** Two readers, two rolls:
- **The police:** believed → the file opens against that house (`c.sus` from the first day, and our own file in the same city loses as much as its share); half believed → a file without a suspect; not believed → the file is ours, one step heavier.
- **The houses:** believed → relation between the two falls hard (`addR16`), a feud or a war may start, their guard goes down for us; not believed → both know somebody plays with them: a grudge deed at both and the sit-down of the false flag (v244).

**It can come out later:** a detective who doubts, a man of ours who tells, the same gun a second time. That is a line in the Crime Book: *held · cracking · broken*, and it can be repaired once (a second body, a witness, a confession).

**Twelve ways** (rows in one table, so more can be added; 1 is his, the rest [IDEA]):

| # | Name | What we do | What it gives | The danger |
|---|---|---|---|---|
| 1 | **They killed each other** | dead men of house A at our raid on house B | the case and the anger go to A | wrong wound, wrong hour |
| 2 | **The peace that failed** | one dead of each house, two guns, one table | war between two who were at peace | both were seen elsewhere |
| 3 | **His own gun** | steal A's gun, use it on B, bring it back to A's house, then a tip | the police find it at A's | the thief is seen twice |
| 4 | **One of their own** | a dead guard with part of the haul in his locker | the house hunts itself, loyalty there falls, defectors come | he has a brother who does not believe it |
| 5 | **The phone that was there** | a rival's phone rides along in our car | the mast puts him at the scene | he was on camera somewhere else |
| 6 | **The man who ran** | the body vanishes, his car stands at the airport, his account is empty | they look for a living man | the body is found |
| 7 | **The eyes we bought** | a paid witness describes a tattoo | a face for the file | he sells it again or breaks in court |
| 8 | **The noise on the other side** | a loud, empty fight in the north while the quiet job runs in the south | the patrols are gone: the real job gets 👁️ easier | two crews out, two that can be caught |
| 9 | **The bag that turns up** | part of the haul in A's stash, then a whisper | their house is raided, their kilos are gone | it costs part of the haul |
| 10 | **Two invited to one table** | through our rats we tell A and B of the same rich load; they meet there | a REAL fight, nothing staged, no lead to us | they talk first, and compare who told them |
| 11 | **The man who confesses** | somebody already sentenced for life signs for it; we care for his family | the file closes | he wants more every year |
| 12 | **The crew that does not exist** | the same mask, the same card, three jobs in a row: the papers give them a name, the police hunt ghosts | every loud job can go on their account | the card is found at our house; the end needs a last "member", dead |

The most dangerous version of every way is a **cartel's** mark: believed at once, and if it comes out, that cartel asks for blood.

### B. 250 SMALL EVENTS

**How they come.** One table, one line an event: who · where · product · from–to kilos · seriousness 1–4 · text · two or three choices. The day picks from what we really have: a real driver with a real load on the road, a real crew on its corner. So the person, the street, the kilos and the money in the text are true.

- **How often:** about **8 a game year**, at least 30 days apart, however large the empire is (the empire makes them heavier, not more). That is one in three minutes at ×1 and one in twenty seconds at ×8. The same event returns after **25 years at the earliest**, with other people; so 250 last a whole generation. Each text has two or three wordings, and sums rise with the years.
- **No clock.** They wait as one small bubble in Needs you, three at most, and never stop the time. When a fourth comes, the man concerned settles the oldest himself, by his character (a hothead fights, a careful one pays); then we hear what he did. A switch *my men settle the small ones* leaves only seriousness 3 and 4 to us.
- **Small popup:** his portrait left, three sentences, two or three buttons with what they may cost. Never a page.
- **Growth:** seriousness follows the kilos and the empire; sums follow the size of the load.
- **They link:** an event can leave a lead (C), somebody who knows a place (D), a bruise, loyalty, a favour, or a new contact.

**The spread:**

| Who | Events | Grows with |
|---|---|---|
| Corner crews, any product | 26 | the crew's level, the hold on the district |
| Corner crews by product: cocaine, crack, heroin, meth, fentanyl, Queens Powder, Gold Rocks, Liquid Gold (5 each) | 40 | the drug's fame |
| Trap houses | 22 | form and kilos in the house |
| Safe houses | 8 | who hides there |
| Guards of every place | 18 | what they guard |
| Chauffeurs and vans: 1–5 kg · 5–25 · 25–100 · over 100 kg (7 each) | 28 | the kilos on board |
| Truckers | 20 | kilos, states crossed |
| Pilots | 10 | distance, load |
| Ship and boat captains | 12 | port, tonnes |
| Labs and farms, scientists | 20 | size, recipe |
| Warehouses | 8 | stock |
| Managers of the fronts, by branch | 22 | level of the branch |
| Heads of board, the Holdings | 8 | worth of the holding |
| Officials on our payroll | 8 | rank |
| **Total** | **250** | |

About 45 % a nuisance, 25 % gives something away (police or rivals), 15 % bruises, 10 % threats, 5 % luck.

**Samples:**

1. *Chauffeur, 3 kg:* a tail light is out and a patrol car sits behind him. — Pull over calmly · turn into the car wash · call our man at the station.
2. *Chauffeur, 18 kg:* a woman he likes asked for a lift; she sits beside the bag. — Drop her at once · drive on · ask who sent her.
3. *Chauffeur, 60 kg:* the same grey car three turns long. — Lose them · drive to the false address · stop and look them in the eye.
4. *Chauffeur, 140 kg:* a roadblock 800 metres ahead that was not there this morning. — Turn round · pay · leave the van and walk.
5. *Corner crew, cocaine:* a man in a good suit wants ten times the usual and pays with new notes. — Sell · half · send him away and follow him.
6. *Corner crew, heroin:* a regular lies in the stairwell and does not wake. — Call an ambulance and vanish · carry him to the clinic · leave.
7. *Corner crew, meth:* a buyer has not slept for four days and holds a knife. — Talk · hit · give it to him.
8. *Corner crew, Gold Rocks:* somebody sells yellow stones under our name. — Find his source · break his hands · hire him.
9. *Trap house:* the neighbour counts cars and writes in a notebook. — A basket of fruit · a visit · buy her a camera that films the wrong side.
10. *Trap house, over 40 kg:* a water pipe bursts and a plumber stands in the bagging room. — Pay him double · tell him who we are · move everything tonight.
11. *Guard:* he slept, and the back door stood open. — Send him home · a fine · make him sweat.
12. *Trucker:* the scale at the state line says 90 kg too much. — Pay the clerk · blame the olives · back road.
13. *Trucker:* a hitchhiker of a motor club saw the seal broken. — Money · a job · a long walk.
14. *Pilot:* fog, half a tank and a second strip that belongs to somebody else. — Land there · turn back · go low.
15. *Captain:* a sailor found a bale and wants a share. — Pay · make him one of us · the sea is large.
16. *Scientist:* a batch came out blue and stronger than ever. — Sell it · test it · pour it away.
17. *Farm:* the foreman's cousin photographs the drying barn. — Buy the phone · hire the cousin · frighten both.
18. *Manager, Silk Lounge:* a known actor breaks a mirror and a nose. — Pay the nose · call the press · ask him for a favour later.
19. *Manager, funeral home:* two families come for one coffin. — Apologise · blame the hospital · look inside.
20. *Head of board:* a shareholder asks why the olive oil earns more than the harvest allows. — Show him the good books · a seat for his son · let him go on asking.
21. *Official on the payroll:* his wife found the envelope. — A story · a holiday for two · a larger envelope.

The Family Firewall holds: no children in crime, none hurt or threatened in an event.

### C. THE CRIME BOOK AND THE WHISPER

**Where:** the page **Finances › Law › Evidence Ledger** becomes **The Crime Book**. No new tab. Everything else is a popup.

**Two lists.**
- **OURS:** every kill, abduction, body, raid, heist, fire, beating, lost or stolen load, bribe, washing trail. A line: day · what · where · who of ours · **do the police know?** (nothing · a rumour · a file, with a link) · **traces** (what lies around) · **what we hold** · blamed on.
- **THEIRS:** crimes of rivals and officials, learned by scouting, interrogation, a rat, an ear, a captured house. True crimes are the best thing to tell: they fit by themselves.

**1 · Link it to a person.** A click on a line opens *WHO DID THIS?* with a search over everybody in the game and the six who fit best. The other way: on a person's file the button **🧾 PUT SOMETHING ON HIM** lists the crimes that fit him. **The fit** is shown with its reasons: he was in the city · he had a reason (his house against the victim's) · his trade fits (a driver, a shooter) · he has a record · how heavy the proof is · minus an alibi, a clean name, a high seat.

**2 · Proof makes it hold.** The seven kinds of v142: a witness, somebody inside, a thing, pictures, records, papers, a wiretap. After an act our crew can keep one (the gun, his phone, a book); from their houses we take theirs (`MAT94`). No proof is possible: then it is only a rumour.

**3 · Who carries it to the police?**

| | Our contact in the law | Somebody from the street |
|---|---|---|
| Who | a paid official (his city, his rank) | four real people the game finds: a neighbour, a local of the street, a patrolman who is not ours, somebody close to the target |
| Sure to arrive | nearly | shown as a chance: fear, courage, honesty, tie to the target |
| Traced to us | small, but it burns the contact when it happens | depends on HOW |
| Cost | a favour or money; not again within 60 days | little |

**HOW, multiple choice for the street:** an unsigned letter · gossip at the barber's · a wrong number at night · leave the thing where he will find it · let him see it "by accident". Each suits another kind of person.

**4 · What happens then.**
- **He talks:** a file opens against the target: *rumour → questioned → charged → sentenced*, over weeks, in the news. Sentenced = prison: his seat is empty, his house loses power there. A rival's grudge does not rise unless we are traced.
- **He keeps quiet:** he stays in the book as **a loose end: "he knows and said nothing"**. Then: ask again another way · tell a second person · tell our contact, **with the first one's name**. Now the police ask the first: *you knew?* He talks after all, or he is charged as an accomplice. That is the trap he described.
- **He runs to the target:** the target knows somebody whispers. If the trail leads to us: a grudge deed and section C2.
- **It is a lie and it breaks:** the detectives turn round; our own file grows.

**5 · The same in reverse.** When a file on us starts with a tip, the Crime Book says "somebody talked". Our contact or an ear can find the name. If he is ours: C2. If not: every action we have on a person.

**6 · Close the gaps of section 2:** a raid, heist or stolen load that succeeded but was NOT perfect (A2) leaves a trace in the book: usually nothing comes of it, but it can be found. A PERFECT one stands in the book as "nothing to find".

**Built on (C and C2):** `rat207`, `ratDo207`, `spare` / `turn` (keep their effects), `ear207`, `resp214`, `rung50`, `cause204`, `v92Fix().ev`, `tgts92`, `plantCh92`, `seat34`, `PK142`, `KEN140`, `trail140`, `tip144`, `by243` (every deed already passes there), `reg118` (search), `ties118` (who is close), `ears207`.

**7 · The book over generations.** 200 open lines at most; older ones fold into a line a year. After ten years a crime without a file is cold and cannot be tipped any more, except murder.

### C2. WHO TALKS — first the table, then the sentence [OWNER]

Whoever is caught talking to the police or to another house **always gets a sit-down first**, before anything is known outside. In place of today's four buttons (`ratCard207`) opens a table in the look of v244's sit-down (`sit244`): he sits there with Luis, the consigliere and his own chief (the seats as in the sit-downs; empty seats stay empty). He says why (fear, money, a charge, a grudge, love), true or not by his character, and what he gave away (lines in the Crime Book and in WHO KNOWS US are marked: *he told them this*).

**Then Luis decides:**

| Decision | What it means |
|---|---|
| **🤫 KEEP IT QUIET** | only those at the table know. No loss of honour. He owes us his life (`fav` size 4); it can still come out (each knower a small chance a year) |
| **🎭 LET HIM GO ON TALKING** | quiet, and he works for us: he carries our stories to the police (below) |
| **👂 TURN HIM ROUND** | as today: he brings us what they know |
| **📣 LET THEM ALL KNOW** | he stays alive with the stain |
| **🚪 BANISH · ⚰️ THE BLOOD RULE** | as today |

**When it is known, he loses much, in both houses** [numbers PROPOSED]: his respect in Bone 17 and his honour in La Cattedrale fall by half and never go above 40 again; loyalty of those under him −10 and they ask for another chief; made men do not want to sit beside him; the mark **🐀 HE TALKED** stands on his file for life. My rule first: Luis may still seat him by hand; the card is coloured and says what it costs.

**Luis himself.** When it comes out that a whisper to the police (C) came from US: Honour −15, loyalty of the made men −8, of Bone 17's chiefs −5, and La Cattedrale calls Luis to the same table: *deny it* (believed by how well it was hidden), *say why* (a traitor, or a man who broke the old rules, is forgiven for half), *put it on somebody* (he then becomes the talker), *pay the table*. This is why the whisper is strong but not free.

**The false informant.** His detective believes him from 0 to 100 (starts at 50). Every month he can carry one thing, chosen in a popup:

- **a small truth** (a dead stash, an old name): belief +15, costs us something real;
- **a false address**: their next raid hits an empty house, belief −10;
- **a false day**: the police stand at the harbour while the ship lands elsewhere: that load is safe;
- **somebody else's name** on a line of the Crime Book: works like our paid contact, belief −10;
- **a bad thing about the detective** through his own report: he is taken off the file, once.

Under 20 they know. Then he is charged, or he turns a second time: against us, with the truth. The line shows belief, months served, what he carried.

### D. WHO KNOWS US

**Where:** the block *their eye on us* on **Underworld › Street War** gets the button **👁️ WHO KNOWS**, and the 👁️ FOUND seal on a building opens the same popup for that place. No new tab.

**A scout is a man.** Every scout is a real person of that house. After he found a place he walks home with it:

1. **He knows** (day 0) — only he.
2. **He tells** his lieutenant (after 2 to 6 days).
3. **It goes on** to one or two around him, then the commander (after 7 to 20 days), then the boss. A cartel passes it to its gangs.
4. Only when a **lieutenant or higher** knows can they plan a strike.

So speed counts: catch the scout early and the house never learns it.

**The first lead.** The ledger shows for each place: which house · how sure (seen · heard · a guess) · **one name to start with**: what was seen, who told us, where he is found. Sources: our lookouts, an ear, a rat, a prisoner, a sit-down. If nobody saw him, the line says "somebody of the … knows" and we must scout, pay or ask.

**The hunt.** Take him, and the interrogation board has a seventh question: **"Who did you tell?"** A true answer opens the next names; a false one sends us to a man who knows nothing. The chain is drawn as a small tree: green = silent for ever, orange = silent for now, red = free and talking.

**What each action gives:**

| Action | Keeps quiet? |
|---|---|
| Kill | for ever; but a body, a grudge and a new line in the Crime Book |
| Hold | as long as he sits; found or freed = he talks |
| Turn him | he becomes our ear; may be found out |
| Bribe | about 9 in 10 a month, less when his house pays more |
| Blackmail | as long as the material lasts |
| Scare | strong at first, weaker each month |
| Tell the police about him (C) | in prison he may sell it to a detective |
| Lie: a false address | they strike an empty house; works once |

**The end.** When nobody who knows is left free, the seal is broken: **🔒 NOBODY KNOWS THIS HOUSE**, with its own full show, "the last man who knew". The gang's mark on the building is really removed. If the BOSS knows, the chain is too wide: then move the goods, move the house, make peace or make war.

**Police too:** the same popup shows which detectives and which file have the place.

**Over generations [IDEA]:** a man who knows and dies of age takes it with him, or tells his grown heir on the last evening (one in three). A secret can come back after twenty years with a new face.

**Old saves:** a place that is already found gets a chain from the seed, with the commander knowing it.

**Built on:** `scout138`, `scoutEnd138`, `fd`, `told139`, `know243`, `rat243`, `mind139`, `IK46` / `learn46`, `W.people`, `trees118b`, and v244's raids (they must ask the chain, not the old mark).

### E. TALENT CARDS [OWNER]

**What.** Who earns a rank draws **three cards that fit him; one is chosen and stays for life**, next to his perks (`BST40`: those are bought and used by need; a talent is who he became). No talent is ever lost: not by a lower seat, prison, or a move to another house.

**Many, and each step has its own.** About **190**, in one table (id · step · name · what it does · who fits · picture symbol):

| Path | Steps | Cards |
|---|---|---|
| Bone 17: Runner → Soldier → Hustler → Lieutenant → Set Commander → City Crown | 5 | 8 each = 40 |
| La Cattedrale: Associate → Made man → Capo → High Command | 3 | 8 each = 24 |
| Holdings: Staff → Manager → Head of Board → Co-founder | 3 | 6 each = 18 |
| **Drivers (new ranks):** Driver → Wheelman → Road Captain → Head of Transport | 3 | 8 each = 24 |
| **Truckers, pilots, ship captains (new):** three steps each, own names | 9 | 4 each = 36 |
| **Guards (new):** Guard → Shift Leader → Chief of Security | 2 | 8 each = 16 |
| **Cooks and scientists (new):** Cook → Lead Cook → Master | 2 | 8 each = 16 |
| **Enforcers (new):** Enforcer → Hitter → Captain of the Hitters | 2 | 8 each = 16 |
| **Total** | 29 | **190** |

**The new ranks are earned by work that really happened:** runs, kilos, kilometres, clean stops, nights without a loss, batches, jobs. They are ranks on the file and in the picker, not new seats.

**Which three.** One from his strongest skill, one from what he lived (a run through a roadblock, a year in prison, a peace he made), one wild. Never two with the same effect. A gold card (one in twenty) can only come from something he lived.

**Examples:**

- *Runner → Soldier:* **Knows Every Fence** (escape +10 in his home quarter) · **Never Seen Him** (first arrest opens no file) · **Two Phones** (a wiretap on him brings half).
- *Hustler → Lieutenant:* **The Block Eats First** (heat of the set −10 %) · **Counts Twice** (no money missing in his houses) · **Raises Dogs** (a raid on his trap house costs them a man more).
- *Lieutenant → Set Commander:* **One Voice** (crews of his sets never feud) · **The Map in His Head** (moving the goods of a set takes one day) · **They Come to Him** (one free recruit a year).
- *Made man → Capo:* **The Second Chair** (a sit-down with him: +10) · **Old Blood** (those under him never fall under loyalty 40) · **A Quiet Funeral** (bodies in his city: chance to be found halved).
- *Capo → High Command:* **The Long Table** (one quarrel a year ends by his word) · **Reads the Room** (says who lies at a sit-down).
- *Wheelman:* **The Third Mirror** (sees a tail a day earlier) · **Sunday Driver** (under 5 kg he is never stopped) · **Washes the Car** (no traces in the car).
- *Road Captain, over 100 kg:* **Two Cars Ahead** (a roadblock is seen before it stops him) · **The Load Sleeps** (one night's rest costs no time).
- *Pilot:* **Below the Radar** · *Captain:* **The Harbour Master's Friend** · *Trucker:* **Every Scale from Here to Maine**.
- *Chief of Security:* **He Checks the Checkers** (a bribed guard is found out within a month).
- *Lead Cook:* **The Same Again** (purity never falls below the last batch).
- *Head of Board:* **Remembers Birthdays** (officials under him ask 10 % less).

**So that it never nags.** For ranks from Lieutenant, Capo, Head of Board, Road Captain and Chief of Security up, Luis chooses. Below them they choose themselves by character, unless he is one we marked (⭐). A chip **🃏 1 card waits** on the file and one line in Needs you for all together; never a popup by itself except at a ceremony Luis is at. With BY MY WORD he gets the seat at once and the card when he has done what was missing.

**Strength.** A talent moves one number by 5 to 15 %, or does one small thing no perk does. Several people with the same talent do not add up at one place. Read it through ONE function (`tal(n,id)`), wrapped where the perks are read.

**Old saves:** everybody with a rank gets the card of his PRESENT rank waiting; those below the line have it chosen from the seed.

**Over generations [IDEA]:** who dies in office may leave ONE talent to the man he trained (mentor of v218) or a grown child: shown as an old card with two names on it.

**Built on:** `rung50`, `ACT50.promote`, `passed50`, `lay49` (perks box), `BST40` / `hasB40`, `TR44`, `sk32`, `G.v92.drv`, v218 mentors.

### F. TROPHIES AND THE ONE WHO COMES BACK

**Trophies hang in our safe houses** [OWNER]. A unique thing from a large job (a painting, a ring, a belt, a chief's chain, the first kilo's stamp). A wall for 3 in an apartment, 4 in a row house, 6 in a duplex; on the building file as real frames, each with day, crew and story. Each gives that house or its quarter a small good (loyalty of who sleeps there, fear in the quarter, one respect). **They can be lost:** raiders take them (then they hang on THEIR wall and can be fetched back), and a stolen painting found by the police ties us to that heist. It may be hung elsewhere, sold through a fence, or given to a chief as a present.

**The one who comes back** [OWNER: ok]. A rival chief who survives our hit or leaves our cell keeps it: a scar in the text and on the portrait frame, a nickname from how it happened, a grudge that does not fade, and a line when we meet him again. At most three alive at one time. **Over generations [IDEA]:** when he dies, his grown son or nephew may carry it on.

---

## 4. The work list — three sessions, six versions

With the false scenes, the talker's table and 190 talents it has grown from two sessions to three. Build in this order; each version is finished, tested and pushed by itself.

### Session 1 — it moves, and it lies

**Version 1: the moments and the marks (A, A2)**
1. The stage engine: three sizes, queue, skip, off switch, reduced motion, main window only; the pace in minutes of play; one card for several results.
2. The turning reward card on every CLAIM (goals, the Path, Master Plans, quests, plaques), counting up and flying to the bar.
3. The shows: heist, raid, kill, abduction, interrogation, hidden body (four ways), BLOODED, MADE, Bone 17 rank, city taken, verdict.
4. Three different agreements (gang, club, cartel in its own colours), contacts in three ranks, a high official.
5. A dark, shorter version for a loss.
6. The three marks, PERFECT, CLEAN GETAWAY, the bonus at two; their chances on the plan board.
7. The canvas with light, smoke and gold dust; WebGL when there is one, drawn when not; gone after the show.
8. The album keeps them; sixteen picture prompts for ChatGPT.
- *Test:* every show once with a real click; nothing left on the page afterwards; fifty results in a row do not pile up; a month is not slower; each combination of marks gives what the table says (PERFECT = 0 new cases in 200 seeded jobs).

**Version 2: loud on purpose (A3)**
1. A body of every man killed by us, kept, cooled, used; from raids and orders too.
2. QUIET / LOUD on the plan board, the popup *WHAT WILL THEY FIND?*, the belief line by line.
3. The twelve ways as rows of one table.
4. The two readers: the file against that house, the feud between houses; held, cracking, broken; the repair.
5. The false colours of v244 (against us) and this (by us) share ONE sit-down (`sit244`).
- *Test:* each way to believed, half believed, not believed; the file is really theirs; an old save with bodies.

### Session 2 — who talks, who knows

**Version 3: who knows us (D)**
1. The scout as a man, the chain, the spread by days, old saves.
2. The ledger popup with the first lead; the tree of who told whom.
3. "Who did you tell?" on the interrogation board; what each action gives; breaking the seal, with its show.
4. The strikes of v138 / v139 and the raids of v244 (`pick244`, `mk244`) ask the chain; `v244.js` stays right.
- *Test:* catch the scout early = no strike; catch nobody = as today; clear the chain = the mark is gone.

**Version 4: the Crime Book, the whisper, the talker's table (C, C2)**
1. The book, both lists, filled by every act from now on, and from what the save still knows.
2. Proof kept after every kind of job.
3. Link from the crime or from the person, the fit with its reasons, the search over everybody.
4. Contact or street, the four people, the five ways, talks / silent / runs to him, the accomplice trap.
5. The file against a rival or an official up to the sentence, with news and its own show.
6. The name behind a tip on us.
7. The sit-down before every sentence, keep it quiet, the stain in both houses, Luis at the table.
8. The false informant: five things to carry, his belief, the day they know.
- *Test:* each road to its end; no person hit by it who is a child; three months in a run; `v207.js` stays right.

### Session 3 — who they become

**Version 5: talents, trophies, the one who comes back (E, F)**
1. The new ranks of drivers, truckers, pilots, captains, guards, cooks, enforcers, from real work.
2. The 190 cards, the draw of three, the ceremony, the box on the file beside the perks, who chooses himself.
3. Each effect wired and measured: with and without the card.
4. Trophies on the walls of the safe houses; lost, fetched back, sold, given.
5. The survivor with his scar and grudge.
- *Test:* all 190 do what they say; none appears twice in a draw; a card stays after demotion, prison, a move; an old save.

**Version 6: the 250 small events (B)**
1. The engine, the bubble, the small popup, the man who decides himself, the switch.
2. The 250 lines, in the spread of B, checked by a test: counts, true names, no broken sentence, every choice does what it says.
3. The links: a lead (C), a person who knows (D), a favour, a contact, a talent lived (E).
- *Test:* thirty years in a small, a middle and a large game: about 8 a year, no repeat within 25 years, what they cost and gave.

**If a session gets too full:** finish the version that runs, push, and start the next in a new chat. Never two halves.

## 5. Decided, and still open

**Decided by the owner (2026-12-23):** PERFECT by 🕊️ or 👁️ (or both), with or without 💰, and then no lead · a kill nobody saw is a clean getaway · the bonus at two of three · loud on purpose with false proof and dead men of another house · many talents by step, also for drivers, chosen from three, for life · trophies in the safe houses · the rival who comes back · large shows rare, by the pace of generations · shaders only while a show plays · whoever talks loses much honour and respect in La Cattedrale and Bone 17, but always a sit-down first, with keeping it quiet and the false informant as choices · no new tab.

**Read this way, he may correct it:** NOBODY HURT alone is enough for PERFECT, even when somebody saw masked men (his words: "nobody hurt OR nobody saw").

**Still open:** "picture 1", whose look he loves, never arrived: ask for it before building the shows. And what the bonus is (A2 has a proposal).
