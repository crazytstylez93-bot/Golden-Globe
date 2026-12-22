// Steady tests (Session 113). Loaded before every test by run.js (node -r ./steady.js vNN.js). It changes nothing in the game file.
// 1. THE SEED. It prints "[seed] GG-…" for every new game a test starts, so a failed run can be played again:
//      SEED=GG-abc123 node run.js vNN        (or: SEED=GG-abc123 node -r ./steady.js vNN.js)
//    starts the test's games on that seed (a second new game in the same test gets GG-abc123#2 …).
//    It only hands the page the clock value newState() makes its seed from.
// 2. THE MAP WINDOW. A window a test opens (openMapWindow) gets its game from the main window a moment after it loads.
//    Many tests read it after a fixed pause — too early on a busy machine ("Cannot read properties of null").
//    Here the first evaluate / waitForTimeout on such a window waits until its game stands (60 s at most).
const pw = require("playwright");
const SEED = process.env.SEED || "";
const init = (seed) => {
  let n = 0, seen = "";
  const real = Date.now.bind(Date);
  const want = seed ? parseInt(seed.replace(/^GG-/, ""), 36) : 0;
  let boot = !!want;
  if (boot) Date.now = () => (boot ? want : real());
  const iv = setInterval(() => {
    let g; try { g = G; } catch (e) { return; }
    if (!g) return;
    if (boot) { boot = false; Date.now = real; }
    if (typeof newState === "function" && !newState.seed113) {
      const N = newState;
      const W = function (s) { n++; return N.call(this, s || (seed ? seed + "#" + (n + 1) : undefined)); };
      W.seed113 = 1; try { newState = W; } catch (e) {}
    }
    if (g.seed !== seen) { seen = g.seed; try { window.__seed113(String(seen)); } catch (e) {} }
  }, 20);
};
const said = new Set();
const dress = async (ctx) => {
  if (ctx.__seed113) return; ctx.__seed113 = 1;
  await ctx.exposeBinding("__seed113", (src, s) => { if (!said.has(s)) { said.add(s); console.log("[seed] " + s); } });
  await ctx.addInitScript(init, SEED);
  ctx.on("page", (pg) => {
    if (!pg.opener) return;
    let ready = null;
    const wait = () => ready || (ready = pg.opener().then((o) => o ? pg.waitForFunction(() => { try { return !!G; } catch (e) { return false; } }, null, { timeout: 60000 }) : null).catch(() => {}));
    for (const k of ["evaluate", "waitForTimeout"]) { const f = pg[k].bind(pg); pg[k] = async (...x) => { await wait(); return f(...x); }; }
  });
};
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = async function (...a) {
  const b = await launch(...a);
  const nc = b.newContext.bind(b), np = b.newPage.bind(b);
  b.newContext = async (...x) => { const c = await nc(...x); await dress(c); return c; };
  b.newPage = async (...x) => { const c = await nc(...x); await dress(c); return c.newPage(); };
  return b;
};
