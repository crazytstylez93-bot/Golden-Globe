# The new music engine: put it in, let it run all music from now on

**Put in with v374 (31 December 2026).** Added there, in the script too: the short beat is silent while a full song plays, and the beat of an album is its first song.

The owner's word (31 December 2026): the new engine goes into the newest game file, all music that is in the old file becomes new, and from then on this engine runs the music. This replaces the rule "never change the music engine (v324)" for this one change; after it the rule holds for the new engine.

## Put it in

1. `git fetch origin claude/nifty-hopper-i89j6d`
2. `git checkout origin/claude/nifty-hopper-i89j6d -- tools/music docs/NEW_MUSIC_ENGINE.md`
3. `python3 tools/music/put_engine.py --tests`
4. From `tools/tests/`: `node run.js v321c v306`, one after the other (v321c alone if the machine is busy: its reload step waits only 0.8 seconds for the save).
5. Give it your next version number and write the documents (last section).

The script stops and writes nothing when it does not find a place. It can be run again after every change in `engine.js`. It was run on v372.

## What it changes in the game file

| Place | Change |
|---|---|
| `window.GGMusic` | the whole engine is replaced by `tools/music/engine.js` (comments left out) |
| `#ggs321c` | not touched: the same 7 MB of instruments. Still never print it |
| `IC321C` | signs for four new instruments: synth pluck, bell piano, synth stab, synth whistle |
| `beat306(g,id)` | the short beat on the bars of the label and behind a song's name: two bars of the new engine; on a song it is that song's own chorus. `BT306` is gone |
| `eq306`, the click listener of v306 | ask `GGMusic.genreKeys`, pass the song on |
| tests `v321c.js`, `v306.js` | two new part names (Pre-chorus, Solo); the beat is counted at `GGMusic.beat` |

## Why every old song is new at once

A song holds no sound, only `s.ms = {sub, level, seed}`. The new engine reads the same three numbers and writes another song from them. So every single, album song, rival song and old save plays new music, nothing in a save changes, and from then on a song stays the same song for ever.

**So after this version, `RAW`, `ID`, `CH`, `MEL`, `HAND`, `makeSong` and `compose` do not change any more**: the same number would give another song. Loudness (`MIX`, `SY`) may change.

## The calls (as before, so no screen changes)

`start(song,{len,vol,off})` → `{S,ev,an,len,mute,now,live,stop}` · `stop()` · `load(song)` · `need(S)` · `makeSong(genre,sub,level,seed)` · `parts(S)` · `names` · `styles` · `genreKeys`. New: `beat(song,vol)` = the short beat, answers its length in seconds · `render(song,len)` = a song as sound data, for checks · `compose(S,len)` = the notes.

`len` 60 = a full song, 15 = the chorus alone, as now. The engine can write longer songs: `V321C.len` decides (the button text "1:00" stands in `play321c`).

## How it makes a song

- **The chorus first:** 420 tries, the best one against what 300 real hits do (repeated notes, jumps, range, silence, notes on the chord). Verse and pre-chorus are written after it and must differ from it.
- **100 styles, each its own:** 15 chord languages, 14 ways to sing, own drums and percussion (congas, clave, güiro, timbales, cowbell, shaker, brushes, rim, hat rolls), an instrument in front, one that shadows the chorus, one that answers where the singer breathes, own openings and song orders. Seven styles are the hand-written ones the owner has heard: boom bap, G-funk, pop rap, Chicano rap, Miami party rap, bilingual anthem, traditional corrido.
- **Inside a style** the number decides tempo, key, chords, tune, groove, instruments, opening and form.
- **What the owner's scores asked for:** plucked and struck real instruments in front, winds as colour (a few styles keep theirs: banda, cumbia, tango); five kinds of opening.
- **The level** still decides the band: a rookie can miss two parts, a legend has all.
- Real drummers and guitarists (the listening test A to D) are not in it.

## Checked (31 December 2026)

- 400 songs over all 100 styles: every one between 45 and 60 seconds, all notes valid, all instruments listed. 600 songs: 600 different choruses, 209 different forms.
- Pitch of 225 single notes over all instruments: right, but one low choir note a quarter tone flat (it is in the old sample). Held notes of the tune that rub a semitone against the band: 0.9%.
- Sound of all 100 styles: no clipping, no gaps, even loudness, about 3 dB louder than the old engine.
- In the game (v372): `v321c` 26 of 26, also with a save made in the older file; `v306` 14 of 14.
- `dup.js` and `reach.js` on the new file: the same as before it.
- **Not tested:** the big check. **Nobody on the build side can hear:** how it sounds is the owner's to judge. `tools/music/listen.py` builds a page with all 100 styles, old engine against new.

## Documents to bring in line

`CLAUDE.md` (the trap "never change the music engine (v324)" gets the new version number), `docs/CODE_MAP.md` (a new entry; dated lines at v306, v321c and v324), `docs/MUSIC_ENGINE.md` (first line), `docs/FILES.md` (`tools/music/`), `docs/BACKLOG.md`, `docs/TESTS.md`, `HANDOVER.md`, `docs/SESSION_NOTES.md`.
