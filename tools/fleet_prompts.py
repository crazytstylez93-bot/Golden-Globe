"""Write docs/FLEET_PICTURES.md (outside) and docs/FLEET_PICTURES_INSIDE.md from tools/fleet_pictures.txt: two picture prompts for every car, truck, boat and plane of our own fleet (v376). Run: python3 tools/fleet_prompts.py"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = [l for l in open(os.path.join(ROOT, "tools", "fleet_pictures.txt"), encoding="utf-8").read().split("\n") if l.strip() and not l.startswith("# ")]
G, i = [], 0
while i < len(L):
    if L[i].startswith("## "): G.append((L[i][3:], [])); i += 1; continue
    f = L[i].split("|"); assert len(f) == 4, L[i]
    b = L[i + 1:i + 6]; assert len(b) == 5 and not any(x.startswith("## ") or x.count("|") for x in b), L[i]
    G[-1][1].append((f, b)); i += 6
N = sum(len(v) for _, v in G); K = [f[0] for _, v in G for f, _ in v]; assert len(set(K)) == len(K)
cap = lambda s: s[0].upper() + s[1:]
an = lambda m: "This is " + ("" if re.match(r"(two|the)\b", m) else "an " if m[0] in "AEIOaeio" else "a ") + m
OUT = "Make each picture as a separate wide image, 16:9, 1920×1080. A realistic, finely detailed cinematic picture in the year 2026, like a still from an expensive new crime series. Each picture shows one real vehicle, true to the real model: its own shape, lamps, windows, wheels, wings or hull. It always stands the same way: seen from the front and a little from the side, the nose to the LEFT, the camera low. The whole vehicle is in the picture and fills about 80 percent of the width (long trucks, ships and planes about 90 percent); it stands exactly in the middle, with nothing important in the top quarter and the bottom quarter. The place depends on the vehicle, the light is always the same. ON WHEELS: a dark private garage at night, a wet black floor that mirrors the vehicle. BOATS: a dark private dock at night, still black water that mirrors the boat. PLANES AND HELICOPTERS: a dark private hangar at night, a wet black floor that mirrors the plane. Behind it always a dark espresso-brown wall, one long warm gold line of light and a soft bordeaux-red glow at the edges. Paint and chrome sparkle, the lamps are on. Old cars look used, but cared for. No people, no text, no letters, no numbers, an empty number plate, no brand names on the side, no watermark, no border."
IN = "Make each picture as a separate wide image, 16:9, 1920×1080. A realistic, finely detailed cinematic picture in the year 2026, like a still from an expensive new crime series. Each picture shows the INSIDE of one real vehicle, true to the real model. The picture is split exactly 50/50 into two halves that stand SIDE BY SIDE, with one thin straight black line from top to bottom exactly in the middle. LEFT HALF: the place of the driver, the captain or the pilot. The camera is just behind the front seats at head height and looks forward; a wide lens shows the whole dashboard, helm or cockpit and the seats. On something without a cabin the camera looks from the saddle over the handlebar. RIGHT HALF: what lies behind it, as the prompt names it: the back seats, the cabin, the saloon or the load space, seen straight on. Both halves show the same vehicle with the same materials, the same colours and the same light. Follow every part of the prompt: each named thing is really in the picture. Show the materials so sharply that you can feel them. The important things stand in the middle of each half, nothing important at the very top or the very bottom. It is always night; through the windows you see only a dark espresso-brown wall, one long warm gold line of light and a soft bordeaux-red glow, or black water for a boat. The screens are on and show only simple glowing maps, dials and lines. Every box, hold or secret space is empty. No people, no hands, no weapons, no drugs, no money, no text, no letters, no numbers, no labels, no watermark, no border."
def head(t, s, ex, style):
    return [f"# Golden Globe — {t}", "", f"**{N} pictures.** Written by `tools/fleet_prompts.py`.", "",
    "1. Start a new chat in ChatGPT and paste **THE STYLE** first.", f"2. Then paste the prompts {s}.", "3. Paste the style again in every new chat, and after about ten pictures.",
    f"4. Save every picture under the name in its title, for example `{ex}` (PNG is fine too). Put them in a zip and send it back.", "", "## THE STYLE", "", "```text", style, "```", ""]
WAIT = {"jcj3","jpc24","jprae","jchal","jf2k","jf6x","jg8","jb787","ja350","yfly","ysl","yoas","yhee","yfead","ylur"}  # outside pictures still to make (v377)
def write(po, pi, part, name, keep=lambda t: True, out=lambda k: True):
    global N
    A = [(t, v) for t, v in G if keep(t)]; N = sum(out(f[0]) for _, v in A for f, _ in v)
    o = head(name + ", the outside", "of one list, a few at a time", "sedan.webp" if not part else "jcj3.webp", OUT); N = sum(len(v) for _, v in A)
    q = head(name + ", the inside", "**one at a time**: they are long, and ChatGPT keeps more details that way", "sedan_in.webp" if not part else "jcj3_in.webp", IN)
    a1 = b1 = 0
    for t, v in A:
        o += [f"## {t}", ""]; q += [f"## {t}", ""]
        for (k, g, m, r), (a, c, l, h, e) in v:
            if out(k):
                a1 += 1; o += [f"### {a1}. {g} — `{k}.webp`", "", "```text", f"{an(m)}, seen from the OUTSIDE as in THE STYLE. It is {a}.", "```", ""]
            b1 += 1
            q += [f"### {b1}. {g} — `{k}_in.webp`", "", "```text", f"{an(m)}, seen from the INSIDE. One picture, split 50/50 as in THE STYLE.", "", f"COLOURS AND MATERIALS: {cap(c)}.", f"LEFT HALF, the driver's place: {cap(l)}.", f"RIGHT HALF, {r}: {cap(h)}.", f"LIGHT AND SMALL THINGS: {cap(e)}.", "```", ""]
    for p, x in ((po, o), (pi, q)): open(os.path.join(ROOT, "docs", p), "w", encoding="utf-8").write("\n".join(x))
    print(po, a1, "outside,", b1, "inside")
write("FLEET_PICTURES.md", "FLEET_PICTURES_INSIDE.md", False, "our own fleet")
write("JETS_YACHTS_PICTURES.md", "JETS_YACHTS_PICTURES_INSIDE.md", True, "private jets and yachts", lambda t: t.startswith(("Private jets", "Yachts")), lambda k: k in WAIT)
