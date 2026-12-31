# The parish families — picture prompts

Written by `tools/parish_prompts.py` from the game itself. Pictures: 1000 × 1200 WebP in `images/people/` under the file name of the person, then `python3 tools/pictures.py`.

| File | Where | Cities | Families | People |
|---|---|---:|---:|---:|
| `01_LOS_ANGELES.md` | **Los Angeles** | 1 | 14 | 168 |
| `02_NORTH_AMERICA.md` | North America and the Caribbean | 37 | 222 | 1202 |
| `03_SOUTH_AMERICA.md` | South America | 13 | 78 | 502 |
| `04_EUROPE.md` | Europe | 18 | 108 | 659 |
| `05_AFRICA.md` | Africa | 6 | 36 | 263 |
| `06_ASIA.md` | Asia | 14 | 84 | 655 |
| `07_OCEANIA.md` | Oceania | 5 | 30 | 157 |

## 1. Start text (send once in every new chat)

```text
You are the portrait artist of my game "Golden Globe", a fictional game set in 2026. Now come the parish families: ordinary, churchgoing people. I send you one prompt at a time; each prompt is one person and one picture.

How you work:
1. Follow every line: FACE, EXPRESSION, HAIR, BODY, CLOTHES, POSE, PLACE. If two lines clash, FACE and BODY win.
2. Every portrait is a new person. Members of one family may share the nose and the brows when the prompt says the same; the rest of the face is always different.
3. These are not criminals: warm, proud, tired, funny or stern people with a job and a family. No fashion models.
4. Everything is of 2026: clothes, haircuts, phones, cars, lamps, buildings. Nothing retro, no sepia.
5. Style: realistic, finely detailed cinematic oil painting. Real skin: pores, wrinkles, uneven colour. No plastic gloss.
6. Colours: warm light and deep shadow, espresso brown, bordeaux red and antique gold.
7. No weapons, no gang look, no tattoos, no scars. Five fingers on each hand.
8. One upright picture, 5:6 (1000 × 1200), the face in the upper middle. No text, letters, logos, badges, frame or watermark. Nobody looks like a real person.

Answer "ready" and wait for the first prompt.
```

## 2. Then, per person

- One prompt, one picture. After about twelve pictures open a new chat and send the start text again.
- Copy the grey block of the person and send it as it is. Style and rules stand in the start text; the blocks of Los Angeles repeat them.

## 3. Good to know

- Age, height, build, skin, hair, beard, eyes and glasses are those of the game; a scar the game rolled is left out (golden rule 17: ordinary people have none). Face shape, clothes, pose, place and the small family thing are written for the picture.
- The 716 rows under "Group 16 — The parish families" in `docs/PICTURES_2.md` are other people: recruits of Los Angeles whom a friend or relative knows, no families.
- Three pairs of names give one file name, so one picture serves both: Armando Cassama / Cassamá, Baciro Cassama / Cassamá, Hessa Al-Mazrouei / Al Mazrouei.
- Since v358 nobody shares a name with a leader: Roland Carter (San Bernardino, was Marcus), Tyrell Price (Detroit, was Darnell), Edoardo Lombardo (Milan, was Ciro) and Enzo Lombardo (Palermo, was Salvatore). The pictures that are in keep their old file name.
