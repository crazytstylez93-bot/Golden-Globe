// Reads the families of every church (v310) from the game: node tools/parish_people.js <out.json>; then tools/parish_prompts.py writes the prompts.
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(), p = await b.newPage(); await p.goto('file://' + require('path').resolve(__dirname, '../GOLDEN_GLOBE.html')); await p.waitForFunction(() => typeof G !== 'undefined' && G); await p.waitForTimeout(600);
  const a = await p.evaluate(() => { G = newState("GG-parish"); start(); pause(); save = function () {}; const R = reg118(), out = [], sd = sd186();
    for (const [id, c] of CHM310) for (const F of fams310(id)) for (const x of F.m) { const r = R.ix.get(x.n) || {}, q = pp88(x.n), t = TBY118[r.tag];
      out.push({ ch: c.n, city: c.city, ctry: geo167(c.city), sur: F.sur, fid: F.id, n: x.n, g: x.g, job: t ? t.n || t[2] : "", age: age44(x.n), sex: gender53(x.n), eth: eth75(x.n), slug: slug185(x.n), L: lk4_119(x.n), par: F.la ? { her: q.her, job: q.job || "", inl: q.inl || 0 } : 0 }); }
    return { out, fams: fams88().map(F => ({ id: F.id, sur: F.sur, reg: F.reg, town: F.town, came: F.came, g2: F.g2.map(x => [x.p.n, x.sp.n, x.her]), n3: F.g2.map((x, i) => 1 + sh88(sd + "|f88|" + F.sur + "|c" + i + "n3", 3)) })) }; });
  require('fs').writeFileSync(process.argv[2], JSON.stringify(a)); console.log(a.out.length); await b.close(); })();
