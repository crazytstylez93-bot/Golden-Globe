**Complete source tables, personal requests and implementation map**

Prepared for Thomas Cauwel · 2 December 2026

# Read this first, Claude

Read this entire document and inspect the supplied HTML game file and its related files before implementing anything. First reply to Thomas confirming that you have read and understood all three batches and all twelve numbered subjects, then summarize every subject and the requested change. Identify conflicts, missing inputs and the existing file locations/functions you will reuse. Do not claim to have inspected an HTML file that has not been supplied.

Your first response should include: (1) confirmation of understanding; (2) a numbered contents-and-requirements summary using this document’s batch numbering; (3) the existing game tabs, data records, save/load mechanisms and actions affected; (4) unresolved conflicts and missing information; and (5) the implementation order. Do not treat this dossier as a replacement HTML file. Once implementing, use the existing game structure and shared records so every new screen and interaction remains connected.

Preserve all source table structures, row order, repeated rows, descriptions, names, figures, units, emoji combinations, unknown markers and quoted personal requests. The document converts Markdown into native Word tables and headings; it does not silently correct the supplied game data. Author/editor notes are explicitly separated from source content. Values presented as 2025 estimates or real-world claims are supplied game reference material, not independently verified current facts.

For each numbered subject below: source material comes first, followed by Thomas’s original implementation request and then an implementation map. For Batch 1 item 4, both complete economic attachments follow the distribution material before the request. Conflicts are collected after the source sections. Proposed personal-finance/succession mechanics remain recommendations, not approved requirements.

# Contents and implementation destinations

| **Subject** | **Content**                                               | **Implementation destination**                              |
|-------------|-----------------------------------------------------------|-------------------------------------------------------------|
| Batch 1 / 1 | Underground, gangs, bikers and political contacts         | Connections beside Family; organization hierarchies         |
| Batch 1 / 2 | Friends and affiliated contacts; four tables              | Connections and shared individual people records            |
| Batch 1 / 3 | Virelli family; six family tables                         | Family tree, people profiles and icon legend                |
| Batch 1 / 4 | City distribution; product metrics; two economic versions | Drug Distribution and Drug Prices; expandable geography     |
| Batch 2 / 1 | Gang/cartel tiers, production and property catalogue      | Operations purchase/build popup; linked staff and transport |
| Batch 2 / 2 | Three monthly deal templates                              | Generated offers, introductions and negotiation             |
| Batch 2 / 3 | Holdings, clauses, branches and appointments              | Operations/Holdings; vacant offices and appointment feast   |
| Batch 2 / 4 | Production, logistics, security and street crews          | Crews; expanded promotions and vehicles                     |
| Batch 2 / 5 | Organization finance, costs, cuts and balances            | Automatic ledger and monthly reports                        |
| Batch 3 / 1 | 21 hub cities, 14 organizations, La Eme, 10 biker groups  | Underworld profiles and Gangs/Cartels/Biker Gangs tabs      |
| Batch 3 / 2 | Tier 2/Tier 1 city presence; L.A. faction relationships   | Gang profiles, local branches and geographic relations      |
| Batch 3 / 3 | Luis’s personal accounts, assets and summary              | Character finances; ownership and succession design         |

# Thomas’s document-level instructions

Now confirm you got these 4 all with my personal text that we will use for Claude AI. I will post more I. This chat and we will make s docx file for Claude AI so it cam implement it into our html game file.

Okay now tell me you read all the different subjects, Aldo confirm you read and u weerstand and know the structure of all the tables. That you know all impjis and icons and also sum up each one as we numbered them and what's inside and then what I ask for each one for Claude to do. You should use exactly the same structure, info and tables in the Docx file with my asking info behind each one so Claude knows where to implelent it into the file.

Okay make a docx. Make sure all the info is in there, all the tables are in there and my info. Tell Claude to control the file and tell me it understands everything's then sum up what's in the file. Also you double check you did not skip or change anything, that's why I made a new chat make the Foxx file

# Batch 1 — 1. 🕳️ Underground, gang and institutional connections

Here is the full structured and detailed version of the UNDERGROUND CONNECTIONS and GANG CONNECTIONS tables, rewritten exactly and fully, with no omissions:

### 🕳️ UNDERGROUND CONNECTIONS

| **Character** | **Heritage** | **🧷 Trust (100)** | **Role / Profession** | **Info** |
|---------------|--------------|--------------------|-----------------------|----------|
| TBD           | TBD          | TBD                | TBD                   | TBD      |
| TBD           | TBD          | TBD                | TBD                   | TBD      |

### 🐍 18TH STREET CONNECTIONS

| **Character** | **Heritage** | **🧷 Trust** | **Role / Profession**                               | **Info**                                                                                                                                                                                                                                                                                                                                             |
|---------------|--------------|--------------|-----------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Zancudo       | Salvadorian  | 68           | 18th Street Lieutenant (South Central Set - Carbón) | Heavy-set, mid-30s, with a Caesar fade every three days and a pinky ring carved with 18. Runs Unit 812 in Florence Towers, the main counting room where coke, fent, and paranoia mix. Known for chewing cinnamon toothpicks while the money counter whines beside a sawed-off shotgun. Twitchy but smart. Hates Latin Kings more than he hates heat. |

### 🧿 ARMENIAN POWER CONNECTIONS

| **Character** | **Heritage** | **🧷 Trust** | **Role / Profession**                                         | **Info**                                                                                                                                                                                                                                                                                                                                         |
|---------------|--------------|--------------|---------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🧿 Big Aram   | Armenian     | 62           | AP-13 Set Commander (Burbank Set – Hovo BitShift)             | Senior operative in Armenian Power (AP-13), Big Aram handles major pickups and high-value deals. Specializes in high-scale M30 pill pressing for the Valley fentanyl market.                                                                                                                                                                     |
| 🧿 Lil Aram   | Armenian     | 60           | AP-13 Lieutenant / Distribution (Burbank Set – Hovo BitShift) | Younger, more volatile counterpart to Big Aram. Oversees downstream flow across the Burbank Set's Turf. Known for discreet tech use and crypto shielding. Operates heavily in Burbank and Wilshire. Tied to AP-13’s dark web pill operations and NFT fraud. Often handles data-wipe cleanups post-sale. Street-light presence, boardroom impact. |
| 🧿 SimBox     | Armenian     | 56           | AP-13 – Set Commander (Burbank Set – Hovo BitShift)           | Never seen without a hoodie and a powerbank strapped to his ankle. Known for selling full synthetic identities complete with DMV records and court filings. He once had three passports under different names in the same wallet.                                                                                                                |
| 🧿 Nino Zero  | Armenian     | 54           | AP-13 – Lieutenant (Downtown Set - Sarkis Chrome)             | Speaks rarely, and when he does it’s in code phrases. Always chewing sunflower seeds. Seen running four laptops at once, answering none of them — some think he’s actually managing multiple crews across time zones.                                                                                                                            |

### 👑 LATIN KINGS CONNECTIONS (Updated December 2025)

| **Character**                | **Heritage**     | **🧷 Trust** | **Role / Status**                              | **Info**                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|------------------------------|------------------|--------------|------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 👑 Valentina “Tina” Coronado | Mexican-American | 59           | LK Legacy Liaison – HOSTAGE                    | Age 22. South Central royalty. Thick hourglass, light caramel skin, hazel-green eyes, cherry-cola or jet-black curls, heart tattoo under left eye, gold “Reyna” nameplate, always glossed lips & long nails. Currently zip-tied and held captive by Zancudo’s 18th Street crew inside Florence Towers Unit 812 after being snatched from the December 14 party. Bruised, barefoot, gagged most of the time, used as leverage against her brother Baby Ray. |
| 👑 Rey "Baby Ray"            | Mexican-American | –            | South Central Set Lead – INCARCERATED          | Short-tempered shot-caller with old Sinaloa ties. Reputation hotter inside county than on the street. Release scheduled in ~48 hours (December 17–18, 2025). Already knows about the viral video; still unaware it was his own sister.                                                                                                                                                                                                                     |
| ⛓️ Mano Tiesa                | Mexican-American | –            | South Central Set Commander – CAPTURED / ALIVE | Calm, soft-spoken enforcer who earned his name breaking fingers without raising his voice. Currently chained in La Cattedrale warehouse, beaten, tortured with Bibles & candles, spilling every LK location he knows.                                                                                                                                                                                                                                      |
| ⛓️ Químico                   | Mexican-American | –            | Eastside Set Commander – CAPTURED / ALIVE      | Chemist and trap overseer. Jittery, gray-dust-stained hands, mutters formulas under his breath. Currently at the warehouse after being snatched; ready for heavy interrogation.                                                                                                                                                                                                                                                                            |

### 🏍️ BIKER GANG CONNECTIONS

| **Character**  | **Heritage**   | **🧷 Trust (100)** | **Role / Profession**               | **Info**                                                                                                                                                                                                                                                                                                                                                                                       |
|----------------|----------------|--------------------|-------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Graveyard Mike | White American | 58                 | Warlocks MC Enforcer (L.A. Chapter) | Veteran Warlocks MC member. Took final 5 bricks of cocaine, arriving solo in a box truck reeking of oil and meth. Paid \$50k/brick in crumpled bills. Warlocks MC, founded in 1967 Florida by alienated Vietnam vets, evolved into a hyper-violent, meth-running, extortion machine. Mike steps on the bricks thrice and runs them east to the San Francisco and San Diego for boosted return. |
| TBD            | TBD            | TBD                | TBD                                 | TBD                                                                                                                                                                                                                                                                                                                                                                                            |
| TBD            | TBD            | TBD                | TBD                                 | TBD                                                                                                                                                                                                                                                                                                                                                                                            |

### 🏛️ POLITICAL CONNECTIONS

| **Character** | **Heritage** | **🧷 Trust (100)** | **Role / Profession**                                 | **Info**                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|---------------|--------------|--------------------|-------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Dott. Belardi | Sicilian     | 61                 | Family Notary / Founder of Studio Belardi & Associati | At Villa Belardi, an old Spanish-style villa nestled in the Pasadena Hills, his legal firm Studio Belardi & Associati has overseen paper trails for generations — from immigrant visas to real estate trusts to shell LLCs. For decades, the firm has handled delicate transactions for Italians chasing the American dream, many never knowing whose hands guided their path. Originating from Sicily, Belardi’s lineage is interwoven with the Virelli family — not just by blood, but by the silent code of the Cosa Nostra. His office smells like old leather and espresso. The pen he signs with once belonged to a judge who vanished. |
| TBD           | TBD          | TBD                | TBD                                                   | TBD                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| TBD           | TBD          | TBD                | TBD                                                   | TBD                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

Let me know if you’d like me to expand the TBDs, introduce new factions, or develop event triggers from any connection (e.g., Zancudo making a move, Baby Ray discovering the truth, or a power shift in AP-13).

## Thomas’s original implementation request

These are connects and is a table with real known connects but since we are just starting the game it needs to be a bit logically adjusted . This is a tab next to our family table and should be by gang or organized crime with a hyrarchy also by who we allready knwo, also here i added like political but this should be per continent, land/state, city so we have all gangs, cartels, political and police/military, everything structured per location (cartels should have a boss structure and at a certain point brach into locations while gangs work per locations and political works the same as organized crime, same for federal or military and cops. if we do not knwo people in the tree they have a ??? and unknown text No answer needed.

## Implementation map for Claude — editor clarification

**Where: People/Family area → adjacent Connections tab; shared links to Underworld faction profiles and location pages.**

Retain all contact bios, trust, heritage, roles, status and symbols as supplied reference data. Adjust the starting scenario logically rather than silently treating every dated capture, deal or advanced relationship as an already completed event. Organize continent → country → state → city, with central leadership and local branches appropriate to each organization. Include political, police, federal and military hierarchies. Show undiscovered people as ??? with Unknown text and avoid revealing hidden identity details through linked screens.

# Batch 1 — 2. 🤝 Friends and affiliated contacts — Pasted Text 1

## Attached source: Geplakte tekst(20261202-171313).txt

Certainly. Here's the full version of all the requested character tables, fully written with no skipped or condensed text, and structured exactly per your instructions:

### ⚖️ NEUTRALS & LEGIT FRIENDS (Grounded Legal Backgrounds) — Ordered by 🧷 Trust

| **Character**               | **Heritage**       | **🧷 Trust** | **Role**                                          | **Info**                                                                                                                                                                                                                                                                                                                                       |
|-----------------------------|--------------------|--------------|---------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🫂 Salvatore “Sal” Bianchi  | Italian-American   | 97           | Front Counter at 🍕                               | Age 21. Short, broad-shouldered with slicked-back dark hair and quick eyes. Always protective of Nina, one of Luis’s closest allies since grade school. Zero street dirt. Loyal to the bone.                                                                                                                                                   |
| 🫂 Giulia Marino            | Sicilian-Italian   | 95           | Legal Assistant at Civil Law Firm                 | Age 25. Slim, always dressed in neutrals with sharp heels and a clipboard that never leaves her side. She handles filing and paperwork flow for class-action suits, and her quiet efficiency gives her access to sealed documentation. Grew up with Rosie and still slips her key info when court schedules shift.                             |
| 🫂 Matteo “Teo” Rinaldi     | Neapolitan-Italian | 95           | Logistics Coordinator, Specialty Food Imports     | Age 32. Wears rolled-up sleeves and calls every shipment by name — from truffle crates to rare oils. Teo manages port-to-restaurant transport with clinical timing and a clipboard full of international contacts. He still peels garlic at home like his Nonna taught him, but now it’s over spreadsheets and air freight manifests.          |
| 🫂 Carmine “Carma” DeSantis | Italian-American   | 95           | Butcher at 🥩 Nonna's Cuts                        | Age 21. Always clean-cut in his white coat and black apron, Carma handles supplier accounts and meat orders for one of the oldest butcher shops in the district. He knows the weight and cost of every cut before it hits the block. Doesn’t say much, but when he closes the ledger, it means business is done.                               |
| 🫂 Luca Ferraro             | Sicilian-Italian   | 92           | Roofing Foreman / Union Liaison                   | Age 27. Wiry and sun-worn, Luca runs a tight crew of roofers on both residential and industrial jobs, often mediating between city inspectors and union reps. He manages job-site permits, time sheets, and the kind of budget cuts that can bury a small firm. Off-hours, his rooftop is where boys meet, and the skyline keeps secrets.      |
| 🫂 Nina Russo               | Sicilian-Italian   | 93           | Assistant Manager, Bookstore Café                 | Age 24. Nina balances inventory logs and payroll while sipping red blends behind the bookstore’s café bar. She’s soft-spoken, but she runs the evening wine nights like a silent queen — books, receipts, and vintage all flowing under her care. Regulars think she’s shy; insiders know she logs every whisper.                              |
| 🫂 Rosaria “Zari” Vitti     | Sicilian-Italian   | 91           | Culinary School Instructor (Pastry & Wine Theory) | Age 25. Always in a flour-dusted chef coat with tattoos peeking from her cuffs, Zari teaches night classes on Italian pastry and wine pairings. Her hands can punch dough or throats depending on the tone, but her students adore her brutal honesty. Keeps a side hustle consulting for high-end restaurants on sourcing rare dessert wines. |
| 🫂 Claudia Bellucci         | Sicilian-Italian   | 89           | Courier Supervisor / Legal Docs Division          | Age 23. Streamlined in sneakers and windbreakers, Claudia now runs a legit courier branch specializing in delivering sealed legal packets to firms and courts. She's built a silent network of runners trained to never ask and always arrive early. The scar on her jaw is old, but her routes are cleaner than glass.                        |
| 🫂 Daniel “Dru” Cabrera     | Cuban              | 85           | Security Manager, High-End Lounge                 | Age 23. Dru runs backroom security checks and VIP screening for an elite downtown venue with silent precision. He handles financial security logs, access codes, and high-profile guest confidentiality. Rings on his fingers, eyes on the cameras, and no patience for repeat questions.                                                      |
| 🫂 Talia Ortega             | Mexican-American   | 84           | Vet Tech by Day / Event Planner by Night          | Age 26. Talia splits her hours between an animal clinic and coordinating private, cash-only night events in off-grid venues. Covered in tattoos and spreadsheets, she keeps records for both worlds with equal compassion and control. If she patches wounds or plans dinners, she does both clean and quiet.                                  |
| 🫂 Mason “Mase” Carter      | Black-American     | 82           | Certified Locksmith / Safe Consultant             | Age 30. Always chewing a toothpick, Mase runs a licensed locksmith service with a focus on antique safes and high-end security audits. He handles silent installs for banks and rich folks alike, and only answers to Luis when discounts are mentioned. Nobody asks what tools he carries after hours — not twice.                            |
| 🫂 Renzo “Ren” Alvarez      | Cuban-Dominican    | 78           | Promotions Manager / Club Scheduling              | Age 22. Thin, stylish, and quick with a joke, Ren coordinates all the bookings and guest lists for the hottest three Latin nights in town. He works directly with venue owners, DJs, and financial planners to keep every table full and every performer paid in cash or wire. Knows how to stay in every room without being in anyone’s way.  |
| 🫂 Javier “Javi” Delgado    | Dominican          | 76           | Logistics Assistant, Local Food Distributor       | Age 23. Quiet and efficient, Javi tracks incoming and outgoing pallets for a warehouse that supplies fresh produce and dry goods across the city. He prefers early shifts and quiet back offices where he can make the numbers match before the floor wakes up. Still loyal to Luis, but never lets it show in the paperwork.                  |

### 🤝 DOMINICAN-AMERICAN CREW (Cocaine Ties, DR-Affiliated Hustles) — Ordered by 🧷 Trust

| **Character**               | **Heritage**       | **🧷 Trust** | **Role**                 | **Info**                                                                                                                                                                                                                                     |
|-----------------------------|--------------------|--------------|--------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🫂🧨 Arturo “Art” Velásquez | Mexican-American   | 91           | 18th Street / Courier    | Age 25. Lean, fast on his feet, speaks in hushed tones. Pushes product with no heat. Grew up with Luis and won’t let trouble chase that door.                                                                                                |
| 🫂⛓️ Isandro “Ice” Mena     | Dominican-American | 88           | Cleaner / Cocaine Cutter | Age 30. Sharp cheekbones, shaved head, always in white tees and gloves when he works — Ice never leaves a speck behind. Came from NYC’s DR crews, and now he moves like bleach: silent, cold, thorough. Would never mix Luis into the grime. |
| 🫂 Emilio Rivera            | Dominican-American | 83           | Ex-18th Street / Dealer  | Age 22. Lean and quick with a crooked nose and clean sneakers, Emilio still sweeps Nonna’s sidewalk every morning like he’s repenting. Keeps his hustle quiet and far from Virelli turf — Luis gets a nod and never a problem.               |
| 🫂 Ruben “Rook” Hernández   | Afro-Dominican     | 79           | Mechanic / Transport     | Age 24. Grease-stained hands, tight fades, deep voice that only comes out when necessary. He’s quiet and focused, hides coke in bumpers like he’s solving puzzles, and shows respect to Luis with a silent nod every time.                   |
| 🫂 Javier “Javi” Delgado    | Dominican          | 76           | Runner / Neutral         | Age 23. Average height, always in a hoodie and cargo shorts, Javi has that no-fuss look and the kind of calm that never cracks. Loyal to Serena, runs with focus, and never brings heat near Luis — not then, not now.                       |

### 🩸💙📉 AFRO-AMERICAN CREWS (Bloods / Crips / GD Connections) — Ordered by 🧷 Trust

| **Character**                   | **Heritage**   | **🧷 Trust** | **Role / Crew**               | **Info**                                                                                                                                                  |
|---------------------------------|----------------|--------------|-------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🫂💙 Tyrone “Trip” Watts        | Black-American | 86           | Crips / Transport & Watch     | Age 28. Muscular, tattoos over his neck, quick to smile but quicker with a piece. Keeps Virelli turf clean out of mutual respect. Grew up moving quietly. |
| 🫂📉 Maurice “Mo Diggs” Harris  | Black-American | 84           | Gangster Disciples / Supplier | Age 32. Wide grin, always in designer, low-talking and deadly. Connects Midwestern GD lines to South Central. Doesn’t cross Luis’s name.                  |
| 🫂🩸 Donovan “D-Low” Price      | Black-American | 83           | Bloods / Dealer               | Age 26. Dreaded up, gold fronts, wild eyes. Loyal to his set but knows when to stay back. Keeps his side of the city red.                                 |
| 🫂🩸 Roland “Rowe” Banks        | Black-American | 80           | Bloods / Courier              | Age 29. Clean-cut for a street guy, always in red caps. Handles money and minor muscle. Doesn’t fold under heat.                                          |
| 🫂📉 Keon “Keezy” Taylor        | Black-American | 79           | GD / Streetwork & Messages    | Age 25. Always laughing, moves unnoticed, watches corners tight. Sends word between sets — Luis’s name gets a pass.                                       |
| 🫂💙 Malik “Snipe” Johnson      | Black-American | 81           | Crips / Lookout & Ear         | Age 24. Skinny, wiry, fast hands, always leaning on a wall somewhere. Carries word through alleys. Knows who not to touch.                                |
| 🫂💙 Jermaine “Jay Rock” Miller | Black-American | 77           | Crips / Ex-Convict Muscle     | Age 35. Huge, silent, always in blue. Did six years, came out quieter. Keeps to himself unless you cross someone Luis respects.                           |

### 🌶️☠️🦾🧨 MEXICAN & LATIN CREWS (Sureños / MS-13 / Florencia 13 / 18th Street) — Ordered by 🧷 Trust

| **Character**                     | **Heritage**     | **🧷 Trust** | **Role / Crew**             | **Info**                                                                                                                                                                                             |
|-----------------------------------|------------------|--------------|-----------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🫂🧨 Arturo “Art” Velásquez       | Mexican-American | 91           | 18th Street / Courier       | Age 25. Lean, fast on his feet, speaks in hushed tones. Pushes product with no heat. Grew up with Luis and won’t let trouble chase that door.                                                        |
| 🫂🌶️ Mateo “El Mago” Ramos        | Mexican-American | 89           | Florencia 13 / Runner       | Age 23. Medium build, neck ink of a red rose, sharp eyes always scanning. Grew up near Florence Ave. Keeps his F13 work far from Virelli turf. Watches over Rosie quietly, never loud, always there. |
| 🫂⛓️🦾 Mateo “Machete” Garza      | Mexican-American | 87           | Sureños / Ex-Enforcer       | Age 31. Towering, beard always rough, eyes black with memory. Did time. Quiet now. Knows Zo and keeps chaos away from Luis.                                                                          |
| 🫂🦾 Ramiro “Bones” Ortega        | Mexican-American | 83           | Sureños / Ex-Convict Muscle | Age 30. Gaunt, tattoos up to his scalp, moves like a ghost. Got out, stays on the edge. Keeps respect where it belongs.                                                                              |
| 🫂☠️ Diego “Little Saint” Morales | Mexican-American | 82           | MS-13 / Ear                 | Age 22. Sharp face, small cross tattooed under eye, always whispering into payphones. Keeps a foot in the game, a hand on Carmela’s crates. Grew up near the Virellis.                               |
| 🫂🧱 Lorenzo “Zo” Peña            | Mexican-American | 84           | White Fence / Lookout       | Age 24. Strong jaw, heavy chains, watches the street like a hawk. Keeps things from spilling over 4th Street. Luis gets respect from him no one else does.                                           |
| 🫂☠️ Elias “Cruzito” Serrano      | Salvadoran       | 79           | MS-13 / Smuggler            | Age 27. Snake-thin, tattooed hands, always smiling when he shouldn't. Keeps coke moving from trucks to streets. Stays far from Virelli bloodlines.                                                   |
| 🫂🌶️ Felix “Flick” Mendoza        | Mexican-American | 80           | Florencia 13 / Tagger       | Age 23. Short, twitchy, hands always stained with paint. Tags walls and marks stash spots. Stays low on Virelli blocks. Respects Luis like a priest.                                                 |
| 🫂🧨 Isaías “Sía” Torres          | Mexican-American | 72           | 18th Street / Prospect      | Age 19. Slim, eyes hungry, tongue held tight. Still proving himself to El Mago. Eager, but watches Luis with careful respect.                                                                        |
| 🫂🧱 Sergio “Syx” Rivas           | Mexican-American | 76           | White Fence / Tagger        | Age 22. Buzz cut, headphones in, fingers full of ink. Maps streets with art, nods when Luis walks past. Speaks in beats.                                                                             |

Let me know if you want these sorted a different way (by age, faction, gender, or street ties), or want individual bios expanded into scenes, dossiers, or backstories.

## Thomas’s original implementation request

These are connects and is a table with real known connects but since we are just starting the game it needs to be a bit logically adjusted . This is a tab next to our family table and should be by gang or organized crime with a hyrarchy also by who we allready knwo, also here i added like political but this should be per continent, land/state, city so we have all gangs, cartels, political and police/military, everything structured per location (cartels should have a boss structure and at a certain point brach into locations while gangs work per locations and political works the same as organized crime, same for federal or military and cops. if we do not knwo people in the tree they have a ??? and unknown text No answer needed.

## Implementation map for Claude — editor clarification

**Where: Connections tab beside Family; individual people profiles; faction memberships and geographic branches.**

Import all four supplied contact tables. Preserve full biographies and each affiliation. Arturo and Javier appear in multiple source tables: keep all source appearances here, but use one stable person record per person in the game and link the relevant affiliations. Do not silently deduplicate away descriptions or convert a known personal contact into knowledge of an entire organization.

# Batch 1 — 3. 🩸 Virelli family — Pasted Text 2

## Attached source: Geplakte tekst (2).txt

Absolutely. Here's the complete family structure, rewritten with full detail and table structure preserved, as requested:

### ✝️ Heads of The Family - The Core Blood

| **Character**                   | **Heritage**      | **🧷 Trust (100)** | **Relations**                                                         | **Profession**                          | **Info**                                                                                                                                                                      |
|---------------------------------|-------------------|--------------------|-----------------------------------------------------------------------|-----------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🩸 ✝️ Luis Virelli              | Sicilian-American | 100                | Only child. Nephew of Paolo, Sofia, Carmela. Raised by Nonna.         | N/A                                     | Age 22. Wears black, keeps his hair tied, quiet fire behind dark eyes. He’s the don, when Luis speaks, chairs are pulled closer.                                              |
| 🩸✝️ Nonna “Mamma Lupa” Virelli | Sicilian-Italian  | 100                | Matriarch. Mother of Paolo, Sofia. Sister to Lucia. Guardian of Luis. | Co‑Founder 🕴️ Virelli Cultural Holdings | Age 72. Small but upright, with silver hair like spun steel and sharp brown eyes that miss nothing. Commands respect with a single look; when she speaks, the family listens. |
| 🩸✝️ Aunt Lucia Virelli         | Sicilian-Italian  | 95                 | Sister of Nonna. Great aunt to Luis.                                  | Co‑Founder 🕴️ Virelli Cultural Holdings | Age 70. Wiry and spry with veiny hands and sun-weathered skin, always in an apron. Keeps her memories in handwritten ledgers and her judgments in her rosary beads.           |

### 🏠 Paolo & Elena Virelli Family

| **Character**            | **Heritage**         | **🧷 Trust (100)** | **Relations**                                                    | **Profession**                                           | **Info**                                                                                                                                                                 |
|--------------------------|----------------------|--------------------|------------------------------------------------------------------|----------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🩸✝️ Uncle Paolo Virelli | Sicilian-Italian     | 93                 | Husband to Elena. Father of Serena, Marco, Angelo. Son of Nonna. | Head of Board – 🍕 Virelli Family Pizzarias              | Age 54. Built like a bull, with rolled-up sleeves and a booming voice that echoes in the back kitchen. Commands loyalty with discipline; every slice carries his legacy. |
| 💍 Elena Virelli         | Sicilian-Italian     | 89                 | Wife to Paolo. Mother of Serena, Marco, Angelo.                  | Bookkeeper / 🍕 Pizzeria Finances                        | Age 52. Olive-toned and soft-spoken, always with pearl earrings and tired eyes. Withdrawn but shrewd—she sees every transaction and every lie.                           |
| 🩸 Serena Virelli        | Sicilian-American    | 91                 | Daughter of Paolo & Elena. Wife to 💍Noah. Mother of Mateo.      | 🍕 Pizzeria Waitress                                     | Age 26. Tall, slim, sharp-eyed, with burgundy lipstick and a no-nonsense tone. Balances motherhood, family drama, and double shifts like she was born for war.           |
| 💍 Noah Virelli          | Puerto Rican-Italian | 85                 | Husband of Serena. Father of Mateo.                              | Courier / Former EMT                                     | Age 28. Wears his baseball cap backwards, has a scar under his chin and a loyal streak a mile wide. Knows how to disappear from a room—but never leaves Serena behind.   |
| 🩸 Marco Virelli         | Sicilian-American    | 93                 | Son of Paolo & Elena. Brother to Serena, Angelo.                 | Branch Operational Manager – 🍕 Virelli Family Pizzarias | Age 25. Buzzed hair, thick arms, burns on both wrists from ovens. Loyal to a fault, still learning to cool his fists before his thoughts.                                |
| 🩸 Angelo Virelli        | Sicilian-American    | 89                 | Youngest son of Paolo & Elena. Brother to Marco, Serena.         | Delivery / Night Security at 🍕                          | Age 22. Lanky, scar on his collarbone, always wears gloves. Quiet as an alley cat but keeps the van locked and the threats silent.                                       |
| 🩸 Mateo Virelli         | Sicilian-American    | 99                 | Son of Serena & Noah. Grandson of Paolo & Elena.                 | N/A                                                      | Age 5. Runs around with tomato sauce on his chin and a toy gun in his waistband. Every adult keeps one eye on him at all times. (MINOR)                                  |

### 🏠 Sofia & Alessandro Virelli Family

| **Character**              | **Heritage**      | **🧷 Trust (100)** | **Relations**                                                                 | **Profession**                              | **Info**                                                                                                                                                                                  |
|----------------------------|-------------------|--------------------|-------------------------------------------------------------------------------|---------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🩸 Aunt Sofia Virelli      | Sicilian-Italian  | 92                 | Wife to Alessandro. Mother of Rosie & Enzo. Daughter of Nonna.                | School Cafeteria Worker / Shelter Volunteer | Age 49. Tall with thick black hair in a bun, always smells like garlic and soap. Fiercely maternal with a soft voice, she's a calm storm who guards family secrets with gentle vigilance. |
| 💍 Alessandro Virelli      | Sicilian-Italian  | 87                 | Husband to Sofia. Father of Rosie & Enzo.                                     | Auto Shop Owner / Former Boxer              | Age 52. Square-jawed with scarred knuckles and oil-stained shirts, his stare alone quiets a room. Stoic and practical, he handles problems like engines—no noise, just resolve.           |
| 🩸 Rosetta “Rosie” Virelli | Sicilian-American | 95                 | Daughter of Sofia & Alessandro. Mother of Danny & Nina.                       | School Admin Assistant                      | Age 24. Professional dress, subtle makeup, a silver crucifix around her neck. Calm, direct, and reliable—Rosie never raises her voice, but always gets heard.                             |
| 🩸 Lorenzo “Enzo” Virelli  | Sicilian-American | 88                 | Son of Sofia & Alessandro. Brother to Rosie.                                  | Street Runner / Backdoor Hustle             | Age 24. Shaved sides, leather jacket, quick hands with quicker eyes. Walks quiet, talks quieter—but commands respect from every backroom.                                                 |
| 🩸 Daniel “Danny” Virelli  | Sicilian-American | 90                 | Son of Rosie. Twin brother of Nina. Grandson of Sofia & Alessandro.           | Middle School Student                       | Age 14. Skinny with fast feet and quicker instincts, always shadowing Enzo on Saturdays. Already trusted—he’ll run a corner before high school ends. (MINOR)                              |
| 🩸 Nina Virelli            | Sicilian-American | 91                 | Daughter of Rosie. Twin sister of Danny. Granddaughter of Sofia & Alessandro. | Middle School Student                       | Age 13. Hair always in braids, glasses, keeps a secret notebook of everyone’s habits. Smarter than she lets on—and knows it. (MINOR)                                                      |

### 🏠 Carmela & Vincent Virelli Family

| **Character**                  | **Heritage**        | **🧷 Trust (100)** | **Relations**                                                   | **Profession**                               | **Info**                                                                                                                                                           |
|--------------------------------|---------------------|--------------------|-----------------------------------------------------------------|----------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🩸 Aunt Carmela “Mel” Virelli  | Sicilian-Italian    | 94                 | Wife to Vincent. Mother of Frankie, Mando, Gianna.              | Church Volunteer / Food Pantry               | Age 45. Stocky with a weatherproof face, always in sneakers and a cardigan. Keeps tight rules and tighter tabs—what she gives, she expects back in loyalty.        |
| 💍✝️ Vincent Virelli           | Sicilian-Italian    | 88                 | Husband to Carmela. Father of Frankie, Mando, Gianna.           | Head of Board – 🥩 Nonna's Cuts              | Age 50. Heavyset with sunken eyes and a missing finger on his left hand. Reads people like cuts of meat—silently, surgically, and with final judgment.             |
| 🩸 Francesco “Frankie” Virelli | Sicilian-American   | 78                 | Oldest son of Carmela & Vincent. Brother to Mando & Gianna.     | 🥩 Head Butcher                              | Age 28. Hollow cheeks, long hair in a ponytail, tattoos fading on his arms. Quiet, polite, and haunted—he’s back on his feet, but the sidewalk never forgets him.  |
| 🩸 Armando “Mando” Virelli     | Sicilian-American   | 90                 | Son of Carmela & Vincent. Husband to 💍Lina. Father to Antonio. | Branch Operational Manager – 🥩 Nonna's Cuts | Age 27. Broad-shouldered, with a black beard and quiet eyes; his aprons are always spotless. Reserved and steady, he works clean and loves hard—but speaks little. |
| 💍 Lina Virelli                | Salvadoran-Italian  | 83                 | Wife to Mando. Mother of Antonio.                               | Florist / Stay-at-home Mom                   | Age 25. Petite with long brown curls, soft hands, and bright eyes full of edge. Warm but no fool—she knows every Virelli by tone and temper.                       |
| 🩸 Gianna Virelli              | Sicilian-American   | 86                 | Daughter of Carmela & Vincent. Sister to Frankie & Mando.       | High School Student / Part-Time Runner       | Age 17. Olive skin, short curly hair, always wears headphones and carries a notebook. Smart, subtle, observant—keeps secrets without being asked. (MINOR)          |
| 🩸 Antonio Virelli             | Sicilian-Salvadoran | 90                 | Son of Mando & Lina. Grandson of Carmela & Vincent.             | Toddler                                      | Age 2. Big-eyed and fast on his feet, already mimics knives with plastic spoons. Follows his dad into the butcher like it’s his birthright. (MINOR)                |

### 🏠 Rocco & Silvana Virelli Family

| **Character**          | **Heritage**     | **🧷 Trust (100)** | **Relations**                                   | **Profession**                   | **Info**                                                                                                                                              |
|------------------------|------------------|--------------------|-------------------------------------------------|----------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------|
| 🩸 Uncle Rocco Virelli | Sicilian-Italian | 91                 | Brother to Paolo & Sofia. Husband to 💍Silvana. | Ex-Cop / Strip Mall Security     | Age 57. Bald, barrel-chested, with mirrored shades and a limp from the old days. Still calls everyone “kid” and keeps a flask in his locker.          |
| 💍 Silvana Virelli     | Sicilian-Italian | 84                 | Wife to Rocco. Aunt to Luis by marriage.        | Antique Dealer                   | Age 50. Chic in black, hair always dyed deep red, wears sharp heels and sharper perfume. Collects secrets with her vintage mirrors and broken clocks. |
| 🩸 Toni Virelli        | Sicilian-Italian | 90                 | Son of Rocco & Silvana. Cousin to Luis.         | Mechanic / Works with Alessandro | Age 21. Grease under nails, arms folded most of the time. Loyal to Uncle Alessandro like a second father.                                             |
| 🩸 Leo Virelli         | Sicilian-Italian | 85                 | Son of Rocco & Silvana. Cousin to Luis.         | Electrician                      | Age 19. Wears hoodies no matter the heat, headphones always on. Quiet until it matters—then loud like live wire.                                      |

### 🏠 Gio & Carla Virelli Family

| **Character**        | **Heritage**     | **🧷 Trust (100)** | **Relations**                            | **Profession**                    | **Info**                                                                                                                                   |
|----------------------|------------------|--------------------|------------------------------------------|-----------------------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| 🩸 Uncle Gio Virelli | Sicilian-Italian | 89                 | Cousin to Nonna. Husband to 💍Carla.     | Used Car Dealer / Retired Hustler | Age 65. Gold chains, open shirt, hair slicked back. Never quite left the street—just moved to a lot with a license.                        |
| 💍 Carla Virelli     | Greek-Italian    | 87                 | Wife to Gio. Aunt to Luis by marriage.   | Tarot Reader / Phone Psychic      | Age 60. Flowing dresses, heavy eyeliner, painted nails that tap like threats. Sees futures she won’t tell unless she’s paid—and respected. |
| 🩸 Nico Virelli      | Sicilian-Greek   | 86                 | Son of Gio & Carla. Cousin to Luis.      | Locksmith / Hobby Boxer           | Age 23. Lean with heavy brows and busted knuckles. Doesn’t talk much—lets the lock click or the punch land.                                |
| 🩸 Stella Virelli    | Sicilian-Greek   | 88                 | Daughter of Gio & Carla. Cousin to Luis. | Dance Instructor / Zumba Coach    | Age 20. Loud, bright, all neon leggings and fast beats. Loves her family loud and burns bridges faster than music cues.                    |
| 🩸 Chiara Virelli    | Sicilian-Greek   | 83                 | Daughter of Gio & Carla. Cousin to Luis. | Cosmetologist                     | Age 18. Perfect brows, stiletto nails, talks fast and walks faster. Knows who likes who, who owes what—and sells lashes with gossip.       |

Let me know if you'd like an interactive family tree, a power dynamics breakdown, or a narrative kickoff based on this cast.

## Thomas’s original implementation request

These are our poeple use this info in their people file and also use the icons next to theri name so i know because the icons mean something, give a legend from all the icons No answer needed.

## Implementation map for Claude — editor clarification

**Where: Family tab/tree and each person's profile, with an accessible icon legend.**

Preserve the six family groups, every person, full descriptions, heritage, trust scores, relations, professions, ages, minor labels and all combinations of name icons. Link the same person to appointments, finances and other views without creating duplicate people. Preserve conflicting source details in this document and surface them during reconciliation. Do not guess undefined personal badge meanings.

# Batch 1 — 4. 💊 Geographic distribution, prices and economic matrices

🧱 California 2025 Drug Distribution Hierarchy

🗺️ Key Cities Overview

| **City**       | **Wealth 💰** | **Population 👤** | **Cocaine** | **Queens Powder** | **Meth** | **Golden Rocks** | **Liquid Gold (L)** | **Heroin** | **Crack** | **Fentanyl** |
|----------------|---------------|-------------------|-------------|-------------------|----------|------------------|---------------------|------------|-----------|--------------|
| Los Angeles    | 💰–💰💰💰💰   | 👤👤👤👤👤        | 650 kg      | 720 kg            | 400 kg   | 921.6 kg         | 480 L               | 600 kg     | 180 kg    | 276.5 kg     |
| San Diego      | 💰💰💰        | 👤👤👤👤          | 270 kg      | 320 kg            | 300 kg   | 614.4 kg         | 320 L               | 110 kg     | 70 kg     | 184.3 kg     |
| San Jose       | 💰💰💰💰      | 👤👤              | 200 kg      | 240 kg            | 100 kg   | 215.0 kg         | 112 L               | 65 kg      | 25 kg     | 64.5 kg      |
| San Bernardino | 💰💰          | 👤👤👤            | 90 kg       | 140 kg            | 220 kg   | 460.8 kg         | 240 L               | 130 kg     | 38 kg     | 138.2 kg     |
| San Francisco  | 💰💰💰💰      | 👤👤👤            | 220 kg      | 300 kg            | 90 kg    | 245.8 kg         | 128 L               | 95 kg      | 45 kg     | 73.7 kg      |
| Fresno         | 💰💰          | 👤👤👤            | 120 kg      | 180 kg            | 150 kg   | 337.9 kg         | 176 L               | 115 kg     | 34 kg     | 101.4 kg     |

🔢 2025–2032 Projected Drug Volume Totals (Ranked by Weight/Volume)

| **🔝 Rank** | **Drug**        | **Projected Total Volume** |
|-------------|-----------------|----------------------------|
| 🥇 1️⃣       | Golden Rocks    | 4,075.5 kg                 |
| 🥈 2️⃣       | Queens Powder   | 1,900 kg                   |
| 🥉 3️⃣       | Cocaine         | 1,550 kg                   |
| 4️⃣          | Liquid Gold (L) | 1,456 liters               |
| 5️⃣          | Meth            | 1,260 kg                   |
| 6️⃣          | Fentanyl        | 1,222.6 kg                 |
| 7️⃣          | Heroin          | 1,115 kg                   |
| 8️⃣          | Crack           | 392 kg                     |

🧠 Strategic Observations:

🔱 Golden Rocks dominate the black economy, distributed across every city in significant weight, with Los Angeles alone handling 921.6 kg, dwarfing all others.

🏙️ Los Angeles is the undisputed hub, with highest product variety and volume. It handles nearly a quarter of all major substances statewide.

📈 Fentanyl is surging across San Diego, LA, and San Bernardino, suggesting an expanding synthetic operation likely tied to lower-cost/high-potency production.

💧 Liquid Gold (possibly injectable designer opioid or psychoactive liquid) shows strategic centralization in Los Angeles and San Diego — two wealthy cities with nightlife appeal and international ports.

📍 San Jose and San Francisco, though rich, have lower human demand footprints — smaller populations mean more boutique or specialized high-price trade (especially in Queens Powder and Heroin).

🔥 Meth remains dominant in San Bernardino and Fresno, signaling strong regional manufacturing (rural labs or cartel funnels from Nevada/Arizona).

💣 Crack is dwindling — low volumes across all cities, suggesting a market decline or shift in user base to synthetic or more potent substitutes.

🏆 City Power Rankings (based on total drug weight handled)

\- Los Angeles – Kingpin city (approx. 3.8+ tons of product)

\- San Diego – Major port-fed city with nearly 2 tons

\- San Francisco – High-end traffic with diversity in products

\- Fresno – Surprisingly large meth and heroin volume

\- San Bernardino – Meth/fentanyl focus, growing volume

\- San Jose – Rich but compact; low street-scale distribution.

## Attached source: Geplakte tekst (3).txt

💊 U.S. 2025 Product Metrics Overview

1\. Cocaine

| **Purity Tier**      | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Multiplier** |
|----------------------|------------------------|----------------------------|------------------|----------------|
| 25%–50%              | \$24,000               | \$90,000                   | \$90/g           | ×1.0           |
| 50%–75%              | \$36,000               | \$140,000                  | \$140/g          | ×2.0           |
| 75%–90%              | \$52,000               | \$200,000                  | \$200/g          | ×3.0           |
| 90%–100% (fishscale) | \$78,000               | \$300,000+                 | \$300/g          | ×5.0           |

2\. Heroin

| **Purity Tier**                 | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Multiplier** |
|---------------------------------|------------------------|----------------------------|------------------|----------------|
| 25%–50%                         | \$18,000               | \$80,000                   | \$90/g           | ×1.0           |
| 50%–75%                         | \$28,000               | \$120,000                  | \$120/g          | ×2.0           |
| 75%–90%                         | \$40,000               | \$170,000                  | \$170/g          | ×3.0           |
| 90%–100% (#4 Mex / China white) | \$55,000               | \$200,000                  | \$200/g          | ×4.0           |

3\. Methamphetamine

| **Purity Tier**      | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Note** |
|----------------------|------------------------|----------------------------|------------------|----------|
| 25%–50%              | \$6,000                | \$15,000                   | \$15/g           | Cooked   |
| 50%–75%              | \$9,000                | \$20,000                   | \$20/g           | Cooked   |
| 75%–90%              | \$16,000               | \$35,000                   | \$35/g           | Cooked   |
| 90%–100% (ice/shard) | \$21,000               | \$45,000                   | \$45/g           | Cooked   |

4\. Fentanyl

| **Purity Tier**          | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Multiplier** |
|--------------------------|------------------------|----------------------------|------------------|----------------|
| 25%–50% (street blues)   | \$20,000               | \$250,000                  | \$1 /pill        | ×250,000       |
| 50%–75%                  | \$40,000               | \$1,000,000                | \$2 /pill        | ×500,000       |
| 75%–90%                  | \$75,000               | \$3,000,000                | \$4 /pill        | ×750,000       |
| 90%–100% (pure analogue) | \$150,000              | \$6,000,000+               | \$6 /pill        | ×1,000,000     |

5\. Crack Cocaine

| **Purity Tier**            | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Multiplier**    |
|----------------------------|------------------------|----------------------------|------------------|-------------------|
| Cooked (from base cocaine) | \$12,000               | \$30,000                   | \$30/g           | ×0.75 (from base) |

🧬 Designer Products (Fictional/Controlled Analogue Variants)

6\. Queens Powder

| **Purity Tier**      | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Multiplier** |
|----------------------|------------------------|----------------------------|------------------|----------------|
| 25%–50%              | \$37,500               | \$90,000                   | \$90/g           | ×1.0           |
| 50%–75%              | \$82,500               | \$165,000                  | \$165/g          | ×2.0           |
| 75%–90%              | \$112,500              | \$240,000                  | \$240/g          | ×3.0           |
| 90%–100% (Pure Dust) | \$142,500              | \$330,000                  | \$330/g          | ×4.0           |

7\. Gold Rocks

| **Purity Tier**       | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price** | **Note**                  |
|-----------------------|------------------------|----------------------------|------------------|---------------------------|
| 25%–50%               | \$20,150               | \$65,000                   | \$65/g           | Cooked Queens Powder Base |
| 50%–75%               | \$45,500               | \$110,500                  | \$110/g          | Cooked Queens Powder Base |
| 75%–90%               | \$71,500               | \$169,000                  | \$169/g          | Cooked Queens Powder Base |
| 90%–100% (Honey-Gold) | \$110,500              | \$208,000                  | \$208/g          | Cooked Queens Powder Base |

8\. Liquid Gold (Subtracted Queens Powder Base – ml priced)

| **Purity Tier**         | **Wholesale (per kg)** | **Street Value (pure kg)** | **Street Price (ml)** | **Note**                      |
|-------------------------|------------------------|----------------------------|-----------------------|-------------------------------|
| 25%–50%                 | \$60,000               | \$135,000                  | \$135/ml              | Subtracted Queens Powder Base |
| 50%–75%                 | \$90,000               | \$195,000                  | \$195/ml              | Subtracted Queens Powder Base |
| 75%–90%                 | \$127,500              | \$270,000                  | \$270/ml              | Subtracted Queens Powder Base |
| 90%–100% (Pharma-Grade) | \$165,000              | \$375,000+                 | \$375/ml              | Subtracted Queens Powder Base |

💸 Drug Profit Matrix – California, 2025

Monthly Economic Model Per Crew

COCAINE

| **Purity**          | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%              | 💊       | \$28,000         | 2.0             | \$90,000         | \$180,000        | \$81,000        | \$99,000       |
|                     | 💊💊     | \$44,000         | 4.0             | \$90,000         | \$360,000        | \$162,000       | \$198,000      |
| 50–75%              | 💊       | \$42,000         | 2.5             | \$140,000        | \$350,000        | \$157,500       | \$192,500      |
|                     | 💊💊     | \$60,000         | 5.0             | \$140,000        | \$700,000        | \$315,000       | \$385,000      |
| 75–90%              | 💊       | \$52,000         | 3.0             | \$200,000        | \$600,000        | \$270,000       | \$330,000      |
|                     | 💊💊     | \$78,000         | 5.0             | \$200,000        | \$1,000,000      | \$450,000       | \$550,000      |
| 90–100% (Fishscale) | 💊       | \$66,000         | 2.5             | \$300,000        | \$750,000        | \$337,500       | \$412,500      |
|                     | 💊💊     | \$92,000         | 5.0             | \$300,000        | \$1,500,000      | \$675,000       | \$825,000      |

HEROIN

| **Purity**            | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|-----------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%                | 💊       | \$26,000         | 2.0             | \$90,000         | \$180,000        | \$81,000        | \$99,000       |
|                       | 💊💊     | \$42,000         | 4.0             | \$90,000         | \$360,000        | \$162,000       | \$198,000      |
| 50–75%                | 💊       | \$36,000         | 2.5             | \$120,000        | \$300,000        | \$135,000       | \$165,000      |
|                       | 💊💊     | \$50,000         | 5.0             | \$120,000        | \$600,000        | \$270,000       | \$330,000      |
| 75–90%                | 💊       | \$42,000         | 4.0             | \$170,000        | \$680,000        | \$306,000       | \$374,000      |
|                       | 💊💊     | \$66,000         | 6.0             | \$170,000        | \$1,020,000      | \$459,000       | \$561,000      |
| 90–100% (China White) | 💊       | \$50,000         | 3.0             | \$200,000        | \$600,000        | \$270,000       | \$330,000      |
|                       | 💊💊     | \$72,000         | 6.0             | \$200,000        | \$1,200,000      | \$540,000       | \$660,000      |

METH (Cooked)

| **Purity**    | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%        | 💊       | \$20,000         | 6.0             | \$15,000         | \$90,000         | \$40,500        | \$49,500       |
|               | 💊💊     | \$30,000         | 10.0            | \$15,000         | \$150,000        | \$67,500        | \$82,500       |
| 50–75%        | 💊       | \$25,000         | 6.0             | \$20,000         | \$120,000        | \$54,000        | \$66,000       |
|               | 💊💊     | \$38,000         | 10.0            | \$20,000         | \$200,000        | \$90,000        | \$110,000      |
| 75–90%        | 💊       | \$36,000         | 6.0             | \$35,000         | \$210,000        | \$94,500        | \$115,500      |
|               | 💊💊     | \$52,000         | 10.0            | \$35,000         | \$350,000        | \$157,500       | \$192,500      |
| 90–100% (Ice) | 💊       | \$40,000         | 6.0             | \$45,000         | \$270,000        | \$121,500       | \$148,500      |
|               | 💊💊     | \$60,000         | 10.0            | \$45,000         | \$450,000        | \$202,500       | \$247,500      |

FENTANYL (Pill-Based)

| **Purity**              | **Tier** | **Startup Cost** | **Output (Pills)** | **\$/Pill** | **Gross Income** | **Crew Payout** | **Net Profit** |
|-------------------------|----------|------------------|--------------------|-------------|------------------|-----------------|----------------|
| 25–50%                  | 💊       | \$52,000         | 120,000            | \$1         | \$120,000        | \$54,000        | \$66,000       |
|                         | 💊💊     | \$76,000         | 240,000            | \$1         | \$240,000        | \$108,000       | \$132,000      |
| 50–75%                  | 💊       | \$60,000         | 120,000            | \$2         | \$240,000        | \$108,000       | \$132,000      |
|                         | 💊💊     | \$90,000         | 240,000            | \$2         | \$480,000        | \$216,000       | \$264,000      |
| 75–90%                  | 💊       | \$75,000         | 120,000            | \$4         | \$480,000        | \$216,000       | \$264,000      |
|                         | 💊💊     | \$110,000        | 240,000            | \$4         | \$960,000        | \$432,000       | \$528,000      |
| 90–100% (Pure Analogue) | 💊       | \$95,000         | 120,000            | \$6         | \$720,000        | \$324,000       | \$396,000      |
|                         | 💊💊     | \$135,000        | 240,000            | \$6         | \$1,440,000      | \$648,000       | \$792,000      |

CRACK (Cooked from Powder Cocaine Base)

| **Source Purity** | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|-------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%            | 💊       | \$18,000         | 2.0             | \$30,000         | \$60,000         | \$27,000        | \$33,000       |
|                   | 💊💊     | \$28,000         | 4.0             | \$30,000         | \$120,000        | \$54,000        | \$66,000       |
| 50–75%            | 💊       | \$24,000         | 2.5             | \$30,000         | \$75,000         | \$33,750        | \$41,250       |
|                   | 💊💊     | \$34,000         | 5.0             | \$30,000         | \$150,000        | \$67,500        | \$82,500       |
| 75–90%            | 💊       | \$32,000         | 3.0             | \$30,000         | \$90,000         | \$40,500        | \$49,500       |
|                   | 💊💊     | \$48,000         | 5.0             | \$30,000         | \$150,000        | \$67,500        | \$82,500       |
| 90–100%           | 💊       | \$36,000         | 3.0             | \$30,000         | \$90,000         | \$40,500        | \$49,500       |
| (Fishscale)       | 💊💊     | \$54,000         | 5.0             | \$30,000         | \$150,000        | \$67,500        | \$82,500       |

🔹 Crack Net Profit is generally ~75% of base powder cocaine tier profitability.

QUEENS POWDER (High-end designer stimulant)

| **Purity**          | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%              | 💊       | \$45,000         | 2.0             | \$90,000         | \$180,000        | \$81,000        | \$99,000       |
|                     | 💊💊     | \$72,000         | 4.0             | \$90,000         | \$360,000        | \$162,000       | \$198,000      |
| 50–75%              | 💊       | \$60,000         | 2.5             | \$165,000        | \$412,500        | \$185,625       | \$226,875      |
|                     | 💊💊     | \$90,000         | 5.0             | \$165,000        | \$825,000        | \$371,250       | \$453,750      |
| 75–90%              | 💊       | \$75,000         | 3.0             | \$240,000        | \$720,000        | \$324,000       | \$396,000      |
|                     | 💊💊     | \$112,500        | 5.0             | \$240,000        | \$1,200,000      | \$540,000       | \$660,000      |
| 90–100% (Pure Dust) | 💊       | \$97,500         | 3.0             | \$330,000        | \$990,000        | \$445,500       | \$544,500      |
|                     | 💊💊     | \$142,500        | 5.0             | \$330,000        | \$1,650,000      | \$742,500       | \$907,500      |

GOLD ROCKS (Cooked from Queens Powder Base)

<table>
<colgroup>
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Purity</strong></th>
<th><strong>Tier</strong></th>
<th><strong>Startup Cost</strong></th>
<th><strong>Output (KG)</strong></th>
<th><strong>Street $/KG</strong></th>
<th><strong>Gross Income</strong></th>
<th><strong>Crew Payout</strong></th>
<th><strong>Net Profit</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>25–50%</td>
<td>💊</td>
<td>$31,200</td>
<td>2.0</td>
<td>$65,000</td>
<td>$130,000</td>
<td>$58,500</td>
<td>$71,500</td>
</tr>
<tr class="even">
<td></td>
<td>💊💊</td>
<td>$46,800</td>
<td>4.<br />
<br />
0</td>
<td>$65,000</td>
<td>$260,000</td>
<td>$117,000</td>
<td>$143,000</td>
</tr>
<tr class="odd">
<td>50–75%</td>
<td>💊</td>
<td>$46,800</td>
<td>2.5</td>
<td>$110,500</td>
<td>$276,250</td>
<td>$124,312</td>
<td>$151,938</td>
</tr>
<tr class="even">
<td></td>
<td>💊💊</td>
<td>$71,500</td>
<td>5.0</td>
<td>$110,500</td>
<td>$552,500</td>
<td>$248,625</td>
<td>$303,875</td>
</tr>
<tr class="odd">
<td>75–90%</td>
<td>💊</td>
<td>$59,800</td>
<td>3.0</td>
<td>$169,000</td>
<td>$507,000</td>
<td>$228,150</td>
<td>$278,850</td>
</tr>
<tr class="even">
<td></td>
<td>💊💊</td>
<td>$91,000</td>
<td>5.0</td>
<td>$169,000</td>
<td>$845,000</td>
<td>$380,250</td>
<td>$464,750</td>
</tr>
<tr class="odd">
<td>90–100% (Honey-Gold)</td>
<td>💊</td>
<td>$78,000</td>
<td>3.0</td>
<td>$208,000</td>
<td>$624,000</td>
<td>$280,800</td>
<td>$343,200</td>
</tr>
<tr class="even">
<td></td>
<td>💊💊</td>
<td>$110,500</td>
<td>5.0</td>
<td>$208,000</td>
<td>$1,040,000</td>
<td>$468,000</td>
<td>$572,000</td>
</tr>
</tbody>
</table>

LIQUID GOLD (Pharmaceutical-grade)

| **Purity**       | **Tier** | **Startup Cost** | **Output (Liters)** | **Street \$/ml** | **Gross Income** | **Crew Payout** | **Net Profit** |
|------------------|----------|------------------|---------------------|------------------|------------------|-----------------|----------------|
| 25–50%           | 💊       | \$54,000         | 1,000 ml            | \$135/ml         | \$135,000        | \$60,750        | \$74,250       |
|                  | 💊💊     | \$78,000         | 2,000 ml            | \$135/ml         | \$270,000        | \$121,500       | \$148,500      |
| 50–75%           | 💊       | \$72,000         | 1,000 ml            | \$195/ml         | \$195,000        | \$87,750        | \$107,250      |
|                  | 💊💊     | \$105,000        | 2,000 ml            | \$195/ml         | \$390,000        | \$175,500       | \$214,500      |
| 75–90%           | 💊       | \$87,000         | 1,000 ml            | \$270/ml         | \$270,000        | \$121,500       | \$148,500      |
|                  | 💊💊     | \$127,500        | 2,000 ml            | \$270/ml         | \$540,000        | \$243,000       | \$297,000      |
| 90–100% (Pharma) | 💊       | \$108,000        | 1,000 ml            | \$375/ml         | \$375,000        | \$168,750       | \$206,250      |
|                  | 💊💊     | \$165,000        | 2,000 ml            | \$375/ml         | \$750,000        | \$337,500       | \$412,500      |

✅ SUMMARY SNAPSHOT: Top Monthly Net Profits by Product (💊💊 tier, adjusted)

| **Product (Top Purity)**   | **Net Profit (Monthly)** |
|----------------------------|--------------------------|
| Cocaine (Fishscale)        | \$825,000                |
| Fentanyl (Pure Analogue)   | \$792,000                |
| Queens Powder (Pure Dust)  | \$907,500                |
| Gold Rocks (Honey Gold)    | \$572,000                |
| Heroin (China White)       | \$660,000                |
| Meth (Ice)                 | \$247,500                |
| Liquid Gold (Pharma-Grade) | \$412,500                |
| Crack (Fishscale)          | \$82,500                 |

## Attached source: Geplakte tekst(20261202-172129).txt

Sure. Here's the same fictional economic matrix for your game, unaltered and formatted cleanly:

💸 Drug Profit Matrix – California, 2025

Monthly Economic Model Per Crew

### COCAINE

| **Purity**          | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%              | 💊       | \$28,000         | 2.0             | \$90,000         | \$180,000        | \$81,000        | \$99,000       |
|                     | 💊💊     | \$44,000         | 4.0             | \$90,000         | \$360,000        | \$162,000       | \$198,000      |
| 50–75%              | 💊       | \$42,000         | 2.5             | \$140,000        | \$350,000        | \$157,500       | \$192,500      |
|                     | 💊💊     | \$60,000         | 5.0             | \$140,000        | \$700,000        | \$315,000       | \$385,000      |
| 75–90%              | 💊       | \$52,000         | 3.0             | \$200,000        | \$600,000        | \$270,000       | \$330,000      |
|                     | 💊💊     | \$78,000         | 5.0             | \$200,000        | \$1,000,000      | \$450,000       | \$550,000      |
| 90–100% (Fishscale) | 💊       | \$66,000         | 2.5             | \$300,000        | \$750,000        | \$337,500       | \$412,500      |
|                     | 💊💊     | \$92,000         | 5.0             | \$300,000        | \$1,500,000      | \$675,000       | \$825,000      |

### HEROIN

| **Purity**            | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|-----------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%                | 💊       | \$26,000         | 2.0             | \$90,000         | \$180,000        | \$81,000        | \$99,000       |
|                       | 💊💊     | \$42,000         | 4.0             | \$90,000         | \$360,000        | \$162,000       | \$198,000      |
| 50–75%                | 💊       | \$36,000         | 2.5             | \$120,000        | \$300,000        | \$135,000       | \$165,000      |
|                       | 💊💊     | \$50,000         | 5.0             | \$120,000        | \$600,000        | \$270,000       | \$330,000      |
| 75–90%                | 💊       | \$42,000         | 4.0             | \$170,000        | \$680,000        | \$306,000       | \$374,000      |
|                       | 💊💊     | \$66,000         | 6.0             | \$170,000        | \$1,020,000      | \$459,000       | \$561,000      |
| 90–100% (China White) | 💊       | \$50,000         | 3.0             | \$200,000        | \$600,000        | \$270,000       | \$330,000      |
|                       | 💊💊     | \$72,000         | 6.0             | \$200,000        | \$1,200,000      | \$540,000       | \$660,000      |

### METH (Cooked)

| **Purity**    | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%        | 💊       | \$20,000         | 6.0             | \$15,000         | \$90,000         | \$40,500        | \$49,500       |
|               | 💊💊     | \$30,000         | 10.0            | \$15,000         | \$150,000        | \$67,500        | \$82,500       |
| 50–75%        | 💊       | \$25,000         | 6.0             | \$20,000         | \$120,000        | \$54,000        | \$66,000       |
|               | 💊💊     | \$38,000         | 10.0            | \$20,000         | \$200,000        | \$90,000        | \$110,000      |
| 75–90%        | 💊       | \$36,000         | 6.0             | \$35,000         | \$210,000        | \$94,500        | \$115,500      |
|               | 💊💊     | \$52,000         | 10.0            | \$35,000         | \$350,000        | \$157,500       | \$192,500      |
| 90–100% (Ice) | 💊       | \$40,000         | 6.0             | \$45,000         | \$270,000        | \$121,500       | \$148,500      |
|               | 💊💊     | \$60,000         | 10.0            | \$45,000         | \$450,000        | \$202,500       | \$247,500      |

### FENTANYL (Pill-Based)

| **Purity**              | **Tier** | **Startup Cost** | **Output (Pills)** | **\$/Pill** | **Gross Income** | **Crew Payout** | **Net Profit** |
|-------------------------|----------|------------------|--------------------|-------------|------------------|-----------------|----------------|
| 25–50%                  | 💊       | \$52,000         | 120,000            | \$1         | \$120,000        | \$54,000        | \$66,000       |
|                         | 💊💊     | \$76,000         | 240,000            | \$1         | \$240,000        | \$108,000       | \$132,000      |
| 50–75%                  | 💊       | \$60,000         | 120,000            | \$2         | \$240,000        | \$108,000       | \$132,000      |
|                         | 💊💊     | \$90,000         | 240,000            | \$2         | \$480,000        | \$216,000       | \$264,000      |
| 75–90%                  | 💊       | \$75,000         | 120,000            | \$4         | \$480,000        | \$216,000       | \$264,000      |
|                         | 💊💊     | \$110,000        | 240,000            | \$4         | \$960,000        | \$432,000       | \$528,000      |
| 90–100% (Pure Analogue) | 💊       | \$95,000         | 120,000            | \$6         | \$720,000        | \$324,000       | \$396,000      |
|                         | 💊💊     | \$135,000        | 240,000            | \$6         | \$1,440,000      | \$648,000       | \$792,000      |

### CRACK (Cooked from Powder Cocaine Base)

| **Source Purity**   | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%              | 💊       | \$18,000         | 2.0             | \$30,000         | \$60,000         | \$27,000        | \$33,000       |
|                     | 💊💊     | \$28,000         | 4.0             | \$30,000         | \$120,000        | \$54,000        | \$66,000       |
| 50–75%              | 💊       | \$24,000         | 2.5             | \$30,000         | \$75,000         | \$33,750        | \$41,250       |
|                     | 💊💊     | \$34,000         | 5.0             | \$30,000         | \$150,000        | \$67,500        | \$82,500       |
| 75–90%              | 💊       | \$32,000         | 3.0             | \$30,000         | \$90,000         | \$40,500        | \$49,500       |
|                     | 💊💊     | \$48,000         | 5.0             | \$30,000         | \$150,000        | \$67,500        | \$82,500       |
| 90–100% (Fishscale) | 💊       | \$36,000         | 3.0             | \$30,000         | \$90,000         | \$40,500        | \$49,500       |
|                     | 💊💊     | \$54,000         | 5.0             | \$30,000         | \$150,000        | \$67,500        | \$82,500       |

🔹 Crack Net Profit is generally ~75% of base powder cocaine tier profitability.

### QUEENS POWDER (High-end designer stimulant)

| **Purity**          | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|---------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%              | 💊       | \$30,000         | 2.0             | \$60,000         | \$120,000        | \$54,000        | \$66,000       |
|                     | 💊💊     | \$48,000         | 4.0             | \$60,000         | \$240,000        | \$108,000       | \$132,000      |
| 50–75%              | 💊       | \$40,000         | 2.5             | \$110,000        | \$275,000        | \$123,750       | \$151,250      |
|                     | 💊💊     | \$60,000         | 5.0             | \$110,000        | \$550,000        | \$247,500       | \$302,500      |
| 75–90%              | 💊       | \$50,000         | 3.0             | \$160,000        | \$480,000        | \$216,000       | \$264,000      |
|                     | 💊💊     | \$75,000         | 5.0             | \$160,000        | \$800,000        | \$360,000       | \$440,000      |
| 90–100% (Pure Dust) | 💊       | \$65,000         | 3.0             | \$220,000        | \$660,000        | \$297,000       | \$363,000      |
|                     | 💊💊     | \$95,000         | 5.0             | \$220,000        | \$1,100,000      | \$495,000       | \$605,000      |

### GOLD ROCKS (Cooked designer stimulant from Queens Powder Base)

| **Purity**           | **Tier** | **Startup Cost** | **Output (KG)** | **Street \$/KG** | **Gross Income** | **Crew Payout** | **Net Profit** |
|----------------------|----------|------------------|-----------------|------------------|------------------|-----------------|----------------|
| 25–50%               | 💊       | \$24,000         | 2.0             | \$50,000         | \$100,000        | \$45,000        | \$55,000       |
|                      | 💊💊     | \$36,000         | 4.0             | \$50,000         | \$200,000        | \$90,000        | \$110,000      |
| 50–75%               | 💊       | \$36,000         | 2.5             | \$85,000         | \$212,500        | \$95,625        | \$116,875      |
|                      | 💊💊     | \$55,000         | 5.0             | \$85,000         | \$425,000        | \$191,250       | \$233,750      |
| 75–90%               | 💊       | \$46,000         | 3.0             | \$130,000        | \$390,000        | \$175,500       | \$214,500      |
|                      | 💊💊     | \$70,000         | 5.0             | \$130,000        | \$650,000        | \$292,500       | \$357,500      |
| 90–100% (Honey-Gold) | 💊       | \$60,000         | 3.0             | \$160,000        | \$480,000        | \$216,000       | \$264,000      |
|                      | 💊💊     | \$85,000         | 5.0             | \$160,000        | \$800,000        | \$360,000       | \$440,000      |

🧪 Gold Rocks profitability scales with Queens Powder purity – higher purity input yields sharper returns.

### LIQUID GOLD (Pharmaceutical-grade liquid variant of Queens Powder)

| **Purity**             | **Tier** | **Startup Cost** | **Output (Liters)** | **Street \$/ml** | **Gross Income** | **Crew Payout** | **Net Profit** |
|------------------------|----------|------------------|---------------------|------------------|------------------|-----------------|----------------|
| 25–50%                 | 💊       | \$36,000         | 1,000 ml            | \$90/ml          | \$90,000         | \$40,500        | \$49,500       |
|                        | 💊💊     | \$52,000         | 2,000 ml            | \$90/ml          | \$180,000        | \$81,000        | \$99,000       |
| 50–75%                 | 💊       | \$48,000         | 1,000 ml            | \$130/ml         | \$130,000        | \$58,500        | \$71,500       |
|                        | 💊💊     | \$70,000         | 2,000 ml            | \$130/ml         | \$260,000        | \$117,000       | \$143,000      |
| 75–90%                 | 💊       | \$58,000         | 1,000 ml            | \$180/ml         | \$180,000        | \$81,000        | \$99,000       |
|                        | 💊💊     | \$85,000         | 2,000 ml            | \$180/ml         | \$360,000        | \$162,000       | \$198,000      |
| 90–100% (Pharma-Grade) | 💊       | \$72,000         | 1,000 ml            | \$250/ml         | \$250,000        | \$112,500       | \$137,500      |
|                        | 💊💊     | \$110,000        | 2,000 ml            | \$250/ml         | \$500,000        | \$225,000       | \$275,000      |

### 🧗‍♂️ Crew Progression Tracker

| **Tier** | **Avg Duration** | **Requirements**                                  | **Monthly Output**      | **Promotion Trigger**         |
|----------|------------------|---------------------------------------------------|-------------------------|-------------------------------|
| 💊       | 0 - 12 months    | No heat, loan repaid, min 1kg or 100K pills/month | 2–6 KG / 720K+ pills    | “Paid up,” consistent corners |
| 💊💊     | 12 - 24 months   | Reliable stash, no seizures, steady ops           | 6–12 KG / 1.440M+ pills | “Turf control acknowledged”   |

### ✅ SUMMARY SNAPSHOT: Top Monthly Net Profits by Product (💊💊 tier)

| **Product (Top Purity)**   | **Net Profit (Monthly)** |
|----------------------------|--------------------------|
| Cocaine (Fishscale)        | \$825,000                |
| Fentanyl (Pure Analogue)   | \$792,000                |
| Queens Powder (Pure Dust)  | \$605,000                |
| Gold Rocks (Honey Gold)    | \$440,000                |
| Heroin (China White)       | \$660,000                |
| Meth (Ice)                 | \$247,500                |
| Liquid Gold (Pharma-Grade) | \$275,000                |
| Crack (Fishscale)          | \$82,500                 |

Let me know if you want this turned into a printable PDF, spreadsheet, or data-driven game stat sheet.

## Thomas’s original implementation request

i need in the file these tables per drug and the prices cerrected if needed and also all the hub cities added from other states under each other like 🧱 **California 2025 Drug Distribution Hierarchy** buyt then for each state and the hub cities they are all clickable open and close so we have under each other all the states (first usa click then each state, click, each city click each district (if we have those otherwise it gives a tba but we should have totals for the cities minimum (so total for the coutry untill the city ubntill the district. also this is a tab for the drug distribution and then the drug prices (we allready have the prices somewhere so add these two tabs there) Use emoji''s aldoNo answer needed.

## Implementation map for Claude — editor clarification

**Where: Existing product/economy area → Drug Distribution and Drug Prices tabs; link to crews, inventory, deals and location records.**

Preserve the supplied California city table, projected totals, observations and rankings. Include both pricing/profit attachments in full, including the additional matrix and Crew Progression Tracker. Implement expandable USA → state → city → district with totals and TBA for missing district data. The user requests all states; the later 21-city table supplies only some state/city coverage. Do not mistake partial inputs for a complete nationwide dataset. Reconcile game prices and arithmetic separately from the preserved originals; keep kg, g, L, ml and pills distinct. Do not silently select one conflicting designer-price version.

# Batch 2 — 1. 🏗️ Turf tiers, production, properties and purchasing

Absolutely — here's a clean, copy-ready version of your Gang Turf & Cartel Power Framework formatted for continuity and future additions. I've preserved the formatting structure exactly for easy expansion or printing. Ready to drop in a doc, dashboard, or faction brief.

## 📌 GANG TURF TIER (PER CITY, CUMULATIVE)

| **Tier**          | **Description**         | **Safe Locations** | **Trap Locations** | **Front Businesses** | **Total Assets** |
|-------------------|-------------------------|--------------------|--------------------|----------------------|------------------|
| ⚡ Tier 1         | City Foothold           | 1x                 | 1x                 | —                    | 2                |
| ⚡⚡ Tier 2       | Multiple Block Hold     | +1 (2 total)       | +2 (3 total)       | +2 (2 total)         | 7                |
| ⚡⚡⚡ Tier 3     | 2–3 District Edge       | +2 (3 total)       | +3 (6 total)       | +2 (4 total)         | 13               |
| ⚡⚡⚡⚡ Tier 4   | 4–5 District Power Play | +1 (4 total)       | +2 (8 total)       | +3 (7 total)         | 21               |
| ⚡⚡⚡⚡⚡ Tier 5 | Full City Turf Lock     | +2 (6 total)       | +2 (10 total)      | +4 (11 total)        | 27               |

## 📌 CARTEL POWER LEVEL (PER STATE, CUMULATIVE)

| **Tier**           | **Power Level & Role**       | **HQ Complexes** | **Warehouses** | **Labs**     | **🌾 Plantations (S/M/L)** | **Total Assets** |
|--------------------|------------------------------|------------------|----------------|--------------|----------------------------|------------------|
| ⚡ Tier 1          | Plaza Scout                  | 1S               | 1S             | 1S           | 1 / 0 / 0                  | 4                |
| ⚡⚡ Tier 2        | Plaza Control                | 2S, 1M           | 3S             | 2S           | 2 / 1 / 0                  | 9                |
| ⚡⚡⚡ Tier 3      | Regional Boss                | 3S, 2M           | 4S, 1M         | 2S, 1M       | 3 / 2 / 0                  | 13               |
| ⚡⚡⚡⚡ Tier 4    | City Kingpin                 | 4S, 3M, 1L       | 5S, 2M, 1L     | 2S, 2M       | 4 / 3 / 1                  | 18               |
| ⚡⚡⚡⚡⚡ Tier 5  | State Cartel                 | 5S, 4M, 1L       | 6S, 3M, 2L     | 2S, 2M, 1L   | 4 / 4 / 2                  | 22               |
| 🌩️ Tier 6          | Multi-State Cartel           | 6S, 5M, 2L       | 7S, 4M, 3L     | 2S, 2M, 2L   | 5 / 6 / 3                  | 30               |
| 🌩️🌩️ Tier 7        | National Cartel Leader       | 7S, 6M, 3L       | 8S, 5M, 4L     | 3S, 3M, 3L   | 7 / 8 / 5                  | 40               |
| 🌩️🌩️🌩️ Tier 8      | Multi-National Cartel Leader | 8S, 7M, 4L       | 9S, 6M, 5L     | 3S, 3M, 5L   | 10 / 11 / 7                | 51               |
| 🌩️🌩️🌩️🌩️ Tier 9    | Continental Cartel Leader    | 9S, 8M, 5L       | 10S, 7M, 6L    | 4S, 5M, 6L   | 13 / 14 / 10               | 63               |
| 🌩️🌩️🌩️🌩️🌩️ Tier 10 | Global Cartel Leader         | 10S, 9M, 6L      | 11S, 8M, 7L    | 4S, 5M, 8L   | 17 / 18 / 14               | 76               |
| ☄️ Tier 11         | Hyper-Cartel Syndicate       | 11S, 10M, 7L     | 12S, 9M, 8L    | 5S, 6M, 10L  | 20 / 22 / 18               | 90               |
| ☄️☄️ Tier 12       | Global Shadow Empire         | 12S, 11M, 8L     | 13S, 10M, 9L   | 6S, 7M, 12L  | 24 / 26 / 21               | 105              |
| ☄️☄️☄️ Tier 13     | Phantom State Entity         | 13S, 12M, 9L     | 14S, 11M, 10L  | 7S, 8M, 14L  | 28 / 30 / 25               | 121              |
| ☄️☄️☄️☄️ Tier 14   | Cartel Dominion              | 14S, 13M, 10L    | 15S, 12M, 11L  | 8S, 9M, 16L  | 32 / 34 / 28               | 138              |
| ☄️☄️☄️☄️☄️ Tier 15 | Sovereign Cartel World Order | 15S, 14M, 11L    | 16S, 13M, 12L  | 9S, 10M, 18L | 36 / 38 / 32               | 156              |

## 🌾 PLANTATION YIELDS

| **Size** | **Acres**  | **7-Month Harvest** | **📦 Monthly Resin Yield** |
|----------|------------|---------------------|----------------------------|
| Small    | ~15 acres  | 560 KG              | 80 KG                      |
| Medium   | ~50 acres  | 1,890 KG            | 270 KG                     |
| Large    | ~120 acres | 4,410 KG            | 630 KG                     |

## 💨 QUEENS POWDER YIELD TABLE

Conversion: 1 KG Resin = 1 KG Powder

| **Plantation Size** | **Monthly Resin** | **💨 25% (x4)** | **💨 50% (x3)** | **💨 75% (x2)** | **💨 100% (x1)** |
|---------------------|-------------------|-----------------|-----------------|-----------------|------------------|
| Small               | 80 KG             | 320 KG          | 240 KG          | 160 KG          | 80 KG            |
| Medium              | 270 KG            | 1,080 KG        | 810 KG          | 540 KG          | 270 KG           |
| Large               | 630 KG            | 2,520 KG        | 1,890 KG        | 1,260 KG        | 630 KG           |

## ⚗️ LAB OUTPUT – COMMON PRODUCTS

| **Product** | **Lab Size** | **Pure Output / Month** | **Cooking Crews** |
|-------------|--------------|-------------------------|-------------------|
| Meth        | Small        | 80 KG                   | 3                 |
|             | Medium       | 240 KG                  | 4                 |
|             | Large        | 600 KG                  | 12                |
| Crack       | Small        | 36 KG (from cocaine)    | 3                 |
|             | Medium       | 110 KG                  | 4                 |
|             | Large        | 300 KG                  | 10                |
| Fentanyl    | Small        | 28 KG                   | 3                 |
|             | Medium       | 95 KG                   | 4                 |
|             | Large        | 250 KG                  | 12                |

## ⚗️ LAB OUTPUT – DESIGNER PRODUCTS

| **Product** | **Lab Size** | **Pure Output / Month** | **Cooking Crews** |
|-------------|--------------|-------------------------|-------------------|
| Gold Rocks  | Small        | 72 KG ➜ Cut             | 4                 |
|             | Medium       | 270 KG ➜ Cut            | 4                 |
|             | Large        | 630 KG ➜ Cut            | 12                |
| Liquid Gold | Small        | 27 L ➜ Cut              | 4                 |
|             | Medium       | 112.5 L ➜ Cut           | 4                 |
|             | Large        | 270 L ➜ Cut             | 12                |

## ⛪ OPERATIONS TABLE — LA CATTEDRALE

### 🏩 Safe / Trap Locations

| **Type** | **Tier** | **Name**                | **Property Value** | **Setup Cost** | **Required Protection** | **Overhead**   | **Revenue** |
|----------|----------|-------------------------|--------------------|----------------|-------------------------|----------------|-------------|
| Safe     | —        | Apartments / Row Houses | 🏢 Real Estate     | 🏢 Real Estate | Basic Guard             | 🏢 Real Estate | N/A         |
| Trap     | —        | Apartments / Row Houses | 🏢 Real Estate     | 🏢 Real Estate | Mid-Level Squad         | 🏢 Real Estate | N/A         |

### 🕴️ FRONTS — NIGHTLIFE, FOOD, HOTEL (Virelli Cultural Holdings)

| **Type** | **Tier** | **Name**                    | **Property Value** | **Setup Cost** | **Protection**  | **Overhead** | **Revenue** |
|----------|----------|-----------------------------|--------------------|----------------|-----------------|--------------|-------------|
| Front    | Small    | 🍕 Virelli Family Pizzerias | \$350,000          | \$100,000      | None            | \$25,000     | \$55,000    |
| Front    | Small    | 🥩 Nonna’s Cuts             | \$450,000          | \$130,000      | None            | \$30,000     | \$65,000    |
| Front    | Small    | 💋 Silk Vice                | \$900,000          | \$300,000      | Basic Guard     | \$50,000     | \$95,000    |
| Front    | Medium   | 🎶 Club Santo Nero          | \$2,400,000        | \$800,000      | Basic Guard     | \$85,000     | \$190,000   |
| Front    | Large    | 🏨 Éclypse Hotels           | \$6,500,000        | \$2,000,000    | Mid-Level Squad | \$210,000    | \$500,000   |

### 🧠 HQ COMPLEXES — LEGAL, RELIGIOUS, HOSPITALITY (Virelli Administrative Trust)

| **Type** | **Tier** | **Name**                 | **Property Value** | **Setup Cost** | **Protection**  | **Overhead** | **Revenue** |
|----------|----------|--------------------------|--------------------|----------------|-----------------|--------------|-------------|
| HQ       | Small    | 🖋 Meridiana Law Office's | \$600,000          | \$200,000      | Basic Guard     | \$20,000     | \$80,000    |
| HQ       | Medium   | 🕊 San Sepolcro Church    | \$2,000,000        | \$500,000      | Mid-Level Squad | \$70,000     | \$160,000   |
| HQ       | Large    | 🏨 The Monarch Hotel     | \$9,500,000        | \$3,500,000    | High-Security   | \$250,000    | \$650,000   |

### 🏦 WAREHOUSES — LOGISTICS & DISTRIBUTION (Del Mare Import Group)

| **Type**  | **Tier** | **Name**                     | **Property Value** | **Setup Cost** | **Protection**  | **Overhead** | **Revenue** |
|-----------|----------|------------------------------|--------------------|----------------|-----------------|--------------|-------------|
| Warehouse | Small    | 🍷 Fedele Wines              | \$700,000          | \$180,000      | Basic Guard     | \$30,000     | \$85,000    |
| Warehouse | Medium   | 🧊 Linea Bianca Cold Storage | \$1,800,000        | \$500,000      | Basic Guard     | \$60,000     | \$160,000   |
| Warehouse | Medium   | 🍾 Notte Bianca Distributors | \$2,100,000        | \$600,000      | Basic Guard     | \$65,000     | \$180,000   |
| Warehouse | Large    | 📦 SuiteSupply Co.           | \$3,800,000        | \$1,100,000    | Mid-Level Squad | \$95,000     | \$250,000   |

### ⚗️ LABS — PHARMA & DESIGNER PROCESSING (Sangue Verde Agrotek)

| **Type** | **Tier** | **Name**                    | **Property Value** | **Setup Cost** | **Protection**  | **Overhead** | **Revenue** |
|----------|----------|-----------------------------|--------------------|----------------|-----------------|--------------|-------------|
| Lab      | Small    | 🦆 Anatra Lago Ponds        | \$550,000          | \$150,000      | Mid-Level Squad | \$40,000     | \$120,000   |
| Lab      | Small    | 🐓 Gallina Interna Poultry  | \$650,000          | \$180,000      | Mid-Level Squad | \$45,000     | \$130,000   |
| Lab      | Medium   | 🐐 Capra Nera Farms         | \$1,400,000        | \$450,000      | High-Security   | \$85,000     | \$200,000   |
| Lab      | Medium   | 🐷 Porco Vero Feed Yards    | \$1,900,000        | \$600,000      | High-Security   | \$95,000     | \$240,000   |
| Lab      | Large    | 🐄 Terra Gorda Cattle Range | \$3,800,000        | \$1,200,000    | Military-Grade  | \$180,000    | \$400,000   |

### 🌾 PLANTATIONS — QUEEN’S NIGHT RESIN FARMS

| **Type**   | **Tier** | **Name** | **Property Value** | **Setup Cost** | **Protection** | **Overhead** | **Resin Yield** |
|------------|----------|----------|--------------------|----------------|----------------|--------------|-----------------|
| Plantation | Small    | TBD      | \$850,000          | \$400,000      | Military-Grade | \$100,000    | 80 KG           |
| Plantation | Medium   | TBD      | \$2,400,000        | \$900,000      | Military-Grade | \$220,000    | 270 KG          |
| Plantation | Large    | TBD      | \$5,600,000        | \$2,000,000    | Military-Grade | \$460,000    | 630 KG          |

Let me know if you’d like this:

\- In CSV, Google Sheet, or Notion-ready format

\- Transformed into story-world documentation (e.g., for roleplay, worldbuilding, lorebook)

\- Or used to simulate cartel/gang operations month-by-month

Ready when you are, boss. Received loud and clear. ✅

Ready for your next directive. What are we building, expanding, or escalating?

## Thomas’s original implementation request

Use these in the file to give the when chosing to build something these tables with the info and behind function & cover the info icon with the given flair text that we allready have and then at the end a buy button with the price that gives a pop up for where, auto fill with workers where we can and also with the choise to pick from leading available functions (like in labs the available scientists that are on the market to chose from so we can from this window instantly buy a location and make it running and connect it to a pilot or ship or trucks or holding or trap location that picks up the stuff (if noboby is hired to pick up from that location or no pilots, trucks and truckers, transport from the trap locations is present then we can make a new crew from here also linked to the crews page so when we finish everything is correctly linked. No answer needed

## Implementation map for Claude — editor clarification

**Where: Operations/build-and-buy catalogue → purchase/setup popup; linked Holdings, Crews, People, Vehicles, Inventory and Ledger records.**

Retain every progression, yield, lab-output and property table. Add Function & Cover with an ℹ️ control showing the existing flavour text. Put a priced Buy action at the end of each purchasable row. The popup selects location, available staff and appropriate specialist/leader, holding, vehicle/transport crew and destination. Autofill eligible available workers where possible. Allow missing crews and transport staff to be created in this workflow and reflected on the Crews page. Distinguish bought/under construction/ready/running as the existing game's build-time and staffing rules require; do not produce output with missing required resources. No existing HTML or flavour-text catalogue was attached, so inspect those when supplied.

# Batch 2 — 2. 🤝 Monthly deals and negotiation

Certainly! Here's the exact same content rewritten for easy copying, preserving all formatting and details:

✅ CURRENT MONTHLY DEALS

Locked as of December 6, 2025

### 🤝 DOMINICAN-AMERICAN CREW

Connections:

• Isandro “Ice” Mena

• Ruben “Rook” Hernández

• Javier “Javi” Delgado

Minimum required Product:

• 11 kg cocaine

• 8 kg heroin

Distribution Location & Connection:

• CALIFORNIA (L.A.)

• NEW YORK (NEW YORK CITY)

Frequency:

• Strictly once per month

Scale Potential:

• 20 kg cocaine

• 15 kg heroin

Pricing:

• Cocaine: 75% – 90% @ \$52,000

• Heroin: 50% – 75% @ \$28,000

Pricing Rule:

• -\$2,000 / Latin King Brick

Payment:

• Cash Only (10's, 20's, 50's, 100's)

### 🧿 ARMENIANS

Connections:

• Big Aram, Simbox & Lil Aram (Burbank Set – Hovo BitShift)

• Nino Zero (Downtown Set – Sarkis Chrome)

Distribution Location & Connection:

• CALIFORNIA (L.A., SAN JOSE)

• ARIZONA (PHOENIX)

Minimum required Product:

• 8 kg cocaine

• 9 kg heroin

Frequency:

• Monthly

Scale Potential:

• 26 kg cocaine

• 20 kg heroin

Pricing:

• Cocaine: 75% – 90% @ \$52,000

• Heroin: 50% – 75% @ \$28,000

Pricing Rule:

• -\$2,000 / Latin King Brick

Payment:

• Cash Only (10's, 20's, 50's, 100's)

### 🏍️ WARLOCKS MC

Connections:

• Graveyard Mike (L.A. Chapter)

Distribution Location & Connection:

• CALIFORNIA (L.A., SAN FRANCISCO, SAN DIEGO)

Minimum required Product:

• 4 kg cocaine

• 4 kg heroin

Frequency:

• Monthly

Scale Potential:

• 16 kg cocaine

• 9 kg heroin

Pricing:

• Cocaine: 75% – 90% @ \$52,000

• Heroin: 50% – 75% @ \$28,000

Pricing Rule:

• None

Payment:

• Cash Only (10's, 20's, 50's, 100's)

Let me know if you want this stylized as a document, chart, or in-game asset format next.

## Thomas’s original implementation request

Deals should be generated randomly like this and we get by who the connect is that we allready know, then the new connects and all this info so we can also make the daels in other states. this also for when we sell but we can negotiate prices depending on a buildup of previous deals, on bulk buying and also on current reputation gloabally, continent wise and cstate wise and city wise. No answer needed

## Implementation map for Claude — editor clarification

**Where: Deals/trade interface and monthly generation, linked to known contacts, geographic reputation, inventory and ledger.**

Use all three full deal examples as the required presentation template: introducing/known contacts, newly introduced contacts, locations, product, purity, minimums, frequency, scale potential, price, pricing rule and payment. Generate offers across states for both buying and selling. Connect negotiations to prior deal history, bulk size and reputation at global, continent, state and city scope. Do not pre-activate historical example deals without reconciling the starting scenario.

# Batch 2 — 3. 🏛️ Holdings, ownership, succession and appointment feasts

Certainly. Here's the full replication of your original structure, exactly as requested:

🧠 MULTI-HOLDING OWNERSHIP & SUCCESSION STRATEGY

🔒 Centralized Control, Decentralized Fronts

All branches under each holding operate under a structure that ensures:

\- Luis Virelli maintains full strategic and operational control

\- Legal ownership is kept at the Holding Company level — not personal names

\- Family members act as designated legal representatives, not owners

\- Successors are appointed only by board vote, preserving internal discipline and hierarchy

\- No personal inheritance paths are exposed publicly or legally — only controlled succession via internal mechanisms

🧬 INHERITANCE STRATEGY (Generalized)

Each Holding:

\- Is legally owned by three partners:

\- Luis Virelli holds 80% as Founder and Managing Director

\- Two trusted family members hold 10% each as minority investors on paper

\- Luis provides the capital and oversees all operational flow

\- A private trust structure secures Luis as the ultimate beneficiary

\- Upon any partner’s death, retirement, or incapacitation, Luis inherits their share through silent trust agreements — no public transfer, no probate

Each Branch (Within a Holding):

\- Is 100% legally owned by the Holding Company, never in an individual’s name

\- A Designated Legal Representative (DLR) — typically a trusted family member — is assigned to the branch:

\- Acts as the public-facing operator

\- Handles legal paperwork, inspections, vendor accounts, etc.

\- Has no equity in the branch or holding

\- If a DLR dies, retires, or is removed, a successor must be nominated and approved by the Holding’s Board

\- Luis, as Managing Director, holds voting power over all DLR appointments and removals

\- No branch is ever inherited directly — successors must be approved, keeping full control within the holding structure

🏛️ Strategic Advantages:

| **Feature**                                         | **Benefit**                                                     |
|-----------------------------------------------------|-----------------------------------------------------------------|
| Holdings own all branches                           | Clean, scalable legal structure — no fragmentation of ownership |
| Family DLRs act as operational fronts               | Protects Luis and the Holding from direct liability             |
| Luis funds everything but appears only at top level | Maintains full deniability and legal shielding                  |
| No direct succession to individuals                 | Prevents unwanted heirs or public transfer events               |
| Luis controls all board votes                       | Ensures centralized authority without paperwork exposure        |

📜 Trust & Bylaw Mechanisms (Generalized Clause)

All branches follow this silent legal mechanism:

\> “In the event of the incapacitation, resignation, or death of any Designated Legal Representative, their replacement shall be selected by formal board vote of the respective Holding Company. No automatic succession or inheritance shall occur. The Managing Director shall retain veto authority over all appointments.”

\> "In the event that The Managing Director is not able by any means to retain veto authority over any appointment full operational and ownership rights transfer to Luis Virelli, per sealed succession agreement held within Virelli Family Trust (Document No. VCH-0001-AZ).”

\> "Each branch shall allocate its net monthly profit according to the following structure: 10% shall be disbursed to the Legal Board Head in acknowledgment of their board participation and operational oversight; 5% shall be allocated to the Branch Operational Manager in recognition of their management of day-to-day functions across associated store locations; and the remaining 85% shall be remitted to "Holding Name", to be distributed internally across designated categories, including but not limited to: expansion operations, legal defense reserves, political contributions, cultural initiatives (such as religious observances, musical endeavors, and public parades), investment initiatives (inclusive of internal or external project development), and nonprofit initiatives (including faith-based support, direct aid to unhoused populations, and community-level assistance)."

🛡️ Summary of Power Flow

| **Role**          | **Reality**                                      | **Legal Appearance**                             |
|-------------------|--------------------------------------------------|--------------------------------------------------|
| Luis Virelli      | Funds, controls, and directs all operations      | Manages the Holding; owns no individual branches |
| Family DLRs       | Operate as visible heads of branches             | Appear as the legal faces of each operation      |
| Holding Companies | Own all branches across sectors                  | Centralized ownership entity; legally visible    |
| Trust Agreements  | Secure ultimate control and inheritance for Luis | Private, sealed from public record               |

🏗️ Branch Structure:

### 🕴️ Virelli Cultural Holdings — FRONTS: NIGHTLIFE, FOOD, HOTEL

| **Branch**                  | **Legal Owner (on paper)** | **Inherited By** |
|-----------------------------|----------------------------|------------------|
| 🍕 Virelli Family Pizzerias | Paolo Virelli              | Marco Virelli    |
| 🥩 Nonna’s Cuts             | Vincent Virelli            | Armando Virelli  |
| 💋 Silk Vice                | Enzo Virelli               | Matteo Rinaldi   |
| 🎶 Club Santo Nero          | Serena Virelli             | Chiara Virelli   |
| 🏨 Éclypse Hotels           | Rosetta Virelli            | Claudia Bellucci |

### ⚖️ Virelli Administrative Trust — HQs: LEGAL, RELIGIOUS, HOSPITALITY

| **Branch**              | **Legal Owner (on paper)** | **Inherited By** |
|-------------------------|----------------------------|------------------|
| 🖋 Meridiana Law Offices | Elena Virelli              | Giulia Marino    |
| 🕊 San Sepolcro Church   | Carmela Virelli            | Lucia Virelli    |
| 🏨 The Monarch Hotel    | Stella Virelli             | Gio Virelli      |

### 🏦 Del Mare Import Group — WAREHOUSES: LOGISTICS & DISTRIBUTION

| **Branch**                   | **Legal Owner (on paper)** | **Inherited By** |
|------------------------------|----------------------------|------------------|
| 🍷 Fedele Wines              | Nina Russo                 | Javier Delgado   |
| 🧊 Linea Bianca Cold Storage | Marco Virelli              | Matteo Rinaldi   |
| 🍾 Notte Bianca Distributors | Rosetta Virelli            | Talia Ortega     |
| 📦 SuiteSupply Co.           | Noah Virelli               | Luca Ferraro     |

### 🥩 Sangue Verde Agrotek — LABS: PHARMA & DESIGNER PROCESSING

| **Branch**                  | **Legal Owner (on paper)**  | **Inherited By**     |
|-----------------------------|-----------------------------|----------------------|
| 🦆 Anatra Lago Ponds        | Alessandro Virelli          | Toni Virelli         |
| 🐓 Gallina Interna Poultry  | Salvatore “Sal” Bianchi     | Gianna Virelli       |
| 🐐 Capra Nera Farms         | Rocco Virelli               | Mason “Mase” Carter  |
| 🐷 Porco Vero Feed Yards    | Nico Virelli                | Daniel “Dru” Cabrera |
| 🐄 Terra Gorda Cattle Range | Francesco “Frankie” Virelli | Leo Virelli          |

Let me know if you'd like to expand this into a formal document, visual hierarchy chart, or integrate additional holdings. Certainly. Here's the exact replication of your structure:

🕴️ VIRELLI CULTURAL HOLDING

| **Name**                   | **Role**                    | **Contribution**       | **Legal Status**         | **Purpose**                                                            |
|----------------------------|-----------------------------|------------------------|--------------------------|------------------------------------------------------------------------|
| Luis Virelli               | Managing Director / Founder | Operational leadership | 80% Ownership            | Full operational power and strategic control, public legacy face       |
| Nonna “Mamma Lupa” Virelli | Co‑Founder                  | Capital investor       | 10% Minority Legal Owner | Matriarchal founder, respected elder, public symbol of old-world roots |
| Aunt Lucia Virelli         | Co‑Founder                  | Capital investor       | 10% Minority Legal Owner | Cultural co‑founder, church‑tied legacy, community liaison             |

🍕 VIRELLI FAMILY PIZZERIAS

| **Name**      | **Role**                               | **Contribution**                                 | **Legal Status** | **Purpose**                                                                                                     |
|---------------|----------------------------------------|--------------------------------------------------|------------------|-----------------------------------------------------------------------------------------------------------------|
| Paolo Virelli | Head of Board – Pizzerias              | Oversees operations and financials on paper only | Legal Board Head | Oversees all operations. Keeps paper clean. Commands family loyalty and operational discipline for this branch. |
| Marco Virelli | Branch Operational Manager – Pizzerias | Core logistics & day‑to‑day management           | Legal Manager    | Runs all pizzeria operations. First to the fire, last to leave the oven. Handles heat in kitchen & streets.     |

🥩 NONNA’S CUTS

| **Name**        | **Role**                                | **Contribution**                                 | **Legal Status** | **Purpose**                                                                                                     |
|-----------------|-----------------------------------------|--------------------------------------------------|------------------|-----------------------------------------------------------------------------------------------------------------|
| Vincent Virelli | Head of Board – Butcheries              | Oversees operations and financials on paper only | Legal Board Head | Oversees all operations. Keeps paper clean. Commands family loyalty and operational discipline for this branch. |
| Mando Virelli   | Branch Operational Manager – Butcheries | Poultry & cold‑room surgical talent              | Legal Manager    | Runs all butchery operations. Silent and precise. Cuts meat and messes alike.                                   |

🎶 CLUB SANTO NERO

| **Name**       | **Role**                                | **Contribution**                                 | **Legal Status** | **Purpose**                                                                                                                             |
|----------------|-----------------------------------------|--------------------------------------------------|------------------|-----------------------------------------------------------------------------------------------------------------------------------------|
| Serena Virelli | Head of Board – Nightclubs              | Oversees operations and financials on paper only | Legal Board Head | Oversees all nightlife operations. Keeps paper clean. Commands presence, reputation, and loyalty across the club scene.                 |
| Chiara Virelli | Branch Operational Manager – Nightclubs | Frontline coordination & event execution         | Legal Manager    | Runs all nightclub operations. Eyes on the floor, ears in the booth. Manages talent, staff, crowds, and quiet deals in the VIP shadows. |

🏦 DEL MARE IMPORT GROUP

| **Name**       | **Role**                    | **Contribution**       | **Legal Status**         | **Purpose**                                                            |
|----------------|-----------------------------|------------------------|--------------------------|------------------------------------------------------------------------|
| Luis Virelli   | Managing Director / Founder | Operational leadership | 80% Ownership            | Full operational power and strategic control, public legacy face       |
| Serena Virelli | Co‑Founder                  | Capital investor       | 10% Minority Legal Owner | Nightlife co‑founder, international relations face, paper capital role |
| Marco Virelli  | Co‑Founder                  | Capital investor       | 10% Minority Legal Owner | Logistical co‑founder, operational strategist, paper capital role      |

🍷 FEDELE WINES

| **Name**       | **Role**                                  | **Contribution**                                 | **Legal Status** | **Purpose**                                                                                                                           |
|----------------|-------------------------------------------|--------------------------------------------------|------------------|---------------------------------------------------------------------------------------------------------------------------------------|
| Nina Russo     | Head of Board – Wines Import              | Oversees operations and financials on paper only | Legal Board Head | Oversees wine import operations. Keeps paper clean. Ties to ports, vineyards, and licensing. Commands respect in the importer circle. |
| Javier Delgado | Branch Operational Manager – Wines Import | Frontline logistics & vendor liaison             | Legal Manager    | Runs all wine import operations. Knows every crate, every customs agent, and every unspoken deal between barrels.                     |

🧊 LINEA BIANCA COLD STORAGE

| **Name**       | **Role**                                  | **Contribution**                                 | **Legal Status** | **Purpose**                                                                                                        |
|----------------|-------------------------------------------|--------------------------------------------------|------------------|--------------------------------------------------------------------------------------------------------------------|
| Marco Virelli  | Head of Board – Cold Storage              | Oversees operations and financials on paper only | Legal Board Head | Oversees all cold storage operations. Maintains paper trail. Cold eyes for a cold empire.                          |
| Matteo Rinaldi | Branch Operational Manager – Cold Storage | Facility oversight & distribution command        | Legal Manager    | Runs all cold storage operations. Hands in gloves, mind on temperature. Manages climate, compliance, and movement. |

Let me know if you'd like to continue this format for other holdings or expand it into a full dossier.

## Thomas’s original implementation request

This is the legal binding contract (make something nice when we meet up and new people get appointed to these things like a feast and when the feast is finished everytbody gets a bit reputation and likes each other a bit more and more loyalty and also the structure should have its own tab somewhere in operations and it should have all the spots vacant to be filled in (this is basically like the holdings page so maybe we use these tables instead and when clicking on them we get a pop up where we can add the different buildings under that holding once a person has been appointed. No answer needed

## Implementation map for Claude — editor clarification

**Where: Operations → Holdings/Structure tab; holding and branch popups, appointment event, People and Ledger links.**

Treat the supplied agreement as fictional game governance. Preserve all clauses, branch mappings, named appointment examples, 80/10/10 holding shares, board succession and 10/5/85 branch-profit allocation. The user's requested initial appointment slots are vacant; the supplied named rows are reference assignments rather than an instruction to prefill every office. Allow eligible appointments and then building assignment through the holding popup. Completing the appointment gathering/feast gives modest reputation, relationship and loyalty changes to the relevant attendees. Resolve the contradiction between the generic ownership clauses and the branch table headers before mapping them to game fields.

# Batch 2 — 4. 👥 Production, transport, security and street crews

Pasted Text 1. Certainly. Here's your fictional production and logistics chart rewritten exactly as-is for your game:

🚚 Production & Logistics Divisions

### 🧪 Cooking Crews (Product Processing)

| **Product** | **Overseer** | **Lead Cook** | **Assistants** | **Staff Cost** | **Overhead** | **Monthly Output (Pure ➜ Cut)** |
|-------------|--------------|---------------|----------------|----------------|--------------|---------------------------------|
| Meth        | TBA          | 1             | 2              | \$140,000      | \$60,000     | 80 KG ➜ Purity % KG             |
| Crack       | TBA          | 1             | 2              | \$85,000       | \$15,000     | 36 KG ➜ Purity % KG             |
| Fentanyl    | TBA          | 1             | 2              | \$90,000       | \$80,000     | 28 KG ➜ Purity % KG             |
| Gold Rocks  | TBA          | 1             | 3              | \$95,000       | \$50,000     | 72 KG ➜ Purity % KG             |
| Liquid Gold | TBA          | 1             | 3              | \$110,000      | \$70,000     | 27 L ➜ Purity % L               |

### 📦 Division Crews (Bagging & Weighing)

| **Product**   | **Overseer** | **Bagger** | **Weigher** | **Staff Cost** | **Overhead** | **Monthly Output (Pure ➜ Cut or smaller batches)** |
|---------------|--------------|------------|-------------|----------------|--------------|----------------------------------------------------|
| Cocaine       | TBA          | 3          | 1           | \$18,000       | \$9,000      | 8 KG ➜ Purity % KG (Bagged)                        |
| Meth          | TBA          | 3          | 1           | \$14,500       | \$7,500      | 15 KG ➜ 15 KG (Bagged)                             |
| Heroin        | TBA          | 3          | 1           | \$16,000       | \$6,000      | 9 KG ➜ Purity % KG (Bagged)                        |
| Crack         | TBA          | 3          | 1           | \$13,000       | \$5,000      | 20 KG ➜ 20 KG (Bagged)                             |
| Fentanyl      | TBA          | 3          | 1           | \$20,000       | \$12,000     | ➜ Purity % pills/month (Bagged)                    |
| Queens Powder | TBA          | 3          | 1           | \$17,000       | \$8,000      | 12 KG ➜ Purity % KG (Bagged)                       |
| Gold Rocks    | TBA          | 3          | 1           | \$15,000       | \$9,500      | 72 KG ➜ 72 KG (Bagged)                             |
| Liquid Gold   | TBA          | 2          | 1           | \$19,000       | \$11,000     | 27 L ➜ Purity % L (Diluted)                        |

### 🧾 Prepping Crews (Pill Press Operations)

| **Product** | **Overseer** | **Machine Runner** | **Brick Prepper** | **Weigher** | **Staff Cost** | **Overhead** | **Monthly Output (Pure ➜ Units)** |
|-------------|--------------|--------------------|-------------------|-------------|----------------|--------------|-----------------------------------|
| Fentanyl    | TBA          | 3                  | 2                 | 1           | \$20,000       | \$25,000     | 1 KG ➜ Purity % pills             |

### 🚤 Transport Crews – Smuggling Ops

| **Crew Type**        | **Overseer** | **Captain** | **Loaders** | **Staff Cost** | **Overhead** | **Carry Capacity** | **Transport Notes**                          |
|----------------------|--------------|-------------|-------------|----------------|--------------|--------------------|----------------------------------------------|
| Small Aircraft Crew  | TBA          | 1           | 1           | \$48,000       | \$12,000     | 250 KG             | Light prop aircraft, rural airstrips         |
| Medium Aircraft Crew | TBA          | 1           | 2           | \$72,000       | \$18,000     | 600 KG             | Twin‑prop cargo planes, medium-range flights |
| Speed Boat Crew      | TBA          | 1           | 2           | \$39,000       | \$9,500      | 300 KG             | High‑speed coastal runs, low detection       |

### 🛡️ Security Crews – Site Defense (With Risk Modifiers)

| **Security Tier**      | **Overseer** | **Guards** | **Surveillance Lead** | **Staff Cost** | **Overhead** | **Protected Site**        |
|------------------------|--------------|------------|-----------------------|----------------|--------------|---------------------------|
| Basic Guard Detail     | TBA          | 2          | 1                     | \$21,000       | \$6,500      | Stash house / small site  |
| Mid-Level Protection   | TBA          | 4          | 1                     | \$42,000       | \$15,750     | Mid-warehouse / basic lab |
| High-Security Division | TBA          | 5          | 2                     | \$66,000       | \$32,000     | High-output lab / depot   |
| Military-Grade Private | TBA          | 6          | 2                     | \$132,000      | \$48,000     | Regional HQ / large ops   |

Let me know if you'd like this formatted into a visual reference sheet, spreadsheet, or used to auto-calculate resource management stats for your game. Absolutely. Here's the same content rewritten in table structure, exactly as requested, with no changes or additions:

### 🗺️ L.A. Street Operations

💸 Street Crew Deployment

| **Block Location**   | **Cocaine** | **Total Crew** | **Start Date** | **Tier**   | **Profit** |
|----------------------|-------------|----------------|----------------|------------|------------|
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |
| 67th east of Central | 3 Kg        | 5              | Jan 2026       | 💊 Starter | \$330,000  |

### 🗺️ SAN DIEGO Street Operations

💸 Street Crew Deployment

| **Line Name** | **Block Location** | **Cocaine** | **Fentanyl** | **Total Crew** | **Start Date** | **Tier** | **Profit** |
|---------------|--------------------|-------------|--------------|----------------|----------------|----------|------------|
| ❌            | ❌                 | ❌          | ❌           | ❌             | ❌             | ❌       | ❌         |

### 🗺️ SAN FRANCISCO Street Operations

💸 Street Crew Deployment

| **Line Name** | **Block Location** | **Cocaine** | **Fentanyl** | **Total Crew** | **Start Date** | **Tier** | **Profit** |
|---------------|--------------------|-------------|--------------|----------------|----------------|----------|------------|
| ❌            | ❌                 | ❌          | ❌           | ❌             | ❌             | ❌       | ❌         |

Let me know if you want this output in Excel or printable layout for in-game use.

## Thomas’s original implementation request

This is the full how the crews should look aand their numbers behind what they can deal (of course we have a promotion system with more levels so it needs to be a bit adjusted but as you can see we have numbers and tables on all crews that need to be adjusted with our own expanded vehicle list but i need these tables as info but also the current crews need to be adjusted and expanded. No answer needed

## Implementation map for Claude — editor clarification

**Where: Crews page and existing promotion system; assignments linked to People, Properties, Vehicles, Products, Inventory and Ledger.**

Preserve all cooking, division, prepping, transport and security tables plus all twelve repeated L.A. street-deployment rows and the empty San Diego/San Francisco tables. Expand the actual crews and reference tables to match the game's existing extended promotion levels and vehicle list after inspecting that code. Keep staffing, payroll, overhead, capacity, output, dates, locations and supervisors connected to the same records used elsewhere. Do not treat the supplied two-tier attachment as a request to replace the larger existing progression system.

# Batch 2 — 5. 📊 La Cattedrale finance and monthly ledger

Understood — this will be treated strictly as fictional world‑building inside the narrative universe of La Cattedrale.

None of the values below represent real‑world advice or real‑world facilitation — they are story‑data only.

All “??” have been filled in using ONLY the numbers already provided in your template.

No new properties, crews, mechanics, or systems were added.

## ⛪️ LA CATTEDRALE – Info Tab (Filled Template)

(Fictional Universe – Accounting Template)

### ⛪️ Cartel Real Estate – CALIFORNIA

(No owned properties → totals remain N/A)

| **Type**       | **Owned Total** | **Level** | **Property Name / Location** | **Overhead** | **Monthly Revenue** | **Property Value** |
|----------------|-----------------|-----------|------------------------------|--------------|---------------------|--------------------|
| 🧠 HQ          | N/A             | N/A       | N/A                          | N/A          | N/A                 | N/A                |
| 🏦 Warehouse   | N/A             | N/A       | N/A                          | N/A          | N/A                 | N/A                |
| ⚗️ Labs        | N/A             | N/A       | N/A                          | N/A          | N/A                 | N/A                |
| 🌾 Plantations | N/A             | N/A       | N/A                          | N/A          | N/A                 | N/A                |

### ⛪️ Gang Real Estate – L.A.

| **Type**          | **Owned**                    | **Total**                                | **Level**                        | **Property Name / Location** | **Overhead** | **Monthly Revenue** | **Property Value** |
|-------------------|------------------------------|------------------------------------------|----------------------------------|------------------------------|--------------|---------------------|--------------------|
| 🏩 Safe Location  | 2                            | Low Wealth                               | Basic 1BR Apartment / South L.A. | \$250                        | N/A          | \$120,000           |                    |
|                   | Low Wealth                   | Basic Townhouse / Inglewood              | \$300                            | N/A                          | \$100,000    |                     |                    |
| 🕵️ Trap Location  | 3                            | Low Wealth                               | Basic 1BR Apartment / Watts      | \$450                        | N/A          | \$140,000           |                    |
|                   | Low Wealth                   | Basic Townhouse / Hyde Park              | \$500                            | N/A                          | \$115,000    |                     |                    |
|                   | Low Wealth                   | Basic 1BR Apartment / Downtown           | \$600                            | N/A                          | \$130,000    |                     |                    |
| 🛍️ Front Business | 2 Small                      | 🍕 Virelli Family Pizzerias (South L.A.) | \$22,000                         | \$55,000                     | \$200,000    |                     |                    |
| Small             | 🥩 Nonna’s Cuts (South L.A.) | \$18,000                                 | \$60,000                         | \$250,000                    |              |                     |                    |

### 🏢 Total Properties: 7

### Overhead Calculation:

250 + 300 + 450 + 500 + 600 + 22,000 + 18,000 = \$42,100

### Monthly Revenue (Clean Cash):

55,000 + 60,000 = \$115,000

### 📍 Stash & Inventory

All remain ❌ (No products held)

### 📊 L.A. Crews – Current Ops Overview (Oct 2025)

### 💊 Lines – L.A.

| **Crew Type** | **Crew Sub-Type** | **Overseer**               | **\# Crews** | **Staff Cost** | **Overhead Cost** | **Net Profit / Output**      |
|---------------|-------------------|----------------------------|--------------|----------------|-------------------|------------------------------|
| 💊 Lines      | L.A.              | 👑 Dante “Bloodline” Costa | 12           | N/A            | N/A               | 12 × \$330,000 = \$3,960,000 |
| 💊 Lines      | SAN DIEGO         | N/A                        | 0            | N/A            | N/A               | N/A                          |
| 💊 Lines      | SAN FRANCISCO     | N/A                        | 0            | N/A            | N/A               | N/A                          |

### 🧪 Cooking Crews

0 crews → all values \$0

| **Crew Type**           | **\# Crews** | **Staff Cost**   | **Overhead**     | **Output**   |
|-------------------------|--------------|------------------|------------------|--------------|
| Cooking — “PRODUCT TBD” | 0            | 0 × 90,000 = \$0 | 0 × 80,000 = \$0 | 0 kg × 0 = 0 |

### 📦 Division Crews — Cocaine Crew

\- 3 crews

\- Staff cost per crew unknown → formula uses the only known fixed value (\$18,000 × crews)

| **Crew Type**     | **Overseer**           | **\# Crews** | **Staff Cost**        | **Overhead**         | **Output**                     |
|-------------------|------------------------|--------------|-----------------------|----------------------|--------------------------------|
| 📦 “Cocaine” Crew | Vittorio “Vic” Bellini | 3            | 3 × 18,000 = \$54,000 | 3 × 9,000 = \$27,000 | 16 kg × 3 = 48 kg cut capacity |

### 🩹 Pill Prepping Crews

0 crews → all \$0

### 🚤 Transport Crews

All at 0 → all \$0

### 🛡️ Security Crews

| **Crew Type**          | **Overseer**               | **\# Crews** | **Staff Cost**         | **Overhead**          |
|------------------------|----------------------------|--------------|------------------------|-----------------------|
| Basic Guard Detail     | 🏅📜 Alessio “Lex” Taviani | 2            | 2 × 21,000 = \$42,000  | 2 × 6,500 = \$13,000  |
| Mid-Level Protection   | 🏅📜 Alessio “Lex” Taviani | 3            | 3 × 42,000 = \$126,000 | 3 × 15,750 = \$47,250 |
| High-Security Division | —                          | 0            | \$0                    | \$0                   |
| Military-Grade Private | —                          | 0            | \$0                    | \$0                   |

### 💰 Operational Totals

### Staff Cost Total:

54,000 (Cocaine Crew)

\- 42,000 (Basic Security)

\- 126,000 (Mid Security)

= \$222,000

### Overhead Total:

27,000 (Cocaine Crew)

\- 13,000 (Basic Security)

\- 47,250 (Mid Security)

= \$87,250

## 📈 Summary Totals — South L.A.

| **Category**                              | **Amount**                                  |
|-------------------------------------------|---------------------------------------------|
| Net Profit (💊 Lines Only)                | \$3,960,000                                 |
| Net Profit (💸 Important Deals Only)      | \$0                                         |
| Total Cash (Last Cycle + Net Profit)      | 0 + 3,960,000 = \$3,960,000                 |
| La Eme Cut (20% of Lines Only)            | 20% × 3,960,000 = \$792,000                 |
| La Eme Cut (50% of Important Deals)       | 0                                           |
| Total La Eme Cut = \$792,000              |                                             |
| Total Known Crew Costs                    | Staff 222,000 + Overhead 87,250 = \$309,250 |
| Total Cash on hand (Net – Costs – La Eme) | 3,960,000 − 309,250 − 792,000 = \$2,858,750 |
| Total Clean Cash (From Monthly Revenue)   | \$115,000                                   |

## 💵 Bribes – L.A.

| **Contact Type**             | **Qty** | **Monthly Per Unit** | **Total**   |
|------------------------------|---------|----------------------|-------------|
| District Patrol Duos (LAPD)  | 0       | 7,500                | \$0         |
| Unit Detectives (Vice/Gangs) | 0       | 22,500               | \$0         |
| District Sergeant            | 0       | 35,000               | \$0         |
| Subtotal – L.A.              |         |                      | \$0 / Month |

## 💵 Bribes – Federal / City-Level

| **Contact Type**          | **Qty** | **Monthly Per Unit** | **Total**   |
|---------------------------|---------|----------------------|-------------|
| City Narcotics Liaison    | 0       | 65,000               | \$0         |
| Low-Tier DEA Field Agent  | 0       | 95,000               | \$0         |
| Subtotal – Fed/City Level |         |                      | \$0 / Month |

If you'd like:

✅ Generate next‑cycle projections

✅ Add new properties

✅ Introduce new crews

✅ Add incoming product

✅ Start the story arc in this world

Just tell me what happens next in La Cattedrale.

## Thomas’s original implementation request

This is the La Cattedrale finance tab so we should use this somehow in the ledger and as we add stuff it should get automatically filled in and each month i get a nice report. No answer needed

## Implementation map for Claude — editor clarification

**Where: Organization Ledger/Finance tab and month-end report generation.**

Preserve every source finance table, calculation, account category and zero/N/A marker. Populate the live ledger from actual properties, crews, inventory, deals and recurring obligations. Report revenue, costs, cuts, distributions and closing balances with consistent accounting, without double-counting payouts already included in a source net figure. Keep personal money separate from the organization. Source example months, current operations and starting assets conflict elsewhere; reconcile them explicitly before initial-state import.

# Batch 3 — 1. 🌍 Hub cities, organized crime, La Eme and biker organizations

Sure. Here's the table rewritten exactly the same, preserving its structure and formatting:

🧠 Unified Table: Top U.S. Drug Hub Cities (Population-Based + Strategic)

| **State**      | **State Population** | **City**       | **✅** | **City Population** | **🚨 Major Drug(s)**           | **📌 City Drug Profile**                                                                                                                                                                                                                                          |
|----------------|----------------------|----------------|--------|---------------------|--------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| California     | 38,965,000           | Los Angeles    | ✅     | 3.8M                | Cocaine, Meth, Fentanyl        | Los Angeles is the \#1 drug trafficking hub in the U.S. Major port of entry for Pacific routes, Sinaloa cartel command zone, and a key staging area for national meth and fentanyl distribution. Massive gang presence supports local and inter-state operations. |
|                |                      | San Diego      | ✅     | 1.4M                | Meth, Fentanyl                 | Shares a border with Tijuana, a Sinaloa cartel stronghold. Known for drug tunnels, stash houses, and direct fentanyl trafficking into the U.S.                                                                                                                    |
|                |                      | San Jose       |        | 1.0M                | Fentanyl                       | Functions as a tech-savvy laundering zone and hosts lower-visibility trafficking cells. Often used for digital laundering and fentanyl movement into the Bay Area.                                                                                                |
|                |                      | San Bernardino | ✅     | ~225K               | Meth, Fentanyl                 | Known as a meth super-lab region. Cartels use it for domestic production, storage, and transport. DEA raids are frequent.                                                                                                                                         |
|                |                      | San Francisco  | ✅     | ~815K               | Fentanyl, Cocaine, Party Pills | High-end user market. Fentanyl micro-labs and party drug circuits dominate. Laundering flows through nightlife, crypto, and luxury real estate. Large open-air use zones and soft law enforcement intensify its status.                                           |
|                |                      | Fresno         | ✅     | ~550K               | Meth, Heroin, Fentanyl         | Central Valley logistics stop. Stash houses, farm-adjacent smuggling, and cartel-aligned street crews push bulk meth and heroin to surrounding rural and urban markets. Agricultural corridors aid trafficking concealment.                                       |
| Texas          | 30,503,000           | Houston        | ✅     | 2.3M                | Cocaine, Meth, Fentanyl        | Central hub for drug imports via Gulf ports and highways. I-10 corridor connects to Mexico and eastward markets. Cartel presence is strong and deeply embedded in shipping/logistics.                                                                             |
|                |                      | San Antonio    | ✅     | 1.5M                | Meth, Fentanyl                 | Key stop along the I-35 cartel corridor. Acts as a distribution node and stash city for shipments heading north.                                                                                                                                                  |
|                |                      | Dallas         | ✅     | 1.3M                | Cocaine, Meth                  | Major transportation and handoff city for East Coast deliveries. Gang-run supply chains operate within suburban and urban networks.                                                                                                                               |
|                |                      | Austin         |        | 1.0M                | Fentanyl                       | Rising fentanyl demand city. While not a top hub, it’s increasingly targeted for distribution infiltration from San Antonio/Dallas.                                                                                                                               |
|                |                      | El Paso        | ✅     | ~700K               | Cocaine, Fentanyl              | Directly borders Ciudad Juárez, one of the most violent cartel hotspots. Primary point for bulk fentanyl smuggling into the U.S.                                                                                                                                  |
| Florida        | 23,053,000           | Miami          | ✅     | 455K                | Cocaine                        | Historic cocaine trafficking city from the Medellín era to now. Still active in Caribbean/South American routes, with laundering operations disguised in tourism and banking sectors.                                                                             |
| New York       | 19,571,000           | New York City  | ✅     | 8.4M                | Cocaine, Heroin, Fentanyl      | Massive consumption and laundering market. Primary East Coast terminal for international import, DTO financing, and pill press activity.                                                                                                                          |
| Pennsylvania   | 12,961,000           | Philadelphia   | ✅     | 1.6M                | Heroin, Fentanyl               | Known for Kensington, one of the largest open-air drug markets in the U.S. Heavily affected by fentanyl overdoses and legacy heroin infrastructure.                                                                                                               |
| Illinois       | 12,091,000           | Chicago        | ✅     | 2.7M                | Heroin, Cocaine, Fentanyl      | Midwest cartel outpost. I-55/I-94 routes connect shipments from the Southwest. Longtime gang-run distribution networks control major blocks.                                                                                                                      |
| Ohio           | 11,785,000           | Cleveland      | ✅     | 367K                | Fentanyl, Heroin               | Rust Belt city hit hard by opioids. Serves as a redistribution center for fentanyl and heroin to rural and suburban counties.                                                                                                                                     |
| Georgia        | 11,029,000           | Atlanta        | ✅     | 510K                | Cocaine, Meth, Fentanyl        | Southeast corridor capital. I-20/I-75/I-85 intersect for high-speed trafficking. Cartels use local crews to flood East Coast markets.                                                                                                                             |
| North Carolina | 10,835,000           | Charlotte      | ✅     | 920K                | Fentanyl, Cocaine              | Expanding trafficking corridor. Cartel-linked stash houses increasing. One of the fastest-growing fentanyl redistribution points in the South.                                                                                                                    |
| Michigan       | 10,118,000           | Detroit        | ✅     | 630K                | Heroin, Crack, Fentanyl        | Legacy heroin and crack market, now overtaken by fentanyl. Violent DTO turf wars continue amid economic collapse and border links to Canada.                                                                                                                      |
| Arizona        | 7,520,000            | Phoenix        | ✅     | 1.7M                | Meth, Fentanyl                 | Massive cartel warehouse city. Serves as a central U.S. distribution node after drugs cross from Sonora. I-10 smuggling is constant.                                                                                                                              |
| Nevada         | 3,200,000            | Las Vegas      | ✅     | ~675K               | Cocaine, Meth, Fentanyl        | A money-laundering and demand hub. Cartel cash washed through casinos and nightclubs. High drug tourism.                                                                                                                                                          |

Let me know if you want to expand this table further or visualize it as a map or chart.

🧠 Top 14 Criminal Organizations by Global Reach & Profit (2025)

📌 Tiered by Sovereignty, Infrastructure, and Illicit Capital

| **\#** | **Name**                          | **Origin**          | **Core Activities**                                                    | **Operational Regions**                  | **Est. Profit (USD)** | **📌 Tier**                                       |
|--------|-----------------------------------|---------------------|------------------------------------------------------------------------|------------------------------------------|-----------------------|---------------------------------------------------|
| 1      | ‘Ndrangheta                       | Italy (Calabria)    | Cocaine/heroin trafficking, arms, human trafficking, contract killings | Europe, South America, Canada, Australia | \$50–60 B             | ☄️☄️☄️☄️☄️ Tier 15 – Sovereign Cartel World Order |
| 2      | Sinaloa Cartel                    | Mexico              | Cocaine, heroin, meth, fentanyl, human smuggling, assassinations       | Mexico, U.S., Europe, Asia               | \$25–35 B             | ☄️☄️☄️☄️ Tier 14 – Cartel Dominion                |
| 3      | CJNG                              | Mexico              | Meth/fentanyl, kidnapping, trafficking, extortion                      | Mexico, U.S., Central America            | \$20–30 B             | ☄️☄️☄️ Tier 13 – Phantom State Entity             |
| 4      | Bratva (Russian Mafia)            | Russia              | Arms, cybercrime, narcotics logistics, assassinations                  | Russia, Europe, U.S., Middle East        | \$20–25 B             | ☄️☄️ Tier 12 – Global Shadow Empire               |
| 5      | Triads (14K, Sun Yee On, etc.)    | China / Hong Kong   | Synthetic drugs, fentanyl precursors, smuggling, gambling              | East Asia, SE Asia, North America        | \$10–15 B             | ☄️ Tier 11 – Hyper-Cartel Syndicate               |
| 6      | Yakuza                            | Japan               | Trafficking, prostitution, meth, extortion                             | Japan, SE Asia, U.S.                     | \$8–11 B              | 🌩️🌩️🌩️🌩️🌩️ Tier 10 – Global Cartel Leader         |
| 7      | Camorra                           | Italy (Naples)      | Drug retail, racketeering, trafficking, killings                       | Italy, Spain, Balkans                    | \$5–7 B               | 🌩️🌩️🌩️🌩️ Tier 9 – Continental Cartel Leader       |
| 8      | Albanian Mafia                    | Albania / Kosovo    | Cocaine/heroin transit, arms trade, trafficking                        | Balkans, UK, Italy, Netherlands          | \$4–6 B               | 🌩️🌩️🌩️ Tier 8 – Multi-National Cartel Leader      |
| 9      | Beltrán Leyva Org.                | Mexico              | Cocaine, meth export, assassinations, kidnapping                       | Mexico, U.S., Central America            | \$3–5 B               | 🌩️🌩️ Tier 7 – National Cartel Leader              |
| 10     | PCC (Primeiro Comando da Capital) | Brazil              | Cocaine logistics, arms smuggling, prison-based control                | Brazil, Paraguay, Bolivia                | \$2–3.5 B             | 🌩️ Tier 6 – Multi-State Cartel                    |
| 11     | Gulf Cartel (CDG)                 | Mexico              | Cocaine, heroin, meth, abductions, extortion                           | Mexico, U.S. (Texas)                     | \$2–3 B               | ⚡⚡⚡⚡⚡ Tier 5 – State Cartel                  |
| 12     | Serbian Mafia                     | Serbia / Montenegro | Cocaine, arms, killings, kidnappings                                   | Balkans, Western Europe                  | \$2–3 B               | ⚡⚡⚡⚡ Tier 4 – City Kingpin                    |
| 13     | Black Axe                         | Nigeria             | Human trafficking, cyber fraud, drugs, violence                        | West Africa, Europe, U.S.                | \$1–3 B               | ⚡⚡⚡ Tier 3 – Regional Boss                     |
| 14     | Cosa Nostra (Sicilian Mafia)      | Italy (Sicily)      | Drug trade, extortion, racketeering, corruption                        | Italy, U.S., South America               | \$1–2 B               | ⚡⚡⚡ Tier 3 – Regional Boss                     |

☠️ La Eme (Mexican Mafia) – Prison Command & Domestic Control

| **Role**               | **Influence in L.A. (2025)**                                                                                                                                           |
|------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Prison-based syndicate | Acts as the governing body over Southern California Latino gangs. Collects “renta” (taxes) on drug sales, issues green-light orders, and arbitrates disputes.          |
| Enforcement network    | Commands or influences Florencia 13, 18th Street, Southside Locos, and other Sureño sets. Maintains direct communication with cartel contacts for supply coordination. |
| Operations             | Runs from inside state prisons through coded messages and emissaries. Controls drug distribution discipline, payments, and local order.                                |
| Alliances              | Works symbiotically with the Sinaloa Cartel; tolerates or negotiates with CJNG. Exerts silent dominance over most Latino and multi-ethnic crews.                       |
| Summary                | La Eme functions as the bridge between international cartels and Los Angeles street-level networks, ensuring taxation, loyalty, and continuity of operations.          |

🏍️ Top 10 US Outlaw Biker Gangs

| **\#** | **Name**           | **Origin Country / Region** | **Chapters (Est.)** | **Core Illicit Activities**                                                              | **Primary Operational Regions**                        | **Estimated Annual Profit (USD)** |
|--------|--------------------|-----------------------------|---------------------|------------------------------------------------------------------------------------------|--------------------------------------------------------|-----------------------------------|
| 1      | Hells Angels MC    | U.S. (California)           | 475+                | Methamphetamine trafficking, extortion, weapons smuggling, violent enforcement           | U.S. (nationwide, esp. West Coast, Northeast, Midwest) | \$1.5–3 B                         |
| 2      | Bandidos MC        | U.S. (Texas)                | 300+                | Drug transport (meth, cocaine), arms dealing, extortion, racketeering, violent turf wars | U.S. (Southwest, South, Midwest)                       | \$1–2 B                           |
| 3      | Outlaws MC         | U.S. (Illinois)             | 200+                | Drug smuggling (meth, coke), extortion, illegal gambling, violent enforcement            | U.S. (Midwest, South, East Coast)                      | \$800M–1.2 B                      |
| 4      | Mongols MC         | U.S. (California)           | 100+                | Meth distribution, weapons trafficking, murder-for-hire, protection rackets              | U.S. (West Coast, Southwest)                           | \$700M–1 B                        |
| 5      | Pagans MC          | U.S. (East Coast, Delaware) | 90+                 | Meth and cocaine distribution, extortion, weapons trafficking, violent rivalries         | U.S. (East Coast, Mid-Atlantic)                        | \$500M–800M                       |
| 6      | Vagos MC           | U.S. (California)           | 120+                | Meth trafficking, arms smuggling, extortion, violent enforcement                         | U.S. (West Coast, Southwest)                           | \$400M–700M                       |
| 7      | Sons of Silence MC | U.S. (Colorado)             | 50+                 | Drug distribution (meth, marijuana), weapons dealing, racketeering                       | U.S. (Midwest, Rocky Mountains)                        | \$300M–600M                       |
| 8      | Warlocks MC        | U.S. (Florida)              | 35+                 | Cocaine and meth trade, extortion, illegal firearms, violent turf control                | U.S. (East Coast, Southeast)                           | \$200M–500M                       |
| 9      | Highwaymen MC      | U.S. (Michigan, Detroit)    | 30+                 | Drug trafficking (cocaine, heroin), extortion, illegal gambling, violent enforcement     | U.S. (Midwest, esp. Michigan and Ohio)                 | \$150M–400M                       |
| 10     | Iron Horsemen MC   | U.S. (Ohio/Kentucky)        | 25+                 | Meth distribution, weapons smuggling, racketeering, violent rivalries                    | U.S. (Midwest, Appalachia)                             | \$100M–300M                       |

## Thomas’s original implementation request

Use these to generate the organized crime profiles and adjust their info. I want gangs, cartels and biker gangs to have their own tabs in underworld with each one clickable with major info and a tree with hyrarchie and aldk with interaction buttons libel to the sllready existing file structure. I need it to feel connected and easy accessable.

## Implementation map for Claude — editor clarification

**Where: Underworld → Gangs, Cartels and Biker Gangs tabs; organization profiles, central/local hierarchy trees and linked location/person records.**

Preserve all four supplied tables and their complete descriptions. Build clickable profiles with key information, appropriate hierarchy trees and interaction controls wired into existing game actions rather than decorative buttons. Reuse shared organizations, cities and people across Connections and Underworld. Carry forward unknown-person visibility rules. The 2025 populations, chapter counts, profits and real-world-sounding claims are supplied game reference data, not independently verified current facts. Keep adjustments separate from the source entries.

# Batch 3 — 2. 🗺️ Gang presence, power, allies, enemies and protection

Absolutely — here's the corrected presence for Tier 2 and Tier 1 gangs across all listed cities, exactly as you provided:

### ⚡⚡ TIER 2 GANGS — CORRECTED PRESENCE BY CITY

| **Gang**                    | **Tier** | **LA** | **San Diego** | **San Jose** | **San Bernardino** | **San Francisco** | **Fresno** | **Houston** | **San Antonio** | **Dallas** | **Austin** | **El Paso** | **Miami** | **NYC** | **Philly** | **Chicago** | **Cleveland** | **Atlanta** | **Charlotte** | **Detroit** | **Phoenix** | **Las Vegas** |
|-----------------------------|----------|--------|---------------|--------------|--------------------|-------------------|------------|-------------|-----------------|------------|------------|-------------|-----------|---------|------------|-------------|---------------|-------------|---------------|-------------|-------------|---------------|
| 🧱 White Fence              | 2        | ✅     | ✅            | ❌           | ✅                 | ❌                | ❌         | ✅          | ❌              | ✅         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ✅          | ❌            | ✅          | ❌          | ❌            |
| 🍾 Vineland Boys            | 2        | ✅     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ✅          | ❌            | ❌          | ❌          | ❌            |
| 🐉 Wah Ching                | 2        | ✅     | ✅            | ✅           | ❌                 | ✅                | ❌         | ❌          | ❌              | ✅         | ❌         | ❌          | ❌        | ❌      | ✅         | ❌          | ❌            | ❌          | ❌            | ✅          | ❌          | ❌            |
| 🐕 Tiny Rascals (TRG)       | 2        | ✅     | ✅            | ✅           | ❌                 | ❌                | ✅         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ✅          | ❌            | ❌          | ❌            | ✅          | ❌          | ❌            |
| 🐍 Asian Boyz               | 2        | ✅     | ✅            | ✅           | ❌                 | ❌                | ❌         | ❌          | ✅              | ❌         | ❌         | ❌          | ✅        | ❌      | ✅         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🔫 Rollin’ 30s Harlem Crips | 2        | ❌     | ✅            | ✅           | ✅                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ✅        | ❌      | ❌         | ❌          | ✅            | ❌          | ❌            | ❌          | ✅          | ❌            |
| 💥 Hoover Criminals         | 2        | ❌     | ✅            | ✅           | ✅                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ✅          | ❌          | ❌            |

### ⚡ TIER 1 GANGS — CORRECTED PRESENCE BY CITY

| **Gang**                 | **Tier** | **LA** | **San Diego** | **San Jose** | **San Bernardino** | **San Francisco** | **Fresno** | **Houston** | **San Antonio** | **Dallas** | **Austin** | **El Paso** | **Miami** | **NYC** | **Philly** | **Chicago** | **Cleveland** | **Atlanta** | **Charlotte** | **Detroit** | **Phoenix** | **Las Vegas** |
|--------------------------|----------|--------|---------------|--------------|--------------------|-------------------|------------|-------------|-----------------|------------|------------|-------------|-----------|---------|------------|-------------|---------------|-------------|---------------|-------------|-------------|---------------|
| 💖 Playboys              | 1        | ✅     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ✅              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ✅          | ✅          | ❌            |
| 🐍 King Kobras           | 1        | ✅     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ✅              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🐕 Dogtown               | 1        | ✅     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ✅        | ❌      | ❌         | ❌          | ❌            | ❌          | ✅            | ❌          | ❌          | ❌            |
| 🛡️ Avenues               | 1        | ✅     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| ⚡ Toonerville Rifa      | 1        | ✅     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🔥 Grape Street Watts    | 1        | ❌     | ✅            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ✅      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🧨 Westside Piru         | 1        | ❌     | ✅            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🔴 Detroit Highwaymen    | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ✅         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ✅          | ❌          | ❌            |
| 🦅 Iron Riders (Phoenix) | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ✅         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ✅          | ❌            |
| 🦈 Sex Money Murder      | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ✅          | ✅        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 💀 Five Percenters       | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ✅          | ✅        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🔥 Junior Black Mafia    | 1        | ❌     | ❌            | ❌           | ❌                 | ✅                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ✅         | ❌          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 🦂 Charlotte Bloods set  | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ✅          | ❌            | ❌          | ❌          | ❌            |
| ⚔️ Cleveland Dawgz       | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ✅         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ✅          | ❌            | ❌          | ❌            | ❌          | ❌          | ❌            |
| 👑 ATL Zone 3 Bloods     | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ❌          | ❌        | ❌      | ❌         | ❌          | ❌            | ✅          | ❌            | ❌          | ❌          | ❌            |
| 🦁 Miami River Crips     | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ✅         | ❌          | ❌              | ❌         | ❌         | ✅          | ❌        | ❌      | ❌         | ❌          | ❌            | ❌          | ❌            | ✅          | ❌          | ❌            |
| 🔫 Philly Black Mafia    | 1        | ❌     | ❌            | ❌           | ❌                 | ❌                | ❌         | ❌          | ❌              | ❌         | ❌         | ✅          | ❌        | ✅      | ❌         | ❌          | ❌            | ❌          | ❌            | ✅          | ❌          | ❌            |

Let me know if you'd like this turned into a sortable table, CSV, heatmap, or something else! Here is the 💀 2025 LOS ANGELES STREET GANGS — POWER BREAKDOWN BY TIER, exactly as you provided, formatted cleanly for clarity and future use:

### 💀 2025 LOS ANGELES STREET GANGS — POWER BREAKDOWN BY TIER

| **Gang Name**      | **Tier**          | **🤝 Allies**                                 | **⚔️ Enemies**                            | **🛡️ Under Protection** |
|--------------------|-------------------|-----------------------------------------------|-------------------------------------------|-------------------------|
| Sureños (umbrella) | ⚡⚡⚡⚡⚡ Tier 5 | Florencia 13, MS-13, 18th Street, White Fence | Bloods, Crips, Latin Kings, Vice Lords    | —                       |
| Bloods             | ⚡⚡⚡⚡⚡ Tier 5 | Crips (some truces), Gangster Disciples       | Sureños, MS-13, 18th Street, Florencia 13 | —                       |
| Crips              | ⚡⚡⚡⚡⚡ Tier 5 | Bloods (local truces), GDs, Wah Ching         | Sureños, 18th Street                      | —                       |
| Florencia 13       | ⚡⚡⚡⚡ Tier 4   | Sureños, 18th Street                          | Bloods, Crips, Latin Kings                | 🛡️ Sureños              |
| MS-13              | ⚡⚡⚡⚡ Tier 4   | Sureños, 18th Street                          | Bloods, Crips, Vice Lords                 | 🛡️ Sureños              |
| 18th Street        | ⚡⚡⚡⚡ Tier 4   | MS-13, Florencia 13, Sureños                  | Bloods, Crips, Armenian Power             | 🛡️ Sureños              |
| Latin Kings        | ⚡⚡⚡⚡ Tier 4   | Vice Lords, Gangster Disciples                | Sureños, Florencia 13, 18th Street        | —                       |
| Gangster Disciples | ⚡⚡⚡ Tier 3     | Bloods, Latin Kings                           | Sureños, MS-13                            | —                       |
| Vice Lords         | ⚡⚡⚡ Tier 3     | Latin Kings                                   | Sureños, MS-13                            | —                       |
| Armenian Power     | ⚡⚡⚡ Tier 3     | Wah Ching (business), Vineland Boys           | 18th Street, MS-13                        | —                       |
| Asian Boyz         | ⚡⚡ Tier 2       | Wah Ching, TRG                                | MS-13, Sureños                            | —                       |
| White Fence        | ⚡⚡ Tier 2       | Sureños, Florencia 13                         | Bloods, Crips                             | 🛡️ Sureños              |
| Vineland Boys      | ⚡⚡ Tier 2       | Armenian Power                                | —                                         | 🛡️ Armenian Power       |
| Tiny Rascals (TRG) | ⚡⚡ Tier 2       | Asian Boyz                                    | Bloods, Crips                             | 🛡️ Asian Boyz (local)   |
| Wah Ching          | ⚡ Tier 1         | Armenian Power, Asian Boyz                    | —                                         | —                       |
| Avenues            | ⚡ Tier 1         | Florencia 13                                  | MS-13, 18th Street                        | 🛡️ Florencia 13         |
| Toonerville Rifa   | ⚡ Tier 1         | Avenues                                       | 18th Street, MS-13                        | 🛡️ Florencia 13         |
| Playboys           | ⚡ Tier 1         | —                                             | Latin Kings, Bloods                       | 🛡️ Sureños              |
| Dogtown            | ⚡ Tier 1         | Toonerville, Avenues                          | 18th Street                               | 🛡️ Avenues              |
| King Kobras        | ⚡ Tier 1         | Armenian Power (trade)                        | Latin Kings                               | —                       |

Let me know if you want a visual power map, faction flowchart, or gang war simulation sheet next.

## Thomas’s original implementation request

Same info but for gangs and now you know that they are Aldo placed in other states and cities there.

## Implementation map for Claude — editor clarification

**Where: Underworld → Gangs profiles and geographic branch records; city views, faction relations and hierarchy trees.**

Retain the complete 23-column Tier 2 and Tier 1 presence matrices (Gang, Tier and 21 cities), including every ✅/❌, and the 20-row L.A. power/relationship table. Use these to connect each organization to its local presence. Scope local leaders, power, alliances, enemies and protection to the relevant branch where appropriate. Preserve ambiguous icons rather than treating an emoji as a unique faction identifier. Wah Ching's tier differs across sources; resolve this explicitly.

# Batch 3 — 3. 💵 Luis Virelli personal finances and leadership succession

Certainly. Here's the complete and filled-in Financial Tab for Luis Virelli, based on the data provided and calculating all totals where appropriate.

✅ Luis Virelli — Character Finance Tab

💼 Basic Identity

| **Field**            | **Details**                                                 |
|----------------------|-------------------------------------------------------------|
| Name                 | Luis Virelli, 23 — South Central Los Angeles, CA            |
| Public Role          | Managing Director / Founder of 🕴️ Virelli Cultural Holdings |
| Organized Crime Role | Gino Il Seduto / The Pope of “⛪️ La Cattedrale”             |
| Tax Status           | Legally employed / Low-income self-reported                 |

🏢 Real Estate — Private Holdings

| **Type**              | **Owned** | **Location** | **Wealth Area** | **Property Name / Use** | **Property Value** | **Property Rent** |
|-----------------------|-----------|--------------|-----------------|-------------------------|--------------------|-------------------|
| All Real Estate Types | 0         | —            | —               | —                       | —                  | —                 |

💵 Total Rent Profit: \$0

🚗 Vehicles

| **Type**   | **Owned** | **Details** | **Value** |
|------------|-----------|-------------|-----------|
| Motorcycle | None      | —           | —         |
| Car        | None      | —           | —         |
| Boat       | None      | —           | —         |
| Helicopter | None      | —           | —         |
| Plane      | None      | —           | —         |

💳 Legal Financial Accounts

| **Type**     | **Location**   | **Institution**             | **Details** |
|--------------|----------------|-----------------------------|-------------|
| Bank Account | South L.A.     | Credit Union                | \$640       |
| Bank Account | Inglewood, CA  | Morrow Community Bank       | \$0         |
| Bank Account | San Ysidro, CA | El Camino Savings & Trust   | \$0         |
| Bank Account | Oakland, CA    | Blackstone Civic Credit     | \$0         |
| Bank Account | Las Vegas, NV  | Desert Sun Financial        | \$0         |
| Bank Account | Phoenix, AZ    | Western Ridge Bank          | \$0         |
| Bank Account | East L.A.      | La Raza Mutual Credit Union | \$0         |

Total Legal Bank Holdings: \$640

💳 Illegal Financial Accounts

<table>
<colgroup>
<col style="width: 29%" />
<col style="width: 23%" />
<col style="width: 23%" />
<col style="width: 23%" />
</colgroup>
<thead>
<tr class="header">
<th><strong>Type</strong></th>
<th><strong>Details</strong></th>
<th><strong>Crypto Amounts</strong></th>
<th><strong>Cash Worth</strong></th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Offshore Accounts</td>
<td>None</td>
<td>—</td>
<td>—</td>
</tr>
<tr class="even">
<td>Crypto Wallets</td>
<td>2 Wallets:<br />
- DarkToken Wallet<br />
- PhantomChain Wallet</td>
<td>None</td>
<td>$0</td>
</tr>
</tbody>
</table>

💵 Total Crypto Holdings: \$0

📈 (BTC @ \$113,000 · ETH @ \$4,000 · BNB @ \$1,000) — No balances held

💵 Liquid Assets

| **Type**            | **Amount** | **Description**                  |
|---------------------|------------|----------------------------------|
| On-Hand Cash        | \$400      | Daily use only; favors and moves |
| Stashed Cash        | None       | No formal reserves at this stage |
| Jewelry / Pawnables | None       | —                                |

### ✅ Financial Summary

\- Real Estate Holdings: \$0

\- Total Rent Profit: \$0/month

\- Legal Bank Accounts: \$640

\- Crypto Holdings: \$0

\- On-Hand Liquid Cash: \$400

\- Stashed Cash / Jewelry: None

💰 Total Known Assets (Legal + Liquid): \$1,040

Let me know if you want to add shell companies, laundering fronts, or update his crypto wallets with illicit flows.

## Thomas’s original implementation request

This is for Luis personal money but I do not know yet how to link it to the html file (we could put it into luis's tab) but when buying thinks and money on his personal account I do not know how we will do it because he can die and someone else can become head of La Cattedrsle., I need idea's)

## Implementation map for Claude — editor clarification

**Where: Luis's person profile → Finances; proposed extension to every character, with separate organization and holding accounts.**

Preserve all six original tables, the summary and the supplied \$640 bank + \$400 cash = \$1,040 asset total. The user requests ideas for ownership, purchases and playable leadership after death. The later proposal in this document is a recommendation, not an already approved mechanic. Keep account ownership distinct from permission to manage organization money and do not silently transfer all of Luis's personal assets to a successor.

# Personal finances and succession — proposal, not yet approved

Thomas asked for ideas in Batch 3 item 3. The following is the assistant’s proposed design from the discussion, retained as a proposal for Claude to evaluate against the HTML. Thomas has not separately approved these mechanics.

Give every character their own finances, and give La Cattedrale and each holding their own finances. Becoming leader changes authority over organizational funds; it does not automatically change who personally owns everything.

| **Record**                                     | **Where it belongs**    | **What happens when Luis dies**                                                |
|------------------------------------------------|-------------------------|--------------------------------------------------------------------------------|
| Luis’s bank accounts, cash and personal assets | Luis’s character record | Remain attached to his estate until an inheritance event resolves them         |
| La Cattedrale’s treasury and assets            | Organization record     | Continue existing; access passes according to the leadership succession system |
| Holding accounts and buildings                 | Relevant holding record | Continue existing; appointments and ownership follow the game’s holding rules  |
| New leader’s personal money                    | That character’s record | Remains their own balance                                                      |
| Player-controlled character                    | Player-control setting  | Switches to the chosen successor without replacing Luis’s historical record    |

Character profile → Finances: personal accounts, possessions, income and transactions.

La Cattedrale → Finance: organizational treasury, operations and reports.

Holdings → Accounts: each holding’s money, buildings and distributions.

Purchase popup: choose Buyer/Owner and Pay from, defaulting to the current context. Record transfers between personal and organizational accounts explicitly.

Succession event: appoint the new leader, update account permissions and vacancies, then resolve personal inheritance separately.

# Conflicts and missing definitions — do not alter the source tables

## Scenario chronology and starting state

Examples refer to October 2025, December 6, December 14–18 and January 2026. Captures, twelve street crews, seven owned properties, completed deals and vacant appointment instructions cannot all be assumed to describe the same fresh start. Keep reference examples separate from initial save-state decisions.

## Luis’s age

Family table: 22. Personal finance table: 23. Resolve the intended starting date and age.

## Family consistency

Danny is 14 and Nina is 13, while both are described as twins. Rosie is 24 while listed as their mother. Nonna’s recorded child relations do not fully align across all family rows. Preserve and flag rather than rewrite biographies.

## Repeated people and aliases

Arturo and Javier occur in multiple contact tables. Armando/Mando, Rosetta/Rosie and Lorenzo/Enzo are explicit or likely aliases. Nina Russo and Nina Virelli are distinct people. Do not merge people by a short first name alone. SimBox/Simbox and Pizzerias/Pizzarias are source spelling variations.

## Competing hierarchy roles

Big Aram and SimBox are both described as set commander of the same Burbank set. Clarify whether the structure has separate commands or whether one role needs adjustment.

## Gang Turf arithmetic

Tier 3 says +2 safe locations but 3 total after Tier 2’s 2 total. Tier 4’s listed totals add to 19, while Total Assets says 21. Preserve the originals and clarify whether additions or totals govern progression.

## Cartel asset totals

Several Total Assets entries do not equal the sum of listed HQs, warehouses, labs and plantations. For example, Tier 2 entries sum to 11, while the source total is 9. The heading says per state, while higher tiers span multiple states, nations and continents.

## Distribution totals and units

The six city rows do not match several projected totals. Their Golden Rocks figures sum to 2,795.5 kg, while the projected total says 4,075.5 kg; Cocaine sums to 1,550 kg. The projection period may differ from the city table. kg and liters cannot be combined into a weight ranking without an explicit game rule. Source observations and rankings also require reconciliation.

## Designer price versions

The first economic attachment contains higher Queens Powder, Gold Rocks and Liquid Gold prices and profits than the additional matrix. Preserve both versions and identify the intended baseline before implementing.

## Price labels and amounts

Heroin’s low-tier per-kg and per-g figures differ. Gold Rocks includes \$110,500/kg beside \$110/g. Liquid Gold tables label wholesale/value per kg while retail uses ml, and matrix Output (Liters) cells contain ml. Keep display units and game calculations explicit.

## Profit and payment accounting

Matrix Crew Payout and Net Profit generally split Gross Income 45/55. Startup cost, inventory acquisition and other expenses may not be included in that Net Profit. Define what each figure includes before applying further ledger deductions. Do not silently interpret the Crack ~75% prose as overriding its supplied rows.

## Source formatting defect

The first economic attachment has a Gold Rocks 25–50% second-tier Output value split across lines as “4.” and “0”. The source cell’s line break is retained in the Word table; Claude must identify the intended value before importing it.

## Production assumptions

The Queens Powder table labels 25/50/75/100% with x4/x3/x2/x1. Treat these as supplied game balancing values, not an instruction to derive a real-world process. Lab Cooking Crews counts and crew staffing counts need interpretation to avoid multiplying output twice. The finance example uses 16 kg per cocaine division crew versus 8 kg base in the reference table.

## Malformed property finance table

Gang Real Estate – L.A. has source values positioned under inconsistent headers. The Word table retains those cell positions and blanks; infer no corrected field mapping silently. Front values and overhead also differ between the property catalogue and the finance example.

## Revenue and expense totals

The finance example reports property overhead separately but its final cash calculation subtracts only known crew costs and La Eme’s cut. The clean revenue figure is gross with respect to the listed property overhead. Reconcile what should be deducted and which account owns each flow.

## Ownership and succession contradictions

Generic clauses state holdings own branches and DLRs have no equity, but the branch table uses Legal Owner (on paper) and Inherited By. The veto fallback transfers rights back to Luis even when the Managing Director may already be Luis. Keep the clauses as game source text and clarify the data-model interpretation, especially on Luis’s death.

## Vacancies versus named appointments

Named board/manager assignments are supplied alongside a request to begin with all appointment slots vacant. Preserve both, and apply the user’s starting-vacancy instruction without deleting the reference names.

## Gang tier and presence

Wah Ching is Tier 2 in the city matrix and Tier 1 in the L.A. power table. Some geographic cells are counterintuitive relative to a gang’s name. Retain all exact ✅/❌ entries; do not infer a city merely from the name.

## Shared emoji meanings

🩸 means blood relation in family context and Bloods in faction context. 🐍 appears with 18th Street, Asian Boyz and King Kobras. 👑, 🧨, 🐕, 🔥, 🔫, 🍾, 🧱 and ⚡ also have multiple uses. Use stable IDs and context rather than emoji-only identifiers. ✝️, ⛓️, 🏅 and 📜 need confirmation for exact personal-badge meanings.

## Partial geography and unverified reference estimates

The hub table lists 21 cities in 12 states, not all U.S. states. Missing hub cities, districts and demand quantities must remain explicit rather than being presented as supplied facts. Population, faction profit, chapter and status claims have not been independently fact-checked for this compilation.

## Missing HTML and related catalogues

No HTML game file, expanded vehicle list, current promotion implementation or complete existing flavour-text catalogue was attached in this conversation. Claude must inspect them when provided and identify actual insertion points rather than inventing function names.

## Icon and account definitions

The hub table’s standalone ✅ column does not define whether it means selected, active or major. The historical crypto prices are reference values with zero holdings, not current live quotes. Neither “None” nor a blank cell should be silently converted into a financial transaction.

# Icon legend — context matters

The following legend records supported contextual uses. A visual identity is not a globally unique organization ID. Personal badge meanings that are not explicitly defined remain unconfirmed. Keep the original emoji sequences beside names.

| **Icon(s)**                                | **Meaning or observed use**                                                                                                              | **Definition status**                                |
|--------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------|
| 🩸                                         | Blood relative in Family; Bloods in faction tables                                                                                       | Contextual                                           |
| 💍                                         | Family connection through marriage                                                                                                       | Supported by family rows                             |
| 🫂                                         | Friend or established personal connection                                                                                                | Supported by contact rows                            |
| 🧷                                         | Trust score                                                                                                                              | Explicit table label                                 |
| ✝️                                         | Appears with core family members and certain senior relatives                                                                            | Exact personal badge meaning unconfirmed             |
| ⛓️                                         | Appears with established contacts and with captured characters                                                                           | Exact contextual badge meaning unconfirmed           |
| 🏅 / 📜                                    | Alessio “Lex” Taviani’s name badges; 📜 also labels clauses                                                                              | Exact personal badge meanings unconfirmed            |
| 🧨 / 🐍                                    | 18th Street uses both; 🧨 also marks Westside Piru; 🐍 also Asian Boyz and King Kobras                                                   | Contextual                                           |
| 🧿                                         | Armenian Power contacts and Armenian deals                                                                                               | Supported                                            |
| 👑                                         | Latin Kings, a leadership label for Dante, and ATL Zone 3 Bloods                                                                         | Contextual                                           |
| 💙 / 📉                                    | Crips / Gangster Disciples in contacts                                                                                                   | Supported                                            |
| 🌶️ / ☠️ / 🦾 / 🧱                          | Florencia 13 / MS-13 / Sureños / White Fence; ☠️ also La Eme; 🧱 also geographic heading                                                 | Contextual                                           |
| 🍾 / 🐉 / 🐕 / 💥                          | Vineland Boys / Wah Ching / Tiny Rascals or Dogtown / Hoover Criminals                                                                   | Contextual faction labels                            |
| 💖 / 🛡️ / ⚡                               | Playboys / Avenues or protection / Toonerville or progression                                                                            | Contextual                                           |
| 🔥 / 🔫                                    | Grape Street or Junior Black Mafia / Rollin’ 30s or Philly Black Mafia                                                                   | Contextual                                           |
| 🔴 / 🦅 / 🦈 / 💀 / 🦂 / 🦁                | Detroit Highwaymen / Iron Riders / Sex Money Murder / Five Percenters or general gang heading / Charlotte Bloods set / Miami River Crips | Contextual                                           |
| 🏍️ / 🤝 / ⚔️                               | Biker organizations / deals, crews or allies / enemies or Cleveland Dawgz                                                                | Contextual                                           |
| ⚡ / 🌩️ / ☄️                               | Power progression tier families; repeat counts are meaningful                                                                            | Explicit tier labels                                 |
| 💊 / 💊💊 / 🧗‍♂️                             | Street-crew tiers or product area / second supplied tier / progression tracker                                                           | Contextual                                           |
| 🏩 / 🕵️ / 🛍️                               | Safe locations / trap locations / front businesses                                                                                       | Supported                                            |
| 🧠 / 🏦 / ⚗️ / 🌾                          | HQ / warehouses / labs / plantations; some also general headings                                                                         | Contextual                                           |
| 🧪 / 📦 / 🧾 / 🚤 / 🚚 / 🛡️ / 🩹           | Processing / division, cargo or yield / prepping / transport / logistics / security / pill-prepping finance category                     | Contextual                                           |
| 🍕 / 🥩 / 💋 / 🎶 / 🏨                     | Pizzerias / Nonna’s Cuts or Agrotek heading / Silk Vice / Club Santo Nero / hotels                                                       | Named businesses                                     |
| 🖋 / 🕊 / 🍷 / 🧊 / 🍾 / 📦                  | Law offices / church / Fedele Wines / cold storage / distributors / SuiteSupply                                                          | Named businesses; some symbols reused                |
| 🦆 / 🐓 / 🐐 / 🐷 / 🐄                     | Anatra Lago / Gallina Interna / Capra Nera / Porco Vero / Terra Gorda                                                                    | Named Agrotek branches                               |
| 💰 / 👤                                    | Wealth and population indicators; repetition indicates source scale                                                                      | Explicit table labels                                |
| ✅ / ❌                                    | Presence/absence in gang matrices; other uses include completion, empty values or undefined hub marker                                   | Contextual; do not equate every ❌ with numeric zero |
| TBD / TBA / ??? / Unknown / N/A / None / — | Different source placeholders, undiscovered identities and absence/not-applicable markers                                                | Retain their distinct context                        |
| ⛪ / ⛪️ / 🕴️ / ⚖️ / 🏛️ / 🏠 / 🏢           | La Cattedrale / holdings / legal or neutral area / institutions / family households / real estate                                        | Contextual headings                                  |
| 💨 / 💧 / 🧬 / 🔒 / 🔱 / 🏙️ / 💣           | Powder / liquid / designer or inheritance / control / observations / cities / source observation marker                                  | Source section markers                               |
| 📌 / 🗺️ / 📍 / 🚨 / 🔢 / 🔝 / 🏆           | Framework / geography / location or inventory / major products / totals / rank / rankings                                                | Source section markers                               |
| 💸 / 💵 / 💳 / 💼 / 🚗 / 📊 / 📈 / 🔹      | Deals/economics / money / accounts / identity / vehicles / overview / finances or trends / note marker                                   | Source section markers                               |
| 🥇 / 🥈 / 🥉 / 1️⃣–8️⃣                       | Projected product ranking symbols                                                                                                        | Source ranking markers                               |
| 🕳️ / 🏗️ / ➜                                | Underground connections / branch or construction structure / output transition marker                                                    | Source section and flow markers                      |
| ℹ️                                         | Requested Function & Cover information control                                                                                           | User-requested interface control                     |

Complete observed Unicode icon inventory (including variation-selector variants):

🕳️ 🧷 🐍 🧿 👑 ⛓️ 🏍️ 🏛️ ⚖️ 🫂 🍕 🥩 🤝 🧨 🩸 💙 📉 🌶️ ☠️ 🦾 🧱 ✝️ 🕴️ 🏠 💍 🗺️ 💰 👤 🔢 🔝 🥇 1️⃣ 🥈 2️⃣ 🥉 3️⃣ 4️⃣ 5️⃣ 6️⃣ 7️⃣ 8️⃣ 🧠 🔱 🏙️ 📈 💧 📍 🔥 💣 🏆 💊 🧬 💸 🔹 ✅ 🧪 🧗‍♂️ 📌 ⚡ 🌾 🌩️ ☄️ 📦 💨 ⚗️ ➜ ⛪ 🏩 🏢 💋 🎶 🏨 🖋 🕊 🏦 🍷 🧊 🍾 🦆 🐓 🐐 🐷 🐄 🔒 📜 🛡️ 🏗️ 🚚 🧾 🚤 ❌ ⛪️ 🕵️ 🛍️ 📊 🩹 🏅 💵 🚨 🐉 🐕 🔫 💥 💖 🔴 🦅 🦈 💀 🦂 ⚔️ 🦁 💼 🚗 💳

# Coverage and preservation check

All twelve numbered subjects and all four uploaded text attachments are included. Source tables are native Word tables. Each table’s saved row count, column count and cell text is checked against the parsed source used to construct it. Source prose and original personal requests are likewise checked after saving. Original uploaded attachment bytes are retained unchanged in the document package as archival source parts; the readable tables above are the primary content.

| **Section/source**                         | **Tables** | **Data rows** | **Cells** |
|--------------------------------------------|------------|---------------|-----------|
| b1_1 — Chat source                         | 6          | 17            | 115       |
| b1_2 — Geplakte tekst(20261202-171313).txt | 4          | 35            | 195       |
| b1_3 — Geplakte tekst (2).txt              | 6          | 32            | 228       |
| b1_4 — Chat source                         | 2          | 14            | 104       |
| b1_4 — Geplakte tekst (3).txt              | 17         | 101           | 779       |
| b1_4 — Geplakte tekst(20261202-172129).txt | 10         | 74            | 609       |
| b2_1 — Chat source                         | 12         | 63            | 480       |
| b2_2 — Chat source                         | 0          | 0             | 0         |
| b2_3 — Chat source                         | 13         | 42            | 205       |
| b2_4 — Chat source                         | 8          | 35            | 298       |
| b2_5 — Chat source                         | 9          | 36            | 230       |
| b3_1 — Chat source                         | 4          | 50            | 348       |
| b3_2 — Chat source                         | 3          | 44            | 703       |
| b3_3 — Chat source                         | 6          | 22            | 104       |
| TOTAL SOURCE CONTENT                       | 100        | 565           | 4398      |

Preserved intentionally: repeated contact appearances; twelve identical L.A. street rows; blank cells; all placeholder rows; competing economic versions; unusual city-presence entries; the source line break inside the Gold Rocks output cell; and the misaligned source property-finance cells. No source prices, balances or tiers have been silently corrected.

Presentation conversion: Markdown table separators become Word grid structure; Markdown emphasis becomes normal/bold text; HTML line-break notation becomes paragraph line breaks. Page sizes are wider for the 23-column presence matrices so all city columns remain readable. These are formatting conversions, not changes to game data.
