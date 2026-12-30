# The 470 singers: picture prompts from one test game

**Decided on 30 December 2026 by the owner: no fixed cast.** "i think we will just make new pics for new people we recruit". The singers keep new names in every new game. **Build nothing from this folder.** A picture is made for a person once he or she is recruited. The rest of this page is kept as it was written before that decision; the prompts stay useful as examples of clothes and scenes for each genre.

For the chat that builds the game. Checked against v339 on 30 December 2026. Nothing was changed in the game.

| File | What |
|---|---|
| `SINGER_PICTURE_PROMPTS.docx` | for the owner: 470 prompts for ChatGPT, one a singer |
| `cast_470.json` | the same 470: id, name, slug, gender, origin, age, city, street, genre, label, followers, sound, background, character, looks, songs, prompt |

## The problem

`fill287` draws the names of the artists (390) and the music stars (80) from `G.seed`. Five games were compared: at most one row had the same name. A picture belongs to a name (`slug185`), so today a picture made for one game shows in no other. Looks, sound and background also change with the seed.

## What the game would need for a fixed cast (not wanted)

1. **The cast is fixed.** Every new game gets the 470 of `cast_470.json`: name, gender, origin, age, city, street, genre, label. They are the singers of seed `GG-stage42`.
2. **Their looks, sound, songs and background are fixed too**, because the prompts are written from them. The table holds them.
3. **An old save keeps its own singers.** Contracts and friends are stored by name.
4. The seed may still decide everything else: talent, price, mood, who comes to us, the newcomers of every month.

Tried on a copy, two lines: in `fill287` the stream for `k==="a"`, `k==="m"` and `/^5a/.test(k)` starts with `"GG-stage42"` in place of `sd`, and so does `rng(sd+"|lb287|"+B.i)`. Result in two other games: 465 and 468 of the 470 the same, with age, city, genre and label. The few others are stars whose name was already taken by a hunter or a manager (their names still come from the seed). So the table is safer than the two lines. The two lines do not fix point 2.

Two traps: the sentence about a friend in `background` can name a person who is no singer and does not exist in another game, so let the game write that sentence itself. And the clothes in `looks` are not those of the picture: the prompts dress each singer for the genre.

## The pictures

1000 × 1200 WebP, `images/people/<slug>.webp`, then `tools/faces.js` and `python3 tools/pictures.py`. The slugs are all different and none has a picture yet.
