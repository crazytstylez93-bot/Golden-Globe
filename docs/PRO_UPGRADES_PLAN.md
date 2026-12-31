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

## The 120 pieces of equipment

✔ = a price was found (shop, dealer, used listing or trade guide, 31 December 2026). No text there = estimate [PROPOSED].

### Silk Vice (`silk`)

All 20 in the basic version $312,300, all 20 in the top version $2.01M.

| | Equipment | Basic | Professional | Top | Gives | What was found |
|---|---|---|---|---|---|---|
| 🔊 | Quiet sound, zone by zone | $18,000 | $50,000 | $140,000 | Better nights |  |
| 🧱 | Acoustic walls | $22,000 | $59,000 | $160,000 | Safety |  |
| 🧊 | Clear-ice machine | $6,000 | $16,000 | $45,000 | Image |  |
| 🥶 | Cooled back bar | $4,100 | $11,000 | $32,000 | Earns more | ✔ one cooler of 90 inches $4,100 to $6,400; top = five in steel |
| 🍷 | Dispensing cabinets for fine wine | $17,000 | $34,000 | $70,000 | Earns more | ✔ dealer price of a cabinet |
| 🌸 | Scented air system | $200 | $1,500 | $12,000 | Image | ✔ machines for 5,000 sq ft $60 to $200; top = in the air ducts, estimate |
| 💨 | Smoke extraction | $35,000 | $82,000 | $190,000 | Clean inspections |  |
| ⚗️ | Cocktail laboratory | $14,000 | $34,000 | $85,000 | Earns more |  |
| 📏 | Pour control | $9,000 | $24,000 | $65,000 | Saves costs |  |
| 📱 | Reservation software | $6,000 | $18,000 | $55,000 | Earns more |  |
| 💳 | Card tills at the table | $7,000 | $18,000 | $48,000 | Earns more |  |
| 🎭 | Rising stage | $45,000 | $110,000 | $260,000 | Earns more |  |
| 💡 | Moving heads and haze | $12,000 | $34,000 | $95,000 | Better nights | ✔ one lamp $5,600 to $15,100; two to eight of them |
| 🚪 | Walk-in humidor | $15,000 | $39,000 | $100,000 | Earns more | ✔ built in a business $15,000 to over $100,000 |
| 💄 | Artists' dressing room | $15,000 | $37,000 | $90,000 | Better nights |  |
| 🍽️ | Kitchen for small plates | $28,000 | $67,000 | $160,000 | Earns more |  |
| 🚒 | Fire curtains and sprinklers | $40,000 | $100,000 | $260,000 | Clean inspections |  |
| 🪟 | Glass that turns milky | $12,000 | $34,000 | $95,000 | Safety | ✔ $85 to $150 a square foot installed |
| 🫧 | Glass washing machine | $5,100 | $11,000 | $24,000 | Saves costs | ✔ one machine $5,100 to $12,000; top = two |
| 🪪 | Passport and ID scanner | $1,900 | $6,800 | $24,000 | Clean inspections | ✔ one scanner from $1,895; top = every door, estimate |

### Club Santo Nero (`club`)

All 20 in the basic version $647,800, all 20 in the top version $5.48M.

| | Equipment | Basic | Professional | Top | Gives | What was found |
|---|---|---|---|---|---|---|
| 🎛️ | DJ decks and mixer | $7,600 | $18,000 | $45,000 | Earns more | ✔ shop price of a full set |
| 🌫️ | CO₂ jets | $1,500 | $5,500 | $20,000 | Better nights | ✔ one jet $100 to $1,725; top = ten with control |
| 🔦 | Laser show | $12,000 | $46,000 | $180,000 | Earns more | ✔ one club laser $11,900; top = ten and more |
| 🌌 | Moving ceiling | $120,000 | $410,000 | $1.4M | Earns more | ✔ one winch about $700 to $800; basic = 150 of them |
| 👥 | Crowd counting cameras | $8,000 | $24,000 | $70,000 | Clean inspections |  |
| 🧱 | Sound insulation | $90,000 | $240,000 | $650,000 | Heat down |  |
| 💨 | Fresh air plant | $80,000 | $200,000 | $520,000 | Clean inspections |  |
| 🍺 | Automatic pouring system | $45,000 | $120,000 | $320,000 | Saves costs |  |
| 🛢️ | Keg cellar with python lines | $18,000 | $46,000 | $120,000 | Saves costs | ✔ $1,200 to $1,500 a tap; 12 to 80 taps |
| ⌚ | Pay by wristband | $14,000 | $43,000 | $130,000 | Earns more |  |
| 🩻 | Body scanner at the entrance | $10,000 | $41,000 | $170,000 | Safety | ✔ metal detector $10,000, airport scanner $170,000 |
| 🪪 | Passport and ID scanner | $1,900 | $6,800 | $24,000 | Clean inspections | ✔ one scanner from $1,895; top = every door, estimate |
| 🧥 | Coat carousel | $3,200 | $11,000 | $40,000 | Saves costs | ✔ 250 coats $3,200, large conveyor over $40,000 |
| 🎊 | Confetti and snow machines | $3,000 | $10,000 | $35,000 | Better nights | ✔ one stadium machine about $3,000; top = estimate |
| 🎪 | Flying rig for acrobats | $35,000 | $95,000 | $260,000 | Earns more |  |
| ⛑️ | First-aid room | $8,000 | $21,000 | $55,000 | Clean inspections |  |
| ⬆️ | Stage lifts | $90,000 | $260,000 | $750,000 | Earns more |  |
| 🔋 | Backup generator | $65,000 | $160,000 | $380,000 | Safety | ✔ dealer price by size |
| 🫧 | Glass washing line | $7,600 | $23,000 | $70,000 | Saves costs | ✔ one rotary machine $7,600 to $9,800; top = estimate |
| 📹 | Broadcast cameras | $28,000 | $82,000 | $240,000 | Legal name |  |

### South Central Sound (`sound`)

All 20 in the basic version $515,300, all 20 in the top version $3.77M.

| | Equipment | Basic | Professional | Top | Gives | What was found |
|---|---|---|---|---|---|---|
| 🎛️ | Large mixing console | $87,000 | $150,000 | $245,000 | Better songs | ✔ dealer price by size |
| 🔈 | Main monitors in the wall | $37,000 | $59,000 | $95,000 | Better songs | ✔ pairs of Genelec: $18,400 and $47,100 a piece |
| 🧰 | Rack of compressors and EQs | $18,000 | $58,000 | $190,000 | Better songs | ✔ one LA-2A new $4,700 to $6,000, old $15,000; top = estimate |
| 📼 | Two-inch tape machine | $12,500 | $27,000 | $58,000 | Better songs | ✔ used $12,500, once new $58,000 |
| 🔁 | Converters and master clock | $7,000 | $21,000 | $65,000 | Better songs | ✔ one large interface $7,000; top = estimate |
| 🌐 | Surround mixing room | $45,000 | $130,000 | $380,000 | Earns more |  |
| 💻 | Plug-ins and licences | $4,000 | $12,000 | $38,000 | Earns more |  |
| 🎹 | Synthesizer wall | $10,000 | $39,000 | $150,000 | Better songs | ✔ one Moog One $10,000; top = estimate |
| 🥁 | Drum kits and cymbals | $3,800 | $15,000 | $60,000 | Better songs | ✔ one studio kit $3,800 to $4,500; top = estimate |
| 🎸 | Guitars and tube amps | $10,000 | $31,000 | $95,000 | Better songs |  |
| 🌊 | Echo chamber and plates | $5,000 | $19,000 | $75,000 | Better songs | ✔ one EMT 140 plate $5,000 to $7,000; top = with a chamber, estimate |
| 🎧 | Headphone mix for each player | $5,000 | $14,000 | $42,000 | Earns more |  |
| ⚡ | Clean power | $12,000 | $32,000 | $85,000 | Better songs |  |
| 🌬️ | Silent air conditioning | $28,000 | $73,000 | $190,000 | Better songs |  |
| 🔌 | Patchbay and new cabling | $9,000 | $23,000 | $60,000 | Saves costs |  |
| 🚛 | Mobile recording truck | $180,000 | $540,000 | $1.6M | Earns more |  |
| 💾 | Session storage with backup | $8,000 | $24,000 | $75,000 | Safety |  |
| 🔧 | Repair bench and technician | $7,000 | $19,000 | $50,000 | Saves costs |  |
| 🎥 | Cameras for session videos | $18,000 | $50,000 | $140,000 | Earns more |  |
| 🪘 | Percussion of five continents | $9,000 | $27,000 | $80,000 | Better songs |  |

### Blackwave Streaming (`atel`)

All 20 in the basic version $1.85M, all 20 in the top version $20.1M.

| | Equipment | Basic | Professional | Top | Gives | What was found |
|---|---|---|---|---|---|---|
| 🧠 | AI lab with eight GPUs | $300,000 | $390,000 | $500,000 | Earns more | ✔ dealer price of one machine |
| 🔋 | Battery backup hall | $60,000 | $210,000 | $750,000 | Safety |  |
| ⚡ | One-megawatt generator | $260,000 | $310,000 | $380,000 | Safety | ✔ dealer price |
| 🌐 | Own fibre ring | $45,000 | $200,000 | $900,000 | Earns more |  |
| 💾 | Storage array | $80,000 | $310,000 | $1.2M | Earns more |  |
| 🛰️ | Relay boxes in forty cities | $120,000 | $540,000 | $2.4M | Earns more |  |
| 🧯 | Gas fire suppression | $25,000 | $55,000 | $120,000 | Clean inspections | ✔ $5 to $12 a square foot; 5,000 to 10,000 sq ft |
| 🔀 | Core switches | $58,000 | $220,000 | $850,000 | Earns more | ✔ about $1,800 a port, 32 ports; top = estimate |
| 🛡️ | Shield against attacks | $36,000 | $130,000 | $480,000 | Safety |  |
| 🎚️ | Encoding farm | $40,000 | $100,000 | $260,000 | Earns more |  |
| 🎛️ | Broadcast desks | $5,200 | $18,000 | $60,000 | Better podcasts | ✔ one desk with 8 faders $5,200; top = estimate |
| ✂️ | Editing suites | $18,000 | $50,000 | $140,000 | Better podcasts |  |
| 🎯 | Recommendation engine | $150,000 | $670,000 | $3M | Earns more |  |
| 🧾 | Royalty accounting system | $25,000 | $84,000 | $280,000 | Clean inspections |  |
| 🚐 | Live broadcast van | $65,000 | $280,000 | $1.2M | Better podcasts | ✔ used with four cameras about $65,000, new up to $1.2M |
| 🖥️ | Control room | $35,000 | $110,000 | $320,000 | Saves costs |  |
| 🔎 | Song fingerprint system | $60,000 | $200,000 | $650,000 | Clean inspections |  |
| 🗄️ | Raised floor and locked cages | $45,000 | $130,000 | $380,000 | Safety |  |
| 💬 | Subtitles and translation AI | $20,000 | $62,000 | $190,000 | Earns more |  |
| 🏙️ | Twin site in a second city | $400,000 | $1.5M | $6M | Safety |  |

### Golden Ear Talent (`talent`)

All 20 in the basic version $710,000, all 20 in the top version $8.25M.

| | Equipment | Basic | Professional | Top | Gives | What was found |
|---|---|---|---|---|---|---|
| 🎥 | Cinema camera, Alexa 35 | $54,600 | $61,000 | $67,800 | Image | ✔ shop price of two sets |
| 🌆 | LED volume stage | $350,000 | $1.4M | $6M | Earns more |  |
| 🕺 | Motion capture studio | $78,000 | $190,000 | $440,000 | Earns more | ✔ one camera $6,500 to $11,000; 12 to 40 cameras |
| 📸 | Flash and backdrop studio | $9,000 | $28,000 | $85,000 | Earns more |  |
| 🗃️ | Casting database | $8,000 | $28,000 | $95,000 | Earns more |  |
| 📼 | Self-tape booths | $8,000 | $16,000 | $34,000 | Earns more | ✔ sound booths of 16 to 112 sq ft |
| 🎙️ | Voice analysis lab | $6,000 | $18,000 | $55,000 | Artists learn faster |  |
| 🔊 | Rehearsal sound rig | $8,000 | $23,000 | $65,000 | Artists learn faster |  |
| 💄 | Make-up and hair room | $9,000 | $27,000 | $80,000 | Image |  |
| 👗 | Wardrobe store | $14,000 | $41,000 | $120,000 | Earns more |  |
| 📊 | Fan data platform | $12,000 | $42,000 | $150,000 | Earns more |  |
| 🏋️ | Gym and physiotherapy room | $18,000 | $50,000 | $140,000 | Artists learn faster |  |
| 🗒️ | Teleprompters and press room | $1,300 | $6,000 | $28,000 | Artists learn faster | ✔ one set $1,300 to $11,300; top = with the room, estimate |
| 🚚 | Folding stage on a truck | $70,000 | $180,000 | $480,000 | Earns more | ✔ new from overseas $70,000, used 35 ft $85,000; top = estimate |
| 💡 | Stage light rig | $12,000 | $39,000 | $130,000 | Artists learn faster | ✔ one lamp $5,600 to $15,100; two to ten of them |
| ✂️ | Edit suites for showreels | $12,000 | $33,000 | $90,000 | Earns more |  |
| 🗣️ | Accent and language lab | $5,000 | $15,000 | $45,000 | Artists learn faster |  |
| 🖋️ | Contract software | $3,000 | $10,000 | $36,000 | Clean inspections |  |
| 🧍 | 3D body scanner | $30,000 | $43,000 | $60,500 | Earns more | ✔ booths $30,000, $39,000 and $60,500 |
| 🎧 | In-ear monitors | $2,100 | $9,700 | $45,000 | Artists learn faster | ✔ custom pair $1,100 and a wireless set $1,000; top = estimate |

### Drip House (`saints`)

All 20 in the basic version $221,800, all 20 in the top version $2.26M.

| | Equipment | Basic | Professional | Top | Gives | What was found |
|---|---|---|---|---|---|---|
| 🧵 | Six-head embroidery machine | $14,000 | $34,000 | $85,000 | Earns more | ✔ used from $8,900, new with eight heads $85,000 |
| ✂️ | Automatic fabric cutter | $10,000 | $51,000 | $260,000 | Earns more | ✔ used $10,000 to $30,000; top = new, estimate |
| 🪡 | Industrial sewing line | $12,000 | $42,000 | $150,000 | Earns more | ✔ one Juki $2,400 to $3,200; five to fifty of them |
| 💻 | 3D pattern software | $4,000 | $13,000 | $40,000 | Saves costs |  |
| 🫧 | Stone-wash machines | $18,000 | $58,000 | $190,000 | Image |  |
| 🎨 | Dye kettles | $14,000 | $47,000 | $160,000 | Image |  |
| 🔦 | Denim laser | $24,000 | $76,000 | $240,000 | Earns more | ✔ used about $24,000; top = new, estimate |
| ♨️ | Heat presses | $8,500 | $13,000 | $21,000 | Earns more | ✔ one dual press $8,550, two with projection $20,800 |
| 📏 | Body size scanner | $12,000 | $34,000 | $95,000 | Earns more |  |
| 🏷️ | Chips in every label | $8,000 | $18,000 | $42,000 | Safety | ✔ readers for a shop $8,000 to $22,000, labels $0.03 to $0.15 |
| 🪞 | Smart fitting mirrors | $6,000 | $19,000 | $60,000 | Earns more |  |
| 📷 | Turntable photo studio | $1,300 | $8,500 | $55,000 | Earns more | ✔ one turntable $1,300 to $3,200; top = estimate |
| 🛡️ | Web shop with bot shield | $6,000 | $23,000 | $90,000 | Earns more |  |
| 🔬 | Sneaker authentication lab | $9,000 | $27,000 | $80,000 | Image |  |
| 📦 | Parcel packing machine | $3,000 | $20,000 | $140,000 | Saves costs | ✔ small baggers $3,000 to $15,000; top = estimate |
| 🛤️ | Moving garment rail | $11,000 | $31,000 | $90,000 | Saves costs | ✔ sorting system $11,000, with conveyor over $40,000; top = estimate |
| 🧶 | Label weaving loom | $22,000 | $61,000 | $170,000 | Saves costs |  |
| 🧥 | Quilting and down filling machine | $16,000 | $44,000 | $120,000 | Earns more |  |
| 💨 | Steam finishing tunnel | $14,000 | $36,000 | $95,000 | Image |  |
| 🪟 | Ram-proof shop window | $9,000 | $26,000 | $75,000 | Safety |  |
