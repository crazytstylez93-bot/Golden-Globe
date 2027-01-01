# The artist's agenda and the road to awards (plan, 31 December 2026; checked on v354, v356 and v357)

Try-out to click: `tools/mockups/artist_agenda.html` (eight screens, the first one is the page of the artist; people and scores in it are examples, the sums are those of this plan). Everything without [DECIDED] is [PROPOSED].

## 0. Faults that are in the game now (1, 2 and 4 stand in the code of v357 too)

| # | Fault | Where | Repair |
|---|---|---|---|
| 1 | **The money becomes NaN.** A vocal trainer of four or five stars in the artist's own genre lifts `A.mx` by half a star after 365 days (`day335`). `ceil317` then reads `V317.ceil[3.5]`: undefined. Followers NaN the next day, `G.cash` NaN on the next first of the month. | `ceil317` | `i=clamp(Math.floor(A.mx||3)-1,0,4)`; tested over 800 days: no NaN |
| 2 | **The signing bonus of such an artist is $0** instead of, in the test, $67,500: the same half star. | `bonus291` (`V288.ask[i]`) | the same `Math.floor` |
| 3 | A show can fall on a day in the booth: half of the nights in the measured year did. | `book292`, `man292` | the agenda of chapter 3 |
| 4 | Silk Vice shows the picture of a medium Club Santo Nero, with that name on the wall; `b_silk.webp` exists. | `CSZ287`, `pk287` | take `silk` out of `CSZ287` |
| 5 | In the activities window of a large studio the last row of switches is cut off at 2515 × 1331 (876 of 771 px). | `.air239` | pages, or a scroll |
| 6 | The dates of the awards are fixed in the code and stand on no screen before the nominees are known. | `day291` | chapter 6 |

**Old saves for 1:** NaN is saved as `null`. On loading, followers that are no number go back to `A.f0` or the floor of the level; `G.cash`, `G.dirty`, `A.tot`, `A.ls` the same way. **A test:** a year with a five-star trainer; every artist and the money stay numbers.

## 1. His words [DECIDED]

"when a club has activities that we can click the activity and select an artist of ours (the clubs specialities that fits with the artists genre = boost from activity) and also how long it takes in the agenda (activities can be pinned in the agenda if [clicked] on for every branch building)"; "i should have a calendar on their page where i can click on to see who occupies [which] days like a manager for meetings and single and album making in the booth, vocal trainers for training of course and marketing experts for in the podcasts and socials [overview] meetings"; "also signing sessions with the artist and manager in a merch store"; "big boosts in merch sales depending on merch [shop size] (we should have small and medium) and on the artist fame of course".


**Later the same day [DECIDED]:** "the profit % are to low? look at real life how sales go up during the period that [people] do signing sessions"; "we will make on their profile a calendar tab in artistic info where we can see their filled calendar and interact with it to place activities linked to our businesses and their trainers and manager and experts"; "click days and [choose] 1 - more (like in vacations) and then the activities, [already] booked are red"; "tours should cover everything in the agenda but certain things (i think like attending awards, doing signing sessions)"; "always awards should be fixed on a calendar each year ... so we can work towards it"; "we also need a system to see how we can win awards and what is needed".

## 2. What the game has

| Branch | Specialities | Campaigns | Options and switches | Seasons | What an artist has to do with it today |
|---|---|---|---|---|---|
| Silk Vice (M) | 24 | 14 | 18 | 10 | nothing |
| Club Santo Nero (L) | 34 | 24 | 18 | 10 | +5 on the quality of a club night when we own a club in that city; the speciality is not read |
| South Central Sound (M, L) | 22 | 15 | 18 | 10 | rooms, producer, teams; 13 specialities give +3 quality each, +6 at most, to songs of the genre (`SPQ290`) |
| Blackwave Streaming (S, M) | 15 | 9 | 18 | 10 | teams with a Marketing Expert; the event "Podcast" does not use the house |
| Golden Ear Talent (M, L) | 22 | 15 | 18 | 10 | hunters |
| Drip House (S only) | 15 | 8 | 12 | 10 | nothing ("Merch of our artists" only lifts the sales) |

- A small building shows 4 options and 2 switches, a medium 8 and 4, a large 12 and 6. A campaign runs 8 to 48 days; an option 30 to 60 days or gets built in 14 to 45.
- **No activity of a building asks for an artist**, also not "One night only" or "A star sings one night".
- An artist has 57 events (`evs292`), three bookings at most, tours, a recording with start and end (`A.rec`). An event is one date; it may fall on a recording day.
- The calendar (`ev81`) knows Mass, dinners, weddings, courts, feasts. Not one line of music.
- Training, manager and Marketing Expert work as a number each day. Nobody takes a day.

**Measured, four artists, one year:** 172 to 189 days in the booth and 9 records; 13, 26 and 44 nights with a manager of one, two and five stars; half of the nights fell on a booth day; 163 to 179 days with nothing at all, up to 22 in a row.

## 3. The calendar tab

**Superseded, 31 December 2026:** the two halves of a day and the colours by person. One thing a day; booked is red.

- **Where:** ARTISTIC INFO (`infoP318`) gets tabs: RECORDS (as it is) · 📅 CALENDAR · 🏆 ROAD TO AWARDS. Also a button on TALENT beside EVENTS. An artist who is not ours has only RECORDS.
- **The month:** seven columns, ◀ ▶, above it twelve small months with a bar how full each is and 🏆 where an award night stands.
- **Colours:** free green, **booked red**, on tour dark red, award night gold and fixed, our choice light gold. The sign and the name stand in the day.
- **Choose:** a click on a free day chooses it, a second click lets it go; one or more, next to each other or not. Then WHAT TO DO · WITH · DAYS · BRINGS · 📌 BOOK. A row that does not fit says why: "choose 3 days", "Jimena is busy", "not on tour", "nobody hired". A drop-down shows one kind: trainer, manager, Marketing Expert, our businesses, booth, rest.
- **A click on a red day:** what, who, where, ✕ CANCEL (paid money: half back, `unbook292`).
- **A person is in one place at a time:** one manager, trainer or expert cannot have two artists on one day.
- **Booth:** Monday to Thursday while a record runs; the length of `days290` stays. A day taken out of the booth moves the release by a day, an extra booth day brings it a day nearer.
- **⚡ The manager fills it** and is on from the start; stars decide how many days and how good. What Luis plans is never moved. Off: a switch on the page.
- **📌 In the family calendar** too (`ev81`, kind `mus` in `CK81`) and in the file of the building.
- **The whole label:** all artists under each other, a month, on The Label.

**On tour** every day from one day before the first show to the last show is the tour (`onT292`). A travel day (there are 4 to 6 between two shows) can take: a signing session, a podcast, a socials overview, a meeting by phone, rest. An award night always comes through: the artist flies in; a show on that very day moves one day. No booth, no training, no club activity.

**Ideas on top (his answers: chapter 8):**
1. **💿 RELEASE PLAN:** one click puts podcast, radio, socials, the release, signing session and club night around a record. Each done before the release: +4 % first week, all five: +30 %.
2. **Fresh or tired:** more than ten days without rest: quality −3 a week, two weeks: a chance of a scandal or a cancelled show. A rest day a week keeps it fresh.
3. **The manager proposes:** open days show his idea in pale gold; ✔ or ✕, or all at once.
4. **Two together:** the same day for two artists: a song together, a shared signing (queue of the bigger one + half of the other).
5. **Every week:** 🔁 on a booking repeats it (training each Friday).
6. **Night before:** the club or the dinner on the evening before an award night gives a contact.
7. **Late or missing:** an artist in a bad mood misses one in ten bookings; a short story, and the manager calls.

| What | Who | Days | How often by itself | What it brings |
|---|---|---|---|---|
| Single or album | Producer | many | Mon to Thu while recording | the record, as today |
| Vocal training | Vocal trainer | 1 or more | Fridays | the same growth a month as v335, now for each training day (4 a month) |
| Meeting | Manager | 1 | once a month | next month one event more; two months without: mood −3 |
| Socials overview | Marketing Expert | 1 | twice a month | the popularity of the expert, as today; none: half |
| Podcast | Marketing Expert, host | 1 | once a month | the event `po`; in our own Blackwave no costs and ×1.5 followers |
| Signing session | Manager | 1 | after a record | chapter 5 |
| Activity of a branch | Manager | 1 to 3 | chapter 4 | sales of the house, followers |
| Rest | – | 1 or more | one whole day a week | none for three weeks: the old "Too many nights" |

## 4. An activity asks for an artist

These activities get 🎤 and open a list ARTIST · SOUND · THE HOUSE · MORE SALES · NEW FOLLOWERS · FIRST FREE · BOOK:

| Branch | Activities |
|---|---|
| Silk Vice | A night of silk · The masked anniversary · The singer who never sings · An evening for invited guests |
| Club Santo Nero | One night only · The black mask · Live on the radio · New Year on the roof · Carnival week · A night for the children's ward · The guest at the turntables · The secret concert · A night with a known DJ · A star sings one night |
| South Central Sound | The open studio night · The battle of the drums · The record made in a stadium · The night session · The benefit single · The film score · A star records here for a month |
| Blackwave Streaming | The live podcast · The secret playlist · The song of the bus stop · A night on the big screen · A famous voice in the podcast room |
| Golden Ear Talent | The big casting · The hunter on television · A stage for the block · The dance battle · The talent beach · The visiting band · A star opens the casting |
| Drip House | The midnight drop · The song in the shirt · Worn on stage · Paint your own cap · **Signing session (new)** |

- **Time of the artist:** one day; a star campaign three; Carnival week three; "A star records here" is the record itself.
- **Without an artist** it runs as today. With one: the money of chapter 16, new followers, a contact of the event table `CTG292`.
- **The house fits:** the speciality of the club and the genre of the artist. FITS +25 %, NEAR +10 % (`FIT287`), OTHER 0.

| Speciality of the club | Fits |
|---|---|
| Hip-hop | hip-hop, trap and drill |
| Latin | reggaeton, Latin, Spanglish rap, corridos |
| Jazz | R&B, soul and jazz |
| House | house, afrobeats, pop |

- "The jazz room", "The dance floor", "A live band every night", "Guests at the turntables" add 5 % each for their sound, 35 % in all at most. The studio keeps `SPQ290`. Blackwave: "The street first", "Songs from home", "The long evening". Golden Ear: "Freestyle on Fridays", "Bands from home". Drip House: "Merch of our artists" +25 % for everybody.
- The new effects go on the activity, never on the house for ever; `ours290` (25 % at most) stays.

## 5. The signing session, and a medium Drip House

- **Medium Drip House:** `SZ287.saints={M:{prop:420000,setup:180000,rev:90000,…}}`; small stays $190,000 + $80,000 and $40,000 a month. The picture `b_dripm` is a new prompt.
- **Who:** the artist and the manager, both free that day; from Star on a bodyguard. The queue grows 4 % a star of the manager.
- **Room:** small 250 fans, medium 800. Too many: they go home without a shirt, unless Luis makes it two days; more than three times the room: heat +1 in the district.
- **Again:** the same artist in the same shop after 60 days, another artist after 14.

**Superseded, 31 December 2026:** +4 to +100 %; "to low".

**What real life says.** No honest study gives a per cent for a signing day. What is known: entry goes with a purchase (HMV); a signing on Oxford Street in 2017 drew over 1,000 people and every copy in the shop was sold; at Paul McCartney's in 1997 2,000 came in and 250 fitted in the queue; a buyer of band goods spends about $50; pop-ups of the biggest stars took six figures to $2 million in a few days (their own claims). So the day is many normal days at once, and the crowd fades over the weeks after.

**[DECIDED 31 December 2026: "signing session numbers okay"]**

- **The day** = fans that fit × what a fan buys for. **The 30 days after** = the month of the shop × the pull, strongest in the first week, then fading (50, 25, 15, 10 %).
- Base: small $43,040 a month (measured), medium $90,000.

| Level | Queue | A fan buys for | Pull small | Pull medium | **Small, the month** | **Medium, the month** |
|---|---|---|---|---|---|---|
| Local Name | 40 | $40 | 5 % | 3 % | +9 % · $3,752 | +5 % · $4,300 |
| Buzzing | 120 | $45 | 10 % | 12 % | +23 % · $9,704 | +18 % · $16,200 |
| Rising Star | 320 | $55 | 25 % | 45 % | +57 % · $24,510 | +65 % · $58,100 |
| Known Act | 750 | $65 | 50 % | 90 % | +88 % · $37,770 | +144 % · $129,750 |
| Star | 1,600 | $80 | 80 % | 150 % | +126 % · $54,432 | +221 % · $199,000 |
| Superstar | 4,000 | $110 | 110 % | 220 % | +174 % · $74,844 | +318 % · $286,000 |
| Global Superstar | 9,000 | $160 | 150 % | 300 % | +243 % · $104,560 | +442 % · $398,000 |

**Corrected after his "double check":** these are sales. **Of the sales 45 % is profit** (goods 40 %, artist and manager 15 %). The pull of the two smallest levels in a medium shop was 8 and 18 %: forty fans cannot lift a month by $7,200. Two pulls in one shop never add up, the bigger one counts; an artist signs at most once in 30 days.

A Star in the medium shop sells $64,000 on the day: 21 normal days. A new single or album in the last 14 days: queue ×1.5. The share of the artist and the manager goes through the ledger line merch (`add292(A,"me",…)`).

## 6. The award year and the road to awards

**It exists already** (`nom291`, `noms317`, `awards291`, `night317`): 18 awards, nominees 31 days before, dinner, campaign, favour, bribe. What is new: fixed nights that everybody can see, the needs in words, and the way there.

**Six fixed nights, the same every year [DECIDED 31 December 2026: "awards ok"]:**

| Night | Date | Nominees | The jury looks at | Awards |
|---|---|---|---|---|
| 🌱 The Street Night, spring | 1 April | 1 March | the three months before the nominees | Fresh Voice, Street Anthem, Two Voices, Hands Up, First Frame |
| 👑 The Crown Night (new night) | 25 May | 24 April | the year before | Genre Crown, Sold-Out Stage, The Long Play |
| ☀️ The Street Night, summer | 1 July (was 2) | 1 June | three months | the same five |
| 🍂 The Street Night, autumn | 1 October (was 2) | 1 September | three months | the same five |
| ❄️ The Street Night, winter | 20 December (was 1 January) | 20 November | three months | the same five |
| 🌙 The Golden Night | 1 February | 1 January | the calendar year before | the ten huge ones |

The three medium ones leave the first of February, so the year has a second big night. Real life has the same rhythm: Grammys on 1 February 2026, American Music Awards on 25 May 2026, MTV in September.

**Superseded, 31 December 2026: the layout of this tab is chapter 9.**

**🏆 ROAD TO AWARDS** (tab, and on Label Reputation for the whole label): the six nights with ⏳ days; the awards of the night with FOR, OUR BEST and CHANCE NOW (`ch291` run ahead of the nominees, without the luck); on the right the award: what it asks with ✔ and ✕, what helps with + % and price, until when the jury looks, the night.

| Award | What it asks |
|---|---|
| Fresh Voice | the first single of an artist; the jury's bar lies between 62 and 86 of quality |
| Street Anthem | a single of 60 or more; bar 66 to 92 |
| Two Voices | a song with a guest; bar 68 to 92 |
| Hands Up | the best night on a stage; bar 62 to 96 |
| First Frame | a single; bar 70 to 94 |
| Genre Crown | two records in the year; the best three + 3 a level; bar 84 to 106 |
| Sold-Out Stage | from Local Name, four nights; bar 84 to 110 |
| The Long Play | an album; quality + 2 a level; bar 84 to 104 |
| The ten of the Golden Night | from Known Act, quality 60; base by level: Known Act 2.5 %, Star 8, Superstar 13, Global Superstar 24 (to 40 with 550 million fans), × 0.5 to 1.9 by quality, won last year × 0.6 |
| · The Golden Mic | Star, two singles |
| · The World Ear | a song in the top 20 of the world |
| · The Gold Needle / The Pen | a single / three singles |
| · The Black Vinyl | an album |
| · First Light | first record less than 900 days ago, once in a life |
| · The Full House / The Voice | eight nights in the year / one night |
| · The Silver Frame / Twin Mics | a music video / a song with a guest |

On the bar = 50 %; each point of quality 2.5 % (small and medium). Help stays as built: dinner +5, campaign +10, favour +6, bribe +25 (18 % comes out), our table on the Golden Night +5.

**New [PROPOSED]:**
- **Going there:** the night is one red-gold day in the agenda, two when the artist performs (rehearsal). There in person: the full gain; not there: half the new fans and mood −4. It never changes the chance.
- **Performing** (from Rising Star, asked by the jury 14 days before): one step popularity, win or lose.
- **🎯 A goal:** Luis sets one award as the goal of an artist; the manager plans the missing pieces (single, album, video, nights) into the calendar before the last day, and Needs You says when it gets tight ("No album yet, ⏳ 40 days").

## 8. His answers of 31 December 2026 [DECIDED], and how they work

**The rule for every booking:** "when clicking book then open the calendar of that artist so i can chose where (do this always)". A list shows the artists; a click on one changes the profit; 📌 BOOK opens the calendar of that artist with the thing at the top: STORE or SHOW, TOGETHER, REPEAT, DAYS, ✔ BOOK IT. The managers and Marketing Experts do all of it by themselves too, better with more stars.

- **Signing session and merch day ask at which store:** our stores with size and what this artist brings there. A store in another city only on a tour day in that city. A merch day is the same without signatures: half the queue, no bodyguard.
- **1. The release plan runs by itself:** "Love it, this should automatically happen, a single is being recorded". The day a record starts, its plan stands in the calendar. Strength = manager ★ × 8 + studio (medium 10, large 20) + level × 4 (20 at most) + vocal trainer ★ × 4 = 0 to 100. Under 40 two steps, 40 three, 60 four, 80 all five (podcast, radio, socials, clips, signing session or club night). First week + strength × 0.3 %, so +30 % at most.
- **2. "At least 5 days off a month":** the manager always leaves five days free. A travel day and a show are no days off. A month with fewer: quality −3 and mood −3 for each day missing; two such months: a cancelled show or a scandal.
- **3. The manager proposes:** ok, as chapter 3.
- **4. Together:** signing, merch day, talk show, podcast, socials, club night, radio, dinner with a second artist who is free that day. Queue = the bigger one + half of the other; followers for both; friends +10 %, a beef −20 % and a scene. On tour with each other: chapter 11.
- **5. 🔁 Repeat:** every week, two weeks, four weeks. When a tour comes over it the booking is **postponed, never lost**: a small ⏸️ with its sign on the tour day; a repeat goes on after the tour, a single booking moves to the first free day after it. **A tour day** = 🚌 + the number of the day, 1 to the last, week after week; the city on the day of a show.
- **6. The dinner before an award night is booked by itself;** Luis picks how: cheap $400 (a contact 15 %) · good $1,500 (35 %) · fine $6,000 (60 %) · luxurious $25,000 (90 %). It stands in the calendar on the evening before. Not the dinner with the jury of chapter 6.
- **7. Late or missing:** ok, "but never for awards, and skipping gives bad …" (his sentence stopped there; read as: a bad mood and a bad name). Cancelled more than seven days before: nothing. Later: mood −4, name −2 with that store, club or show, and the money is gone. The same for an artist who does not turn up. An award night can never be missed or cancelled.

## 9. The tab 🏆 EVENTS AND AWARDS [layout DECIDED]

Left MAJOR EVENTS, under it OTHER EVENTS, the most important on top; a click opens the evening in the middle; NOMINEES (was OUR BEST) shows the top five with their % in a hover, ours in gold; on the right what helps, as before.

**What is real now:** only three events have a fixed day: the Golden Night (1 February), Santo Nero Fest (15 August), New Year's Eve in the Emirates (31 December). The awards fall at the turn of a quarter. All other events (57 for each artist) are booked on any day. The events below exist by name, except the Crown Night; their days are new [PROPOSED].

| Major | Day | For |
|---|---|---|
| 🌙 The Golden Night, ten awards | 1 February | from Known Act |
| 🏈 Halftime of the great final | 14 February | the biggest name of the country, every sound |
| 👑 The Crown Night, three awards | 25 May | from Buzzing |
| 🎪 Santo Nero Fest | 15 August | everybody, our own |
| 🎆 New Year's Eve in the Emirates | 31 December | from Superstar |
| 🎺 The great Latin gala | 12 November | Latin, reggaeton, Spanglish rap |

| Other | Day | Sound |
|---|---|---|
| The Street Night, four times, five awards each | 1 April, 1 July, 1 October, 20 December | everybody under Star |
| Independence night on the great square | 15 September | Spanglish rap |
| Caribbean day parade truck | 7 September | afrobeats and reggae |
| Great rodeo of Houston | 8 March | corridos, country |
| Jazz week in New Orleans | 26 April | R&B, soul and jazz |
| Fashion week runway show | 12 September | trap, pop |
| Carnival of a million people | 20 February | Latin |
| Spring break beach stage | 20 March | reggaeton, pop |
| Cinco de Mayo street stage | 5 May | Spanglish rap |
| Haunted house trap night | 31 October | trap |
| Night of the Dead | 2 November | Spanglish rap |
| Christmas concert on television | 23 December | Latin, pop |
| Valentine's dinner show | 14 February | R&B, soul and jazz |

- **An award:** five nominees, the % together 100. Ours first by `ch291` without the luck, two of ours at most and 92 % together at most; the rest go to the best rival stars by `rivWin317` (42, 27, 17, 9, 5 parts). New: the rivals are drawn on the first of the year and move with their own records, so the list does not jump.
- **An event without awards** gives places on the bill: headliner, main stage, second stage, opening. Chance = 50 + (score − what the place asks) × 2.5 + manager ★ × 3; asks 82, 62, 42, 18; the score is that of chapter 10. What helps: the manager calls, a talk show in the 30 days before +10, a new record in the 60 days before +10, half the fee +8.

## 10. 📺 Podcasts and talk shows (Marketing Expert, Blackwave Streaming)

Twelve shows from small to huge, and our own podcast in Blackwave. All names are invented.

| | Show | What it is | Viewers | Asks | Travel and clothes |
|---|---|---|---|---|---|
| – | 🎧 Our own podcast, Blackwave rooms *(superseded 31 December 2026: › 21, hosts and stars make the score)* | Podcast | 6,000 | – | – |
| 1 | 📱 The Kitchen Table Live | Livestream | 8,000 | 8 | – |
| 2 | 📻 Corner Store Radio | Radio | 25,000 | 15 | $250 |
| 3 | 📺 Good Morning, Southside | Local morning TV | 90,000 | 22 | $800 |
| 4 | 🎧 Two Mics, No Filter | Podcast | 250,000 | 30 | $1,500 |
| 5 | 📺 La Sobremesa | Spanish talk show | 600,000 | 38 | $2,500 |
| 6 | 💈 The Barber's Chair | Online interview | 1,200,000 | 45 | $4,000 |
| 7 | 🛋️ The Noon Sofa | Daytime TV | 2,000,000 | 53 | $8,000 |
| 8 | 🌶️ Too Hot to Talk | Online, with hot wings | 4,000,000 | 60 | $9,000 |
| 9 | 🎧 Three Hours, No Exit | Giant podcast | 7,000,000 | 68 | $15,000 |
| 10 | 🌃 Late with Desmond Hale | Late night TV | 9,000,000 | 76 | $35,000 |
| 11 | 🎭 The Saturday Stage | Live comedy show | 14,000,000 | 85 | $60,000 |
| 12 | 🕯️ One on One with Adelaide Marsh | The interview of the year | 30,000,000 | 93 | $90,000 |

- **The score** (fame, followers and sales together) = 6 × level + 5 × log10(followers ÷ 1,000) + 5 × log10(units sold ÷ 10). Examples: Local Name 14, Rising Star 47, Known Act 58, Star 71.
- **The chance** = 50 + (score − what the show asks) × 3 + expert ★ × 3, + 8 in the 30 days after a record, + 15 with Born for Television; 2 to 95 %. No Marketing Expert: no chance.
- **What it brings:** followers = 1.2 % of the viewers, at most 5 % of the own followers; the plays of that week + 2 % + a quarter of what the show asks; popularity 1 step (shows 1 to 4), 3 (5 to 8) or 6 (9 to 12).
- **No:** the day stays free, ask again after 30 days. The same show once in 180 days, two shows a month at most.
- Real life: the big shows take few musicians now (one late show went to two musical guests a week in 2026), so the top four stay hard. No source gives a number of new followers for a visit; those numbers are ours.
- A talk show on tour is allowed on a travel day.

## 11. 🚌 On tour together

**What real life does.** Three ways. An opening act gets a fixed fee a night (about $500 to $1,500 in a large club, about $15,000 in an arena; one source each). A special guest gets more, or a share. Two names on one poster (co-headline) divide what is left **after the costs**; the parts are negotiated and lean to the one who sells more tickets, not a fixed half. The joint tour of Kendrick Lamar and SZA took $256.4 million in 23 nights in North America. So his idea is how it works.

| How | Needs | People a night | Who gets what |
|---|---|---|---|
| 🌤️ Opening act | nothing | + 3 to 15 % | a fixed fee by the level of the tour: $150 · $250 · $500 · $1,500 · $10,000 · $15,000 |
| 🎤 Special guest | a single together | + 60 % of the guest's own people, × 1.1 | guest 20 %, the one whose tour it is 80 % |
| 👑 Two names on the poster | a single together | + 70 % of the other's people, × 1.25 | by the tickets each sells alone; whose tour it is gets 55 to 75 % |

- **The profit a night** comes from `stop292`, nothing new. Measured, for each visitor after costs: Local Name $2.20 · Buzzing $4 · Rising Star $3.90 · Known Act $8.70 · Star $17 · Superstar $16.30 · Global Superstar $32.
- Example: a Star alone 9,000 people, $153,000 a night. With a Known Act (3,000 people, $26,100 alone): 13,875 people, $235,875; the Star $176,906 (75 %), the other $58,969. Both earn more than alone.
- Bigger than the hall: the tour takes a hall one size up (`SZ292`), costs with it.
- The guest wins fans: 4, 7 or 9 % of the hall each night. Friends + 5 % profit, a beef: it cannot be made. They fall out on the way (opposite traits, 3 % a week): the guest goes home, the hall is 10 % emptier.
- The tour stands in both calendars with 🚌 and the same day numbers. On travel days they can do signings and talk shows together.
- Never the same money twice: one ledger line for each, `add292(A,"sh",…)` with the share.

**The title of a tour [DECIDED 31 December 2026: "A tour should have a title also (editable and once confirmed it stays"].** Today a tour takes the small field "Name of the route" at the bottom of the planner (`tn292`, `P.nm`, kept in `A.tr.n`), else "Clubs 2026". **The planner PLAN A TOUR (`tourD292`: size, tickets, start, BEST ROUTE, a stadium for every stop, saved routes) and the page of the running tour with its poster exist and stay as they are; no new planner.** New is one line on top, TITLE OF THE TOUR, filled with a suggestion (a song or album of the artist, a line, the group), 🎲 for another, freely typed up to 40 letters. **START THE TOUR fixes it for good**: on the poster, in the calendars, on the page of the artist, in the list of tours, at the awards (The Full House) and in the news. The name of a saved route stays a thing of its own. A tour together has one title for both.

## 12. 🧬 Thirty traits and sixteen boosts for artists

**Traits.** One to three for each artist, levels I to III, from the seed, never two that oppose. **[DECIDED] They stand on the page of the artist itself** ("the traits and moods should also be on the artist page itself, where the traits and boosts are, so make sure its linked"): in TRAITS and BOOSTS of `pf40`, in the place of those of the crew; chapter 15. The number stands for level I; II = × 1.5, III = × 2. **All traits and boosts together give at most +6 quality and +25 % on any one number.**

| Trait | What it does | Clashes with | What it does |
|---|---|---|---|
| 🎯 Perfectionist | Songs +2 quality, the booth takes 10% longer | 🌪️ One-Take | The booth 15% shorter, songs −1 quality |
| 🌅 Early Bird | Training +10%, never late | 🌃 Night Owl | Clubs and night radio +10%, one morning in ten too late |
| 🧱 Keeps It Real | Fans leave 20% slower, radio pop −10% | 🌊 Trend Chaser | New followers +10%, popularity fades 20% sooner |
| 🤝 Team Player | Songs and tours together +10% | 🐺 Lone Wolf | Solo songs +2 quality, together −10% |
| 📢 Big Mouth | Talk shows +15% followers, one in ten goes wrong | 🚪 Private | No scandals, talk shows −10% |
| 🙏 Down to Earth | Signings +15% fans, mood drops slower | 👑 Diva | Tickets +10%, hotels and dinners +25% |
| 🧘 Clean Living | Needs only 3 days off, stays fresh | 🥂 Party Animal | Club nights +15%, needs 7 days off |
| 🏠 Homebody | Home city +15%, mood drops on tour | 🛣️ Road Dog | Tours +10%, mood rises on tour |
| 🕊️ Peacemaker | Beef cools twice as fast, partners +10% | 🥊 Beef Starter | Diss tracks +20% plays, makes enemies |
| 💼 Reads the Contract | Partners pay +15%, asks for a bigger share | 🎨 Art Comes First | Albums +2 quality, awards +5%, no advertising |

| Ten without an opposite | What it does |
|---|---|
| 🎬 The Camera Loves Them | Videos and covers +15% |
| ⚡ Stage Beast | Nights on a stage +3 quality |
| ✍️ Own Pen | Writes every word: The Pen +5% |
| 🏘️ Child of the Block | Street shows and home fans ×1.5 |
| 🌍 Speaks to Everyone | One heart more in foreign cities |
| 📱 Always Online | Socials pay +15%, posts too much |
| 💌 Remembers Every Name | Signings and fan club +20% |
| 🔮 Superstitious | Award nights +3%, never records on the 13th |
| 💔 Heart on the Sleeve | Love songs +3 quality, sad after a breakup |
| 🧨 Comeback Kid | The song after a flop +4 quality |

**Different traits that like each other:** 🌅 Early Bird and 🧘 Clean Living · 🌃 Night Owl and 🥂 Party Animal · 🤝 Team Player and 🕊️ Peacemaker · 🙏 Down to Earth and 💌 Remembers Every Name · 🧱 Keeps It Real and 🏘️ Child of the Block · 🌊 Trend Chaser and 📱 Always Online · 📢 Big Mouth and 🥊 Beef Starter · 🎨 Art Comes First and 🎯 Perfectionist · 🎨 Art Comes First and ✍️ Own Pen · 👑 Diva and 🎬 The Camera Loves Them · 🛣️ Road Dog and ⚡ Stage Beast · 🏠 Homebody and 🏘️ Child of the Block · 🐺 Lone Wolf and 🚪 Private · 💼 Reads the Contract and 🌅 Early Bird · 💔 Heart on the Sleeve and ✍️ Own Pen · 🌍 Speaks to Everyone and 🛣️ Road Dog.

**Who likes whom:** the same trait +3 · a pair that like each other +2 · opposites −4. From +3 FRIENDS (songs together +10 %, tours, signings +10 %), to −3 BEEF (a row in `v346Fix().L`; in `pick346` their pair counts four times as heavy for a diss track; no work together), between them IN BETWEEN. Every joint day +1, every quarrel −2; so a beef can end and a friendship can break. A Peacemaker or a dinner (`GIFT269`) helps.

**Boosts.** Four at most, one when the fame goes up: at **Buzzing, Known Act, Star and Global Superstar**. Luis chooses; an artist left alone chooses by the best skill after 30 days. They stay for ever. The needs are the skills that are there already.

| Boost | What it does | Needs |
|---|---|---|
| 🎚️ Perfect Pitch | Songs +2 quality | Charisma 5 |
| ⏱️ Quick in the Booth | Records 20% sooner | Strength 5 |
| 🪝 Hook Machine | Chance of a hit +8% | Charisma 6 |
| 👯 Dream Duet | Songs together +25% plays | Negotiation 5 |
| 🔥 Showstopper | Every night on tour +3 quality | Intimidation 6 |
| 🎟️ Sold Out Again | Halls 10% fuller | Charisma 6 |
| 🫁 Iron Lungs | Two days off fewer a month | Strength 6 |
| 🎪 Festival Closer | A place at a big event +10% | Intimidation 5 |
| 📺 Born for Television | Talk shows +15% chance | Charisma 7 |
| 📲 Goes Viral | One post in four doubles the followers | Hacking 5 |
| 🏆 Darling of the Jury | Awards +5% | Charisma 7 |
| 💌 Fan Army | Popularity lasts 15 days longer | Charisma 5 |
| 👕 Walking Billboard | Merch and signings +25% | Charisma 5 |
| 💼 Own Boss | Partners pay +20% | Negotiation 6 |
| 🛡️ Nothing Sticks | A scandal costs half | Sneaking 5 |
| 🎓 Takes Them Along | Opening acts win double the fans | Negotiation 4 |

The boosts of the crew (Marksman, Demolition, Wheelman …) are not offered to an artist.

## 13. Everything is linked

| What is done | Sales | Popularity | Followers and fame | Skill of the artist | Who guides it learns |
|---|---|---|---|---|---|
| Booth, single, album | records | on release | plays, charts | voice (Charisma) | producer |
| Vocal training | through quality | – | – | half a star (v335), Charisma | vocal trainer |
| Socials, clips | + 2 % a week | 1 step | followers | Hacking | Marketing Expert |
| Podcast, talk show | plays of the week | 1, 3 or 6 steps | chapter 10 | Charisma, Negotiation | Marketing Expert |
| Signing, merch day | merch | 1 step from 500 fans | + 5 % of the queue | Charisma | manager |
| Club activity, club night | the house and the artist | 1 step | chapter 4 | Intimidation (on a stage) | manager |
| Tour | tickets, merch | every show | fans of each city | Strength | manager |
| Award, big event | + sales 30 days | as built | as built | – | manager and expert |

- **Fame** stays `rk291` (followers and sales), so all of it counts by itself. A new fame level: a boost at four of the seven steps, a dearer price, a better chance at every show.
- **Skill:** twenty times the same kind of day = +1 in that skill, +3 at most from work: about five months of weekly training for one point.
- **The people around them level up too:** manager, Marketing Expert, vocal trainer and producer get a point for each finished day, two when it went well, twenty for an award, one day one point at most. Next star at 100, 300, 650 and 1,200 points: with 15 points a month after 7 months, 20 months, 3½ and 6½ years; a very busy one twice as fast. Whole stars only (never a half: fault 1). A star more = a better plan, better chances, more artists, and a wage a step higher (`V288.pay`, `V335.pay`).
- **What the stars of a manager do:** ★ two days planned a month, one good choice in two; ★★★★★ six days, nearly always the best store, show and partner. Never on a red day, never under five days off.

## 15. The page of the artist (the talent card, `pf40`)

**Now:** a signed artist shows traits of the crew (Tough, Cruel), four locks that say "Boosts work for our own people", "Lieutenant of a set" and "hard to scare". **New, on the same places:**

| Place | Our artist | A star of another label |
|---|---|---|
| TRAITS (`.tc49`, `.ti49`) | the artist traits, green, red for a flaw | the same: so Luis sees before signing who fits |
| BOOSTS (`.bss40`) | the boosts; ＋ opens the choice; 🔒 with the level that opens it | the boosts they have, not to change |
| The three rings (`.bds40`) | **MOOD** (`mood288`) · **POPULARITY** (`bt292`, no maximum; the ring is full at 100 % and goes round again in gold above it) · TRUST | OPINION · POPULARITY · TRUST |
| The yellow chip | 🛌 FRESH or TIRED, days off | nothing |
| The chip "Best used as" | the sound and what they are born for (studio, stage, television, socials) | the same |

- **Linked:** a click on a trait opens it in place: what it does, who it clashes with, and who of our label shares or hates it, each name to click. A click on ＋ opens the sixteen boosts, the ones that cannot say why. MOOD opens the promises and what is wrong, POPULARITY and FRESH open the calendar. RELATIONS gets HOW THEY GET ON. A change on the card is at once in the calendar, the chances and the profits, because all read the same `tra(n)` and `boo(n)`.
- The crew traits (`tr44`) of an artist go on working underneath for skills and marriages; the hover of SKILLS names them.

## 16. The check: is it plausible? (measured in v357, 31 December 2026)

Six artists, one per level, one run of a year each (one run, so read the numbers as a size, not to the dollar), with manager, producer and expert; tours by `est292`; branches by `specMonthly`.

**What the check found, and what changed**

| Found | Change |
|---|---|
| **Popularity is full (50 of 50) after three months** and stays there with small events alone. "Popularity +" would do nothing, tours and awards neither. | **No maximum any more** (his word, below). |
| Club night: my profit was far too high ($109,000 for a Rising Star, $21,000 for a Local Name). A large club sells $254,400 a month. And "One night only" loses about $104,000 today: it pays an outside star. | People who come × what they spend; our own artist needs no outside star, so 35 % of the cost. |
| Tour night: a Known Act earns $26,100, not $63,000; a Star $153,000, not $189,000. | The numbers of `stop292`. |
| Signing: I showed sales as if they were profit. | 45 % of it is profit; two pulls lower. |
| Followers of a club night were 150,000 for a Star; the game gives about 7,600 for such a night. | `view292` with reach 0.25: about 15,000. |
| +4 quality lifts the chance of a hit by 20 points. | Boost and traits + 2 or 3, together + 6 at most. |
| Managers would have had five stars in under two years. | 6½ years. |

**Popularity has no maximum [DECIDED 31 December 2026: "i think popularity can go very high, i do not want to limit my artists"].** *Superseded, the same day: ceilings of 18, 25 and 50 % by the size of the event.* How it works [PROPOSED]:

- Up to 50 % (12 steps) nothing changes: the same steps, the same days (`V292.bst`, `V292.bd`).
- Above it runs on, 2 % a step: `V292.bmax` and the `Math.min(12,…)` in `boost292` go. There a small event counts a quarter of its steps, a medium one half, a large one all.
- The steps: socials, podcast, club night, signing from 500 fans, shows 1 to 4: 1 · shows 5 to 8: 3 · shows 9 to 12: 6 · tour small 3, medium 5, large 8, world 12 · award small 3, medium 5, Golden Night 12 · major event 8 · the other events as in the game. Twice the same after each other: half, as now.
- It cools by itself: each week 5 % of what stands above the 12 steps. So it never stops at a wall; it goes as high as what the artist does. Fan Army makes it 3 %, Trend Chaser 6 %.
- **Tried in v357, six artists, one run of a year:** with small events only 56 to 64 % after a year and the income 1 to 8 % higher than today; with a big year (a middle or a big show each month, four major events, one Golden Night award) 109 to 118 % at the end, 126 % at the peak, and the income 30 to 93 % higher. Followers the same. **Nobody earns less than today.** Two large tours and a full award night bring a Superstar higher still.

**What the new things bring (profit for us, no traits, speciality "other")**

| Level | A month now, average of the year → small things only → a big year | Signing, medium shop | One night only | Talk show about 50 % sure | New followers of it | Tour night |
|---|---|---|---|---|---|---|
| Local Name | $7,700 → $7,800 → $10,100 | $1,935 | −$38,088 | Good Morning, Southside | 600 (5 %) | $330 |
| Buzzing | $44,500 → $45,900 → $71,600 | $7,290 | −$14,657 | La Sobremesa | 5,500 (5 %) | $2,000 |
| Rising Star | $579,000 → $626,000 → $1.12 million (about $60,000 to $100,000 in the first half year, then grown) | $26,145 | $24,699 | The Noon Sofa | 24,000 (4.8 %) | $4,680 |
| Known Act | $691,000 → $734,000 → $1.0 million | $58,388 | $94,507 | Too Hot to Talk | 48,000 (2.2 %) | $26,100 |
| Star | $5.5 → $5.7 → $7.3 million | $89,550 | $190,315 | Late with Desmond Hale | 108,000 (1.1 %) | $153,000 |
| Superstar | $5.3 → $5.6 → $7.4 million | $128,700 | $359,671 | One on One with Adelaide Marsh | 360,000 (0.9 %) | $326,000 |
| Global Superstar | not measured | $179,100 | $698,027 | One on One with Adelaide Marsh | 360,000 (0.3 %) | $1,344,000 |

- **Money:** signing and club night once in 60 days each: about 25 % on top for a Rising Star in the first half year, 11 % for a Known Act, 3 to 5 % for the big ones. They help the small ones, the big ones live from records and tours: as in life.
- **Followers:** the game grows an artist four to seven times in a year, one level or a little more. One talk show a month at even chances adds 0.5 to 2.5 % a month to the 12 to 18 % that are there.
- **The club night:** profit = people × what they spend ($20, 30, 40, 50, 70, 130, 250, 500 by level) × 65 % + what stays in the months after × 70 % − costs. Room of a large club 2,000. What stays = the per cent of the campaign × 0.2 to 1.3 by the level of the artist. The manager never books a night that loses money. The same artist in the same club once in 60 days.
- **Fixed events** pay what the event table pays (`money292`); an award pays as built. No money twice.
- **The first week** of a record: release plan and talk shows together + 50 % at most.

## 17. 🎬 Music videos and the video director (his words 31 December 2026, ideas [PROPOSED])

**His words [DECIDED]:** "the hq's for the record studios should also have video shooting rooms (and so before a single releases they do video shooting indoor and outdoor)"; "a new video director who gets linked to artists the same way as the rest (i need 200 of these to choose from with experiences, background, full profile and genres they like most and give boosts) and they boost the videos and so songs"; "what a song with a good video can accumulate in profits, followers and views"; "when a single has 2 artists then two artists together".

**What v357 has:** every single gets a video by itself that nobody films: a fixed cost in the month of the release (`V290.cv`: $50 to $200,000 by level, line `vi`), views from followers and the quality of the song (`done290`: `vt`, `nf`, spread over 14 days). **The views earn nothing** ("profit from views" in `need291` is streaming). First Frame and The Silver Frame look at the quality of the song (`one("ff")` sorts on `s.q`). The event `vs` lifts the last song a little and may give the police faces (`vid293`). The push `v2` is a second video. A duet of two of ours already shares the money by the square root of the followers, 15 to 85 % (`share296`, `parts296`).

- **Sets:** South Central Sound medium 1 indoor set, large 2; upgrades for the kind of set (green screen, wall of screens, water stage, street set). A closet booth has none: outdoor only. Outdoor needs no set but a place: our clubs, shops, estates, streets of our districts, a city on tour.
- **The order:** booth → shoot (1 to 3 days, in the last week of the booth) → edit (14 days less 2 a star, at least 4) → release with the video. In the calendar as days of artist and director.
- **Director:** a sixth seat `dir` in `SEAT288`, a team in the studio as v335 (`TK335.sound`), time for 2 artists a star. 200 people as the 200 vocal trainers: own surnames, key of their own in `ADD287`; stars about 40, 66, 50, 30, 14 from one to five; a favourite genre (+10) and one or two near (+5); one signature out of ten; past jobs; levels up as chapter 13.
- **Video score 1 to 100** *(superseded the same day: with the storyboard of chapter 19)*: director 8 a star · favourite genre 8 · **storyboard 0 to 25** · budget 0 to 15 · place 5 · mood and traits 5 · luck 4 up or down.

| Video | Score | Views | Song plays | 
|---|---|---|---|
| Weak | under 35 | × 0.7 | as now |
| Fine (as the automatic one of today) | 35 | × 1 | as now |
| Good | 55 | × 1.5 | + 10 % |
| Great | 75 | × 2.5 | + 20 % |
| Goes viral | from Good, 3 to 12 % | × 6 | + 40 % for eight weeks |

- **Money of the views, new:** $1.50 for 1,000 (blogs name $1 to $2 for music; YouTube gives no official number). New followers go with the views as now. To be measured in the game before it goes into a brief.
- **Budget:** phone $500 · street $5,000 · studio $25,000 · big $100,000 · film $400,000 · blockbuster $1,000,000; the director takes 10 %.
- **Two artists:** both in the shoot and in both calendars; views of the bigger one + half of the other; followers for both; costs and money by `share296`; friends + 8 on the score, a beef − 8.
- The awards First Frame and The Silver Frame look at the video score.

## 18. 👥 Groups (his question 31 December 2026, the answer [PROPOSED])

**His words:** "we need groups and not only solo artists so tell me how we do this (do we do everything we have with the group at once and split the profits between artists)".

**What v357 has:** no groups. Everything of an artist hangs on a name (`art288(n)`).

- **A group is one artist for the whole system:** one row in `G.v288.a` under the name of the group with `mbr:[members]`: one contract, calendar, manager, level, followers, records, videos, tours, signings, shows, awards, traits of the chemistry and four boosts. So nothing has to be built twice.
- **The members are people:** own page, skills, traits, mood, loyalty, family, estate, secrets, health. Two to six.
- **Money:** the artists' share of the contract (20 to 50 % by level, `V290.sh`) is one part, + 3 points for each member after the first, + 10 at most; the group divides it. Three ways: equal (mood best) · the leader more (40, the rest equal) · by fame. Example: $1,000,000 profit a month, level Star (40 %), four members: + 9 = 49 %: $122,500 each, the label $510,000. Travel and hotels + 20 % a member.
- **Quality** = average of the members + chemistry (pairs of chapter 12, −6 to +6).
- **Where groups come from:** put our own artists together · a casting at Golden Ear Talent · sign one that exists.
- **Solo beside it:** a member may make solo records; a day of the group takes all members, a solo day of one blocks the group. A new group of known artists starts with the fans of the biggest + 40 % of the others.
- **Trouble:** a member who is unhappy leaves with a part of the fans; one is in prison or dies: the rest goes on, a new member by casting; a split; a reunion tour years later.
- **Order:** videos = session 3, groups = session 4. **Both built: v366 to v369, v382 (1 January 2027).** Session 1 and 2 stay as they are: bookings hang on a name, and the name of a group fits there.

## 19. 🎞️ Videos, second round (his answers 31 December 2026)

**[DECIDED]** all nine ideas of the chat: storyboard, budgets, our crews and buildings, signatures, trouble on set, teaser, brands, dirty money, awards. Sessions 3 (videos) and 4 (groups) come after the two artist sessions. Numbers [PROPOSED].

### › 1 The storyboard
- **His words:** "make like 15 picture card per genre to chose from (and some can even be across genres …)"; "the sub genres make the best combinated picture cards shine gold but when cliking one the ones best fit go gold"; "small scene inside (i thinking of polaroids)"; "selecting each one 3/3 gives a % towards how much it fits the song".
- **Deck:** `docs/briefs/polaroids.json`: 204 cards = 18 a genre + 24 for every genre, so 42 to choose from *(first version: 174; more and different scenes on his word "make your cards per genre different")*. **Every genre has its own scenes, its own colours and light in the picture and its own polaroid frame** (hip-hop amber with tape, trap black with a red line, Spanglish striped, reggaeton neon, R&B violet with round corners, Latin coral, corridos stitched leather, Afrobeats printed cloth, house black light, pop pastel; the 24 for all in classic white). A card has a kind (place, moment, look), three sub-genres and two themes, with the names of `GGMusic.styles` and `TH321C`.
- **Points of a card:** its genre 5 · the sub-genre of the song 10 (a card for every genre 5) · the theme of the song (`s.th`) 10 · shares a theme or sub-genre with a chosen card 5 (the first card has them) · + 5 for each new kind among the three. **Fit = points ÷ the best three of that song × 100**, so every song can reach 100 %.
- **Gold:** the three cards that add most now; after each click counted again. Each card shows its + %.
- **Measured** (100 sub-genres, own themes): always taking the best gold card 100 %, three at random 50 % (35 to 72 %).
- A card used in the last three videos of this artist counts half ("seen before").
- **By itself:** the director picks: five stars from the gold, one star from the best twelve.
- Pictures: 34 sheets of six, a sheet holds one genre (`docs/briefs/polaroid_prompts.docx`), cut by `tools/polaroids.py`; the frame, title and glow are drawn by the game, as the polaroids of `TH354`.

### › 2 Places, cars and crews
- Legal places and our own buildings; crews, cars. More of ours in the picture = more respect, more chance that faces become evidence (`vid293`).
- **Places of others:** only targets we have fully scouted (`v244Fix().full`) of a gang, cartel or MC. Street respect up, + 5 on the score. An artist linked to them (`org346`; 65 % of the stars have such a link) can start a beef through `v346Fix().L`: neutral 15 %, rival 35 %, war 70 %, friend never. Asking them first costs money or trust and brings no beef.

### › 3 Teaser and premiere
Teaser in the week before the release: + 15 % views of the video and + 5 % plays of the first week. Premiere night in our own club or online.

### › 4 Brands in the video
- **Who:** the 100 brands of `MK293` and the 500 companies of `list350`. A brand up to the level of the artist (`b.l`); companies: places 251 to 500 from level Known, 101 to 250 from Star, 1 to 100 from Superstar.
- **What they pay:** once the monthly pay of `payB293` (it follows the level of the artist; a company: as a brand of its size). One brand up to Rising, two at Known and Star, three above; together at most 75 % of the bill. Every brand after the first − 2 on the score.
- **A deal after it:** in `brand293` a brand that was in a Good video weighs × 1.25, Great × 1.5, and the next offer comes 30 days earlier.

### › 5 The dirty money bar
Always there, starting at the **safe** place, so it works by itself. Safe = the highest share (50 % at most) whose chance to be found out in a year (`risk300("serv",…)`) stays under 0.5 % + 0.1 % for each star of the manager, the Marketing Expert and the director (0.8 to 2.0 %).

| Bill, new game | weak team (3 stars) | best team (15 stars) |
|---|---|---|
| $25,000 | 41 % | 50 % |
| $100,000 | 17 % | 48 % |
| $1,000,000 | 2 % | 10 % |

More legal income makes it higher by itself (`legal300`).

### › 6 Awards
Seven in the awards of today, two exist: **small** First Frame `ff` (has) and Street Lens · **medium** The Long Take (the director), Two in the Frame (a duet or a group), The World Screen (most viewed) · **large** The Silver Frame `sf` (has) and A Million Eyes. `ff` and `sf` look at the video score. The director earns stars and a price with it.

### › 7 The check
One year of the real game (v357), eight singles, one run each; "normal" = 5 % weak, 30 % fine, 45 % good, 20 % great; "strong" = only good and great, with viral hits.

| Start | Followers after a year: now | normal | strong | Income from music now → normal |
|---|---|---|---|---|
| 12K | 78K | 140K | 163K | $85K → $92K |
| 110K | 424K | 691K | 922K | $490K → $834K |
| 500K | 3.8M | 5.0M | 10.7M | $6.4M → $8.1M |
| 2.2M | 11.9M | 20.5M | 25.1M | $7.6M → $8.9M |
| 10M | 40.5M | 54.9M | 85.7M | $60.1M → $63.7M |
| 40M | 157M | 194M | 223M | $58.7M → $61.7M |

Without the money of the views and the bills. Fans win most, money comes from the songs. A beginner loses money on a $5,000 video (views of a year about $11,000 for eight): the phone at $500 is right there. The lift of the plays was counted for the whole life of a song, so income is a little high.

### › 8 The extra ideas (his choice 31 December 2026, third round)
**No [DECIDED]:** dance challenge, making-of clip. **Yes [DECIDED],** numbers [PROPOSED]:

- **Personal style:** "yes it should be like their personal style". Counts the cards of the videos of an artist from Good on; five of one kind (place, moment, look) = their STYLE, shown on ARTISTIC INFO; cards of that kind + 5 % fit. It can change: the last ten good videos decide.
- **The cover:** after the storyboard one of the three polaroids is chosen as the cover (by itself: the one with the best fit). The best-fitting one + 5 % views. No new pictures.
- **The page of a single** (`song317`) gets two tabs on top, "when clicking on a single there should be a top with video": **🎵 SONG** (as today) and **🎬 VIDEO**: the cover large, result, director, places, brands, awards, and the four platforms with column titles (PLATFORM · VIEWS · THIS WEEK · PER 1,000 · EARNED). Four platforms, invented, not in v357:

| Platform | What | Part of the views | For 1,000 views | A video of 65M views |
|---|---|---|---|---|
| Vidoro | whole videos | 55 % | $2.10 | $75,000 |
| Night Channel | music television | 10 % | $3.00 | $19,500 |
| Glimpz | stories | 10 % | $0.30 | $1,950 |
| Snipz | short clips | 25 % | $0.05 | $800 |

Together $1.50 for 1,000, as in chapter 17. The money goes through the ledger of the artist as a new income row "Video views" (`IN290`), shared by the contract. For a group and a duet the same.

- **Directors have a contract** ("they have a contract so they need to stay untill they want to leave"): two years. Rival labels talk to them: chance a year 40 % at loyalty 0 to 5 % at 100, × 1.5 for four and five stars and for the winner of The Long Take.
  - **Nobody talked to them:** renews by itself; a loyal one (70 and more) asks 5 to 10 % more and gets it by itself (a line in the log, no window).
  - **They talked to another label:** a question of kind `QK293`: the offer of the other label, and ours: pay, years, a bonus now, free choice of storyboards; AGREES % live. Too low = they stay until the last day of the contract and then leave.
- **The wall at home** (`wall318`, today only records with a medal): tabs **🎵 SINGLES · 🎬 VIDEOS · 💿 ALBUMS**. Videos hang as polaroids with their cover. Each tab from the best (plays, views, sales) to the lowest; a click opens the single on the tab that was clicked. Albums stay as a third tab so that no medal gets lost.

## 20. 👥 Groups, second round (his answers 31 December 2026)

**[DECIDED]** three ways to a group, 60 existing groups, a choice of split, six members at most, solo and group contracts beside each other.

- **Screen:** Golden Ear Talent › tab **GROUPS**; its pop-up has three tabs: OUR OWN · CASTING · SIGN A GROUP.
- **60 groups = 226 new people:** 12 duos, 14 of three, 16 of four, 12 of five, 6 of six; at the END of the lists with an own key, own surnames, nobody renamed (rule 25).
- **Members:** each has the own followers and a **pull** in %: root of the own followers × role (leader 1.5), all together 100 %. Leaders: one up to four members, two from five.
- **Joining:** the group gets 40 % of the followers of the new member. **Leaving:** the group loses half of the pull in followers (pull 40 % = 20 % of the fans) and the member takes those along.
- **Chemistry** counts for the quality (−6 to + 6). A pair under −4 for 60 days: one of the two wants to leave. New artists of ours with the same genre ask to join a group with a higher level.
- **Two contracts:** group contract (days of all members) and solo contract (own records, own share). Who leaves the group: sign solo or let go. The solo contract stays when the group ends.
- **Split:** equal, leader more, by fame, or by hand. Each member wants a share: halfway between equal and the own pull. Agrees = 100 % − 4 for each point too little.
- **Someone wants to leave:** a window with a slider for each member (together 100 %), the AGREES % of each, and ten offers: equal split · more for them · cash now · a solo single · a solo album · more voice in the songs · their name on the songs · own merch line · a month off · a talk with the one they cannot stand. Or LET GO.
- **Check:** $1,000,000 profit at level Star: a solo artist 40 % = $400,000; a group of four 49 % = $490,000 = $122,500 each. The label keeps $510,000 instead of $600,000 and has four voices, four families, four risks.
- **The extra ideas (his choice 31 December 2026, third round) [DECIDED],** numbers [PROPOSED]:
  - **The casting show:** "the famous the group the better artists"; "this should block their agenda". Six weeks. For a member of an existing group, the group sits on the jury: one show day a week and the whole last week are blocked in the calendars of all members (12 days); for a new group the artist we choose as jury. Who comes: free artists of the genre and its neighbours (`free288`, `FIT287`), no new people; the level of the group decides the stars.

| Level of the group | Stars of who comes | Best fit |
|---|---|---|
| Nobody, Local | 1 to 2 | 45 to 65 % |
| Buzzing, Rising | 1.5 to 3 | 55 to 75 % |
| Known, Star | 2.5 to 4 | 70 to 90 % |
| Superstar, Global | 3 to 5 | 80 to 99 % |

  - **The end:** a window with the **top 10** and the fit in %: genre 30 · the part that is missing (voice, rap, dance) 30 · chemistry with the members 25 · votes of the public 15. The best ones for the free places are marked as selected, with a choice to take another. Everyone else of the ten: **SOLO CONTRACT** · **ANOTHER GROUP** (with their AGREES %) · **NEW GROUP** (two to six of the ten).
  - **A duo beside the group:** two members make records as a duo; a day of the duo blocks the group.
  - **A fan favourite:** the member with the biggest own fan club (`fan318`); pull + 10 % of the own pull, and the group loses more when they leave.
  - **Rivals and disses, always possible** ("group to group or solo artist to group or otherwise around"): the name of a group stands in `pool346` like an artist. By hand every genre and every difference of level; the beefs that come by themselves keep the rules of v346 (four genres, three levels). A beef of one member counts half for the group.
  - **The name for the fans exists already** (FAN CLUB on ARTISTIC INFO, `fan318`): a group gets one in the same way, nothing new.
  - No answer yet: contracts of all members that end on the same day.

## 21. 👥 TEAMS after his sketch, two experts an artist, the podcast (his words 31 December 2026) [DECIDED]

"when clicking on teams it should start from an artist in a studio. Like who is the [manager], vocal trainer, marketing specialist. And that's one team." · "look at the sketch … Ask the sketch is important to follow" · "social media experts should be like max 3 per streaming Building" · "lets make a max of two social media experts per per artist, otherwise its to much" · the podcast lives from "the social media experts/ marketing combined with stars present". The four experts an artist of an earlier message are superseded by two. His sketch and the clickable screen: `tools/mockups/videos_and_groups.html`, tab The teams. The layout "one row an artist" of the same day is superseded.

**The page (`teamP335`), exactly the sketch:**
- **Top line:** STUDIO (all or one) · ARTISTS x / x (ours / room) · TEAMS x / x (complete / all). **No wages.**
- **ARTISTS:** all artists of the studio as cards with face, name, level and 6 / 6. A click opens the team below.
- **TEAM:** a tree with lines: ARTIST – MANAGER – PRODUCER – fork: DIRECTOR on top, VOCAL below – fork: SOCIAL MEDIA on top and below (two places).
- A card: face, name, stars, genre, the time as a bar (7 / 8), 👥 for how many artists; an expert also 📍 the building. ⇄ = somebody else for this artist only; an empty place is ＋. A name or face opens the person, 👥 the list of their artists (`leadS335`).
- ⚡ BEST TEAMS and 🎧 PODCAST stand on the bottom line, with HOUSE CREW and TALENT POOL as today, not in the top line. Many artists: the cards wrap in two lines, then "+ more".
- Before the director exists (› 17) his place shows ＋ and does not count.

**What changes in the rules**
- **Marketing experts ("social media"):** at most **2 an artist**; at most **3 a building** (Blackwave medium 3, was 4; small stays 2 [PROPOSED]). Both may sit in one building or in two. `V288.need` becomes 0, 0, 1, 1, 2, 2, 2, 2. The teams of experts must allow an artist in two of them: `team335(a,"mkt")` finds only the first today, `join335` / `wire335` / `wave335` / `sync335` follow it; `wave335` counts the stronger one.
- **Popularity [PROPOSED]:** five-star experts give 8 and 6 × 5 / 3 = 23 % together; three and four gave 30 and 35 %. For a Superstar and a Global Superstar the two count half more (35 %), so that nobody drops.
- **Old save:** the two best stay with the artist, the others stay in our building, free for other artists. A fourth expert in a medium building stays until they leave; no new one comes.
- **The producer gets time too [DECIDED "Yes"]:** 2 for each star (`cap288` said 99). Too many artists: FULL in red, records take half as long again; no new artist until there is time. Nobody loses their producer in an old save. BEST TEAMS spreads them.
- Managers, trainers, directors: 2 for each star; experts 2 more. A bigger artist takes more (`V288.time`).

**🎧 The podcast of a Blackwave building** (takes the place of "Our own podcast" in › 10; the talk shows stay)
- **Hosts** = the marketing experts, in that building, of the artists at the table; three at most. **Stars** = one to three artists of ours. So two experts in one building make one strong podcast, two buildings give two podcasts with their own listeners.
- **Score 1 to 100 [PROPOSED]:** hosts 40 (4 × the best one's stars + 2 × the stars of the others) · stars at the table 40 (5, 2 and 1 × their stars) · a host with the genre of a guest 10 · mood and friends 10. No expert there: no podcast.

| Result | Score | Popularity, steps | Plays that week |
|---|---|---|---|
| Weak | under 35 | 1 (as a podcast today) | + 2 % + score ÷ 10 |
| Fine | 35 | 1 | the same |
| Good | 55 | 2 | the same |
| Great | 75 | 3 | the same |

- **Followers:** 1.2 % of the listeners, 5 % of the own followers at most. A beginner beside a Star gets a room full of new people.
- **Listeners** belong to the building and stay: they start at 6,000 and move a fifth of the way to 6,000 + 3 % of the followers at the table × score ÷ 100; a weak evening costs little (a twentieth of the way down). No maximum.
- **Money:** adverts $25 for 1,000 listeners, to Blackwave.
- One podcast a month for an artist, one day. BOOK opens the calendar; all at the table must be free. Another building counts as another activity (no half popularity for the same thing twice). The manager and the experts plan it by themselves.

Checked by sum, one podcast a month for a year, two hosts in the same building:

| Artist | Hosts | Score | Listeners after a year | New followers each | Adverts each |
|---|---|---|---|---|---|
| Local Name, 12,000 followers | ★ 2 and 2 | 34 Weak | 6,100 | 73 | $153 |
| Rising Star, 500,000 followers | ★ 3 and 3 | 44 Fine | 12,100 | 146 | $304 |
| Known Act, 2,200,000 followers | ★ 3.5 and 3.5 | 50 Fine | 36,700 | 441 | $918 |
| Star, 10,000,000 followers | ★ 4 and 4 | 58 Good | 168,000 | 2,017 | $4,201 |
| Global Superstar, 80,000,000 followers | ★ 5 and 5 | 69 Good | 1,548,000 | 18,578 | $38,705 |

Real life in size: the giant podcast in › 10 has 7,000,000 listeners; only a Global Superstar gets near a quarter of it.

## 14. Order of building

**Two sessions [DECIDED: "we will do this in two sessions"].** The brief: `docs/briefs/artists_two_sessions.docx`.

1. **The artist:** the faults 1, 2, 4 and 5 of chapter 0; popularity without a maximum; the page of the artist with traits, boosts and mood; the calendar with booking, stores, together, 🔁, 🚌, days off, the release plan and the manager who fills it; signing sessions and the medium Drip House (picture `b_dripm`).
2. **The world around:** events and awards with nominees; podcasts and talk shows; activities of the branches; on tour together; the people around the artists earn stars; the whole label; the family calendar.

3. **Videos** (› 17, 19), first of all TEAMS after the sketch and the podcast (› 21), so that the director has a place.
4. **Groups** (› 18, 20). Brief of 3 and 4: `docs/briefs/videos_groups_two_sessions.docx`.

Old records, events and tours of a save go into the agenda on loading; nothing is cancelled. Traits come from the seed, so an old save has them at once; boosts of levels already reached are open to choose.
