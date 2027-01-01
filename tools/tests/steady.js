// Steady tests (Session 113). Loaded before every test by run.js (node -r ./steady.js vNN.js). It changes nothing in the game file.
// 1. THE SEED. It prints "[seed] GG-…" for every new game a test starts, so a failed run can be played again:
//      SEED=GG-abc123 node run.js vNN        (or: SEED=GG-abc123 node -r ./steady.js vNN.js)
//    starts the test's games on that seed (a second new game in the same test gets GG-abc123#2 …).
//    It only hands the page the clock value newState() makes its seed from.
// 2. THE MAP WINDOW. A window a test opens (openMapWindow) gets its game from the main window a moment after it loads.
//    Many tests read it after a fixed pause — too early on a busy machine ("Cannot read properties of null").
//    Here the first evaluate / waitForTimeout on such a window waits until its game stands (60 s at most).
// 3. THE BIG SHOWS (v245) are off, so no full stage lies over a page an older test clicks on. A test that wants them sets localStorage "gg-sh245" to "1".
//    The same for an ask that opens by itself (v316): "gg-as316".
// 4. A RELOAD (Session 118). On a busy machine the browser can lose what was written just before page.reload(): the new page then starts
//    a new game and an old-save check fails. Here the store is read before the reload (with the plain save the game writes when it closes)
//    and the new page lays it down itself, before the game starts.
// 5. A SAVE A TEST WRITES ITSELF (Session 118, v253). The game packs its own save in the background and the packed one wins at the next start: on a
//    busy machine it lands after the test's save. Here the test's own write takes the packed save away, and that page packs no other over it.
//    A page.goto that leaves a running game, or a new page after a save the test wrote, lays that store down itself first, for the same reason as in 4.
// 6. THE OLD FIRST TRAP HOUSE (Session 123, v268). Until v268 a new game owned "own_h24", a trap house on Florence Ave. A test that opens its crews there
//    (its text names own_h24, house268, a trap house or gangCount) gets that house back in every new game, on the same spot. v268.js plays the real start: Luis alone.
// 7. A BUTTON IN A DROP-DOWN (Session 123, v280). Filter rows became drop-downs. When a test clicks a button that stands in a closed list, the list is
//    opened first with a real click on its own button, as a player does; then the test's click goes on as it was.
// 9. HIDDEN FILES (Session 123, v322). A new file is a secret until somebody of ours hears of it. The older tests open files and look at them at once,
//    so there every file is known from the start ("gg-hd322" = "0"). v322.js, v323.js and audit30 play it as it is.
// 10. A QUIET START (Session 124, v334). The first three weeks keep reports, asks and attacks back. The older tests want them all: "gg-qt334" = "0". v334.js plays it as it is.
// 8. A GREAT NAME (Session 123, v316). What people ask of us grows with our name (V316.sc). The older tests below check the full prices, so there the scale stands at 1.
const FULL = /v(165|207|213|216|223|225|226|227|308)\.js$/.test(process.argv[1] || "");
const HID = /(v32[2-9]\w?|audit30)\.js$/.test(process.argv[1] || "");
const full316 = () => { let n = 0; const iv = setInterval(() => { try { V316.sc.fill(1); clearInterval(iv); } catch (e) { if (++n > 4000) clearInterval(iv); } }, 5); };
const HOUSE = (() => { try { const f = process.argv[1] || ""; return !/v(268|281|284|327|133b)\.js$/.test(f) && /own_h24|house268|k===.trap.|k:.trap.|gangCount|G\.own\[0\]|LA_OWN\(\)|pops111/.test(require("fs").readFileSync(f, "utf8")); } catch (e) { return false; } })();
const trap268 = () => {
  let last = null;
  setInterval(() => { try {
    if (!G || !G.own || G === last || typeof V268 === "undefined" || !G.v268) return; last = G;
    if (G.own.some((o) => o.id === "own_h24")) return;
    const p = randIn("sla", rng(G.seed + "|house24"), 14);
    G.own.unshift({ id: "own_h24", spec: "trow", k: "trap", grp: "b17", dist: "sla", x: p[0], y: p[1], ic: "💣", pw: .5, name: "Trap house — Luis's rented house, Florence Ave", addr: "Florence Ave", day: 0, cost: 0, rented: 1 }); SC37 = null; CN37 = null;
  } catch (e) {} }, 5);
};
const pw = require("playwright");
const SEED = process.env.SEED || "";
const init = (seed) => {
  try { ["gg-sh245", "gg-as316", "gg-in321", "gg-qt334", "gg-nw344"].forEach((k) => { if (localStorage.getItem(k) === null) localStorage.setItem(k, "0"); }); } catch (e) {}
  let n = 0, seen = "";
  try {
    const P = Storage.prototype, set = P.setItem, rem = P.removeItem; let own = false;
    const key = () => { try { return SAVE_KEY; } catch (e) { return null; } }, test = () => /eval at evaluate/.test((new Error().stack || "").split("\n")[3] || "");
    P.setItem = function (k, v) { const K = key(); if (K && k === K && test()) { own = window.__own113 = true; rem.call(this, K + ".z"); } else if (own && K && k === K + ".z") return; return set.call(this, k, v); };
    P.removeItem = function (k) { const K = key(); if (own && K && k === K && !test()) return; return rem.call(this, k); };
  } catch (e) {}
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
  if (!HID) await ctx.addInitScript(() => { try { if (localStorage.getItem("gg-hd322") === null) localStorage.setItem("gg-hd322", "0"); } catch (e) {} });
  if (HOUSE) await ctx.addInitScript(trap268);
  if (FULL) await ctx.addInitScript(full316);
  let nr = 0;
  ctx.on("page", (pg) => {
    const rl = pg.reload.bind(pg);
    pg.reload = async (...x) => {
      const id = "rl113_" + (++nr);
      const all = await pg.evaluate(async () => {
        try { if (typeof G === "undefined" || !G || (typeof MAPWIN !== "undefined" && MAPWIN)) return null; try { await SQ31; } catch (e) {} try { UNLOAD31 = 1; save(true); } catch (e) {}
          const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; } catch (e) { return null; }
      }).catch(() => null);
      if (all) await pg.addInitScript(([id, o]) => { try { if (sessionStorage.getItem(id)) return; sessionStorage.setItem(id, "1"); localStorage.clear(); Object.keys(o).forEach((k) => localStorage.setItem(k, o[k])); } catch (e) {} }, [id, all]);
      return rl(...x);
    };
    const gt = (u, o) => pgo(u, { timeout: 120000, ...(o || {}) }), pgo = pg.goto.bind(pg);/* a page load takes 10 s and more on a busy machine */
    pg.goto = async (...x) => {
      for (const q of ctx.pages()) {
        const all = await q.evaluate(async (me) => { if (!window.__own113) { if (!me || typeof G === "undefined" || !G || (typeof MAPWIN !== "undefined" && MAPWIN)) return null; try { await SQ31; } catch (e) {} try { UNLOAD31 = 1; save(true); } catch (e) {} } const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; }, q === pg).catch(() => null);
        if (all) { const id = "gt113_" + (++nr); await pg.addInitScript(([id, o]) => { try { if (sessionStorage.getItem(id)) return; sessionStorage.setItem(id, "1"); localStorage.clear(); Object.keys(o).forEach((k) => localStorage.setItem(k, o[k])); } catch (e) {} }, [id, all]); break; }
      }
      return gt(...x);
    };
    const open280 = async (h) => {
      const b = await h.evaluateHandle((e) => { const p = e.closest && e.closest(".dp280"); return p && p._h280 && !p.matches(":popover-open") ? p._h280 : null; }).catch(() => null), el = b && b.asElement();
      if (el) { await el.click(); await pg.evaluate(() => new Promise((q) => setTimeout(q, 120))); }
    };
    const one = pg.$.bind(pg), all280 = pg.$$.bind(pg), hand = (h) => { if (h && !h.__o280) { h.__o280 = 1; for (const k of ["click", "hover"]) { const f = h[k].bind(h); h[k] = async (...x) => { await open280(h); return f(...x); }; } } return h; };
    for (const k of ["click", "hover"]) { const f = pg[k].bind(pg); pg[k] = async (sel, ...x) => { const h = await one(sel).catch(() => null); if (h) { await open280(h); h.dispose().catch(() => {}); } return f(sel, ...x); }; }
    pg.$ = async (...x) => hand(await one(...x)); pg.$$ = async (...x) => (await all280(...x)).map(hand);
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
  const calm = (x) => (process.env.CALM ? [{ reducedMotion: "reduce", ...(x[0] || {}) }] : x);
  b.newContext = async (...x) => { x = calm(x); const c = await nc(...x); await dress(c); return c; };
  b.newPage = async (...x) => { x = calm(x); const c = await nc(...x); await dress(c); return c.newPage(); };
  return b;
};
