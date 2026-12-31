# The artist's agenda and the road to awards (plan, 31 December 2026; checked on v354 and v356)

Try-out to click: `tools/mockups/artist_agenda.html` (five screens; people and scores in it are examples, the sums are those of this plan). Everything without [DECIDED] is [PROPOSED].

## 0. Faults that are in the game now (seen again in v356)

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

**Ideas on top [PROPOSED, he chooses]:**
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
- **Without an artist** it runs as today. With one: sales of the activity +9 to +42 % by the level, new followers, a contact of the event table `CTG292`.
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

- **The day** = fans that fit × what a fan buys for. **The 30 days after** = the month of the shop × the pull, strongest in the first week, then fading (50, 25, 15, 10 %).
- Base: small $43,040 a month (measured), medium $90,000.

| Level | Queue | A fan buys for | Pull small | Pull medium | **Small, the month** | **Medium, the month** |
|---|---|---|---|---|---|---|
| Local Name | 40 | $40 | 5 % | 8 % | +9 % · $3,752 | +10 % · $8,800 |
| Buzzing | 120 | $45 | 10 % | 18 % | +23 % · $9,704 | +24 % · $21,600 |
| Rising Star | 320 | $55 | 25 % | 45 % | +57 % · $24,510 | +65 % · $58,100 |
| Known Act | 750 | $65 | 50 % | 90 % | +88 % · $37,770 | +144 % · $129,750 |
| Star | 1,600 | $80 | 80 % | 150 % | +126 % · $54,432 | +221 % · $199,000 |
| Superstar | 4,000 | $110 | 110 % | 220 % | +174 % · $74,844 | +318 % · $286,000 |
| Global Superstar | 9,000 | $160 | 150 % | 300 % | +243 % · $104,560 | +442 % · $398,000 |

A Star in the medium shop sells $64,000 on the day: 21 normal days. A new single or album in the last 14 days: queue ×1.5. The share of the artist and the manager goes through the ledger line merch (`add292(A,"me",…)`).

## 6. The award year and the road to awards

**It exists already** (`nom291`, `noms317`, `awards291`, `night317`): 18 awards, nominees 31 days before, dinner, campaign, favour, bribe. What is new: fixed nights that everybody can see, the needs in words, and the way there.

**Six fixed nights, the same every year:**

| Night | Date | Nominees | The jury looks at | Awards |
|---|---|---|---|---|
| 🌱 The Street Night, spring | 1 April | 1 March | the three months before the nominees | Fresh Voice, Street Anthem, Two Voices, Hands Up, First Frame |
| 👑 The Crown Night (new night) | 25 May | 24 April | the year before | Genre Crown, Sold-Out Stage, The Long Play |
| ☀️ The Street Night, summer | 1 July (was 2) | 1 June | three months | the same five |
| 🍂 The Street Night, autumn | 1 October (was 2) | 1 September | three months | the same five |
| ❄️ The Street Night, winter | 20 December (was 1 January) | 20 November | three months | the same five |
| 🌙 The Golden Night | 1 February | 1 January | the calendar year before | the ten huge ones |

The three medium ones leave the first of February, so the year has a second big night. Real life has the same rhythm: Grammys on 1 February 2026, American Music Awards on 25 May 2026, MTV in September.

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

## 7. Order of building

1. The faults 1, 2, 4 and 5 of chapter 0, at once, as a small version of its own.
2. The calendar tab: state, choosing days, booth, training, meetings, tours, the manager who fills it, the family calendar.
3. The award year and the road to awards.
4. The branches: 🎤 activities, the fit, signing sessions, the medium Drip House (picture `b_dripm`).

Old records, events and tours of a save go into the agenda on loading; nothing is cancelled.
