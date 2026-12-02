/* Removes dead code from GOLDEN_GLOBE.html by exact AST ranges (espree, shipped with eslint), then checks every changed <script> block still parses.
   Used in Session 11 (v30). Before reuse: run `python3 tools/tests/scan_dead.py` to list unused functions, put their names in DEAD_FN (or a one-line
   replacement in STUB, or a statement pattern in DROP_SRC), run `node tools/tests/dead_code.js`, then the test battery. The lists below are what v30 removed. */
const fs=require('fs'),espree=require('/opt/node-tools/node_modules/espree');
const P='/home/user/Golden-Globe/GOLDEN_GLOBE.html';
const DEAD_FN=new Set(["locInfo","drawShipments","crewList","qOf","favBtn23","upgPage","boardPage26","cqPage26","activeShipments","vehSym","vehSize","v10Net","placeOf26"]);
const STUB={holdPage22:'function holdPage22(){return "";}   /* v30: replaced by holdPage25 (v25) */',estPage22:'function estPage22(){return estPage29();}   /* v30: replaced by estPage29 (v29) */',v10BuildingsPage:'function v10BuildingsPage(){return "";}   /* v30: the Buildings page moved into Operations › Estate (v29) */'};
/* statements to drop: they only serve the removed pages */
const DROP_SRC=[/^const _opsPage8=PAGES\.ops;$/,/^PAGES\.ops=function\(s\)\{\s*if\(s!=="Expansion"\) return _opsPage8\(s\);/,/^SUBS\.ops=\[\.\.\.SUBS\.ops\.filter\(x=>x!=="Expansion"\),"Expansion"\];$/,
	/^const _ops19=PAGES\.ops;$/,/^PAGES\.ops=function\(s\)\{if\(s!=="Upgrades"\)return _ops19\(s\);/,/^const _opsB19=PAGE_BIND\.ops;$/,/^PAGE_BIND\.ops=function\(s\)\{if\(_opsB19\)_opsB19\(s\);if\(s!=="Upgrades"\)return;/,
	/^addSec26\("ops","Empire","Board",true\);$/,/^extPage26\("ops","Board",boardPage26/,/^addSec26\("ops","Empire","Conquest"\);$/,/^extPage26\("ops","Conquest",cqPage26/,/^TILE26\["ops\|Conquest"\]=/];
function clean(code,label){let ast;try{ast=espree.parse(code,{ecmaVersion:"latest",range:true});}catch(e){console.log("skip (does not parse alone):",label,e.message.slice(0,80));return [code,0];}
	const cut=[];for(const n of ast.body){if(n.type==="FunctionDeclaration"&&n.id){if(DEAD_FN.has(n.id.name))cut.push([n.range[0],n.range[1],""]);else if(STUB[n.id.name])cut.push([n.range[0],n.range[1],STUB[n.id.name]]);continue;}
		const src=code.slice(n.range[0],n.range[1]);if(DROP_SRC.some(r=>r.test(src)))cut.push([n.range[0],n.range[1],""]);}
	if(!cut.length)return [code,0];cut.sort((a,b)=>b[0]-a[0]);let out=code,saved=0;for(const [a,b,rep] of cut){saved+=b-a-rep.length;out=out.slice(0,a)+rep+out.slice(b);}
	espree.parse(out,{ecmaVersion:"latest"});console.log(label,"removed",cut.length,"pieces,",saved,"bytes");return [out,saved];}
let h=fs.readFileSync(P,'utf8'),total=0;
h=h.replace(/<script>([\s\S]*?)<\/script>/g,(m,code)=>{if(code.length<200)return m;const [c,sv]=clean(code,"base block @"+code.slice(0,60).replace(/\s+/g," "));total+=sv;return "<script>"+c+"</script>";});
fs.writeFileSync(P,h);
console.log("total removed",total,"bytes");
