# Vespara → Golden Globe: the design brief (Session 24, 6 Dec 2026)

**What this folder is.** The owner's other project ("Kingdom of Rust", `VESPARA_GALAXY_DATA.html`, 14 MB), which he likes for its layout, compactness and clarity. We copy its **look and layout**, never its content, and draw everything in **our** colours: dark espresso and bordeaux, antique gold, warm ivory text, serif headings and typewriter labels.

- `VESPARA_GALAXY_DATA.html`: the reference file. It is **not a game file**: never edit it and never link it from the game. Search it with `grep -o` and small byte slices; never read it whole. Each feature is a `<script id="kor-sessionNNN-…">` with its own `<style>`, and its classes start with `kNNN-`.
- `VESPARA_CLAUDE.md` / `VESPARA_HANDOVER.md`: its project notes. Search them by module name.
- `pictures/`: put the owner's Vespara screenshots here (he sent them in chat in Sessions 23–24; they were not saved to disk). Name them after the screen, for example `budget.png` or `risk_popup.png`.
- Our versions of those screens, as built in v62, are in `docs/reference/v62/*.jpg`. These are the target look for every new page.

## The owner's Vespara pictures (what each showed, and where we built it)

| Picture | What the owner liked | Ours |
|---|---|---|
| Budget | A donut with click-to-drill rows (% and money per branch) | Finances › Overview › The Budget (`budgetPage62`), with periods 1 m … all time |
| Monthly ledger | Months in columns; each group folds open | The Books › "The ledger, month by month" (`ledCols62`) |
| Risk by sector | Rows with pressure / relief bars and HOT · WATCHED · QUIET · CALM; a click opens the popup | Finances › Bribes & Law › Risk & Heat (`riskPage62`) |
| Sector risk popup | A ring, then two columns: ▲ PRESSURE and ▼ RELIEF; every line clickable | `riskPop62` |
| Officials map + popup | A floating panel over a map, number cards, a popup per agency | `offPop62` (popup done; **the map is still to do**) |
| Codex A–Z | Letter buttons and small cards grouped by letter | Codex › Encyclopedia › A–Z (`azPage62`) |
| Power cards / dossier | One card per power with an opinion band | Underworld › Power › Rankings (`rankPage62`) |
| House popup | Members as boxes by generation; ties | 🏡 Household file (`house62`) |
| Person file | Facts table; connections with PUBLIC / RUMOURED / SECRET; an opinion bar from hostile to friendly | the v49 person page + `tie62` chips + `op62` |
| Logistics map | A floating side panel over the map (the owner's favourite) | v60 `lg60` (Logistics › Map) |
| Project popups | Join / Shares bought / Ask a contact | `prjWindow62`, `rcpt62`, `askPop59a` |

## The rules we took (all built into the v62 helpers in `GOLDEN_GLOBE.html`)

1. **One popup frame** (`pop62`):
   - a kicker in small typewriter caps over a serif title, with a ring or number on the right and ✕;
   - a sticky head and a sticky foot (gold = go, bordeaux = danger, plain = close);
   - gold corner brackets and a fine grain on the head.

   Vespara reference: `.k298-box`, `.k583-box`, `#k167Win`.
2. **Labels and numbers in typewriter** (`--m62`):
   - labels in UPPERCASE, letter-spacing .1–.16em, muted;
   - numbers big, with a state colour.

   Vespara uses IBM Plex Mono; we use Courier New, which works offline. Exception: the top money bar stays serif, because mono is too wide there.
3. **One set of state colours:**
   - hot `#e0574a`, watched `#e2a54a`, quiet `#bdb35c`, calm `#6fbf8a`, gold `#e2c271`, dim `#a8937a` (`V62.lv`);
   - chips are outline pills in one colour (`chip62`).
4. **List rows:** a coloured left border, an icon box, the name and a one-line subtitle, the value on the right, a thin strength underline (`li62`, `.rr62`).
5. **Rings and bars:** a conic-gradient ring (`ring62`), stacked bars (`bar62`), and the opinion bar (`op62`). The opinion bar's gradient shows only up to the marker, with labels HOSTILE · COOL · NEUTRAL · WARM · FRIENDLY.
6. **Cards for things, tables for numbers:**
   - organisations, people, places and buildings are cards that open their file;
   - month-by-month figures are tables in columns.
7. **Show little, click for more:**
   - descriptions at most two lines; the rest goes behind ⓘ or a click;
   - quiet factors fold away;
   - edit controls only on hover.
8. **Movement:** a sheen across a card on hover and a 2 px lift. Only transform and opacity animate, and everything is switched off by `prefers-reduced-motion`.
9. **Spacing:** gaps of 6, 8, 10, 12 or 14 px; card padding 8–14 px; radius 9–12 px; dark two-stop gradients at 160°.

## Vespara CSS worth looking at again

Each entry lists the classes in the Vespara file and what to take from them.

- Budget (`kor-session583-budget`): `.k583-grid`, `.k583-row` (grid 30px / name / % / money / bar / chip), `.k583-total>b`. The slice highlight is `filter:brightness(1.25) drop-shadow`.
- Risk (`kor-session519-risk-hub`): `.k519-row`, `.k519-cols .p/.r .k519-colhead` (gradient headers), `.k519-it` (icon box 36 px). The hover card is `#k519Tip`, with mini PRESSURE / RELIEF lists.
- Map with a floating panel (`kor-session580-mapkit`): `.k580-map`, `.k580-pn`. Hover shows the panel; a click pins it (gold border, ✕, actions). The panel holds `.k580-tiles` (two columns), `.k580-rows` (key / value with dashed lines) and `.k580-chips`. Use this for the officials map and the district card on our map.
- Connections A–Z (`kor-session540-connections`): `.k540-let` (a gold letter badge with a fading rule) and `.k540-card` (a sheen on hover).
- Person and house (`#k167Win`): `.k167-gen` and `.k167-node` (generations with a connector), `.k167-badge.vis-public/rumoured/secret`, `.k538-track` (the opinion bar).
- Monthly briefing (`.k131-box`): a kicker on the left, a big net figure on the right, 4 columns of cost / profit cards, `<details>` groups. Use this for the v64 monthly briefing.
- ⓘ instead of hover cards on dense lists (`.k391-i`): the ⓘ shows on hover and opens the card as a window.
