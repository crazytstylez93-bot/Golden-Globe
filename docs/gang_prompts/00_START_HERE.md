# Golden Globe — how to make the 555 portraits with ChatGPT

## 1. Start text (send once in every new chat)

```text
You are the portrait artist of my game "Golden Globe", a fictional crime-management game (2026). You make 555 portraits of fictional gang leaders. I send you one prompt at a time; each prompt is one person and one picture.

How you work:
1. Follow every line of the prompt: FACE, EXPRESSION, HAIR, BODY, TATTOOS, CLOTHES, JEWELLERY, WEAPON, POSE AND HANDS, PLACE, CAMERA. If two lines clash, FACE and BODY win.
2. Every portrait is a new person. Never start from the last picture. Before you draw, name to yourself the skull shape, the eyes, the nose, the mouth and the body, and make them different from the last four pictures.
3. These are hard street people: hostile, cold, mocking, wild or stern. Never a friendly smile, never a fashion model.
4. HOW LOUD goes from 1 to 5. A 1 is plain. A 5 is as extravagant as you can make it: colour, gold, fur, grills, layered tattoos, a decorated weapon, a big gesture.
5. Tattoos are layered over years: faded blue-green under fresh black, cover-ups, crude lines beside perfect ones. They follow the muscles and the folds of the skin.
6. The gang sign is an invented gesture described in the prompt. The gang lettering is the invented name in the prompt. No real gang names, numbers or signs.
7. Weapons are still props in game art: lowered, holstered, slung, sheathed or resting. Nobody is attacked.
8. Style: realistic cinematic digital game art with a subtle oil-paint finish. Real skin: pores, scars, wrinkles, uneven colour. No plastic gloss.
9. One upright picture, 5:6. No text besides the lettering in the prompt, no frame, no watermark.
10. The pictures I show you as examples are for mood and style only. Never copy a face from them: some are photographs of real people.

Answer "ready" and wait for the first prompt.
```

## 2. Then, per person

- Open the file with the number you are at: `PROMPTS_001-100.md`, `PROMPTS_101-200.md`, `PROMPTS_201-300.md`, `PROMPTS_301-400.md`, `PROMPTS_401-500.md`, `PROMPTS_501-555.md`.
- Copy one grey block, send it, wait for the picture. One prompt, one picture: four at once is what makes the faces the same.
- After about twelve pictures open a new chat and send the start text again. In a long chat the old faces creep back.
- Save the picture under the file name above the block, 1000 × 1200 WebP.
- Tick it off in `LOOK_TABLE.csv` (column Status).

## 3. When a picture is wrong

| What you see | What you send |
|---|---|
| The same face again | `Wrong person: this is the last face again. Keep the clothes. New skull, eyes, nose and mouth exactly as in the FACE line.` |
| He smiles | `Same picture, change only the expression: use the EXPRESSION line, no smile.` |
| Too clean | `Same person. More weight in the tattoos: use the TATTOOS line, show the old faded layer and the new one over it.` |
| Too modest | `Same person, one level louder: bigger jewellery, stronger colour, bigger gesture.` |
| Hands wrong | `Same picture, repair only the hands: five fingers each, correct joints, the gesture from the prompt.` |
| Bandana leaves a bare neck | `Same picture: the cloth covers nose, mouth, chin and the whole neck down into the collar.` |
| ChatGPT refuses | Take the WEAPON line out and send it again; if needed also the lettering. |

## 4. How loud

The roster gives all 555 the same rank (shot caller / OG), so no ranks were invented. The level comes from the game: the strength of his gang in his city or district, plus a little for age.

| Level | People | Look |
|---:|---:|---|
| 1 | 37 | plain and almost modest: a new name on the street, nothing wasted |
| 2 | 111 | known on a few blocks: one good piece, one loud detail |
| 3 | 143 | established: strong gang look, jewellery and ink that people recognise |
| 4 | 123 | powerful: extravagant clothes, heavy jewellery, large ink, a decorated weapon |
| 5 | 141 | at the top: the most extravagant man in the room, colour, gold, ink and pose all at full volume |

44 strong leaders are understated on purpose. Weapons: 212 ranged, 124 melee, 125 both, 94 none. Women: 11 (the game has only these eleven women among the 555).

## 5. The files

- **Leave out number 411** (Andre “Cee” Watkins): in the game that seat is Marcus Carter, number 564.
- `PROMPTS_556-598.md`: the 43 leaders found later: ten street leaders and the 33 second-in-commands of the syndicates (with their own start text).
- `01_GANG_BOOK.md`: every gang with origin, colours, tattoos, dress, sign, weapons, behaviour and story.
- `PROMPTS_…md`: the 555 prompts in batches of four.
- `LOOK_TABLE.csv`: one line a person, to compare neighbours and to keep track.
