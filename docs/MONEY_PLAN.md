# Golden Globe — the money plan: placement, layering, integration (Session 112)

The owner brought a list of what a laundering system should hold (written by another assistant from an old copy of the game) and asked: check it against the file, and how to build it without skipping things and linked correctly. Then: five ideas a part — fun, linked to possible cases, with non-profit things, events and projects that make Luis look like a good man while he washes. **The owner: "yes all of them, first the picture thing, then 1."** So all fifteen ideas below are decided; the numbers will be [PROPOSED] until he sets them.

## What the game already holds (checked in the file at v186)

- **Washing:** `launder(id,amt)`, `launderCap(o)` (a front's monthly `rev` in `SPECS`), `launderLeft(o)`, `G.laund` (emptied on the 1st), `G.launderedTotal`. 10 % fee, 90 % lands in the bank, own heat + amount / 50,000 — and since v20 only a tenth of that.
- **Wrappers on the fee and the capacity** (each one stays): v9 front manager, v10 ready buildings and the fee cut, v15 the grand jury − 20 %, v19 the front upgrade, v20 `G.launderBonus20`, v22 the CEO's skills (`SK22`: Clean Books − 0.5 % fee a level, Offshore Man + 8 % capacity a level), v38 upgrades, v40 the head of a branch, v128 city links (`wash128`), v163 the bank freeze and the grey list.
- **Three accounts (v36):** `ACC36` — La Cattedrale "the offshore accounts" (= `G.dirty`), the Holdings (= `clean()`), Luis. Offshore money reaches the Holdings only through the laundromats.
- **The holdings (v35):** `H35` — five holdings with co-founders, signatures, branches with a head and a manager.
- **The paper trail (v170):** `spread170()` 0–1 (40 % holdings signed, 30 % different co-founders, 30 % branches staffed), Operations › Business › 📜 Paper Trail. A money file adds w × .6 × (1 − spread) to the police picture; RICO needs the spread under 60 %.
- **Money cases** (`case17Add("money",…)`), eight sources: a cash share in a purchase (home, v52), unusual share trading, the stock listing's prospectus, a recorded bribe, a councilman's wire, an accountant who talked, a specialist on a false passport. **Washing itself never opens a case.**
- **Proofs a detective finds (v142):** shell-company filings, a wire to an offshore account, an accountant who talks.
- **Projects:** a dirty share a payment; audit = dirty share × (0.3 + federal heat) × .12, halved by a Private bank or Civic centre in operation, × .3 with a judge.

So the list was right about the fronts and the projects, missed the accounts, the holdings, the paper trail, the freeze and the proofs, and was wrong that washing breeds cases: today it is too safe, and there is no layering step to make it safer.

## The chain

cash run → front (placement) → shell / foundation, kept by the money men (layering) → an account abroad → loan back, projects, the Private bank (integration) → the Holdings. The risk of a money case falls with the quality of the chain and never reaches zero; the simple wash through a front always stays.

## Part 1 — the wash leaves a trail (v188) — **built** (Session 112; how: `docs/SESSION_NOTES.md` › "v188")

1. **Believable books.** A front can explain a volume (its real trade). Under it nothing shows; over it the front's file gets a "books look odd" mark that grows into a money case. The meter stands on the front's own file.
2. **The bank teller's report.** A large or sudden wash can bring a report: a story pop-up with choices (pay the teller, wash smaller, let it go to the detective). The teller is a person of the Registry who can go on the payroll.
3. **The charity plate.** A front runs a collection for the parish or a youth club: it lifts the believable volume and Luis's image; a slice truly goes to the charity.
4. **Feast days and fundraisers.** Calendar events (the Saint's feast, a block party, the pizzeria's anniversary) give a front one honest busy week — washing is safer then; sponsoring lifts the neighbourhood.
5. **The audit visit.** A tax inspector announces a visit to a front: send a hand to prepare the books (a sent mission), bribe him, or close the tap for a month. A failed visit opens the money case with that front as proof.

## Part 2 — shells and the money men (v189) — **built** (Session 112; how: `docs/SESSION_NOTES.md` › "v189")

1. **The Virelli Foundation.** A non-profit under the holdings (scholarships, a soup kitchen, church restoration). Dirty money enters as anonymous donations and leaves as grants to our own shells and fronts. A strong lift of image; a foundation scandal is the worst headline.
2. **Three money posts.** Accountant, notary, corporate lawyer — posts of the house (`POST134`, the one seat picker), filled from people already in the game. Each has a weakness from the profile that a detective can pull on.
3. **Nominees from the parish.** A shell needs a name on the paper: parish families and friends sign for a monthly envelope. A loyal nominee holds; a frightened one becomes the detective's witness. Adults only (Family Firewall).
4. **Shell chains.** front → shell → shell → holding: each hop a fee and days, each adds to the paper trail. The Paper Trail page draws the chain and shows where it is thin.
5. **The gala.** Once a year the Foundation's gala: officials and patrons attend, a place to meet a judge, a banker, a journalist; a large wash passes as tickets — and the journalist who follows shell companies may be in the room.

## Part 3 — abroad and integration (v190) — **built** (Session 112; how: `docs/SESSION_NOTES.md` › "v190"). The plan is complete.

1. **Banks in countries we already reach.** An account opens only where we hold a house or a contact, through the lawyer; each country its secrecy, fee and speed; its government meter (v163) can freeze it.
2. **Trade invoices.** The sea and air routes (v175) carry paper as well: an overpriced invoice moves money over a border; a seized shipment exposes the invoice.
3. **The loan back.** The account abroad lends to a holding or a project; such payments count as clean for the audit.
4. **Good-guy projects.** A clinic, a youth sports hall, a school wing, a restored church: little income, large layered sums, image, a calmer district, Luis's name on a plaque; a ribbon-cutting pop-up with a picture each.
5. **The prosecutor follows the money.** At the grand jury the task force asks for records abroad; each account answers by its country's secrecy and our standing there. Warning and choices: move it, close it, or have the banker lose the file.

## Rules for all three

- Built on what stands: `launder` is wrapped, never rewritten; the paper trail stays `spread170`; cases go through `case17Add` and the v140–v144 files; money leaves through the deal sheet; people come from the Registry and take posts through `seat98`.
- Old saves load by themselves; a save that never touches the new parts plays as before, except that a wash far over a front's believable volume can now be noticed.
- Every pop-up of these parts gets its own picture row (the owner, Session 112).
- The Foundation is the spine: the charity plate (part 1) feeds it, it is founded in part 2, its good-guy projects come in part 3.

## After the plan — the linking pass (v191) — **built** (Session 112)

The audit of the three parts found that banks abroad undercut the fronts and the chain, that the chain did not touch the fronts' books, and that the new people, buildings and money were not tied to the person page, the map, The Books and Needs you. v191 fixed that list (how: `docs/SESSION_NOTES.md` › "v191").
