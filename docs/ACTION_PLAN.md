# The action plan: moments, small events, the crime book, who knows us

Asked 2026-12-23 in a side chat, while v244 ("they come for us") was being finished in the main chat. **NOT BUILT. Every number is [PROPOSED].** Checked against the code of v243 (`c0957ef`); v244 was not pushed yet, so look at v244 first and use what it already has (bait, rats that talk, raids on us, the retrieval job).

## His words (shortened)

"when done i want them to be a fun thing that happens … a completed taken reward that flips and pops up with the reward and a successful heist or job or kill, or interrogation or hidden body or a made man being 'blooded' … a new drug agreement with gangs or cartels (of course they must be different) or a new important contact … maybe with pictures … look at how rpg's work" · "check if selling goes up by reputation of the branch and by the level it has and specialities" · "check for everything we do that can lead to cases (full leads) … spill info by evidence or telling our connections … randomly somehow (neighbours, locals, random law enforcement or close connections to the target) or by our bribed contacts … a ledger with done criminal activities and evidence or not … link it to a person (by searching in the file) or on the person link evidence … if we leak it to a random and they keep it quiet we can still tip off our connects or someone else (… they will get blamed for being in the conspiracy unless they talk)" · "no extra tabs unless needed … as pop ups" · "when another gang, mc or cartel scouts our locations i want to know who scouted and has the info … track down the people who know … torture them to know who else they told … a ledger with known locations of ours and who knows about them … instead of killing we can use all other actions but this does not guarantee they keep quiet" · "around 250 small events distributed amongst many different location, quantity and profession".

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

Rules: a click always skips · at most one full stage a day, the rest become cards · the picture and the reward are always the truth of the game, never a second roll · a loss has its own show, darker and shorter · nothing on a pay button.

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
1. **Grade of a job.** Three marks: nobody hurt · nobody saw · more than expected. Three marks = "PERFECT", its own seal and a small bonus.
2. **Pick one of three.** When a man rises a rank, three cards lie face down as talents that fit him; one is chosen, for ever.
3. **Trophies.** Unique things from large jobs (a painting, a ring, a championship belt) hang in Luis's house and the Hall of Fame.
4. **Sets.** Five rare pieces of one city or family together give a lasting bonus.
5. **He remembers you.** A rival who survives gets a scar, a nickname and a grudge, and comes back with a line about it.
6. **Colour of worth.** Common grey, good green, rare blue, legendary gold: the light under the card says it before it turns.
7. **A row of successes.** The same crew winning again and again earns a crew name and a banner.
8. **First time.** The first kill, first kilo, first cartel: always the large show and a page in the album.

**Technique (keeps the rules):** movement and opacity only; smoke, sparks, gold dust and light on ONE canvas that exists only while a show plays and is removed after it. A real shader (WebGL) may draw candle light, smoke and wax on that canvas, with the drawn version when the computer has none. It never touches a page, so it cannot bring the lag back. The switches of v182 and v239 and reduced motion turn it off. Built on: `card182`, `art182`, `.rci26` (a card that turns), `celebrate`, `fx68`, `cut46`.

**Pictures to make** (1600 × 900, no letters; until they come, the show is drawn): kill · abduction · interrogation · body in the ground · body in the water · body in concrete or fire · the oath table with the burning saint · first kill (blooded) · deal with a gang · deal with a motor club · deal with a cartel · a contact's visiting card on the table · high official · evidence planted · an enemy arrested · the last man who knew. **Sixteen.**

### B. 250 SMALL EVENTS

**How they come.** One table, one line an event: who · where · product · from–to kilos · seriousness 1–4 · text · two or three choices. The day picks from what we really have: a real driver with a real load on the road, a real crew on its corner. So the person, the street, the kilos and the money in the text are true.

- **How often:** about 4 a month at the start, 8 to 10 in a large empire, never two on one day. An event does not come back before 360 days; its kind not within 30.
- **No clock.** They wait as one small bubble in Needs you, three at most. When a fourth comes, the man concerned settles the oldest himself, by his character (a hothead fights, a careful one pays); then we hear what he did.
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
- **He runs to the target:** the target knows somebody whispers. If the trail leads to us: a grudge deed, Honour down, and a hard question at La Cattedrale's table, because the family does not talk to the police. That is the price that keeps it exciting.
- **It is a lie and it breaks:** the detectives turn round; our own file grows.

**5 · The same in reverse.** When a file on us starts with a tip, the Crime Book says "somebody talked". Our contact or an ear can find the name; it becomes a person we can act on.

**6 · Close the gaps of section 2:** a clean raid, heist or stolen load leaves a trace in the book too: usually nothing comes of it, but it can be found.

**Built on:** `v92Fix().ev`, `tgts92`, `plantCh92`, `seat34`, `PK142`, `KEN140`, `trail140`, `tip144`, `by243` (every deed already passes there), `reg118` (search), `ties118` (who is close), `ears207`.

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

**Old saves:** a place that is already found gets a chain from the seed, with the commander knowing it.

**Built on:** `scout138`, `scoutEnd138`, `fd`, `told139`, `know243`, `rat243`, `mind139`, `IK46` / `learn46`, `W.people`, `trees118b`, and v244's raids (they must ask the chain, not the old mark).

---

## 4. The work list — two sessions, four versions

The number is the next free one when it starts (v245 if v244 is the last).

### Session 1 — it moves

**First version: the stage**
1. The stage engine: three sizes, queue, skip, off switch, reduced motion, main window only.
2. The turning reward card on every CLAIM (goals, the Path, Master Plans, quests), counting up and flying to the bar.
3. The shows: heist, raid, kill, abduction, interrogation, hidden body (four ways), blooded, made, Bone 17 rank.
4. Three different agreements (gang, club, cartel in its own colours), contacts in three ranks, a high official.
5. A dark version for a loss. The three marks and PERFECT.
6. The album keeps them. Sixteen picture prompts for ChatGPT; drawn scenes until they come.
7. Test: each show once with a real click, nothing left on the page afterwards, no slower month, fifty in a row do not pile up.

**Second version: the small events**
1. The engine, the bubble, the small popup, the man who decides himself.
2. The 250 lines, in the spread of B, checked by a test: counts, true names, no broken sentence, every choice does what it says.
3. The links: a lead, a person who knows, a favour, a contact (what C and D need later is stored now).
4. Test: a year in a small, a middle and a large game: how many came, no repeats, what they cost and gave.

### Session 2 — it stays quiet, or it does not

**Third version: who knows us**
1. The scout as a man, the chain, the spread by days, old saves.
2. The ledger popup with the first lead; the tree of who told whom.
3. "Who did you tell?" on the interrogation board; what each action gives; breaking the seal.
4. Strikes and v244's raids ask the chain.
5. Test: catch the scout early = no strike; catch nobody = as today; clear the chain = the mark is gone.

**Fourth version: the Crime Book and the whisper**
1. The book, both lists, filled by every act from now on, and from what the save still knows.
2. Proof kept after every kind of job.
3. Link from the crime or from the person, the fit with its reasons.
4. Contact or street, the four people, the five ways, talks / silent / runs to him, the accomplice trap.
5. The file against a rival or an official up to the sentence, with news and its own show.
6. The name behind a tip on us.
7. Test: each road to its end, no person hit by it who is a child, a run of three months.

**If one session gets too full:** the events (texts) can be split in two halves of 125; the engine then comes with the first.

## 5. His answers wanted

1. **"Picture 1"** was not in the message: it has to be sent again.
2. A shader canvas that lives only during a show: yes or no? (Recommended: yes.)
3. Pick one of three talents when a man rises: yes or no? (Recommended: yes.)
4. Talking to the police costs Honour with La Cattedrale when it comes out: yes or no? (Recommended: yes, else it is always the best way.)
