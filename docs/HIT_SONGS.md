# Hit songs per genre: how they are built, and our songwriter against them

Research of 2026-12-29. The game is not changed by it.

- **Rankings:** total Spotify streams from chartrank.app (pages of 2 November and 7 December 2026) and tsnvwrld.com (19 October 2026, the rap list), read through search results, not on the pages themselves. Third-party trackers, not Spotify.
- **`*`** = a well-known hit added by hand, because no ranked list reached that place. There is no ranked list for Spanglish rap, trap or reggaeton alone. Songs of another genre were left out of the African list; the pop list takes 10 pop, 6 rock and 4 country songs.
- **Measured:** 80 of these songs (chorus, verse and other parts, melody and chords) from the public Hooktheory set of sheetsage-data, cut in parts of 8 bars, against 300 songs of the game's engine and 120 of `tools/music/writer.js`. Only the averages are kept here; the set itself stays out of the repository.
- **Thin or no data:** corridos 0 songs, reggaeton 3, Afrobeats and dancehall 4, Spanglish 5.
- **Not quite like for like:** the hits are measured in all their parts, our two writers in the hook only, and a chorus repeats more than a verse. So a hook may stay above the hits' average for repetition.
- **From general knowledge, not measured:** what is said about drums, basses, instruments and call and answer.
- Nobody listened to anything for this; it is all counted or read.

## The numbers

| In 8 bars | Hits: middle half | Hits: average | The game's engine | New writer |
|---|---|---|---|---|
| The next note is the same note | 21-43% | 32% | 15% | 36% |
| Jumps of more than a third | 6-16% | 12% | 26% | 7% |
| Highest to lowest note (semitones) | 9-13 | 12 | 9 | 8 |
| Notes in a bar | 4.2-7 | 5.6 | 4.3 | 5.0 |
| Notes off the beat | 46-65% | 54% | 37% | 54% |
| Silence | 11-23% | 18% | 13% | 6% |
| A bar repeats an earlier rhythm | 20-54% | 36% | 88% | 77% |
| A bar repeats exactly | 8-34% | 24% | 86% | 48% |
| Strong or long notes inside the chord | 57-78% | 68% | 44% | 100% |
| Chords in a bar | 1-2 | 1.7 | always 1 | always 1 |

## The songs and what matters

### Hip-hop

**What matters:** The hook line comes back (its rhythm in 44% of the bars), half the notes off the beat, many notes a bar (6.2), one riff or sample all through.
**Ours:** Hook first: new writer yes, engine no. One riff: new writer yes. Rapper: no.

1. Can't Hold Us (Macklemore); 2. rockstar (Post Malone); 3. Without Me (Eminem); 4. goosebumps (Travis Scott); 5. Lucid Dreams (Juice WRLD); 6. All The Stars (Kendrick Lamar); 7. God's Plan (Drake); 8. See You Again (Tyler); 9. Unforgettable (French Montana); 10. No Role Modelz (J Cole); 11. Lose Yourself (Eminem); 12. HUMBLE (Kendrick Lamar); 13. SICKO MODE (Travis Scott); 14. Gangsta's Paradise (Coolio); 15. Mockingbird (Eminem); 16. XO Tour Llif3 (Lil Uzi Vert); 17. Till I Collapse (Eminem); 18. SAD! (XXXTENTACION); 19. The Real Slim Shady (Eminem); 20. See You Again (Wiz Khalifa).

### Trap and drill

**What matters:** Smallest melody range of the measured genres (about 9 semitones), many repeated notes, minor in all 9 songs measured, long 808 bass.
**Ours:** Range fits. Trap has no style in the new writer yet.

1. rockstar (Post Malone); 2. goosebumps (Travis Scott); 3. Lucid Dreams (Juice WRLD); 4. SICKO MODE (Travis Scott); 5. XO Tour Llif3 (Lil Uzi Vert); 6. SAD! (XXXTENTACION); 7. *The Box (Roddy Ricch); 8. *Mask Off (Future); 9. *Bad and Boujee (Migos); 10. *Trap Queen (Fetty Wap); 11. *Panda (Desiigner); 12. *Bodak Yellow (Cardi B); 13. *Dior (Pop Smoke); 14. *ZEZE (Kodak Black); 15. *Laugh Now Cry Later (Drake); 16. *Life Is Good (Future); 17. *Bank Account (21 Savage); 18. *Body (Tion Wayne); 19. *Gucci Gang (Lil Pump); 20. *Industry Baby (Lil Nas X).

### Spanglish rap

**What matters:** Party hook over a loop; the same rhythm comes back in about half the bars.
**Ours:** New writer has two styles that fit (Chicano, Miami). No Spanish and English voices answering each other.

1. *I Like It (Cardi B); 2. *Give Me Everything (Pitbull); 3. *Timber (Pitbull); 4. *I Know You Want Me (Pitbull); 5. *Hotel Room Service (Pitbull); 6. *Insane in the Brain (Cypress Hill); 7. *Still Not a Player (Big Pun); 8. *Oye Mi Canto (N.O.R.E.); 9. *Taki Taki (DJ Snake); 10. *RITMO (Black Eyed Peas); 11. *MAMACITA (Black Eyed Peas); 12. *La Raza (Kid Frost); 13. *Mentirosa (Mellow Man Ace); 14. *Lean Back (Terror Squad); 15. *MIA (Bad Bunny); 16. *X (Nicky Jam); 17. *Mi Gente (J Balvin); 18. *Suga Suga (Baby Bash); 19. *Summer Nights (Lil Rob); 20. *International Love (Pitbull).

### Reggaeton and dembow

**What matters:** The dembow beat never leaves; most notes per bar and the most repeated notes of all (only 3 songs measured).
**Ours:** The engine has the beat. Neither writer has the fast, chatty melody.

1. Danza Kuduro (Don Omar); 2. LA CANCIÓN (J Balvin); 3. Me Rehúso (Danny Ocean); 4. DÁKITI (Bad Bunny); 5. Tití Me Preguntó (Bad Bunny); 6. Me Porto Bonito (Bad Bunny); 7. Despacito (Luis Fonsi); 8. Gata Only (FloyyMenor); 9. Quevedo Bzrp 52 (Bizarrap); 10. Ojitos Lindos (Bad Bunny); 11. No Me Conoce (JHAYCO); 12. Callaita (Bad Bunny); 13. *Gasolina (Daddy Yankee); 14. *Con Calma (Daddy Yankee); 15. *Tusa (KAROL G); 16. *Provenza (KAROL G); 17. *Mi Gente (J Balvin); 18. *Ginza (J Balvin); 19. *El Perdón (Nicky Jam); 20. *Limbo (Daddy Yankee).

### Latin

**What matters:** Call and answer (coro and pregon) over a long montuno in salsa; the chords move faster than one a bar.
**Ours:** Neither: no call and answer, always one chord a bar, the same form as a pop song.

1. Hips Don't Lie (Shakira); 2. Havana (Camila Cabello); 3. La Bachata (Manuel Turizo); 4. DtMF (Bad Bunny); 5. Si Antes Te Hubiera Conocido (KAROL G); 6. *Propuesta Indecente (Romeo Santos); 7. *Bailando (Enrique Iglesias); 8. *A Puro Dolor (Son by Four); 9. *La Tortura (Shakira); 10. *Whenever Wherever (Shakira); 11. *Vivir Mi Vida (Marc Anthony); 12. *Obsesión (Aventura); 13. *Smooth (Santana); 14. *Maria Maria (Santana); 15. *La Camisa Negra (Juanes); 16. *La Bicicleta (Carlos Vives); 17. *Livin' la Vida Loca (Ricky Martin); 18. *La Vida Es Un Carnaval (Celia Cruz); 19. *Suavemente (Elvis Crespo); 20. *Darte un Beso (Prince Royce).

### Corridos

**What matters:** Sources describe a 6/8 or 3/4 sway for many songs; the requinto guitar plays the intro, the answers between the lines and the ending.
**Ours:** No: everything is 4/4 and the lead never answers. No melody data for this genre.

1. Ella Baila Sola (Eslabon Armado); 2. un x100to (Grupo Frontera); 3. QUE ONDA (Calle 24); 4. Primera Cita (Carín León); 5. QUE VUELVAS (Carín León); 6. Y LLORO (Junior H); 7. EL AMOR DE SU VIDA (Grupo Frontera); 8. Tu Boda (Oscar Maydon); 9. La Diabla (Xavi); 10. El Azul (Junior H); 11. LADY GAGA (Peso Pluma); 12. Me Dediqué a Perderte (Alejandro Fernández); 13. AMG (Peso Pluma); 14. Fin de Semana (Oscar Maydon); 15. Madonna (Natanael Cano); 16. NO SE VA (Grupo Frontera); 17. COQUETA (Fuerza Regida); 18. SABOR FRESA (Fuerza Regida); 19. TU SANCHO (Fuerza Regida); 20. PRC (Peso Pluma).

### R&B, soul and jazz

**What matters:** Least repetition of rhythm of the big groups (19% of bars) and much air (21% silence).
**Ours:** No: the new writer repeats too much here and leaves too little air.

1. Take Me to Church (Hozier); 2. Locked Out of Heaven (Bruno Mars); 3. Just the Way You Are (Bruno Mars); 4. That's What I Like (Bruno Mars); 5. When I Was Your Man (Bruno Mars); 6. Billie Jean (Michael Jackson); 7. All of Me (John Legend); 8. Kill Bill (SZA); 9. Someone Like You (Adele); 10. Lose Control (Teddy Swims); 11. 7 Years (Lukas Graham); 12. I'm Not The Only One (Sam Smith); 13. Stay With Me (Sam Smith); 14. Too Good At Goodbyes (Sam Smith); 15. Easy On Me (Adele); 16. I'm Yours (Jason Mraz); 17. Rolling in the Deep (Adele); 18. September (Earth Wind); 19. Set Fire to the Rain (Adele); 20. Dandelions (Ruth B).

### Afrobeats and dancehall

**What matters:** Clave-like 3-3-2 accents, call and answer, a relaxed loop (only 4 songs measured, all dancehall).
**Ours:** Only loosely: beats exist in the engine, no answering voice.

1. Calm Down (Rema); 2. Water (Tyla); 3. love nwantiti (CKay); 4. Copines (Aya Nakamura); 5. Last Last (Burna Boy); 6. Est-ce que tu m'aimes (GIMS); 7. Rush (Ayra Starr); 8. Djadja (Aya Nakamura); 9. PUSH 2 START (Tyla); 10. SHAKE IT TO THE MAX (MOLIY); 11. On the Low (Burna Boy); 12. Me & U (Tems); 13. soso (Omah Lay); 14. Peru (Fireboy DML); 15. CHANEL (Tyla); 16. Essence (Wizkid); 17. Cheerleader (OMI); 18. It Wasn't Me (Shaggy); 19. Beautiful Girls (Sean Kingston); 20. Angel (Shaggy).

### House and electronic

**What matters:** Fewest notes per bar, much air, build-up and drop, chords often twice as fast as one a bar.
**Ours:** New writer has a drop and a riser, but no house style yet.

1. Closer (Chainsmokers); 2. Something Just Like This (Chainsmokers); 3. Wake Me Up (Avicii); 4. Lean On (Major Lazer); 5. One Kiss (Calvin Harris); 6. Happier (Marshmello); 7. The Nights (Avicii); 8. I'm Good (David Guetta); 9. Don't Let Me Down (Chainsmokers); 10. Faded (Alan Walker); 11. Titanium (David Guetta); 12. This Is What You Came For (Calvin Harris); 13. Roses (Chainsmokers); 14. Get Lucky (Daft Punk); 15. *Levels (Avicii); 16. *Summer (Calvin Harris); 17. *One More Time (Daft Punk); 18. *Clarity (Zedd); 19. *Firestone (Kygo); 20. *Alone (Marshmello).

### Pop, rock and country

**What matters:** A pre-chorus that builds, a chorus that opens up, notes that rub against the chord (only 56% on it).
**Ours:** Engine: verse, chorus and bridge, no pre-chorus. New writer: too safe on the chord.

1. Blinding Lights (Weeknd); 2. Shape of You (Ed Sheeran); 3. Starboy (Weeknd); 4. As It Was (Harry Styles); 5. Perfect (Ed Sheeran); 6. Die With A Smile (Lady Gaga); 7. Yellow (Coldplay); 8. Say You Won't Let Go (James Arthur); 9. Photograph (Ed Sheeran); 10. Viva La Vida (Coldplay); 11. Someone You Loved (Lewis Capaldi); 12. I Wanna Be Yours (Arctic Monkeys); 13. Counting Stars (OneRepublic); 14. In the End (Linkin Park); 15. Bohemian Rhapsody (Queen); 16. Stressed Out (Twenty One Pilots); 17. Hotel California (Eagles); 18. Something in the Orange (Zach Bryan); 19. Tennessee Whiskey (Chris Stapleton); 20. Last Night (Morgan Wallen).

## What to change in the writer, in this order

1. Vary the hook: repeat the rhythm in about half the bars instead of three quarters, change the ending of the second half.
2. Let about a third of the strong notes lean off the chord and land on it afterwards.
3. Leave 10-20% silence, and let another instrument answer there.
4. Wider range and one real jump in every hook.
5. Chords that sometimes change twice in a bar.
6. A pre-chorus, a bridge and a form per genre (montuno, drop, corrido).
7. 3/4 or 6/8 for corridos.
