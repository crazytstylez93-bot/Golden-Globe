# The music build brief (his, 29 December 2026), built in v321c

**Since v374 the game runs the engine of `docs/NEW_MUSIC_ENGINE.md`. Before that, since v324, his newer engine** (a full song with intro, verses, choruses, bridge and outro; the clip is the chorus alone). The record on the pop-up behind a song's name = 60 seconds, a record icon = 15.

As built, and where it differs: `docs/CODE_MAP.md` › v321c, `docs/DECISIONS.md`. The real artists in the tables are references for the sound only and never stand in the game.

Task for the other chat: put playable music into the game. Tapping a single's disc opens a pop-up that plays the song at once, with a left-to-right bar and moving, shaded music notes. Make it fun.

# Files

| **File**                             | **What to do with it**                                                                                        |
|--------------------------------------|---------------------------------------------------------------------------------------------------------------|
| golden_music_engine.js               | Paste into the game as one script block, after the samples.                                                   |
| golden_music_samples.js              | Instrument recordings, about 7 MB on a few very long lines. Do not open or print it; insert it with a script. |
| Golden Globe record player test.html | Working reference. Open it to hear every style.                                                               |

The game stays one HTML file: about 14 MB now, about 21 MB with the music. Follow the game's own rules files (GOLDEN_RULES.md, CLAUDE.md) and its versioned-wrapper way of adding code.

# Rules agreed

- A tap plays all of the song's instruments at once. Clip of 15 seconds; a full song of about 1 minute is possible (len: 60).

- A song is decided when it is recorded and never changes. Gold, platinum and diamond change only the disc and colors.

- The artist's level decides how many instruments a song gets.

- Songs of one subgenre must still sound different from each other.

- All music is original. Real artists are style references only: no copied or slightly altered real songs, and no real names on game artists or songs.

- No audio is saved per song: only subgenre, level and seed.

- Keep the instrument and drum credits (top of the engine file) somewhere visible in the game.

# Artist profile

Each artist gets one genre, one subgenre and 3 to 5 themes. Example: Hip-hop, Boom bap (90s): Street life, Struggle, Loyalty, City.

Suggested, not yet decided: a song on one of the artist's own themes gets a quality bonus.

Shared themes (20), so artists of different genres can match: Street life, Hustle, Money, Struggle, Come-up, Loyalty, Family, Love, Heartbreak, Loss, Party, Dance, Seduction, Flex, Summer, City, Faith, Ambition, Freedom, Nostalgia.

# Artist level and instruments

| **Level** | **Full band** | **1 part left out** | **2 parts left out** |
|-----------|---------------|---------------------|----------------------|
| 0 Rookie  | 15%           | 15%                 | 70%                  |
| 1 Rising  | 25%           | 60%                 | 15%                  |
| 2 Star    | 80%           | 20%                 | 0%                   |
| 3 Legend  | 100%          | 0%                  | 0%                   |

Drums (where the style has them), bass and melody are never removed. Two parts can use the same instrument, so the instrument count can be one lower than the part count.

# Where it plugs in

Found in the copy GOLDEN_GLOBE_1.html. Check these against the current main file before editing.

1.  Songs are created at V.sg.push(S). There, add S.ms={sub:A.sub,level:…,seed:…} once, with a random whole number as seed.

2.  The artist there is A, with A.gn (genre) and A.st (stars 1 to 5). Suggested level mapping: 1 star = 0, 2 = 1, 3 or 4 = 2, 5 = 3.

3.  Give every artist a fixed sub (0 to 9) and themes. Artists in old saves need them filled in once.

4.  The song pop-up is song317(id), opened through songP290. Its disc marks have the class lp290 (l1, l2, l3) and the cover picture sits above. Make the disc or cover tappable, also for a plain single with no award.

5.  On tap call: GGMusic.open({genre:s.g, sub:s.ms.sub, level:s.ms.level, seed:s.ms.seed}, {title:s.t, award:s.ct\|\|0})

6.  Old songs and rival songs have no s.ms: derive sub, level and seed from a stable hash of s.id and save it.

7.  Call GGMusic.stop() if the game closes its own pop-ups. The player is a separate dialog with the id ggm.

GGMusic accepts the game's genre keys: hip, trap, span, reg, lat, cor, rnb, afro, house, pop. sub is the row number (0 to 9) in the tables below.

Once songs are saved, do not change the style tables or the generator in the engine: the same seed would then give a different song.

# Test before calling it done

- No console errors on a new game and on an old save.

- The same single sounds the same after reload and after reaching gold.

- Tap works on a phone; closing the pop-up stops the sound.

Status: the engine loaded and opened its player inside a copy of the game with no errors, but it is not yet wired to the song screens. All 100 styles produce sound in automated checks. Nobody on the build side has listened to them, so judge the sound by ear.

# Subgenres, references and themes

References are from general knowledge, not a chart ranking.

## Hip-hop (hip)

| **\#** | **Subgenre**   | **References**                                                         | **Themes**                           |
|--------|----------------|------------------------------------------------------------------------|--------------------------------------|
| 0      | Boom bap (90s) | Mobb Deep, Nas, The Notorious B.I.G., Wu-Tang Clan, Gang Starr         | Street life, Struggle, Loyalty, City |
| 1      | G-funk         | Dr. Dre, Snoop Dogg, Warren G, Nate Dogg, DJ Quik                      | Street life, Summer, Loyalty, City   |
| 2      | Gangsta rap    | Eazy-E, N.W.A, Ice Cube, Tupac, 50 Cent                                | Street life, Freedom, City, Hustle   |
| 3      | Conscious      | Kendrick Lamar, J. Cole, Common, Mos Def, Talib Kweli                  | Struggle, Faith, Freedom, Family     |
| 4      | Jazz rap       | A Tribe Called Quest, De La Soul, Digable Planets, Guru, The Roots     | City, Nostalgia, Ambition            |
| 5      | Southern       | OutKast, UGK, Scarface, Ludacris, Goodie Mob                           | City, Freedom, Party                 |
| 6      | Crunk          | Lil Jon, Ying Yang Twins, Three 6 Mafia, Trillville, Crime Mob         | Party, Dance, Seduction              |
| 7      | Pop rap        | Eminem, Will Smith, Nelly, Flo Rida, Macklemore                        | Flex, Party, Freedom                 |
| 8      | Cloud rap      | A\$AP Rocky, Lil B, Clams Casino, Yung Lean, Main Attrakionz           | Flex, Money, Come-up                 |
| 9      | Memphis rap    | Three 6 Mafia, Project Pat, Gangsta Boo, 8Ball & MJG, Tommy Wright III | Street life, Party, Hustle           |

## Trap and drill (trap)

| **\#** | **Subgenre**   | **References**                                                | **Themes**                   |
|--------|----------------|---------------------------------------------------------------|------------------------------|
| 0      | Atlanta trap   | T.I., Jeezy, Gucci Mane, Migos, 2 Chainz                      | Hustle, Money, City, Flex    |
| 1      | Melodic trap   | Future, Lil Uzi Vert, Young Thug, Juice WRLD, Gunna           | Heartbreak, Loss, Flex       |
| 2      | Rage           | Playboi Carti, Trippie Redd, Yeat, Ken Carson, Destroy Lonely | Party, Flex, Freedom         |
| 3      | Dark trap      | 21 Savage, Metro Boomin, Southside, Key Glock, Young Nudy     | Street life, Money, Loyalty  |
| 4      | Trap metal     | Scarlxrd, ZillaKami, City Morgue, Ghostemane, Bones           | Freedom, Struggle, Loss      |
| 5      | Chicago drill  | Chief Keef, G Herbo, Lil Durk, King Von, Lil Reese            | Street life, Loyalty, City   |
| 6      | UK drill       | Headie One, Digga D, Central Cee, K-Trap, Unknown T           | Street life, Hustle, Come-up |
| 7      | Brooklyn drill | Pop Smoke, Fivio Foreign, Sheff G, Sleepy Hallow, 22Gz        | Flex, City, Loyalty          |
| 8      | Bronx drill    | Ice Spice, Kay Flock, B-Lovee, Dougie B, Sha EK               | Flex, Party, City            |
| 9      | Sexy drill     | Cash Cobain, Chow Lee, Bay Swag, Kenzo B, Don Toliver         | Seduction, Dance, Summer     |

## Spanglish rap (span)

| **\#** | **Subgenre**          | **References**                                                                   | **Themes**                  |
|--------|-----------------------|----------------------------------------------------------------------------------|-----------------------------|
| 0      | Nuyorican boom bap    | Big Pun, Fat Joe, The Beatnuts, Cuban Link, Hurricane G                          | City, Flex, Seduction       |
| 1      | Chicano rap           | Kid Frost, Lil Rob, Mr. Capone-E, A Lighter Shade of Brown, Proper Dos           | Family, City, Freedom       |
| 2      | West Coast Latin      | Cypress Hill, Psycho Realm, Delinquent Habits, South Park Mexican, Down AKA Kilo | Street life, City, Party    |
| 3      | Miami party rap       | Pitbull, Flo Rida, Trick Daddy, DJ Laz, Pretty Ricky                             | Party, Dance, Summer        |
| 4      | Texas Mexican rap     | That Mexican OT, Chingo Bling, South Park Mexican, Baby Bash, Lucky Luciano      | Flex, Money, City           |
| 5      | Latin trap            | Anuel AA, Bad Bunny, Ozuna, Eladio Carrión, Arcángel                             | Heartbreak, Seduction, Love |
| 6      | Boogaloo trap         | Cardi B, Messiah, French Montana, Anuel AA, J Balvin                             | Flex, Money, Come-up        |
| 7      | R&B crossover         | Fat Joe, Ja Rule, N.O.R.E., Baby Bash, Frankie J                                 | Love, Seduction, Loyalty    |
| 8      | Conscious Spanish rap | Residente, Calle 13, Nach, Ana Tijoux, Canserbero                                | Family, Nostalgia, Loss     |
| 9      | Bilingual anthem      | N.O.R.E., Pitbull, Daddy Yankee, Nina Sky, Snow Tha Product                      | City, Party, Family         |

## Reggaeton and dembow (reg)

| **\#** | **Subgenre**      | **References**                                                          | **Themes**                   |
|--------|-------------------|-------------------------------------------------------------------------|------------------------------|
| 0      | Old-school perreo | Daddy Yankee, Don Omar, Wisin & Yandel, Ivy Queen, Héctor "El Father"   | Party, Dance, Freedom        |
| 1      | Underground 90s   | Tego Calderón, DJ Playero, DJ Nelson, Baby Rasta & Gringo, Vico C       | Street life, Party, City     |
| 2      | Romantic          | Nicky Jam, Zion & Lennox, Ozuna, Chencho Corleone, Reik                 | Love, Heartbreak             |
| 3      | Pop reggaeton     | J Balvin, Maluma, Manuel Turizo, Sebastián Yatra, CNCO                  | Party, Dance, Summer         |
| 4      | Female power      | Karol G, Ivy Queen, Natti Natasha, Becky G, Young Miko                  | Flex, Ambition, Freedom      |
| 5      | Sad perreo        | Feid, Mora, Rauw Alejandro, Myke Towers, Quevedo                        | Heartbreak, Nostalgia, Party |
| 6      | Neoperreo         | Tokischa, Ms Nina, Tomasa del Real, La Goony Chonga, Isabella Lovestory | Seduction, Freedom, Dance    |
| 7      | Dominican dembow  | El Alfa, Rochy RD, Chimbala, Tokischa, Kiko El Crazy                    | Party, Dance, Flex           |
| 8      | Reggaeton mexa    | El Bogueto, Bellakath, El Malilla, Yeri Mua, Dani Flow                  | Come-up, City, Party         |
| 9      | Argentine RKT     | L-Gante, Callejero Fino, La Joaqui, DT.Bilardo, Perro Primo             | Street life, Party, Come-up  |

## Latin (lat)

| **\#** | **Subgenre**   | **References**                                                                        | **Themes**                  |
|--------|----------------|---------------------------------------------------------------------------------------|-----------------------------|
| 0      | Salsa          | Marc Anthony, Héctor Lavoe, Celia Cruz, Rubén Blades, Willie Colón                    | Freedom, Dance, Faith       |
| 1      | Bachata        | Romeo Santos, Juan Luis Guerra, Prince Royce, Aventura, Antony Santos                 | Seduction, Love             |
| 2      | Merengue       | Elvis Crespo, Wilfrido Vargas, Johnny Ventura, Olga Tañón, Sergio Vargas              | Dance, Party, Seduction     |
| 3      | Cumbia         | Los Ángeles Azules, Selena, Celso Piña, La Sonora Dinamita, Grupo Cañaveral           | Love, Nostalgia, Dance      |
| 4      | Bolero         | Luis Miguel, Los Panchos, Armando Manzanero, Lucho Gatica, Omara Portuondo            | Love, Heartbreak, Nostalgia |
| 5      | Latin pop      | Shakira, Ricky Martin, Enrique Iglesias, Jennifer Lopez, Luis Fonsi                   | Dance, Seduction, Summer    |
| 6      | Son cubano     | Buena Vista Social Club, Compay Segundo, Benny Moré, Ibrahim Ferrer, Septeto Nacional | Nostalgia, City             |
| 7      | Vallenato      | Carlos Vives, Diomedes Díaz, Silvestre Dangond, Jorge Celedón, Los Diablitos          | City, Loyalty, Nostalgia    |
| 8      | Tango          | Carlos Gardel, Astor Piazzolla, Aníbal Troilo, Julio Sosa, Roberto Goyeneche          | Heartbreak, Money, Loss     |
| 9      | Brazilian funk | Anitta, Ludmilla, MC Kevin o Chris, Kevinho, Pedro Sampaio                            | Party, Dance, City          |

## Corridos (cor)

| **\#** | **Subgenre**        | **References**                                                                                     | **Themes**                    |
|--------|---------------------|----------------------------------------------------------------------------------------------------|-------------------------------|
| 0      | Traditional corrido | Los Tigres del Norte, Los Tucanes de Tijuana, Los Cadetes de Linares, Antonio Aguilar, Ramón Ayala | Hustle, Loyalty, Loss         |
| 1      | Chalino style       | Chalino Sánchez, Saúl Viera, Adán Sánchez, El Chapo de Sinaloa, Lupillo Rivera                     | Love, Nostalgia, Loss         |
| 2      | Tumbados            | Natanael Cano, Junior H, Dan Sanchez, Herencia de Patrones, Ovi                                    | Come-up, Love, Flex           |
| 3      | Bélicos             | Peso Pluma, Luis R Conriquez, Tito Double P, Gabito Ballesteros, Fuerza Regida                     | Street life, Loyalty, Money   |
| 4      | Alterados           | Gerardo Ortiz, El Komander, Larry Hernández, Alfredo Ríos, Los Buknas de Culiacán                  | Street life, Flex, Loyalty    |
| 5      | Sad sierreño        | Ivan Cornejo, DannyLux, Eslabon Armado, Yahritza y Su Esencia, Ed Maverick                         | Heartbreak, Loss              |
| 6      | Sierreño            | Eslabon Armado, Ariel Camacho, T3R Elemento, Lenin Ramírez, Xavi                                   | Love, Seduction               |
| 7      | Norteño cumbia      | Grupo Frontera, Intocable, Bronco, Pesado, La Leyenda                                              | Heartbreak, Nostalgia, Dance  |
| 8      | Banda               | Banda MS, Banda El Recodo, La Arrolladora, Julión Álvarez, Christian Nodal                         | Love, Family                  |
| 9      | Ranchera            | Vicente Fernández, Pedro Infante, José Alfredo Jiménez, Juan Gabriel, Alejandro Fernández          | Heartbreak, Nostalgia, Family |

## R&B, soul and jazz (rnb)

| **\#** | **Subgenre**    | **References**                                                                  | **Themes**                  |
|--------|-----------------|---------------------------------------------------------------------------------|-----------------------------|
| 0      | Classic soul    | Marvin Gaye, Aretha Franklin, Otis Redding, Sam Cooke, Al Green                 | Struggle, Faith, Family     |
| 1      | Motown          | The Temptations, The Supremes, Stevie Wonder, Smokey Robinson, The Jackson 5    | Love, Summer                |
| 2      | Funk            | James Brown, Earth, Wind & Fire, Parliament, Sly & the Family Stone, Rick James | Party, Dance, Nostalgia     |
| 3      | Vocal jazz      | Ella Fitzgerald, Billie Holiday, Nat King Cole, Sarah Vaughan, Louis Armstrong  | Summer, Family, Nostalgia   |
| 4      | Smooth jazz     | Grover Washington Jr., George Benson, Sade, Kenny G, Bob James                  | Love, Seduction             |
| 5      | New jack swing  | Bobby Brown, Guy, Bell Biv DeVoe, Keith Sweat, Janet Jackson                    | Freedom, Flex, Dance        |
| 6      | 90s R&B         | TLC, Aaliyah, Usher, Mary J. Blige, Boyz II Men                                 | Ambition, Love, Freedom     |
| 7      | Neo soul        | D'Angelo, Erykah Badu, Lauryn Hill, Maxwell, Jill Scott                         | Love, Seduction             |
| 8      | Alternative R&B | Frank Ocean, The Weeknd, SZA, Miguel, Solange                                   | Heartbreak, Nostalgia       |
| 9      | Trap soul       | Bryson Tiller, PartyNextDoor, 6lack, Summer Walker, Tory Lanez                  | Seduction, Heartbreak, Flex |

## Afrobeats and dancehall (afro)

| **\#** | **Subgenre**      | **References**                                                        | **Themes**               |
|--------|-------------------|-----------------------------------------------------------------------|--------------------------|
| 0      | Afropop           | Wizkid, Davido, Tiwa Savage, Mr Eazi, Yemi Alade                      | Seduction, Summer, Love  |
| 1      | Afrofusion        | Burna Boy, Tems, Omah Lay, Fireboy DML, BNXN                          | Heartbreak, Struggle     |
| 2      | Afrorave          | Rema, Ayra Starr, Ruger, CKay, Kizz Daniel                            | Seduction, Dance, Love   |
| 3      | Popiano           | Tyla, Focalistic, Uncle Waffles, Kabza De Small, DJ Maphorisa         | Dance, Seduction, Summer |
| 4      | Street pop        | Asake, Seyi Vibez, Zinoleesky, Portable, Olamide                      | Come-up, Faith, Hustle   |
| 5      | Afrobeat          | Fela Kuti, Femi Kuti, Seun Kuti, Tony Allen, Antibalas                | Freedom, Struggle, City  |
| 6      | Highlife pop      | Flavour, Kuami Eugene, KiDi, Bisa Kdei, Adekunle Gold                 | Love, Family, Party      |
| 7      | Afroswing         | J Hus, NSG, Kojo Funds, Not3s, Yxng Bane                              | Flex, City, Money        |
| 8      | Classic dancehall | Chaka Demus & Pliers, Shabba Ranks, Buju Banton, Yellowman, Super Cat | City, Dance              |
| 9      | Dancehall pop     | Sean Paul, Shaggy, Popcaan, Vybz Kartel, Shenseea                     | Party, Summer, Seduction |

## House and electronic (house)

| **\#** | **Subgenre**  | **References**                                                        | **Themes**               |
|--------|---------------|-----------------------------------------------------------------------|--------------------------|
| 0      | Deep house    | Mr. Fingers, Kerri Chandler, Frankie Knuckles, Moodymann, Lane 8      | Freedom, Faith, Dance    |
| 1      | French house  | Daft Punk, Cassius, Modjo, Stardust, Bob Sinclar                      | Party, Dance, Freedom    |
| 2      | Tech house    | Fisher, Chris Lake, John Summit, Green Velvet, Jamie Jones            | Party, Dance             |
| 3      | Afro house    | Black Coffee, Keinemusik, Shimza, Culoe De Song, Enoo Napa            | Freedom, Summer, Dance   |
| 4      | UK garage     | Craig David, Artful Dodger, MJ Cole, So Solid Crew, DJ EZ             | Love, Seduction, City    |
| 5      | Techno        | Jeff Mills, Carl Cox, Richie Hawtin, Charlotte de Witte, Amelie Lens  | City, Dance, Freedom     |
| 6      | Trance        | Tiësto, Armin van Buuren, Paul van Dyk, Ferry Corsten, Above & Beyond | Faith, Loss, Ambition    |
| 7      | Big room      | Martin Garrix, Hardwell, Dimitri Vegas & Like Mike, W&W, Afrojack     | Party, Ambition          |
| 8      | Drum and bass | Pendulum, Goldie, Andy C, Chase & Status, Netsky                      | City, Freedom, Party     |
| 9      | Dubstep       | Skrillex, Excision, Skream, Benga, Rusko                              | Freedom, Struggle, Party |

## Pop, rock and country (pop)

| **\#** | **Subgenre**    | **References**                                                              | **Themes**                  |
|--------|-----------------|-----------------------------------------------------------------------------|-----------------------------|
| 0      | Dance pop       | Dua Lipa, Madonna, Lady Gaga, Rihanna, Katy Perry                           | Dance, Love, Summer         |
| 1      | Synth pop       | The Weeknd, Depeche Mode, a-ha, Pet Shop Boys, Eurythmics                   | Love, City, Nostalgia       |
| 2      | Teen pop        | Britney Spears, NSYNC, Backstreet Boys, Justin Bieber, Olivia Rodrigo       | Love, Heartbreak            |
| 3      | Arena rock      | Queen, Bon Jovi, AC/DC, Journey, Def Leppard                                | Ambition, Freedom, Loyalty  |
| 4      | Grunge          | Nirvana, Pearl Jam, Soundgarden, Alice in Chains, Stone Temple Pilots       | Freedom, Struggle           |
| 5      | Pop punk        | Green Day, blink-182, Sum 41, The Offspring, Paramore                       | Struggle, Freedom, Come-up  |
| 6      | Indie rock      | Arctic Monkeys, The Strokes, The Killers, Franz Ferdinand, Kings of Leon    | Seduction, Heartbreak, City |
| 7      | Classic country | Johnny Cash, Willie Nelson, Dolly Parton, Hank Williams, Merle Haggard      | Love, Faith, Struggle       |
| 8      | Country pop     | Shania Twain, Taylor Swift, Keith Urban, Carrie Underwood, Kelsea Ballerini | Freedom, Party, Flex        |
| 9      | Country trap    | Lil Nas X, Shaboozey, Breland, Blanco Brown, RMR                            | Come-up, Flex, Freedom      |
