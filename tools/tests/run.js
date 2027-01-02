// The quiet test runner (Session 71): one line a test, only the failed checks printed.
// The full output of every test goes to shots/log_<test>_<height>.txt.
//
//   node run.js v129 place rete          these tests at 2560×1440
//   BOTH=1 node run.js v129              at 1440 and at 1294
//   node run.js people                   a group (see GROUPS below; docs/TESTS.md says which group a change needs)
//   SHARD=1/3 node run.js look           a third of a group: start 1/3, 2/3 and 3/3 side by side
//   BOTH=1 node run.js full              the whole battery, before a merge into main
//   LIST=1 BOTH=1 node run.js full       only says what would run at which height
//
// The second height is for the screen (the owner, Session 122): out of a group, only a test that reads H and measures sizes or
// places runs at 1294 too. Money, people and story rules do not depend on the window. `// both heights` in a test forces it,
// a test called by its own name always runs at both, and ALLH=1 brings the old way back.
//
// A test that fails is run once more alone before it is called a failure (some checks depend on the seed or the load).
// Since Session 113 every test runs with steady.js: the seed of its game is printed, and SEED=GG-… plays a run again on the same seed.
// A first try that failed is kept in shots/log_<test>_<height>_first.txt and its seed and first failed check stand on the line.
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const DIR = __dirname;
const GROUPS = {
  // a change to people, seats, names or places (golden rules 19, 23, 24, 25, 26)
  people: ["v390","v387","v386","v385","v384","v383","v382","v381","v380","v378","v377","v374","v373","v372","v371","v370","v369","v368","v367","v366","v365","v364","v363","v362","v361","v360","v359","v358","v357","v345","v344","v343","v342","v341","v340","v339","v338","v337","v336","v335","v321","v320","v319","v318","v317b","v317","v316","v315","v314","v313","v310","v308","v305","v303","v302","v301","v299","v298","v297","v296","v295","v294","v293b","v293","v292","v291","v290","v288","v287","v283","v282","v281","v280","v279","v278","v271","v270","v269","v265","v264","v260","v259","v258","v257","v256","v255","v254","v253","v243","v244","v232","v231","v230","v209","v196","v186","v172","v171","v169","v165","v162","v158","v157","v136","v135","v134","v133","v132", "v131", "v130", "v129", "v128", "v125", "v122", "v118", "v118b", "place", "rete", "text119"],
  // a painted city or anything on its map (golden rule 24)
  city: ["v336","v177", "city", "place", "v120", "v121", "v123", "v126", "v127", "v128", "v145","v146","v147","v148","v149","v150","v151","v152","v153","v154","v155","v156"],
  // the frame, the pages and the popups (golden rules 9, 10, 13, 21)
  look: ["v390","v387","v386","v385","v384","v383","v382","v381","v380","v379","v378","v377","v376","v375","v374","v373","v372","v370","v369","v368","v367","v366","v365","v364","v363","v362","v361","v360","v359","v358","v357","v346","v345","v344","v343","v342","v341","v340","v339","v338","v337","v336","v335","v334","v333","v332","v326","v331","v330","v329","v328","v327","v325","v323","v322","v321c","v321b","v321","v320","v319","v318","v317b","v317","v316","v315","v314","v313","v312","v311","v310","v309","v308","v307","v306","v305","v304","v303","v302","v301","v300","v299","v297","v296","v295","v294","v293b","v293","v292","v291","v290","v289","v288","v287","v286","v285","v284","v283","v282","v281","v280","v279","v278","v277","v276","v275","v274","v273","v272","v271","v270","v269","v268","v267","v266","v261","v260","v259","v258","v257","v256","v255","v254","v253","v252","v251","v250","v249","v248","v247","v246","v245","v243","v244","v242","v241","v240","v239","v238","v236","v237","v235","v234","v233","v232","v229", "v228", "v227", "v226", "v225","v224","v223","v222","v221","v220","v219","v218","v217","v216","v215","v214","v213","v212","v211","v210","v208","v207","v205","v204","v203","v201","v200","v199","v198","v197","v187","v185","v184","v183","v182","v181","focus119","v180","v179","v178","v176","v166","v159","v133b", "v77", "v78", "v79", "v102", "v105", "v111", "v114", "v116", "clicks98", "how107"],
  // jobs, heists, raids, contracts
  jobs: ["v390","v387","v386","v385","v384","v379","v377","v376","v357","v345","v344","v343","v342","v341","v340","v339","v338","v337","v334","v332","v323","v322","v321b","v320","v316","v312","v311","v309","v303","v302","v301","v286","v285","v283","v282","v280","v277","v276","v274","v273","v267","v266","v265","v264","v263","v262","v261","v260","v259","v258","v257","v256","v255","v254","v253","v252","v251","v250","v249","v248","v246","v245","v243","v244","v242","v170","v164", "v144", "v143", "v142", "v141", "v140", "v139", "v138", "v92", "v93", "v94", "v95", "v96", "v99", "v100"],
  // money, deals, the law
  money: ["v390","v387","v386","v385","v384","v383","v382","v381","v380","v379","v378","v377","v376","v375","v374","v373","v372","v370","v369","v368","v367","v366","v365","v364","v363","v362","v361","v360","v359","v358","v357","v346","v345","v344","v343","v342","v341","v340","v335","v325","v323","v322","v321c","v321b","v320","v319","v318","v317b","v317","v313","v311","v300","v297","v296","v295","v294","v293b","v293","v292","v291","v290","v288","v287","v283","v282","v281","v277","v276","v271","v270","v269","v268","v260","v259","v258","v257","v256","v255","v254","v253","v252","v251","v250","v249","v248","v247","v246","v245","v243","v244","v242","v241","v240","v239","v238","v206","v194","v193","v192","v191","v190","v189","v188","v175","v174","v173", "v172","v171","v170","v169","v168","v167","v163","v161","v160","v137", "v36", "v62", "v67", "v72", "v73", "v82", "v41", "v41b", "v42"],
  // every page opens, every button answers, old saves load
  smoke: ["v312","v268","tabs2", "old", "mw28"],
  slow: ["audit30", "sim30"],
};
const all = fs.readdirSync(DIR).filter(f => /^v\d+[a-z]?\.js$/.test(f)).map(f => f.slice(0, -3))
  .sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1)) || a.localeCompare(b));
GROUPS.full = ["tabs2", "clickall", "link30", "old", "mw28", ...all, "place", "rete", "text119", "focus119", "city", "clicks98", "how107"];

const args = process.argv.slice(2);
if (!args.length) { console.log("usage: [BOTH=1] node run.js <test|group> …   groups: " + Object.keys(GROUPS).join(", ")); process.exit(1); }
// SHARD=1/3 plays only the first third of the list: three runners side by side on a machine with four cores (Session 116).
const [SH, OF] = (process.env.SHARD || "1/1").split("/").map(Number);
const list = [...new Set(args.flatMap(a => GROUPS[a] || [a.replace(/\.js$/, "")]))].filter((t, i) => i % OF === SH - 1);
const heights = process.env.BOTH ? ["1440", "1294"] : [process.env.H || "1440"];
fs.mkdirSync(path.join(DIR, "shots"), { recursive: true });

// CALM (Session 150): the first try runs without the animations of the page (prefers-reduced-motion) — they took most of the machine; a test that fails that way runs again with them. MOTION=1: always with them.
function once(t, H, calm) {
  const t0 = Date.now();
  const r = spawnSync("node", ["-r", path.join(DIR, "steady.js"), t + ".js"], { cwd: DIR, env: { ...process.env, H, CALM: calm ? "1" : "" }, encoding: "utf8", timeout: 45 * 60 * 1000, maxBuffer: 1 << 28 });
  const out = (r.stdout || "") + (r.stderr || "");
  fs.writeFileSync(path.join(DIR, "shots", `log_${t}_${H}.txt`), out);
  const lines = out.split("\n").map(s => s.trimEnd()).filter(Boolean);
  const bad = lines.filter(s => /✘|✗|\bFAIL\b|^Error|page error|Uncaught/i.test(s) && !/^\s*(✔|OK\b|[{\[])/.test(s) && !/\b0 failed\b|\b0 FAIL\b|\b0 ✘|no page errors|0 page errors|^\s*errors 0\b/i.test(s));
  const sum = [...lines].reverse().find(s => /passed|failed|gaps|ok\b/i.test(s)) || lines[lines.length - 1] || "(no output)";
  const failed = r.status !== 0 || r.error || /\b[1-9]\d* failed\b/.test(sum) || bad.length > 0;
  const seeds = lines.filter(s => /^\[seed\] /.test(s)).map(s => s.slice(7));
  return { out, seeds, failed: !!failed, bad, sum: sum.trim(), s: Math.round((Date.now() - t0) / 1000), timeout: r.error && r.error.code === "ETIMEDOUT" };
}

const MEASURES = /getBoundingClientRect|getClientRects|(?:scroll|client|offset)(?:Height|Width)|elements?FromPoint|\/\/ both heights/;
function screenTest(t) {
  if (process.env.ALLH || args.some(a => a.replace(/\.js$/, "") === t)) return true;
  const f = path.join(DIR, t + ".js"), src = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
  return !src || (/env\.H\b/.test(src) && MEASURES.test(src));
}
const plan = heights.map((H, i) => [H, i ? list.filter(screenTest) : list]);
if (plan[1] && plan[1][1].length < list.length) console.log(`at ${plan[1][0]} only the ${plan[1][1].length} of ${list.length} tests that look at the screen`);
if (process.env.LIST) { for (const [H, L] of plan) console.log(`@${H} (${L.length}): ${L.join(" ")}`); process.exit(0); }

let fails = 0;
for (const [H, L] of plan) for (const t of L) {
  if (!fs.existsSync(path.join(DIR, t + ".js"))) { console.log(`✘ ${t}: no such test`); fails++; continue; }
  let r = once(t, H, !process.env.MOTION), again = "";
  if (r.failed && !r.timeout) { const r1 = r, r2 = once(t, H); again = r2.failed ? " (failed twice)" : ` (passed when run again; the first try: seed ${r1.seeds[0] || "?"} — ${(r1.bad[0] || r1.sum).trim().slice(0, 140)})`; if (!r2.failed) fs.writeFileSync(path.join(DIR, "shots", `log_${t}_${H}_first.txt`), r1.out); r = r2; }
  console.log(`${r.failed ? "✘" : "✔"} ${t} @${H} · ${r.s}s · ${r.sum.slice(0, 160)}${again}`);
  if (r.failed) { fails++; r.bad.slice(0, 12).forEach(b => console.log("    " + b.trim().slice(0, 300))); console.log(`    full output: tools/tests/shots/log_${t}_${H}.txt`); if (r.seeds.length) console.log(`    play it again: SEED=${r.seeds[0]} H=${H} node run.js ${t}`); }
}
console.log(fails ? `\n${fails} failed` : "\nall passed");
process.exit(fails ? 1 : 0);
