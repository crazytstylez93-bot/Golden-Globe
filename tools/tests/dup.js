/* Superseded code (Session 41, v89). A top-level function (or `let`/`var` function) whose body is REPLACED later by a plain
   reassignment (`name=function…`, `name=(…)=>…`, `name=otherFn`) without the old body being captured first (`const _x=name`) or
   called while the file loads, can never run: it is double code. Run from anywhere:
     node tools/tests/dup.js            lists them (name, bytes, the line of the replacement), changes nothing
     APPLY=1 node tools/tests/dup.js    empties the dead bodies (`function name(){}` keeps the binding); every script must still parse;
                                        run it twice (a body only a dead one named can show up the second time), then reach.js, then the battery
   "Load time" = top-level statements, blocks `{…}` and immediately-called functions; code inside other function bodies runs later.
   Safe side: a callback handed to a call at load counts its reads as load reads; a reassignment inside a branch, a loop or a callback
   is never taken as the replacement; a name declared locally anywhere is skipped. */
const fs=require('fs'),espree=require('/opt/node-tools/node_modules/espree');
const P=process.argv[2]||'/home/user/Golden-Globe/GOLDEN_GLOBE.html';
let h=fs.readFileSync(P,'utf8');
const blocks=[];const re=/<script([^>]*)>([\s\S]*?)<\/script>/g;let m;
while((m=re.exec(h))){if(/src=/.test(m[1]))continue;const start=m.index+m[0].indexOf('>')+1;blocks.push({start,code:m[2]});}
/* events in load order: decl(name,a,b) · ref(name,pos) (a value read at load) · set(name,pos) (a plain reassignment at load) */
const ev=[];let skipped=0;const twice=new Map();/* v345: two `function x` of one name: the last one silently wins */
const COND=new Set(["IfStatement","ConditionalExpression","LogicalExpression","ForStatement","ForInStatement","ForOfStatement","WhileStatement","DoWhileStatement","SwitchStatement","CatchClause"]);
const walk=(n,load,base,parentFnCalled)=>{if(!n||typeof n.type!=="string")return;
	const isFn=n.type==="FunctionDeclaration"||n.type==="FunctionExpression"||n.type==="ArrowFunctionExpression";
	if(n.type==="FunctionDeclaration"&&load===true&&n.id){ev.push({k:"decl",name:n.id.name,a:base+n.range[0],b:base+n.range[1],pos:base+n.range[0],fd:1});}
	if(n.type==="VariableDeclarator"&&load===true&&n.id.type==="Identifier"&&n.init&&(n.init.type==="FunctionExpression"||n.init.type==="ArrowFunctionExpression"))
		ev.push({k:"decl",name:n.id.name,a:base+n.init.range[0],b:base+n.init.range[1],pos:base+n.range[0],fd:0});
	if(n.type==="AssignmentExpression"&&n.operator==="="&&n.left.type==="Identifier"&&load===true){
		ev.push({k:"set",name:n.left.name,pos:base+n.range[0],val:n.right,a:base+n.right.range[0],b:base+n.right.range[1]});
		walk(n.right,load,base);return;}
	if(n.type==="Identifier"&&load){ev.push({k:"ref",name:n.name,pos:base+n.range[0]});return;}
	if(n.type==="CallExpression"&&(n.callee.type==="FunctionExpression"||n.callee.type==="ArrowFunctionExpression")){/* an IIFE runs at load */
		walk(n.callee.body,load,base);n.arguments.forEach(x=>walk(x,load,base));return;}
	/* a callback handed to a call at load (forEach, map, a timer …) may run during the load: its reads count as load reads (the safe side);
	   load===2 = reads only (a reassignment inside a callback that may never run is never taken as the replacement) */
	if(n.type==="CallExpression"&&load){walk(n.callee,load,base);n.arguments.forEach(x=>{if(x&&(x.type==="FunctionExpression"||x.type==="ArrowFunctionExpression"))walk(x.body,2,base);else walk(x,load,base);});return;}
	if(isFn){/* a body that runs later: its references do not count at load, but they keep a name alive for ever (runtime calls) */
		if(n.type==="FunctionDeclaration"){walk(n.body,false,base);return;}walk(n.body,false,base);return;}
	if(!load&&n.type==="Identifier"){ev.push({k:"late",name:n.name,pos:base+n.range[0]});return;}
	/* inside a branch or a loop a reassignment may not happen: reads only */
	const nl=load===true&&COND.has(n.type)?2:load;
	for(const key in n){if(key==="range"||key==="loc"||key==="parent")continue;const v=n[key];
		if(n.type==="MemberExpression"&&key==="property"&&!n.computed)continue;
		if(n.type==="Property"&&key==="key"&&!n.computed)continue;
		if(Array.isArray(v))v.forEach(x=>x&&typeof x.type==="string"&&walk(x,nl,base));else if(v&&typeof v.type==="string")walk(v,nl,base);}};
for(const B of blocks){let ast;try{ast=espree.parse(B.code,{ecmaVersion:"latest",range:true});}catch(e){skipped++;continue;}
	/* hoisting: function declarations of a block exist from the block's start */
	ast.body.forEach(s=>{if(s.type==="FunctionDeclaration"&&s.id){const n=s.id.name;twice.set(n,(twice.get(n)||0)+1);}walk(s,true,B.start);});}
/* the identifier inside a declaration's own body references and the decl name itself are not "uses" */
const byName=new Map();ev.forEach(e=>{if(!byName.has(e.name))byName.set(e.name,[]);byName.get(e.name).push(e);});
const dead=[];
for(const [name,L] of byName){L.sort((x,y)=>x.pos-y.pos);
	for(let i=0;i<L.length;i++){const d=L[i];if(d.k!=="decl")continue;
		/* the next plain reassignment after the declaration */
		const s=L.slice(i+1).find(e=>e.k==="set");if(!s)continue;
		/* any load-time read of the name between the declaration and the replacement keeps the old body alive (a capture or a call) */
		const between=L.filter(e=>e.k==="ref"&&e.pos>d.b&&e.pos<s.pos&&!(e.pos>=s.a&&e.pos<s.b));
		/* a function declaration is hoisted: a read in the same block before it also counts */
		const before=d.fd?L.filter(e=>e.k==="ref"&&e.pos<d.a&&blocks.some(B=>B.start<=d.a&&d.a<B.start+B.code.length&&e.pos>=B.start)):[];
		/* the replacement reads the old one (`name=wrap(name)`) */
		const self=L.filter(e=>e.k==="ref"&&e.pos>=s.a&&e.pos<s.b);
		if(between.length||before.length||self.length)continue;
		/* already cut (an empty body) */
		if(/^function\s*[\w$]*\s*\(\)\s*\{\s*\}$/.test(h.slice(d.a,d.b)))continue;
		/* safety: the name is never declared locally anywhere (a local of the same name could be the one reassigned) */
		const loc=(h.match(new RegExp("\\b(let|const|var)\\s+"+name.replace(/\$/g,"\\$")+"\\b","g"))||[]).length+(h.match(new RegExp("\\(([^()]*[,\\s(])?"+name.replace(/\$/g,"\\$")+"\\s*[,)=]","g"))||[]).length;
		if(loc>(d.fd?0:1))continue;
		dead.push({name,a:d.a,b:d.b,fd:d.fd,bytes:d.b-d.a,line:h.slice(0,s.pos).split("\n").length,dline:h.slice(0,d.a).split("\n").length});}}
dead.sort((x,y)=>y.bytes-x.bytes);
const tot=dead.reduce((s,x)=>s+x.bytes,0);
console.log("blocks",blocks.length,"unparsed",skipped,"superseded bodies",dead.length,"bytes",tot);
{const tw=[...twice].filter(x=>x[1]>1).map(x=>x[0]+" ×"+x[1]);if(tw.length)console.log("DECLARED TWICE",tw.length,tw.slice(0,60).join(", "));}
if(!process.env.APPLY){dead.slice(0,+(process.env.N||400)).forEach(x=>console.log(String(x.bytes).padStart(7),x.name,"line",x.dline,"→ replaced at",x.line));process.exit(0);}
/* apply: from the end backwards; a function declaration keeps an empty body (the binding may be needed), a `let x=function…` keeps `function(){}` */
dead.sort((x,y)=>y.a-x.a);
for(const x of dead){const src=h.slice(x.a,x.b);
	const rep=x.fd?("function "+x.name+"(){}"):"function(){}";
	h=h.slice(0,x.a)+rep+h.slice(x.b);}
/* every block still parses */
const bad=[];const re2=/<script([^>]*)>([\s\S]*?)<\/script>/g;let k;while((k=re2.exec(h))){if(/src=/.test(k[1]))continue;try{espree.parse(k[2],{ecmaVersion:"latest"});}catch(e){bad.push(e.message);}}
if(bad.length){console.log("PARSE FAILED, nothing written",bad.slice(0,3));process.exit(1);}
fs.writeFileSync(P,h);console.log("written: removed",tot,"bytes in",dead.length,"bodies");
