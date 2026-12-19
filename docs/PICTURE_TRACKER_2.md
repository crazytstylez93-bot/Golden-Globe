# GOLDEN GLOBE — Picture tracker 2 (after the first 206)

Written by `node tools/people_prompts.js` from the game itself (v185, Session 112). The first tracker (`docs/PICTURE_TRACKER.md`, groups 1–9) is complete: 206 / 206 pictures are in `images/banners/`. This tracker continues with batch 44. The description of every picture below: `docs/PICTURES_2.md`.

## Progress — 0/320 generated (0.0%)

| Group | Category | Generated | Total | Batch range | Folder |
|---:|---|---:|---:|---|---|
| 10 | New story and moment pictures | 0 | 13 | 44–46 | `images/banners/` |
| 11 | The Virelli family (adults) | 0 | 27 | 47–52 | `images/people/` |
| 12 | Contacts and first recruits | 0 | 51 | 53–63 | `images/people/` |
| 13 | Named street bosses — the same in every game | 0 | 42 | 64–72 | `images/people/` |
| 14 | Pool — the gangs | 0 | 97 | 73–92 | `images/people/` |
| 15 | Pool — the motorcycle clubs | 0 | 28 | 93–98 | `images/people/` |
| 16 | Pool — organised crime | 0 | 62 | 99–111 | `images/people/` |

## Art direction — applies to every new image

- **Group 10 (banners):** as groups 1–9 — 1920 × 1080 WebP, 16:9, exact filenames in `images/banners/`, the same 2026 Italian-American painted look; espresso, bordeaux, antique gold.
- **Groups 11–16 (portraits):** 1000 × 1200 WebP (5:6, upright), head and shoulders, the face in the upper middle, exact filenames in `images/people/`. The same painted look as the banners; a night street or a dim room out of focus behind. No text, no real insignia, no real person's likeness.
- **Named people (groups 11–13)** are the same in every game: one picture each, under the person's name. Keep a named person the same wherever he or she already stands in a banner.
- **The pools (groups 14–16):** the people of the gangs, the clubs and the syndicates (8483 in a game) get new names and looks in every new game, so they cannot have a picture by name. They share pool pictures by kind, origin, gender and age (`y` 18–29, `m` 30–49, `o` 50 and older); the game deals a pool's pictures out by name. Any number works — `_01` alone already gives every person of that pool a face. Make the faces of one pool clearly different from each other.
- **Family Firewall:** only adults get a portrait. The 5 children of the family are left out on purpose.
- After adding files: `python3 tools/pictures.py` (or in the game: Menu › Pictures › 👤 PEOPLE › 🔍 LOOK AGAIN).

## What the look over the game found

- **Has a picture row now (group 10):** the opening story (until `story_open.webp` is made it shows `m_newgame.webp`); the first house in a new city, in a new state and on each continent (a new country uses `m_country.webp` of group 9); the hold in a city passing 25 · 50 · 75 · 100 %.
- **Made, but still without a card in the game:** The feast (`m_feast.webp`), The front page (`m_paper.webp`), Where it begins (`m_newgame.webp`), The end (`m_gameover.webp`).
- **Would be worth a picture later (no file name yet — each needs a small version first):** one picture a city for the city page (94 cities; now all share `pop_city.webp`), one a country and a continent for the map's panels, the side stories raised outside the story list (the quests, the home visits, the RICO case, the blood feud), the products of the Plug, the vehicles of the fleet, an emblem for each rival organisation.

## Full checklist — preserve the exact order

### Group 10 — New story and moment pictures (0/13)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 44 | The first night | `story_open.webp` | Pending |
| 2 | 44 | The first house in a city | `m_first_city.webp` | Pending |
| 3 | 44 | The first house in a state | `m_first_state.webp` | Pending |
| 4 | 44 | The first house in North America | `m_cont_na.webp` | Pending |
| 5 | 44 | The first house in South America | `m_cont_sa.webp` | Pending |
| 6 | 45 | The first house in Europe | `m_cont_eu.webp` | Pending |
| 7 | 45 | The first house in Africa | `m_cont_af.webp` | Pending |
| 8 | 45 | The first house in Asia | `m_cont_as.webp` | Pending |
| 9 | 45 | The first house in Oceania | `m_cont_oc.webp` | Pending |
| 10 | 45 | A quarter of a city | `m_hold_25.webp` | Pending |
| 11 | 46 | Half of a city | `m_hold_50.webp` | Pending |
| 12 | 46 | Three quarters of a city | `m_hold_75.webp` | Pending |
| 13 | 46 | The whole city | `m_hold_100.webp` | Pending |

### Group 11 — The Virelli family (adults) (0/27)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 47 | Luis Virelli | `luis_virelli.webp` | Pending |
| 2 | 47 | Nonna “Mamma Lupa” Virelli | `nonna_mamma_lupa_virelli.webp` | Pending |
| 3 | 47 | Aunt Lucia Virelli | `aunt_lucia_virelli.webp` | Pending |
| 4 | 47 | Uncle Paolo Virelli | `uncle_paolo_virelli.webp` | Pending |
| 5 | 47 | Elena Virelli | `elena_virelli.webp` | Pending |
| 6 | 48 | Aunt Sofia Virelli | `aunt_sofia_virelli.webp` | Pending |
| 7 | 48 | Alessandro Virelli | `alessandro_virelli.webp` | Pending |
| 8 | 48 | Aunt Carmela “Mel” Virelli | `aunt_carmela_mel_virelli.webp` | Pending |
| 9 | 48 | Vincent Virelli | `vincent_virelli.webp` | Pending |
| 10 | 48 | Marco Virelli | `marco_virelli.webp` | Pending |
| 11 | 49 | Serena Virelli | `serena_virelli.webp` | Pending |
| 12 | 49 | Angelo Virelli | `angelo_virelli.webp` | Pending |
| 13 | 49 | Rosetta “Rosie” Virelli | `rosetta_rosie_virelli.webp` | Pending |
| 14 | 49 | Lorenzo “Enzo” Virelli | `lorenzo_enzo_virelli.webp` | Pending |
| 15 | 49 | Armando “Mando” Virelli | `armando_mando_virelli.webp` | Pending |
| 16 | 50 | Francesco “Frankie” Virelli | `francesco_frankie_virelli.webp` | Pending |
| 17 | 50 | Noah Virelli | `noah_virelli.webp` | Pending |
| 18 | 50 | Lina Virelli | `lina_virelli.webp` | Pending |
| 19 | 50 | Uncle Rocco Virelli | `uncle_rocco_virelli.webp` | Pending |
| 20 | 50 | Silvana Virelli | `silvana_virelli.webp` | Pending |
| 21 | 51 | Toni Virelli | `toni_virelli.webp` | Pending |
| 22 | 51 | Leo Virelli | `leo_virelli.webp` | Pending |
| 23 | 51 | Uncle Gio Virelli | `uncle_gio_virelli.webp` | Pending |
| 24 | 51 | Carla Virelli | `carla_virelli.webp` | Pending |
| 25 | 51 | Nico Virelli | `nico_virelli.webp` | Pending |
| 26 | 52 | Stella Virelli | `stella_virelli.webp` | Pending |
| 27 | 52 | Chiara Virelli | `chiara_virelli.webp` | Pending |

### Group 12 — Contacts and first recruits (0/51)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 53 | Salvatore “Sal” Bianchi | `salvatore_sal_bianchi.webp` | Pending |
| 2 | 53 | Adriano “Adri” Romano | `adriano_adri_romano.webp` | Pending |
| 3 | 53 | Vittorio “Vic” Bellini | `vittorio_vic_bellini.webp` | Pending |
| 4 | 53 | Silvano “Silk” Grimaldi | `silvano_silk_grimaldi.webp` | Pending |
| 5 | 53 | Alessio “Lex” Taviani | `alessio_lex_taviani.webp` | Pending |
| 6 | 54 | Ennio “Red Jack” Vitale | `ennio_red_jack_vitale.webp` | Pending |
| 7 | 54 | Dante “Bloodline” Costa | `dante_bloodline_costa.webp` | Pending |
| 8 | 54 | Bruno “Ghost” Arpino | `bruno_ghost_arpino.webp` | Pending |
| 9 | 54 | Donato “Doni” Mancini | `donato_doni_mancini.webp` | Pending |
| 10 | 54 | Rocco “Knives” Mariani | `rocco_knives_mariani.webp` | Pending |
| 11 | 55 | Luca “Bricks” Nardone | `luca_bricks_nardone.webp` | Pending |
| 12 | 55 | Mateo “El Mago” Ramos | `mateo_el_mago_ramos.webp` | Pending |
| 13 | 55 | Arturo “Art” Velásquez | `arturo_art_velasquez.webp` | Pending |
| 14 | 55 | Felix “Flick” Mendoza | `felix_flick_mendoza.webp` | Pending |
| 15 | 55 | Mateo “Machete” Garza | `mateo_machete_garza.webp` | Pending |
| 16 | 56 | Lorenzo “Zo” Peña | `lorenzo_zo_pena.webp` | Pending |
| 17 | 56 | Emilio Rivera | `emilio_rivera.webp` | Pending |
| 18 | 56 | Isandro “Ice” Mena | `isandro_ice_mena.webp` | Pending |
| 19 | 56 | Ruben “Rook” Hernández | `ruben_rook_hernandez.webp` | Pending |
| 20 | 56 | Javier “Javi” Delgado | `javier_javi_delgado.webp` | Pending |
| 21 | 57 | Giulia Marino | `giulia_marino.webp` | Pending |
| 22 | 57 | Matteo “Teo” Rinaldi | `matteo_teo_rinaldi.webp` | Pending |
| 23 | 57 | Carmine “Carma” DeSantis | `carmine_carma_desantis.webp` | Pending |
| 24 | 57 | Daniel “Dru” Cabrera | `daniel_dru_cabrera.webp` | Pending |
| 25 | 57 | Luca Ferraro | `luca_ferraro.webp` | Pending |
| 26 | 58 | Diego “Little Saint” Morales | `diego_little_saint_morales.webp` | Pending |
| 27 | 58 | Isaías “Sía” Torres | `isaias_sia_torres.webp` | Pending |
| 28 | 58 | Renzo “Ren” Alvarez | `renzo_ren_alvarez.webp` | Pending |
| 29 | 58 | Claudia Bellucci | `claudia_bellucci.webp` | Pending |
| 30 | 58 | Rosaria “Zari” Vitti | `rosaria_zari_vitti.webp` | Pending |
| 31 | 59 | Nina Russo | `nina_russo.webp` | Pending |
| 32 | 59 | Talia Ortega | `talia_ortega.webp` | Pending |
| 33 | 59 | Mason “Mase” Carter | `mason_mase_carter.webp` | Pending |
| 34 | 59 | Tyrone “Trip” Watts | `tyrone_trip_watts.webp` | Pending |
| 35 | 59 | Maurice “Mo Diggs” Harris | `maurice_mo_diggs_harris.webp` | Pending |
| 36 | 60 | Donovan “D-Low” Price | `donovan_d_low_price.webp` | Pending |
| 37 | 60 | Roland “Rowe” Banks | `roland_rowe_banks.webp` | Pending |
| 38 | 60 | Keon “Keezy” Taylor | `keon_keezy_taylor.webp` | Pending |
| 39 | 60 | Malik “Snipe” Johnson | `malik_snipe_johnson.webp` | Pending |
| 40 | 60 | Jermaine “Jay Rock” Miller | `jermaine_jay_rock_miller.webp` | Pending |
| 41 | 61 | Ramiro “Bones” Ortega | `ramiro_bones_ortega.webp` | Pending |
| 42 | 61 | Elias “Cruzito” Serrano | `elias_cruzito_serrano.webp` | Pending |
| 43 | 61 | Sergio “Syx” Rivas | `sergio_syx_rivas.webp` | Pending |
| 44 | 61 | Zancudo | `zancudo.webp` | Pending |
| 45 | 61 | Big Aram | `big_aram.webp` | Pending |
| 46 | 62 | Lil Aram | `lil_aram.webp` | Pending |
| 47 | 62 | SimBox | `simbox.webp` | Pending |
| 48 | 62 | Nino Zero | `nino_zero.webp` | Pending |
| 49 | 62 | Valentina “Tina” Coronado | `valentina_tina_coronado.webp` | Pending |
| 50 | 62 | Graveyard Mike | `graveyard_mike.webp` | Pending |
| 51 | 63 | Dott. Belardi | `dott_belardi.webp` | Pending |

### Group 13 — Named street bosses — the same in every game (0/42)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 64 | Julián “Taxas” Portíllo | `julian_taxas_portillo.webp` | Pending |
| 2 | 64 | Eduardo “Eds” Morales | `eduardo_eds_morales.webp` | Pending |
| 3 | 64 | Varo V | `varo_v.webp` | Pending |
| 4 | 64 | Esteban “Padro” Mazariegos | `esteban_padro_mazariegos.webp` | Pending |
| 5 | 64 | Hovo BitShift | `hovo_bitshift.webp` | Pending |
| 6 | 65 | Azat the Quiet | `azat_the_quiet.webp` | Pending |
| 7 | 65 | Mateo “Grillo” Calderón | `mateo_grillo_calderon.webp` | Pending |
| 8 | 65 | Salvador “Salvito” Rivas | `salvador_salvito_rivas.webp` | Pending |
| 9 | 65 | Julián “Taxos” Portillo | `julian_taxos_portillo.webp` | Pending |
| 10 | 65 | Yung Moosey | `yung_moosey.webp` | Pending |
| 11 | 66 | Risueño | `risueno.webp` | Pending |
| 12 | 66 | Red Carpet Dre | `red_carpet_dre.webp` | Pending |
| 13 | 66 | Rey Daga | `rey_daga.webp` | Pending |
| 14 | 66 | Arto the Wolf | `arto_the_wolf.webp` | Pending |
| 15 | 66 | Levon Blacktie | `levon_blacktie.webp` | Pending |
| 16 | 67 | Sonia “La Firma” Ruiz | `sonia_la_firma_ruiz.webp` | Pending |
| 17 | 67 | Callejón | `callejon.webp` | Pending |
| 18 | 67 | Mario “Zancudo” Ibarra | `mario_zancudo_ibarra.webp` | Pending |
| 19 | 67 | Rey Santo | `rey_santo.webp` | Pending |
| 20 | 67 | Prophet Slobee | `prophet_slobee.webp` | Pending |
| 21 | 68 | Kendrick “Chains” Vassell | `kendrick_chains_vassell.webp` | Pending |
| 22 | 68 | DeShawn “Pooh” Harris | `deshawn_pooh_harris.webp` | Pending |
| 23 | 68 | Sarkis Chrome | `sarkis_chrome.webp` | Pending |
| 24 | 68 | Hector “Toker” Beltrán | `hector_toker_beltran.webp` | Pending |
| 25 | 68 | Viejo Lince | `viejo_lince.webp` | Pending |
| 26 | 69 | Rey Sombra | `rey_sombra.webp` | Pending |
| 27 | 69 | Oscar “Payaso” Cruz | `oscar_payaso_cruz.webp` | Pending |
| 28 | 69 | Israel “Sombra” Flores | `israel_sombra_flores.webp` | Pending |
| 29 | 69 | Big Trigga G | `big_trigga_g.webp` | Pending |
| 30 | 69 | Rey León | `rey_leon.webp` | Pending |
| 31 | 70 | Osvaldo “Relic” Menjivar | `osvaldo_relic_menjivar.webp` | Pending |
| 32 | 70 | Ramiro “Knyfehand” Casteñeda | `ramiro_knyfehand_casteneda.webp` | Pending |
| 33 | 70 | Manuel “Spook” Rivera | `manuel_spook_rivera.webp` | Pending |
| 34 | 70 | Pelón 18 | `pelon_18.webp` | Pending |
| 35 | 70 | Rey Sangre | `rey_sangre.webp` | Pending |
| 36 | 71 | Lil Veneno | `lil_veneno.webp` | Pending |
| 37 | 71 | OG Tank Loc | `og_tank_loc.webp` | Pending |
| 38 | 71 | Carbón | `carbon.webp` | Pending |
| 39 | 71 | Preacher Jinx | `preacher_jinx.webp` | Pending |
| 40 | 71 | Marcus “Bones” Bell | `marcus_bones_bell.webp` | Pending |
| 41 | 72 | Terrell “Peanut” Carter | `terrell_peanut_carter.webp` | Pending |
| 42 | 72 | Rey Frío | `rey_frio.webp` | Pending |

### Group 14 — Pool — the gangs (0/97)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 73 | Gang · Latino · man · 18–29 · 1 of 12 | `pool_gang_latino_m_y_01.webp` | Pending |
| 2 | 73 | Gang · Latino · man · 18–29 · 2 of 12 | `pool_gang_latino_m_y_02.webp` | Pending |
| 3 | 73 | Gang · Latino · man · 18–29 · 3 of 12 | `pool_gang_latino_m_y_03.webp` | Pending |
| 4 | 73 | Gang · Latino · man · 18–29 · 4 of 12 | `pool_gang_latino_m_y_04.webp` | Pending |
| 5 | 73 | Gang · Latino · man · 18–29 · 5 of 12 | `pool_gang_latino_m_y_05.webp` | Pending |
| 6 | 74 | Gang · Latino · man · 18–29 · 6 of 12 | `pool_gang_latino_m_y_06.webp` | Pending |
| 7 | 74 | Gang · Latino · man · 18–29 · 7 of 12 | `pool_gang_latino_m_y_07.webp` | Pending |
| 8 | 74 | Gang · Latino · man · 18–29 · 8 of 12 | `pool_gang_latino_m_y_08.webp` | Pending |
| 9 | 74 | Gang · Latino · man · 18–29 · 9 of 12 | `pool_gang_latino_m_y_09.webp` | Pending |
| 10 | 74 | Gang · Latino · man · 18–29 · 10 of 12 | `pool_gang_latino_m_y_10.webp` | Pending |
| 11 | 75 | Gang · Latino · man · 18–29 · 11 of 12 | `pool_gang_latino_m_y_11.webp` | Pending |
| 12 | 75 | Gang · Latino · man · 18–29 · 12 of 12 | `pool_gang_latino_m_y_12.webp` | Pending |
| 13 | 75 | Gang · Black · man · 18–29 · 1 of 12 | `pool_gang_black_m_y_01.webp` | Pending |
| 14 | 75 | Gang · Black · man · 18–29 · 2 of 12 | `pool_gang_black_m_y_02.webp` | Pending |
| 15 | 75 | Gang · Black · man · 18–29 · 3 of 12 | `pool_gang_black_m_y_03.webp` | Pending |
| 16 | 76 | Gang · Black · man · 18–29 · 4 of 12 | `pool_gang_black_m_y_04.webp` | Pending |
| 17 | 76 | Gang · Black · man · 18–29 · 5 of 12 | `pool_gang_black_m_y_05.webp` | Pending |
| 18 | 76 | Gang · Black · man · 18–29 · 6 of 12 | `pool_gang_black_m_y_06.webp` | Pending |
| 19 | 76 | Gang · Black · man · 18–29 · 7 of 12 | `pool_gang_black_m_y_07.webp` | Pending |
| 20 | 76 | Gang · Black · man · 18–29 · 8 of 12 | `pool_gang_black_m_y_08.webp` | Pending |
| 21 | 77 | Gang · Black · man · 18–29 · 9 of 12 | `pool_gang_black_m_y_09.webp` | Pending |
| 22 | 77 | Gang · Black · man · 18–29 · 10 of 12 | `pool_gang_black_m_y_10.webp` | Pending |
| 23 | 77 | Gang · Black · man · 18–29 · 11 of 12 | `pool_gang_black_m_y_11.webp` | Pending |
| 24 | 77 | Gang · Black · man · 18–29 · 12 of 12 | `pool_gang_black_m_y_12.webp` | Pending |
| 25 | 77 | Gang · Latino · man · 30–49 · 1 of 11 | `pool_gang_latino_m_m_01.webp` | Pending |
| 26 | 78 | Gang · Latino · man · 30–49 · 2 of 11 | `pool_gang_latino_m_m_02.webp` | Pending |
| 27 | 78 | Gang · Latino · man · 30–49 · 3 of 11 | `pool_gang_latino_m_m_03.webp` | Pending |
| 28 | 78 | Gang · Latino · man · 30–49 · 4 of 11 | `pool_gang_latino_m_m_04.webp` | Pending |
| 29 | 78 | Gang · Latino · man · 30–49 · 5 of 11 | `pool_gang_latino_m_m_05.webp` | Pending |
| 30 | 78 | Gang · Latino · man · 30–49 · 6 of 11 | `pool_gang_latino_m_m_06.webp` | Pending |
| 31 | 79 | Gang · Latino · man · 30–49 · 7 of 11 | `pool_gang_latino_m_m_07.webp` | Pending |
| 32 | 79 | Gang · Latino · man · 30–49 · 8 of 11 | `pool_gang_latino_m_m_08.webp` | Pending |
| 33 | 79 | Gang · Latino · man · 30–49 · 9 of 11 | `pool_gang_latino_m_m_09.webp` | Pending |
| 34 | 79 | Gang · Latino · man · 30–49 · 10 of 11 | `pool_gang_latino_m_m_10.webp` | Pending |
| 35 | 79 | Gang · Latino · man · 30–49 · 11 of 11 | `pool_gang_latino_m_m_11.webp` | Pending |
| 36 | 80 | Gang · Black · man · 30–49 · 1 of 7 | `pool_gang_black_m_m_01.webp` | Pending |
| 37 | 80 | Gang · Black · man · 30–49 · 2 of 7 | `pool_gang_black_m_m_02.webp` | Pending |
| 38 | 80 | Gang · Black · man · 30–49 · 3 of 7 | `pool_gang_black_m_m_03.webp` | Pending |
| 39 | 80 | Gang · Black · man · 30–49 · 4 of 7 | `pool_gang_black_m_m_04.webp` | Pending |
| 40 | 80 | Gang · Black · man · 30–49 · 5 of 7 | `pool_gang_black_m_m_05.webp` | Pending |
| 41 | 81 | Gang · Black · man · 30–49 · 6 of 7 | `pool_gang_black_m_m_06.webp` | Pending |
| 42 | 81 | Gang · Black · man · 30–49 · 7 of 7 | `pool_gang_black_m_m_07.webp` | Pending |
| 43 | 81 | Gang · Asian · man · 18–29 · 1 of 5 | `pool_gang_asian_m_y_01.webp` | Pending |
| 44 | 81 | Gang · Asian · man · 18–29 · 2 of 5 | `pool_gang_asian_m_y_02.webp` | Pending |
| 45 | 81 | Gang · Asian · man · 18–29 · 3 of 5 | `pool_gang_asian_m_y_03.webp` | Pending |
| 46 | 82 | Gang · Asian · man · 18–29 · 4 of 5 | `pool_gang_asian_m_y_04.webp` | Pending |
| 47 | 82 | Gang · Asian · man · 18–29 · 5 of 5 | `pool_gang_asian_m_y_05.webp` | Pending |
| 48 | 82 | Gang · Italian-American · man · 18–29 · 1 of 4 | `pool_gang_ital_m_y_01.webp` | Pending |
| 49 | 82 | Gang · Italian-American · man · 18–29 · 2 of 4 | `pool_gang_ital_m_y_02.webp` | Pending |
| 50 | 82 | Gang · Italian-American · man · 18–29 · 3 of 4 | `pool_gang_ital_m_y_03.webp` | Pending |
| 51 | 83 | Gang · Italian-American · man · 18–29 · 4 of 4 | `pool_gang_ital_m_y_04.webp` | Pending |
| 52 | 83 | Gang · Latino · woman · 18–29 · 1 of 4 | `pool_gang_latino_f_y_01.webp` | Pending |
| 53 | 83 | Gang · Latino · woman · 18–29 · 2 of 4 | `pool_gang_latino_f_y_02.webp` | Pending |
| 54 | 83 | Gang · Latino · woman · 18–29 · 3 of 4 | `pool_gang_latino_f_y_03.webp` | Pending |
| 55 | 83 | Gang · Latino · woman · 18–29 · 4 of 4 | `pool_gang_latino_f_y_04.webp` | Pending |
| 56 | 84 | Gang · white · man · 18–29 · 1 of 4 | `pool_gang_white_m_y_01.webp` | Pending |
| 57 | 84 | Gang · white · man · 18–29 · 2 of 4 | `pool_gang_white_m_y_02.webp` | Pending |
| 58 | 84 | Gang · white · man · 18–29 · 3 of 4 | `pool_gang_white_m_y_03.webp` | Pending |
| 59 | 84 | Gang · white · man · 18–29 · 4 of 4 | `pool_gang_white_m_y_04.webp` | Pending |
| 60 | 84 | Gang · any origin · man · 30–49 · 1 of 4 | `pool_gang_any_m_m_01.webp` | Pending |
| 61 | 85 | Gang · any origin · man · 30–49 · 2 of 4 | `pool_gang_any_m_m_02.webp` | Pending |
| 62 | 85 | Gang · any origin · man · 30–49 · 3 of 4 | `pool_gang_any_m_m_03.webp` | Pending |
| 63 | 85 | Gang · any origin · man · 30–49 · 4 of 4 | `pool_gang_any_m_m_04.webp` | Pending |
| 64 | 85 | Gang · Black · woman · 18–29 · 1 of 2 | `pool_gang_black_f_y_01.webp` | Pending |
| 65 | 85 | Gang · Black · woman · 18–29 · 2 of 2 | `pool_gang_black_f_y_02.webp` | Pending |
| 66 | 86 | Gang · any origin · man · 18–29 · 1 of 2 | `pool_gang_any_m_y_01.webp` | Pending |
| 67 | 86 | Gang · any origin · man · 18–29 · 2 of 2 | `pool_gang_any_m_y_02.webp` | Pending |
| 68 | 86 | Gang · Asian · man · 30–49 · 1 of 2 | `pool_gang_asian_m_m_01.webp` | Pending |
| 69 | 86 | Gang · Asian · man · 30–49 · 2 of 2 | `pool_gang_asian_m_m_02.webp` | Pending |
| 70 | 86 | Gang · Italian-American · man · 30–49 · 1 of 2 | `pool_gang_ital_m_m_01.webp` | Pending |
| 71 | 87 | Gang · Italian-American · man · 30–49 · 2 of 2 | `pool_gang_ital_m_m_02.webp` | Pending |
| 72 | 87 | Gang · white · man · 30–49 · 1 of 2 | `pool_gang_white_m_m_01.webp` | Pending |
| 73 | 87 | Gang · white · man · 30–49 · 2 of 2 | `pool_gang_white_m_m_02.webp` | Pending |
| 74 | 87 | Gang · Latino · woman · 30–49 · 1 of 2 | `pool_gang_latino_f_m_01.webp` | Pending |
| 75 | 87 | Gang · Latino · woman · 30–49 · 2 of 2 | `pool_gang_latino_f_m_02.webp` | Pending |
| 76 | 88 | Gang · Asian · woman · 18–29 · 1 of 2 | `pool_gang_asian_f_y_01.webp` | Pending |
| 77 | 88 | Gang · Asian · woman · 18–29 · 2 of 2 | `pool_gang_asian_f_y_02.webp` | Pending |
| 78 | 88 | Gang · Black · woman · 30–49 · 1 of 2 | `pool_gang_black_f_m_01.webp` | Pending |
| 79 | 88 | Gang · Black · woman · 30–49 · 2 of 2 | `pool_gang_black_f_m_02.webp` | Pending |
| 80 | 88 | Gang · white · woman · 18–29 · 1 of 2 | `pool_gang_white_f_y_01.webp` | Pending |
| 81 | 89 | Gang · white · woman · 18–29 · 2 of 2 | `pool_gang_white_f_y_02.webp` | Pending |
| 82 | 89 | Gang · Italian-American · woman · 18–29 · 1 of 2 | `pool_gang_ital_f_y_01.webp` | Pending |
| 83 | 89 | Gang · Italian-American · woman · 18–29 · 2 of 2 | `pool_gang_ital_f_y_02.webp` | Pending |
| 84 | 89 | Gang · Italian-American · woman · 30–49 · 1 of 2 | `pool_gang_ital_f_m_01.webp` | Pending |
| 85 | 89 | Gang · Italian-American · woman · 30–49 · 2 of 2 | `pool_gang_ital_f_m_02.webp` | Pending |
| 86 | 90 | Gang · Asian · woman · 30–49 · 1 of 2 | `pool_gang_asian_f_m_01.webp` | Pending |
| 87 | 90 | Gang · Asian · woman · 30–49 · 2 of 2 | `pool_gang_asian_f_m_02.webp` | Pending |
| 88 | 90 | Gang · white · woman · 30–49 · 1 of 2 | `pool_gang_white_f_m_01.webp` | Pending |
| 89 | 90 | Gang · white · woman · 30–49 · 2 of 2 | `pool_gang_white_f_m_02.webp` | Pending |
| 90 | 90 | Gang · Slavic · man · 18–29 · 1 of 2 | `pool_gang_slav_m_y_01.webp` | Pending |
| 91 | 91 | Gang · Slavic · man · 18–29 · 2 of 2 | `pool_gang_slav_m_y_02.webp` | Pending |
| 92 | 91 | Gang · any origin · woman · 30–49 · 1 of 2 | `pool_gang_any_f_m_01.webp` | Pending |
| 93 | 91 | Gang · any origin · woman · 30–49 · 2 of 2 | `pool_gang_any_f_m_02.webp` | Pending |
| 94 | 91 | Gang · any origin · woman · 18–29 · 1 of 2 | `pool_gang_any_f_y_01.webp` | Pending |
| 95 | 91 | Gang · any origin · woman · 18–29 · 2 of 2 | `pool_gang_any_f_y_02.webp` | Pending |
| 96 | 92 | Gang · Slavic · man · 30–49 · 1 of 2 | `pool_gang_slav_m_m_01.webp` | Pending |
| 97 | 92 | Gang · Slavic · man · 30–49 · 2 of 2 | `pool_gang_slav_m_m_02.webp` | Pending |

### Group 15 — Pool — the motorcycle clubs (0/28)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 93 | Motorcycle club · white · man · 30–49 · 1 of 12 | `pool_biker_white_m_m_01.webp` | Pending |
| 2 | 93 | Motorcycle club · white · man · 30–49 · 2 of 12 | `pool_biker_white_m_m_02.webp` | Pending |
| 3 | 93 | Motorcycle club · white · man · 30–49 · 3 of 12 | `pool_biker_white_m_m_03.webp` | Pending |
| 4 | 93 | Motorcycle club · white · man · 30–49 · 4 of 12 | `pool_biker_white_m_m_04.webp` | Pending |
| 5 | 93 | Motorcycle club · white · man · 30–49 · 5 of 12 | `pool_biker_white_m_m_05.webp` | Pending |
| 6 | 94 | Motorcycle club · white · man · 30–49 · 6 of 12 | `pool_biker_white_m_m_06.webp` | Pending |
| 7 | 94 | Motorcycle club · white · man · 30–49 · 7 of 12 | `pool_biker_white_m_m_07.webp` | Pending |
| 8 | 94 | Motorcycle club · white · man · 30–49 · 8 of 12 | `pool_biker_white_m_m_08.webp` | Pending |
| 9 | 94 | Motorcycle club · white · man · 30–49 · 9 of 12 | `pool_biker_white_m_m_09.webp` | Pending |
| 10 | 94 | Motorcycle club · white · man · 30–49 · 10 of 12 | `pool_biker_white_m_m_10.webp` | Pending |
| 11 | 95 | Motorcycle club · white · man · 30–49 · 11 of 12 | `pool_biker_white_m_m_11.webp` | Pending |
| 12 | 95 | Motorcycle club · white · man · 30–49 · 12 of 12 | `pool_biker_white_m_m_12.webp` | Pending |
| 13 | 95 | Motorcycle club · white · man · 50+ · 1 of 6 | `pool_biker_white_m_o_01.webp` | Pending |
| 14 | 95 | Motorcycle club · white · man · 50+ · 2 of 6 | `pool_biker_white_m_o_02.webp` | Pending |
| 15 | 95 | Motorcycle club · white · man · 50+ · 3 of 6 | `pool_biker_white_m_o_03.webp` | Pending |
| 16 | 96 | Motorcycle club · white · man · 50+ · 4 of 6 | `pool_biker_white_m_o_04.webp` | Pending |
| 17 | 96 | Motorcycle club · white · man · 50+ · 5 of 6 | `pool_biker_white_m_o_05.webp` | Pending |
| 18 | 96 | Motorcycle club · white · man · 50+ · 6 of 6 | `pool_biker_white_m_o_06.webp` | Pending |
| 19 | 96 | Motorcycle club · white · man · 18–29 · 1 of 3 | `pool_biker_white_m_y_01.webp` | Pending |
| 20 | 96 | Motorcycle club · white · man · 18–29 · 2 of 3 | `pool_biker_white_m_y_02.webp` | Pending |
| 21 | 97 | Motorcycle club · white · man · 18–29 · 3 of 3 | `pool_biker_white_m_y_03.webp` | Pending |
| 22 | 97 | Motorcycle club · Latino · man · 30–49 · 1 of 3 | `pool_biker_latino_m_m_01.webp` | Pending |
| 23 | 97 | Motorcycle club · Latino · man · 30–49 · 2 of 3 | `pool_biker_latino_m_m_02.webp` | Pending |
| 24 | 97 | Motorcycle club · Latino · man · 30–49 · 3 of 3 | `pool_biker_latino_m_m_03.webp` | Pending |
| 25 | 97 | Motorcycle club · Latino · man · 50+ · 1 of 2 | `pool_biker_latino_m_o_01.webp` | Pending |
| 26 | 98 | Motorcycle club · Latino · man · 50+ · 2 of 2 | `pool_biker_latino_m_o_02.webp` | Pending |
| 27 | 98 | Motorcycle club · Latino · man · 18–29 · 1 of 2 | `pool_biker_latino_m_y_01.webp` | Pending |
| 28 | 98 | Motorcycle club · Latino · man · 18–29 · 2 of 2 | `pool_biker_latino_m_y_02.webp` | Pending |

### Group 16 — Pool — organised crime (0/62)

| # | Batch | Picture | File | Status |
|---:|---:|---|---|---|
| 1 | 99 | Organised crime · Mexican · man · 30–49 · 1 of 2 | `pool_syn_mx_m_m_01.webp` | Pending |
| 2 | 99 | Organised crime · Mexican · man · 30–49 · 2 of 2 | `pool_syn_mx_m_m_02.webp` | Pending |
| 3 | 99 | Organised crime · Mexican · man · 18–29 · 1 of 2 | `pool_syn_mx_m_y_01.webp` | Pending |
| 4 | 99 | Organised crime · Mexican · man · 18–29 · 2 of 2 | `pool_syn_mx_m_y_02.webp` | Pending |
| 5 | 99 | Organised crime · Italian · man · 30–49 · 1 of 2 | `pool_syn_it_m_m_01.webp` | Pending |
| 6 | 100 | Organised crime · Italian · man · 30–49 · 2 of 2 | `pool_syn_it_m_m_02.webp` | Pending |
| 7 | 100 | Organised crime · Italian · man · 18–29 · 1 of 2 | `pool_syn_it_m_y_01.webp` | Pending |
| 8 | 100 | Organised crime · Italian · man · 18–29 · 2 of 2 | `pool_syn_it_m_y_02.webp` | Pending |
| 9 | 100 | Organised crime · Albanian · man · 18–29 · 1 of 2 | `pool_syn_ba_m_y_01.webp` | Pending |
| 10 | 100 | Organised crime · Albanian · man · 18–29 · 2 of 2 | `pool_syn_ba_m_y_02.webp` | Pending |
| 11 | 101 | Organised crime · Albanian · man · 30–49 · 1 of 2 | `pool_syn_ba_m_m_01.webp` | Pending |
| 12 | 101 | Organised crime · Albanian · man · 30–49 · 2 of 2 | `pool_syn_ba_m_m_02.webp` | Pending |
| 13 | 101 | Organised crime · Japanese · man · 30–49 · 1 of 2 | `pool_syn_jp_m_m_01.webp` | Pending |
| 14 | 101 | Organised crime · Japanese · man · 30–49 · 2 of 2 | `pool_syn_jp_m_m_02.webp` | Pending |
| 15 | 101 | Organised crime · Russian · man · 18–29 · 1 of 2 | `pool_syn_ru_m_y_01.webp` | Pending |
| 16 | 102 | Organised crime · Russian · man · 18–29 · 2 of 2 | `pool_syn_ru_m_y_02.webp` | Pending |
| 17 | 102 | Organised crime · Chinese · man · 18–29 · 1 of 2 | `pool_syn_cn_m_y_01.webp` | Pending |
| 18 | 102 | Organised crime · Chinese · man · 18–29 · 2 of 2 | `pool_syn_cn_m_y_02.webp` | Pending |
| 19 | 102 | Organised crime · Brazilian · man · 30–49 · 1 of 2 | `pool_syn_pt_m_m_01.webp` | Pending |
| 20 | 102 | Organised crime · Brazilian · man · 30–49 · 2 of 2 | `pool_syn_pt_m_m_02.webp` | Pending |
| 21 | 103 | Organised crime · Nigerian · man · 30–49 · 1 of 2 | `pool_syn_ng_m_m_01.webp` | Pending |
| 22 | 103 | Organised crime · Nigerian · man · 30–49 · 2 of 2 | `pool_syn_ng_m_m_02.webp` | Pending |
| 23 | 103 | Organised crime · Russian · man · 30–49 · 1 of 2 | `pool_syn_ru_m_m_01.webp` | Pending |
| 24 | 103 | Organised crime · Russian · man · 30–49 · 2 of 2 | `pool_syn_ru_m_m_02.webp` | Pending |
| 25 | 103 | Organised crime · Brazilian · man · 18–29 · 1 of 2 | `pool_syn_pt_m_y_01.webp` | Pending |
| 26 | 104 | Organised crime · Brazilian · man · 18–29 · 2 of 2 | `pool_syn_pt_m_y_02.webp` | Pending |
| 27 | 104 | Organised crime · Serbian · man · 18–29 · 1 of 2 | `pool_syn_sr_m_y_01.webp` | Pending |
| 28 | 104 | Organised crime · Serbian · man · 18–29 · 2 of 2 | `pool_syn_sr_m_y_02.webp` | Pending |
| 29 | 104 | Organised crime · Serbian · man · 30–49 · 1 of 2 | `pool_syn_sr_m_m_01.webp` | Pending |
| 30 | 104 | Organised crime · Serbian · man · 30–49 · 2 of 2 | `pool_syn_sr_m_m_02.webp` | Pending |
| 31 | 105 | Organised crime · Chinese · man · 30–49 · 1 of 2 | `pool_syn_cn_m_m_01.webp` | Pending |
| 32 | 105 | Organised crime · Chinese · man · 30–49 · 2 of 2 | `pool_syn_cn_m_m_02.webp` | Pending |
| 33 | 105 | Organised crime · Japanese · man · 18–29 · 1 of 2 | `pool_syn_jp_m_y_01.webp` | Pending |
| 34 | 105 | Organised crime · Japanese · man · 18–29 · 2 of 2 | `pool_syn_jp_m_y_02.webp` | Pending |
| 35 | 105 | Organised crime · Nigerian · man · 18–29 · 1 of 2 | `pool_syn_ng_m_y_01.webp` | Pending |
| 36 | 106 | Organised crime · Nigerian · man · 18–29 · 2 of 2 | `pool_syn_ng_m_y_02.webp` | Pending |
| 37 | 106 | Organised crime · Mexican · man · 50+ · 1 of 2 | `pool_syn_mx_m_o_01.webp` | Pending |
| 38 | 106 | Organised crime · Mexican · man · 50+ · 2 of 2 | `pool_syn_mx_m_o_02.webp` | Pending |
| 39 | 106 | Organised crime · Serbian · man · 50+ · 1 of 2 | `pool_syn_sr_m_o_01.webp` | Pending |
| 40 | 106 | Organised crime · Serbian · man · 50+ · 2 of 2 | `pool_syn_sr_m_o_02.webp` | Pending |
| 41 | 107 | Organised crime · Mexican · woman · 18–29 · 1 of 2 | `pool_syn_mx_f_y_01.webp` | Pending |
| 42 | 107 | Organised crime · Mexican · woman · 18–29 · 2 of 2 | `pool_syn_mx_f_y_02.webp` | Pending |
| 43 | 107 | Organised crime · Albanian · man · 50+ · 1 of 2 | `pool_syn_ba_m_o_01.webp` | Pending |
| 44 | 107 | Organised crime · Albanian · man · 50+ · 2 of 2 | `pool_syn_ba_m_o_02.webp` | Pending |
| 45 | 107 | Organised crime · Italian · man · 50+ · 1 of 2 | `pool_syn_it_m_o_01.webp` | Pending |
| 46 | 108 | Organised crime · Italian · man · 50+ · 2 of 2 | `pool_syn_it_m_o_02.webp` | Pending |
| 47 | 108 | Organised crime · Russian · man · 50+ · 1 of 2 | `pool_syn_ru_m_o_01.webp` | Pending |
| 48 | 108 | Organised crime · Russian · man · 50+ · 2 of 2 | `pool_syn_ru_m_o_02.webp` | Pending |
| 49 | 108 | Organised crime · Brazilian · man · 50+ · 1 of 2 | `pool_syn_pt_m_o_01.webp` | Pending |
| 50 | 108 | Organised crime · Brazilian · man · 50+ · 2 of 2 | `pool_syn_pt_m_o_02.webp` | Pending |
| 51 | 109 | Organised crime · Brazilian · woman · 18–29 · 1 of 2 | `pool_syn_pt_f_y_01.webp` | Pending |
| 52 | 109 | Organised crime · Brazilian · woman · 18–29 · 2 of 2 | `pool_syn_pt_f_y_02.webp` | Pending |
| 53 | 109 | Organised crime · Mexican · woman · 30–49 · 1 of 2 | `pool_syn_mx_f_m_01.webp` | Pending |
| 54 | 109 | Organised crime · Mexican · woman · 30–49 · 2 of 2 | `pool_syn_mx_f_m_02.webp` | Pending |
| 55 | 109 | Organised crime · Mexican · woman · 50+ · 1 of 2 | `pool_syn_mx_f_o_01.webp` | Pending |
| 56 | 110 | Organised crime · Mexican · woman · 50+ · 2 of 2 | `pool_syn_mx_f_o_02.webp` | Pending |
| 57 | 110 | Organised crime · Japanese · woman · 18–29 · 1 of 2 | `pool_syn_jp_f_y_01.webp` | Pending |
| 58 | 110 | Organised crime · Japanese · woman · 18–29 · 2 of 2 | `pool_syn_jp_f_y_02.webp` | Pending |
| 59 | 110 | Organised crime · Nigerian · man · 50+ · 1 of 2 | `pool_syn_ng_m_o_01.webp` | Pending |
| 60 | 110 | Organised crime · Nigerian · man · 50+ · 2 of 2 | `pool_syn_ng_m_o_02.webp` | Pending |
| 61 | 111 | Organised crime · Italian · woman · 18–29 · 1 of 2 | `pool_syn_it_f_y_01.webp` | Pending |
| 62 | 111 | Organised crime · Italian · woman · 18–29 · 2 of 2 | `pool_syn_it_f_y_02.webp` | Pending |

## Next batch (Batch 44 of 111) — Group 10: New story and moment pictures

| # | Picture | Filename |
|---:|---|---|
| 1 | The first night | `story_open.webp` |
| 2 | The first house in a city | `m_first_city.webp` |
| 3 | The first house in a state | `m_first_state.webp` |
| 4 | The first house in North America | `m_cont_na.webp` |
| 5 | The first house in South America | `m_cont_sa.webp` |
