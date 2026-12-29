# Hit songs per genre: how they are built, and our songwriter against them

Research of 2026-12-29. The game is not changed by it.

- **Rankings:** total Spotify streams from chartrank.app, read on the pages themselves on 2026-12-29 (100 places a genre; a third-party tracker, not Spotify). B = billion streams.
- **Sorting:** the site has no page for trap, Spanglish rap or reggaeton; those songs were picked out of its rap and Latin pages, in order. The Afrobeats list is 10 African and 10 reggae or dancehall songs; the pop list 10 pop, 5 rock and 5 country.
- **`*`** = 13 songs added by hand (Spanglish rap only): well known, but not on a ranked page.
- **Measured:** 300 hits out of these top 100s (all parts, melody and chords) from the public Hooktheory set of sheetsage-data, cut in parts of 8 bars, against 300 songs of the game's engine and 120 of `tools/music/writer.js`. Only the averages are kept here; the set itself stays out of the repository. The numbers in the genre texts are of a first round of 80 songs.
- **Thin or no data:** corridos 0 songs, Afrobeats 0, reggaeton 3, Spanglish 5. Reggae and dancehall: 15.
- **To fill that:** song files (MP3, or better MIDI or sheet music) measured with `tools/music/ear.py`; the songs never go into the repository.
- **Not quite like for like:** the hits are measured in all their parts, our two writers in the hook only, and a chorus repeats more than a verse. So a hook may stay above the hits' average for repetition.
- **From general knowledge, not measured:** what is said about drums, basses, instruments and call and answer.
- Nobody listened to anything for this; it is all counted or read.

## The numbers

| In 8 bars | Hits: middle half | Hits: average | The game's engine | Writer, round 1 | Writer, round 2 |
|---|---|---|---|---| --- |
| The next note is the same note | 20-42% | 31% | 15% | 36% | 32% |
| Jumps of more than a third | 7-17% | 13% | 26% | 7% | 12% |
| Highest to lowest note (semitones) | 9-13 | 11 | 9 | 8 | 11 |
| Notes in a bar | 4.1-6.3 | 5.5 | 4.3 | 5.0 | 4.6 |
| Notes off the beat | 47-65% | 54% | 37% | 54% | 52% |
| Silence | 11-26% | 19% | 13% | 6% | 16% |
| A bar repeats an earlier rhythm | 20-50% | 37% | 88% | 77% | 57% |
| A bar repeats exactly | 9-38% | 25% | 86% | 48% | 39% |
| Strong or long notes inside the chord | 57-78% | 67% | 44% | 100% | 72% |
| Chords in a bar | 1-1.8 | 1.5 | always 1 | always 1 | 1.3 |

## The songs and what matters

### Hip-hop

**What matters:** The hook line comes back (its rhythm in 44% of the bars), half the notes off the beat, many notes a bar (6.2), one riff or sample all through.
**Ours:** Hook first: new writer yes, engine no. One riff: new writer yes. Rapper: no.

1. One Dance Drake (feat. Wizkid) 4.64B; 2. Sunflower - Spider-Man: Into the Spider-Verse Post Malone (feat. Swae Lee) 4.62B; 3. STAY (with Justin Bieber) The Kid LAROI (feat. Justin Bieber) 4.18B; 4. Can't Hold Us (feat. Ray Dalton) Macklemore & Ryan Lewis (feat. Ray Dalton) 3.64B; 5. rockstar (feat. 21 Savage) Post Malone (feat. 21 Savage) 3.51B; 6. Circles Post Malone 3.38B; 7. Let Me Love You Justin Bieber, DJ Snake 3.35B; 8. Without Me Eminem 3.35B; 9. All The Stars (with SZA) - From "Black Panther: The Album" Kendrick Lamar (feat. SZA) 3.31B; 10. goosebumps Travis Scott 3.31B; 11. God's Plan Drake 3.28B; 12. See You Again (feat. Kali Uchis) Tyler, The Creator (feat. Kali Uchis) 3.25B; 13. Unforgettable French Montana (feat. Swae Lee) 3.21B; 14. Lucid Dreams Juice WRLD 3.18B; 15. No Role Modelz J. Cole 3.14B; 16. Lose Yourself Eminem 3.12B; 17. HUMBLE. Kendrick Lamar 3.05B; 18. Uptown Funk (feat. Bruno Mars) Mark Ronson (feat. Bruno Mars) 2.89B; 19. Gangsta's Paradise Coolio, L.V. 2.75B; 20. SICKO MODE Travis Scott 2.74B.

### Trap and drill

**What matters:** Smallest melody range of the measured genres (about 9 semitones), many repeated notes, minor in all 9 songs measured, long 808 bass.
**Ours:** Range fits. Trap has no style in the new writer yet.

1. rockstar (feat. 21 Savage) Post Malone (feat. 21 Savage) 3.51B; 2. goosebumps Travis Scott 3.31B; 3. Lucid Dreams Juice WRLD 3.18B; 4. SICKO MODE Travis Scott 2.74B; 5. XO Tour Llif3 Lil Uzi Vert 2.64B; 6. SAD! XXXTENTACION 2.61B; 7. Jocelyn Flores XXXTENTACION 2.54B; 8. The Box Roddy Ricch 2.54B; 9. HIGHEST IN THE ROOM Travis Scott 2.41B; 10. All Girls Are The Same Juice WRLD 2.25B; 11. Mask Off Future 2.18B; 12. Ric Flair Drip (with Metro Boomin) Offset (feat. Metro Boomin) 2.08B; 13. Ransom Lil Tecca 2.08B; 14. BUTTERFLY EFFECT Travis Scott 2.02B; 15. Drip Too Hard (Lil Baby & Gunna) Lil Baby (feat. Gunna) 1.89B; 16. Creepin' The Weeknd, Metro Boomin (feat. 21 Savage) 1.89B; 17. ROCKSTAR DaBaby, Roddy Ricch 1.84B; 18. Trap Queen Fetty Wap 1.82B; 19. Look At Me! XXXTENTACION 1.76B; 20. FE!N (feat. Playboi Carti) Travis Scott (feat. Playboi Carti) 1.74B.

### Spanglish rap

**What matters:** Party hook over a loop; the same rhythm comes back in about half the bars.
**Ours:** New writer has two styles that fit (Chicano, Miami). No Spanish and English voices answering each other.

1. Give Me Everything (feat. Nayer) Pitbull (feat. Ne-Yo, AFROJACK, Nayer) 2.41B; 2. Timber Pitbull, Kesha 2.35B; 3. Time of Our Lives Pitbull, Ne-Yo 2.12B; 4. I Like It Bad Bunny, Cardi B (feat. J Balvin) 2.01B; 5. Taki Taki Ozuna, Selena Gomez, Cardi B, DJ Snake 1.92B; 6. MIA Drake, Bad Bunny 1.65B; 7. X Nicky Jam (feat. J Balvin) 1.27B; 8. *I Know You Want Me Pitbull; 9. *Hotel Room Service Pitbull; 10. *International Love Pitbull; 11. *Insane in the Brain Cypress Hill; 12. *Still Not a Player Big Pun; 13. *Oye Mi Canto N.O.R.E.; 14. *RITMO Black Eyed Peas; 15. *MAMACITA Black Eyed Peas; 16. *La Raza Kid Frost; 17. *Mentirosa Mellow Man Ace; 18. *Lean Back Terror Squad; 19. *Suga Suga Baby Bash; 20. *Summer Nights Lil Rob.

### Reggaeton and dembow

**What matters:** The dembow beat never leaves; most notes per bar and the most repeated notes of all (only 3 songs measured).
**Ours:** The engine has the beat. Neither writer has the fast, chatty melody.

1. LA CANCIÓN J Balvin (feat. Bad Bunny) 2.82B; 2. DÁKITI Bad Bunny (feat. JHAYCO) 2.62B; 3. Danza Kuduro Don Omar, Lucenzo 2.53B; 4. Tití Me Preguntó Bad Bunny 2.48B; 5. Me Porto Bonito Bad Bunny (feat. Chencho Corleone) 2.39B; 6. Gata Only FloyyMenor (feat. Cris MJ) 2.27B; 7. Despacito Luis Fonsi (feat. Daddy Yankee) 2.27B; 8. No Me Conoce - Remix Bad Bunny, JHAYCO (feat. J Balvin) 1.97B; 9. Callaita Bad Bunny (feat. Tainy) 1.96B; 10. Mi Gente J Balvin (feat. Willy William) 1.92B; 11. Es un Secreto Plan B 1.87B; 12. PROVENZA KAROL G 1.86B; 13. Hawái Maluma 1.84B; 14. LUNA Feid (feat. ATL Jacob) 1.79B; 15. Tusa KAROL G (feat. Nicki Minaj) 1.78B; 16. Efecto Bad Bunny 1.77B; 17. Con Calma Daddy Yankee, Snow 1.75B; 18. Yonaguni Bad Bunny 1.75B; 19. Moscow Mule Bad Bunny 1.75B; 20. Gasolina Daddy Yankee 1.63B.

### Latin

**What matters:** Call and answer (coro and pregon) over a long montuno in salsa; the chords move faster than one a bar.
**Ours:** Neither: no call and answer, always one chord a bar, the same form as a pop song.

1. Hips Don't Lie (feat. Wyclef Jean) Shakira, Wyclef Jean 2.81B; 2. Me Rehúso Danny Ocean 2.74B; 3. Havana (feat. Young Thug) Camila Cabello (feat. Young Thug) 2.62B; 4. La Bachata Manuel Turizo 2.6B; 5. DtMF Bad Bunny 2.33B; 6. Ojitos Lindos Bad Bunny (feat. Bomba Estéreo) 2.1B; 7. Si Antes Te Hubiera Conocido KAROL G 2.06B; 8. BAILE INoLVIDABLE Bad Bunny 1.91B; 9. NUEVAYoL Bad Bunny 1.62B; 10. Chantaje (feat. Maluma) Maluma, Shakira 1.55B; 11. DESPECHÁ ROSALÍA 1.39B; 12. La Plena - W Sound 05 W Sound (feat. Beéle, Ovy On The Drums) 1.29B; 13. Propuesta Indecente Romeo Santos 1.28B; 14. Waka Waka (This Time for Africa) [The Official 2010 FIFA World Cup (TM) Song] (feat. Freshlyground) Shakira 1.2B; 15. Bam Bam (feat. Ed Sheeran) Camila Cabello (feat. Ed Sheeran) 1.14B; 16. Feliz Navidad José Feliciano 1.14B; 17. Échame La Culpa Luis Fonsi (feat. Demi Lovato) 1.13B; 18. Imitadora Romeo Santos 1.11B; 19. Eres Mía Romeo Santos 1.1B; 20. Ella Y Yo - Featuring Don Omar Aventura (feat. Don Omar) 1.09B.

### Corridos

**What matters:** Sources describe a 6/8 or 3/4 sway for many songs; the requinto guitar plays the intro, the answers between the lines and the ending.
**Ours:** No: everything is 4/4 and the lead never answers. No melody data for this genre.

1. un x100to Bad Bunny, Grupo Frontera 1.69B; 2. Ella Baila Sola Eslabon Armado (feat. Peso Pluma) 1.67B; 3. QUE ONDA Calle 24 (feat. Fuerza Regida, Chino Pacas) 1.33B; 4. Primera Cita Carín León 1.19B; 5. QUE VUELVAS Carín León, Grupo Frontera 1.18B; 6. Tu Boda Oscar Maydon (feat. Fuerza Regida) 1.16B; 7. Y LLORO Junior H 1.16B; 8. EL AMOR DE SU VIDA Grupo Frontera, Grupo Firme 1.14B; 9. La Diabla Xavi 1.11B; 10. El Azul Junior H (feat. Peso Pluma) 1.06B; 11. LADY GAGA Peso Pluma (feat. Junior H, Gabito Ballesteros) 1.04B; 12. Me Dediqué a Perderte Alejandro Fernández 1.03B; 13. AMG Peso Pluma, Natanael Cano (feat. Gabito Ballesteros) 0.94B; 14. COQUETA Fuerza Regida (feat. Grupo Frontera) 0.93B; 15. Madonna Natanael Cano (feat. Oscar Maydon) 0.92B; 16. Fin de Semana Oscar Maydon (feat. Junior H) 0.92B; 17. TU SANCHO Fuerza Regida 0.9B; 18. NO SE VA - EN VIVO Grupo Frontera 0.89B; 19. Marlboro Rojo Fuerza Regida 0.88B; 20. Regalo De Dios Julión Álvarez y su Norteño Banda 0.86B.

### R&B, soul and jazz

**What matters:** Least repetition of rhythm of the big groups (19% of bars) and much air (21% silence).
**Ours:** No: the new writer repeats too much here and leaves too little air.

1. Take Me to Church Hozier 3.7B; 2. Locked out of Heaven Bruno Mars 3.68B; 3. Just the Way You Are Bruno Mars 3.63B; 4. That's What I Like Bruno Mars 3.53B; 5. Billie Jean Michael Jackson 3.45B; 6. When I Was Your Man Bruno Mars 3.41B; 7. All of Me John Legend 3.29B; 8. Kill Bill SZA 2.98B; 9. Someone Like You Adele 2.8B; 10. Lose Control Teddy Swims 2.78B; 11. 7 Years Lukas Graham 2.7B; 12. I'm Not The Only One Sam Smith 2.68B; 13. Too Good At Goodbyes Sam Smith 2.64B; 14. Stay With Me Sam Smith, Hikaru Utada 2.64B; 15. Easy On Me Adele 2.63B; 16. I'm Yours Jason Mraz 2.62B; 17. Rolling in the Deep Adele 2.56B; 18. Set Fire to the Rain Adele 2.53B; 19. September Earth, Wind & Fire 2.53B; 20. Sure Thing Miguel 2.42B.

### Afrobeats and dancehall

**What matters:** Clave-like 3-3-2 accents, call and answer, a relaxed loop (only dancehall measured, no Afrobeats).
**Ours:** Only loosely: beats exist in the engine, no answering voice.

1. Calm Down (with Selena Gomez) Rema (feat. Selena Gomez) 2.01B; 2. Water Tyla 1.53B; 3. love nwantiti (ah ah ah) CKay 1.1B; 4. Copines Aya Nakamura 0.72B; 5. Last Last Burna Boy 0.63B; 6. Est-ce que tu m'aimes ? - Pilule bleue GIMS 0.62B; 7. Rush Ayra Starr 0.61B; 8. Djadja Aya Nakamura 0.59B; 9. PUSH 2 START Tyla 0.55B; 10. SHAKE IT TO THE MAX (FLY) - REMIX MOLIY (feat. Shenseea) 0.54B; 11. Cheerleader (Felix Jaehn Remix) - Radio Edit OMI 2.36B; 12. Rude MAGIC! 2.36B; 13. Could You Be Loved Bob Marley & The Wailers 1.59B; 14. It Wasn't Me Shaggy 1.55B; 15. Three Little Birds Bob Marley & The Wailers 1.51B; 16. Beautiful Girls - Radio Edit Sean Kingston 1.26B; 17. Is This Love Bob Marley & The Wailers 1.19B; 18. Red Red Wine UB40 0.91B; 19. Angel Shaggy 0.85B; 20. Jamming Bob Marley & The Wailers 0.85B.

### House and electronic

**What matters:** Fewest notes per bar, much air, build-up and drop, chords often twice as fast as one a bar.
**Ours:** New writer has a drop and a riser, but no house style yet.

1. Closer The Chainsmokers (feat. Halsey) 4.01B; 2. Something Just Like This The Chainsmokers (feat. Coldplay) 3.88B; 3. Wake Me Up Avicii 3.33B; 4. Lean On DJ Snake, Major Lazer, Diplo (feat. MØ) 2.89B; 5. One Kiss Dua Lipa, Calvin Harris 2.86B; 6. Happier Marshmello (feat. Bastille) 2.77B; 7. The Nights Avicii 2.59B; 8. I’m Good (Blue) David Guetta, Bebe Rexha 2.57B; 9. Don't Let Me Down The Chainsmokers (feat. Daya) 2.57B; 10. Faded Alan Walker 2.55B; 11. Titanium (feat. Sia) David Guetta, Sia 2.54B; 12. This Is What You Came For Calvin Harris (feat. Rihanna) 2.48B; 13. Summer Calvin Harris 2.29B; 14. Outside Calvin Harris, Ellie Goulding 2.11B; 15. Silence Marshmello (feat. Khalid) 2.03B; 16. Cold Water Major Lazer (feat. Justin Bieber, MØ) 1.98B; 17. Waiting For Love Avicii 1.95B; 18. The Middle Zedd (feat. Maren Morris, Grey) 1.86B; 19. In the Name of Love Martin Garrix (feat. Bebe Rexha) 1.85B; 20. It Ain’t Me (with Selena Gomez) Kygo (feat. Selena Gomez) 1.83B.

### Pop, rock and country

**What matters:** A pre-chorus that builds, a chorus that opens up, notes that rub against the chord (only 56% on it).
**Ours:** Engine: verse, chorus and bridge, no pre-chorus. New writer: too safe on the chord.

1. Blinding Lights The Weeknd 5.74B; 2. Shape of You Ed Sheeran 5.25B; 3. Starboy The Weeknd, Daft Punk 4.94B; 4. As It Was Harry Styles 4.77B; 5. Die With A Smile Lady Gaga (feat. Bruno Mars) 4.25B; 6. Perfect Ed Sheeran 4.24B; 7. Yellow Coldplay 4.15B; 8. Say You Won't Let Go James Arthur 3.78B; 9. Viva La Vida Coldplay 3.67B; 10. Photograph Ed Sheeran 3.66B; 11. Someone You Loved Lewis Capaldi 4.54B; 12. I Wanna Be Yours Arctic Monkeys 4.2B; 13. Counting Stars OneRepublic 3.79B; 14. In the End Linkin Park 3.53B; 15. Bohemian Rhapsody Queen 3.38B; 16. Hotel California - 2013 Remaster Eagles 2.44B; 17. Something in the Orange Zach Bryan 1.73B; 18. Tennessee Whiskey Chris Stapleton 1.65B; 19. Last Night Morgan Wallen 1.61B; 20. I Remember Everything (feat. Kacey Musgraves) Zach Bryan (feat. Kacey Musgraves) 1.59B.

## What round 2 of the writer does with it (2026-12-29)

Done in `tools/music/writer.js`: melodies live in the key and the chords move under them, so some notes lean; four phrase plans in which the rhythm comes back in about half the bars; real gaps, answered by another instrument; one or two jumps a phrase; bars with two chords; three chord loops a hook; pre-chorus, bridge and a song form per style; key and speed vary a little with the seed; a corrido in 3/4 in a major key. The aims stand in `AIM`.

Still open: a style for trap, reggaeton, Afrobeats, Latin, R&B and house; a voice; drums that vary more; more measured corridos, reggaeton, Afrobeats and Spanglish songs.

## The owner's ears (2026-12-29)

Round 2, out of 5: pop rap 3, Chicano rap 2, the other five 1. "They all start with one instrument while not all of them must do that."

What that points to: pop rap and the bilingual anthem have nearly the same chords and form, but pop rap has a short plucked lead and the anthem a flute. The five 1s had sampled winds, a whistle or a trumpet in front. So good numbers for the melody are not enough; the sound counts.

Round 3: plucked and struck voices in front (a synth pluck, a bell-piano, clean and nylon guitar), winds only as colour; five kinds of opening (`open` in each style, picked by the seed). Pop rap kept its sound, to compare against.

Round 3, out of 5: boom bap 3, G-funk 2, pop rap 2, Chicano rap 3 at the start and 2 after that, Miami 2, anthem 1, corrido not scored. What scored best leans on sampled real instruments; the Chicano song lost a point when the drums and the band came in; pop rap lost one with only its opening changed.

Next, a listening test (2026-12-29): one song of 50 seconds in four versions, one thing changed at a time. A all computer, B a real drummer, C also a real guitarist behind the tune, D also a real guitar solo in place of our tune. A against B judges the drums, B against C the backing, C against D our tunes.

Real playing that may be used with a credit (both CC BY 4.0), read file by file out of the zip, not in the repository:
- Drums: Groove MIDI Dataset (Google Magenta), `storage.googleapis.com/magentadata/datasets/groove/groove-v1.0.0.zip`: hip-hop 87-100, soul, funk, reggaeton 90, joropo 80. Sound and notes line up within 3 ms.
- Guitar: GuitarSet (Zenodo 3371780): six players, backing and solo, tempo and chords written down. `Rock2-85-F` sits on a straight grid, `SS2-88-F` does not; measured about 12 cents sharp.
