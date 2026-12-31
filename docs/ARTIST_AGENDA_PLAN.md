# The artist's agenda (plan, 31 December 2026; checked on v354)

Try-out to click: `tools/mockups/artist_agenda.html` (four screens; its numbers are examples). Everything without [DECIDED] is [PROPOSED].

## 0. Repair first: the money becomes NaN

`ceil317(n)` reads `V317.ceil[A.mx-1]`. A vocal trainer with four or five stars in the artist's own genre lifts `A.mx` by half a star after 365 days (`day335`, `V335.top`), so the index is 3.5 and the answer `undefined`. The followers become NaN the next day (day 366 in the test) and `G.cash` on the next first of the month (day 395). Still in v356.

- **Repair:** `i=clamp(Math.floor(A.mx||3)-1,0,4)`. Tested: 800 days with the same trainer, no NaN, `A.mx` 4.5.
- **Old saves:** NaN is saved as `null`. On loading: followers of an artist that are no number go back to `A.f0` or the floor of the level; `G.cash`, `G.dirty`, `A.tot` and `A.ls` the same way.
- **A test:** a year with a five-star trainer; every artist and the money stay numbers.
- Two small ones: Silk Vice shows the picture of a medium Club Santo Nero with that name on the wall (`CSZ287`, `pk287`; `b_silk.webp` exists); in the activities window of a large building (12 options, 6 switches) the last row of switches is cut off at 2515 × 1331.

## 1. His words [DECIDED]

"when a club has activities that we can click the activity and select an artist of ours (the clubs specialities that fits with the artists genre = boost from activity) and also how long it takes in the agenda (activities can be pinned in the agenda if [clicked] on for every branch building)"; "i should have a calendar on their page where i can click on to see who occupies [which] days like a manager for meetings and single and album making in the booth, vocal trainers for training of course and marketing experts for in the podcasts and socials [overview] meetings"; "also signing sessions with the artist and manager in a merch store"; "big boosts in merch sales depending on merch [shop size] (we should have small and medium) and on the artist fame of course".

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

## 3. The agenda

- **A day has two halves**, day ☀️ and evening 🌙. One thing in each half.
- **Booth:** Monday to Thursday by day. The length of a record stays as it is; a booked day in the booth moves the release by a day.
- **📅 CALENDAR** on the page of the artist (`talP288`), beside EVENTS: the month, ◀ ▶, a drop-down WHO (one person, the rest fades), BUSY and FREE. A click on a day: who, what, where, ✕ to cancel; below it PLAN.
- **⚡ LET THE MANAGER FILL IT** is on from the start, so it is no chore: a better manager plans more and better. What Luis plans goes first and is never moved.
- **The whole label:** all artists under each other, fourteen days, on The Label page; a click opens the calendar of the artist.
- **📌 Pin:** anything booked also stands in the family calendar (`ev81`, a kind `mus` in `CK81`), and in the file of the building.
- A person is in one place at a time: a manager with six artists has no two meetings in one half day.
- On tour the days are the tour; free days between the cities stay free.

| What | Who | Half | How often by itself | What it brings |
|---|---|---|---|---|
| Single or album | Producer | day | Mon to Thu while recording | the record, as today |
| Vocal training | Vocal trainer | day | Fridays | the same growth a month as v335, now for each training day (4 a month) |
| Meeting | Manager | day | once a month | next month one event more; two months without: mood −3 |
| Socials overview | Marketing Expert | day | twice a month | the popularity of the expert, as today; none: half |
| Podcast | Marketing Expert, host | evening | once a month | the event `po`; in our own Blackwave no costs and ×1.5 followers |
| Signing session | Manager | day | after a record | chapter 5 |
| Activity of a branch | Manager | by its kind | chapter 4 | sales of the house, followers |
| Rest | – | – | one whole day a week | none for three weeks: the old "Too many nights" |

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

- **Time of the artist:** one evening; a star campaign three; Carnival week three; "A star records here" is the record itself.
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
- **Room:** small 250 fans, medium 800. Too many: they go home without a shirt; more than three times the room: heat +1 in the district.
- **Again:** the same artist in the same shop after 60 days, another artist after 14.

| Level | Fans in the queue | A fan buys for | Small, 30 days | Medium, 30 days |
|---|---|---|---|---|
| Local Name | 40 | $40 | +4 % | +6 % |
| Buzzing | 120 | $45 | +8 % | +12 % |
| Rising Star | 320 | $55 | +15 % | +22 % |
| Known Act | 750 | $65 | +25 % | +40 % |
| Star | 1,600 | $80 | +30 % | +55 % |
| Superstar | 4,000 | $110 | +35 % | +75 % |
| Global Superstar | 9,000 | $160 | +40 % | +100 % |

A Star in the medium shop: $64,000 on the day and $49,500 more in the month. The share of the artist and the manager goes through the ledger line merch (`add292(A,"me",…)`).

## 6. Order of building

1. The repair of chapter 0, at once, as a small version of its own.
2. The agenda: state, calendar, meetings, training, booth, filling by the manager.
3. The branches: 🎤 activities, the fit, 📌, signing sessions, the medium Drip House.

Old records, events and tours of a save go into the agenda on loading; nothing is cancelled.
