"""Write docs/CAR_PICTURES.md: one picture prompt for every car of the convoys (v367, CR367 in the game). Run: python3 tools/car_prompts.py"""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
t = open(os.path.join(ROOT, "GOLDEN_GLOBE.html"), encoding="utf-8").read()
i = t.index("const CR367={};`") + len("const CR367={};`"); rows = t[i:t.index("`.split(", i)]
CARS = {}
for l in rows.split("\n"):
    for z in l[2:].split(";"):
        k, n, b, s, p, x, a = z.split("|"); CARS[k] = (l[0], n)
LIST = {"S": "Security SUVs", "L": "Luxury SUVs", "D": "Luxury saloons", "M": "Limousines", "A": "Armoured cars"}
LOOK = {
"sub": "gloss black, long body, chrome window line, black glass, 22 inch dark wheels, two small grey aerials on the roof",
"yuk": "deep black, huge chrome grille with fine mesh, tall square lamps, polished 24 inch wheels",
"esc": "gloss black, tall vertical light blades at the front, wide dark grille, very long rear, 24 inch chrome wheels",
"nav": "dark blue nearly black, wide mesh grille with a lit line across the nose, long rear, silver turbine wheels",
"exp": "matt black, blacked-out grille and trim, black wheels, plain and serious",
"wag": "black with a gloss black roof, slim lamps, seven narrow grille slots, long flat windows, bright wheels",
"lcr": "dark grey, square body, round retro lamps, roof rails, all-terrain tyres, a little dust on the sills",
"seq": "graphite, tall broad nose, bronze details in the grille, dark chrome, large wheels",
"qx8": "black over dark red, thin light bars, bamboo-pattern grille, smooth sides, 24 inch two-tone wheels",
"gls": "obsidian black, twin chrome bars in the grille, wide wheel arches, chrome running boards",
"x7m": "dark graphite, very large split-lamp nose with a lit grille, black details, 23 inch wheels",
"dfd": "matt green-black, boxy long body, spare wheel cover at the back, black steel-look wheels",
"cul": "two-tone: midnight blue below, silver bonnet and roof, tall upright chrome grille, coach doors at the back, one of the back doors open on cream leather",
"cub": "all black with dark chrome grille, one thin bordeaux coachline, forged black wheels, tiny star lights visible in the roof lining",
"bta": "British racing green so dark it looks black, matrix grille, four round crystal lamps, tan leather behind the glass",
"mgl": "two-tone: black and champagne gold, fine vertical chrome grille, wide chrome running board folded out, dish-style polished wheels",
"rrs": "satin bronze, clean flush sides, slim lamps, black roof, 23 inch gloss wheels",
"g63": "matt black with bordeaux brake calipers, boxy upright body, round lamps, side exhaust pipes, spare wheel on the back door",
"uru": "deep metallic orange-bronze, low sharp nose, Y-shaped lamps, flat roofline, huge black wheels",
"pur": "dark wine red, long bonnet, rear-hinged back door slightly open, black wheel arches, wide low stance",
"dbx": "racing green with a black roof, very wide oval grille, sculpted sides, small spoiler, black wheels",
"cay": "pearl white, carbon roof, central twin exhaust, gold-coloured wheels, low sporty stance",
"esv": "black, black grille, tall light blades, red-lit cabin behind the glass, huge black wheels, long rear",
"lx6": "pearl white with chrome spindle grille, wide lamps, chrome wheels, ivory leather rear seat visible",
"pha": "two-tone: black below, polished silver above, tall temple-shaped chrome grille, rear coach door open on white leather and a star-lit roof lining",
"gho": "arctic white with a gold coachline, lit upright grille, smooth long body, white-wall style polished wheels",
"s68": "two-tone: obsidian black over rosé gold, fine vertical chrome grille, chrome pillar, dish-style wheels",
"s58": "deep navy, vertical chrome grille, chrome pillar strip, multi-spoke polished wheels",
"fly": "onyx black with a dark chrome matrix grille, round crystal lamps, muscular rear shoulder, 22 inch black wheels",
"cel": "liquid silver, extremely long low fastback roof of glass, vertical light blades, lit front panel",
"s50": "graphite grey, smooth flush sides, slim lamps, three-line chrome grille",
"b76": "two-tone: black over dark copper, big lit upright grille, crystal split lamps, flat smooth sides",
"as8": "dark green nearly black, wide octagonal grille with fine chrome, wide stance, silver multi-spoke wheels",
"pan": "gold bronze metallic, low sloping roof, wide rear with one light bar, black wheels with bronze edge",
"g90": "white, large diamond grille, two thin parallel light lines at the front and the sides, dish wheels",
"ls5": "black, spindle grille with thousands of folds, long low roof, polished wheels, dark red leather visible",
"pul": "obsidian black, six and a half metres long, extra panel between the doors, dish-style chrome wheels, curtains in the rear window",
"cul2": "black, stretched by one metre between the doors, tall upright chrome grille, thick armoured glass, white leather behind the open rear door",
"rrl": "dark graphite, stretched by one metre between the doors, slim lamps, black roof, thick dark glass",
"ell": "white, very long stretch with five side windows, tall light blades at the front, violet light from the open rear door with a long bar inside",
"nvl": "black, very long stretch with five side windows, wide mesh grille, gold light from the cabin",
"hum": "black, enormous long stretch, seven upright grille slots, round lamps, chrome wheels, blue light from the open side door",
"spr": "black luxury van with a high roof, chrome wheels, sliding door open on cream captain's chairs, wood floor and a large screen",
"xts": "black, classic long limousine with an extra-long middle section and three side windows, chrome wheels",
"chr": "white, long stretch, upright square grille, chrome mirrors and wheels, a row of small lamps along the side",
"tow": "black, 2011 model, the old classic long American limousine, chrome grille, white-wall style wheels, kept perfectly clean",
"sua": "matt black, thick armoured glass with a dark frame edge, steel bumper guard, run-flat tyres, sitting slightly low under its weight",
"esa": "gloss black, tall light blades, thick armoured glass with a dark edge, heavy doors, one front door open so you see how thick it is",
"esx": "gloss black with a raised roof, armoured glass, side door open on a rolling office: two cream captain's chairs, screens and wood",
"lca": "desert grey, square body, armoured glass, steel wheels, snorkel, heavy front bumper",
"g6a": "black, boxy body, thick armoured glass, strengthened hinges, side exhaust, heavy black wheels",
"s6g": "black, long saloon with small thick armoured windows, upright chrome grille, run-flat tyres, two small flag holders without flags",
"b7p": "black, big lit upright grille, thick armoured windows, flat smooth sides, heavy wheels",
"x5p": "dark blue, looks like an ordinary family SUV, only the thick window edges and the strong wheels give it away",
"rrg": "black, slim lamps, armoured glass, the driver's window open only a hand wide, emergency lights hidden in the grille",
"cua": "black, tall upright chrome grille, armoured glass, rear coach door open: a door as thick as a hand, white leather inside",
"kni": "matt black armoured luxury truck, very wide and tall, flat steel panels, small windows, giant wheels, light bar on the roof",
"rez": "matt dark grey, sharp folded panels like a stealth aircraft, thin red light line, huge off-road tyres, steel ram bumper"}
assert set(LOOK) == set(CARS), (set(LOOK) ^ set(CARS))
YEAR = {"hum": "Hummer H2 stretch limousine (2008 car, kept like new)", "tow": "Lincoln Town Car stretch limousine", "chr": "Chrysler 300 stretch limousine (2023 car)", "xts": "Cadillac XTS stretch limousine (2019 car)", "kni": "Conquest Knight XV armoured SUV", "rez": "Rezvani Vengeance armoured SUV", "ls5": "Lexus LS 500 saloon", "pul": "Mercedes-Maybach S 650 Pullman limousine", "rrg": "Range Rover Sentinel armoured SUV"}
o = ["# Golden Globe — the pictures of the cars (v367)", "", f"**{len(CARS)} pictures, one for every car of the convoys.** Written by `tools/car_prompts.py` from the list in the game.", "",
"1. Paste **THE STYLE** first in a new chat, then the prompts of one list, a few at a time.", "2. Save every picture as WebP under the name in front of it, for example `cul.webp`.", "3. Put them in a zip and send it back; they go into `images/cars/` and the drawn car makes room by itself. A car without a picture keeps its drawing. (All 58 are in since v375, and 58 inside pictures `<key>_in.webp`.)", "",
"## THE STYLE", "", "> Make each picture as a separate wide image, 16:9, 1920×1080. A realistic, finely detailed cinematic picture in the year 2026, like a still from an expensive new crime series. Each picture shows one real car, true to the real model: its own shape, lamps, grille, windows and wheels. The car always stands the same way: seen from the front and a little from the side, the nose to the LEFT, the camera low at the height of the lamps. The whole car is in the picture and fills about 80 percent of the width; it stands exactly in the middle, with nothing important in the top quarter and the bottom quarter. The place is always the same: a dark private garage at night, a wet black floor that mirrors the car, a dark espresso-brown wall, one long warm gold line of light behind the car and a soft bordeaux-red glow at the edges. The paint shines, the chrome sparkles, the lamps are on. No people, no text, no letters, no numbers, an empty number plate, no watermark, no border.", ""]
n = 0
for q, name in LIST.items():
    o += [f"## {name}", ""]
    for k, (l, nm) in CARS.items():
        if l != q: continue
        n += 1; what = YEAR.get(k, nm)
        o.append(f"{n}. `{k}.webp` — **{nm}.** A real {what}: {LOOK[k]}.")
    o.append("")
open(os.path.join(ROOT, "docs", "CAR_PICTURES.md"), "w", encoding="utf-8").write("\n".join(o))
print(n, "prompts in docs/CAR_PICTURES.md")
