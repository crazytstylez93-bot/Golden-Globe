# Golden Globe — what changed, piece by piece (v63 → v77)

For a new chat: one list per piece of the game, newest last. Details by version in `docs/SESSION_NOTES.md`, decisions in `docs/DECISIONS.md`, names of functions in `CLAUDE.md`. Everything here is on the work branch `claude/loving-allen-inb1wy` (v63–v76 came over from `ccr-28ae8aa6-s9ns9j`), not merged into `main`.

## Main screen and frame
- v64: the row **Needs you** replaces the alert tiles; the monthly briefing opens on the 1st.
- v67: top bar shows Heat and People again; every top number has a hover card and a click breakdown.
- v68: the Don's decision once a month (20 questions); money counts up, stamps, a gold flash.
- v71: **no page scrolls** — tabs for blocks, pages for lists, drawings scaled; 🔍 Find anything (`/`, Ctrl+K).
- v72: the **deal sheet** before any payment; wax seal; small eye-catchers (ink line, smoke, candle).
- v75: the **map window** has the same frame as the main map (golden rule 13).
- v77: **one toolbar line on every page** (📊 NUMBERS drop-down panel, filters as drop-downs, search) instead of rows of boxes and chips; the **Path card** sits between the Needs-you row and the info bar, ✕ folds it to a seal; Sunday Mass sits in the bottom strip; a stuck hover card lets a click through.

## Map
- v66: district card on hover, pinned on click; the Officials layer.
- v75: the second window equals the main map; a page picked there opens on the main screen.
- v76: **kilos a month on the supply lines** at every level and in both windows; cash only on corner lines.
- Open: cash vans as lines; anything else the owner still misses on the pinned cards.

## Operations
- v69: five sub-tabs; empty pages show the next step.
- v70: honest street books, dry crews in Needs you, the corner order, HOW boxes on the Path.
- v73: the product chain I → V on Farms, Labs, Research; research as two chains.
- v74: order = Business · The Flow · Estate · Farms & Labs · Stock; **Production and Stash removed**; Stock = **Cargo** (the left-to-right chart) · Warehouses.
- v76: Holdings ladder folds (− / ＋); the LA stash card shows the **storage runway** (⏳ days); every Cargo box says where goods come in from and go out to.

## Finances
- v67: The Books · Loans & Stocks · Law · Cases; the Reputation tab removed (its pages moved).
- v73: the Budget with costs and earnings **side by side**, chips against the period before, this month's bar.
- v77: the section tiles (The Books · The Budget · …) sit in the header like every other tab.

## Family & Crew, people
- v65: Family · Organisation · People (roster) · Recruiting · Social life; slower dinner and feast rhythm (v65b).
- v75: **drawn portraits** for everyone; person page reworked (history ◀ ▶, spouse box, fitted family box, stacked buttons); the **personal family tree**; − / ＋ on every tree (golden rule 14).
- v76: portraits with more detail; **scars only where earned** (golden rule 17); a **six-sentence background** for everyone behind 📜 BACKGROUND (rule 15) with **clickable names, organisations and places** (rule 16); portraits and a rank badge on the roster cards.
- v77: **Recruit** = source tiles left (open first, locked dimmed), compact candidate cards right, pages with ◀ ▶.
- Open: hand-written backgrounds for chosen groups; roster grouped by rank if the owner wants it.

## Underworld
- v66: Streets · Who's Who · Relations · The Plug; streets by district; the roster of organisations.
- v72: Rankings with the size ladder and sort chips; three meters in a gang's file.
- v74: three **meeting rooms** first in Relations — 🍷 The Table (syndicates, La Eme) · 👑 Kingpins (gangs) · 🏍️ Motor Clubs: list left, the table in the middle, actions right, the title opens the file.
- v77: the meeting rooms no longer cut their last row.

## Missions
- v63: every met Path step passes in one go.
- v70: Path rewards tuned.
- v76: heists and job offers are **cards with a risk ring**; the Council shows its **twelve chairs**.

## Codex
- v62: A–Z with coloured edges per kind (already there; nothing changed since).
- v71: the search index covers every page.

## Golden rules added in these versions
9 (one view, v71; nothing floats over a button, v77) · the page pattern: one toolbar line, never rows of boxes (v77) · 13 the map window is the same map · 14 every tree folds · 15 every person has a background · 16 names in a text are links · 17 scars are earned. Rule 10 (popups layer; a hover card sticks after 3 seconds) confirmed in Session 31.

## Tests
One test per version in `tools/tests/` (`v63` … `v77`), plus the battery. `v77` audits all 120 pages (no loose box rows, no chip runs, none scrolls). Brought in line along the way: `v29`, `v47`, `v49`, `v54`, `v64`, `v69`, `v75`, `link30`.
