# Picture plan: activities, trips, voyages, homes, projects

The same text as `docs/briefs/pictures_directions.docx` (there with the screens). The try-out: `tools/mockups/pictures_block.js`. The prompts: `docs/PICTURE_PROMPTS_TRIPS_ACTIVITIES_HOMES.md`.

For the chat that builds the game · 31 December 2026 · tried out on v349

**The task:** a square picture on the left of every activity, trip, voyage and stay; a fan of own pictures on every estate and project; and a PULL INFO button that writes the ChatGPT prompt. One version. The number is the next free one after the holdings and the cases, unless the owner wants it earlier: it needs nothing from them.

The owner is making 285 pictures in ChatGPT meanwhile. The build does not wait for them: a window without its picture shows its sign on a dark plate.

# 1. Before you write code

1.  Get the plan: git fetch origin claude/exciting-cerf-6wspui. If docs/PICTURE_PLAN.md is not in your branch, git merge --no-edit FETCH_HEAD. That branch holds only documents and mock-ups, no change in the game.

2.  **The code already exists as a try-out:** tools/mockups/pictures_block.js. It ran on v349: 12 checks passed, no page error, and nothing left its window at 2515 × 1331 and 2515 × 1185. Turn it into the version block: give the suffix PX the version number, move its CSS to the end of the last game \<style\>, fill G.vNNN through the lazy fix in newState and upgrade, take the comments out.

3.  Look up by name: python3 tools/codemap.py for v33, v43b, v52, v83, v86, v88, v181, v305.

# 2. What the owner decided

| **Subject**         | **Decision**                                                                                                                                                                                                    |
|---------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Pictures            | One fitting picture for every activity, trip and voyage, and the same for the homes abroad. Square, 2026, the oil style                                                                                         |
| Activity pop-up     | The picture on the left, the flair text on the right                                                                                                                                                            |
| Trip, voyage        | In the preview: the picture on the left, the current set-up on the right. It must fit well and look clean                                                                                                       |
| Estate, home abroad | The main picture on the left stays adjustable. In the open space under Turnkey and Neighbours: pictures from left to right, laid over each other, with a + for more. A click opens one, and you go between them |
| Projects            | The same mechanic, small, in the open space at the lower left                                                                                                                                                   |
| PULL INFO           | A button on every estate and every project that gives the text to make its pictures                                                                                                                             |

# 3. The picture beside the text

## Activities

- Wrap actPop83. The body becomes two columns: the picture 300 px, then the flair text at 19 px with the chips under it.

- 162 activities: 60 from ACT33 (act_s1 … act_x10) and 102 from actList() (act_l_s0, act_g_block, act_c_villa, act_f_race …). File name: act\_ + the id.

**Activity (all pictures in these screens are stand-ins out of the game)**

## Trips and voyages

- Wrap rev43b, the preview. Under the ticket head: the picture 340 px on the left; the day plan, the people and the bill as they are on the right. With a voyage the route strip stands over that right part.

- File names: trv\_ + the id in PL43B (50), voy\_ + the id in VY43B (30).

- Repaired on the way: the names of the ports were dark blue on dark and could not be read; they are now cream, 22 px. “1 people” is now “1 person”.

**Trip**

**Voyage**

## Homes abroad

- The preview of a stay gets the picture of that home: its own main picture, else the picture of its kind.

- Also put that picture, small and square, on the left of each card on the page Homes abroad (estPage43b); a click opens the estate. This is the only part that is not in the try-out.

**A stay in our home abroad**

# 4. The fan of pictures on estates

- Every estate has it: for sale and ours, in Los Angeles and abroad. It stands in the tab Description, under the boxes. Only a title with the number, PULL INFO, the pictures and the +: no explaining line.

- **+** takes one or more files. Dropping a file on the fan and pasting with Ctrl + V work too, so a picture can come straight from ChatGPT.

- A picture is 160 px square, cream edge, turned a little, and lies over the one before it. The mouse on it lifts it. At most 12 pictures; the fan shows 7 and “+5” on the last \[PROPOSED\].

- The main picture on the left keeps ✎ ADD PICTURE with its frame, zoom and drag. Without an own picture it shows the picture of its kind: hom\_ + kind + \_ + wealth level (hom_villa_4, 43 files), and only then the old building picture of home305.

**An estate for sale with five pictures**

**An estate of ours: the same fan beside the three rings and the upgrades**

## Going between them

- A click opens the viewer: large picture, ◀ ▶ (also the arrow keys), all small pictures under it.

- ✎ FRAME (the editor picEditor), ★ MAIN PICTURE (puts it on the left of the estate), REMOVE. With a project the star is ★ PUT FIRST.

- BACK gives the older card back as it stood. So after back110 the fan and the main picture are drawn again; that is in the try-out.

**The viewer**

# 5. The fan in the project’s window

- Wrap prjWindow88; the fan goes to the end of the left column (.pa88), under the text of the phase. The window redraws itself with every click on + or −, so an observer puts the fan back; the one in the try-out stops when the window closes.

**A project**

# 6. PULL INFO

- Opens a pop-up with a finished prompt out of the thing’s own facts. The owner copies it into ChatGPT, saves the picture and adds it with +. No picture is made in the game itself.

- **Estate, six views:** Outside · Living room · Best room · Garden or view · From the air · At night. Facts from det52(L): kind, wealth, place, ground, number of homes, rooms with their own sentence, features. Outdoor features go only to outdoor views, indoor ones only indoors.

- **Project, six views:** Drawings · The plan · Groundwork · Going up · Open · Inside. It opens on the phase of today, so a project gets a new picture with every phase.

- COPY THIS ONE copies one prompt; COPY ALL 6 copies all six with the line that ChatGPT must keep the building the same.

**PULL INFO**

# 7. Where everything is kept

| **What**             | **Where**                                                                                                                                                                                  |
|----------------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| The 285 pictures     | images/banners/, square, 800 × 800, WebP, about 25 MB together. The owner sends PNG or JPG. Then python3 tools/pictures.py                                                                 |
| Own pictures         | GGPics (the picture store of the browser), key gal:\<seed\>:est/\<id\>:\<n\> or gal:\<seed\>:prj/\<id\>:\<n\>; the frame in G.pics. A saved game that is exported already takes them along |
| The order            | G.vNNN.gal\[key\] = a list of numbers; G.vNNN.seq counts on. Nothing else in the save                                                                                                      |
| Numbers \[PROPOSED\] | At most 12 pictures, 7 in the fan                                                                                                                                                          |

# 8. Traps

- **A main picture can show up in another game.** Its key today is estate52: + the id of the listing (L30.0), and every new game uses the same ids. Give the main picture a key with G.seed in it. Read the old key only when G.pics of that save holds it.

- A project is made from the seed and never stored. Its fan hangs on p.id; nothing of the project goes into the save.

- Pictures of a listing that has left the market stay in the store. Never delete them by yourself: he made them.

- In the map window G is a copy. Leave out the + and the buttons that change something there, or send them through CMDS.

- Wrap est52 last: v86, v87, v114 and a later version wrap it already. The fan needs the tab desc only.

- Family Firewall: the prompts of PULL INFO name no people. Children stand only in pictures of family voyages.

# 9. Finish the work

- Menu › Pictures: four new groups in cat181 (Activities, Trips, Voyages, Homes) with the file names, so that 🔍 LOOK AGAIN and the list know them. The scenes: docs/PICTURE_PROMPTS_TRIPS_ACTIVITIES_HOMES.md.

- Own test vNNN.js: every activity, trip and voyage opens with a picture box; three pictures in, one out, one as main; BACK shows the new state; the fan stays after + and − in a project; reload keeps all; a save of the version before loads; every PULL INFO text has no “undefined” and no brackets left. Then v33, v43b, v52, v83, v86, v88, v305 and the group look, at both heights.

- Then the usual: code map, docs/PICTURES.md, docs/POPUPS.md, session note, HANDOVER.md, docs/BACKLOG.md; commit and push to the work branch. No merge into main and no pull request unless the owner asks.

# 10. Ideas that wait for his word

- The small picture of each trip and voyage on its card in the list, so that you choose with your eyes.

- After a trip: its picture goes into a travel album with the date, who came and what happened.

- A project tells you when a new phase begins: “new picture?”, with PULL INFO on that phase.
