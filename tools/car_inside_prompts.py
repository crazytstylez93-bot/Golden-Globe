"""Write docs/CAR_PICTURES_INSIDE.md: one detailed ChatGPT prompt for the inside of every convoy car (front half + back half in one picture).
The cars stand in tools/car_inside_1.txt and _2.txt: a line key|name|car, then eight lines, one per part. Run: python3 tools/car_inside_prompts.py"""
import os
T = os.path.dirname(os.path.abspath(__file__))
PARTS = ["COLOURS AND MATERIALS", "FRONT, dashboard", "FRONT, steering wheel and screens", "FRONT, console and seats", "BACK, seats", "BACK, middle, doors and floor", "BACK, roof and windows", "LIGHT AND SMALL THINGS"]
STYLE = ("Make each picture as a separate wide image, 16:9, 1920×1080. A realistic, finely detailed cinematic picture in the year 2026, like a still from an expensive new crime series. "
"Each picture shows the INSIDE of one real car, true to the real model: its own dashboard, steering wheel, screens, air vents, centre console, seats and stitching. {split} "
"FRONT: the camera is inside the car, in the middle just behind the two front seats at head height, and looks forward. A wide lens shows the whole dashboard from door to door, the steering wheel on the LEFT, the centre console, and both front seats on the left and the right with their headrests, backrests, side bolsters and part of the cushions; screens on the backs of the front seats are in this half. "
"BACK: the camera is inside the car, in the middle between the front seats at head height, and looks backward, unless the prompt names another place. It shows the whole rear cabin straight from the front: the rear seats with cushions, backrests and headrests, the armrest or console, the doors on both sides, and the roof. "
"Both halves show the same car, with the same leather, the same colours, the same trim and the same light. Follow every part of the prompt: each named thing is really in the picture. Show the materials so sharply that you can feel them: the grain of the leather, every stitch, the lines in the wood, the brushed metal, small reflections in the glass. The important things stand in the middle of each half, nothing important at the very top or the very bottom. "
"The place is always the same: the car stands in a dark private garage at night. Through the windows you see only a dark espresso-brown wall, one long warm gold line of light and a soft bordeaux-red glow. Everything is spotless unless the prompt says otherwise. "
"The screens are on and show only simple glowing maps, dials, pictures and lines, without readable words. No people, no hands, no weapons, no text, no letters, no numbers, no labels, no arrows, no watermark, no border.")
SIDE = "The picture is split exactly 50/50 into two halves that stand SIDE BY SIDE: the LEFT half is the FRONT, the RIGHT half is the BACK. One thin straight black line from top to bottom, exactly in the middle, parts them."
TOP = "The picture is split exactly 50/50 into two halves that lie ABOVE EACH OTHER: the TOP half is the FRONT, the BOTTOM half is the BACK. One thin straight black line from left to right, exactly in the middle, parts them. Each half is a very wide, low view."
L = [l for f in ("car_inside_1.txt", "car_inside_2.txt") for l in open(os.path.join(T, f), encoding="utf-8").read().split("\n") if l.strip()]
o, n, i = [], 0, 0
while i < len(L):
    if L[i].startswith("## "):
        o += [L[i], ""]; i += 1; continue
    k, nm, what = L[i].split("|"); P = L[i + 1:i + 9]; n += 1; i += 9
    assert len(P) == 8 and not any("|" in p or p.startswith("#") for p in P), k
    o += [f"### {n}. {nm} — `{k}_in.webp`", "", "```text", f"The inside of a real {what}. One picture, split 50/50 into FRONT and BACK as in THE STYLE.", ""]
    o += [f"{h}: {p[0].upper() + p[1:]}." for h, p in zip(PARTS, P)] + ["```", ""]
head = ["# Golden Globe — the inside of the cars", "", f"**{n} pictures, one for every car of the convoys, each split 50/50: the front seats and dashboard, and the back seats.** Written by `tools/car_inside_prompts.py`.", "",
"1. Paste **THE STYLE** first in a new chat. Then paste the prompts **one at a time**: they are long, and ChatGPT keeps more details that way.",
"2. Paste the style again in every new chat, and after about ten pictures.",
"3. Save every picture as WebP under the name in its title, for example `cul_in.webp`. Put them in a zip and send it back.", "",
"## THE STYLE (front left, back right)", "", "```text", STYLE.format(split=SIDE), "```", "",
"## THE STYLE, second way (front on top, back below)", "", "Use this one instead of the first, never both. The prompts stay the same.", "", "```text", STYLE.format(split=TOP), "```", ""]
open(os.path.join(os.path.dirname(T), "docs", "CAR_PICTURES_INSIDE.md"), "w", encoding="utf-8").write("\n".join(head + o))
print(n, "prompts in docs/CAR_PICTURES_INSIDE.md")
