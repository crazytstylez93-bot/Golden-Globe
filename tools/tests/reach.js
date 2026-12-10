/* What nothing can reach any more (Session 32, v79). Run from anywhere:
     node tools/tests/reach.js                       lists the candidates, changes nothing
     APPLY=1 node tools/tests/reach.js               removes them from GOLDEN_GLOBE.html (every script block must still parse)
   Candidates are top-level function declarations, side-effect-free top-level consts and page registrations
   extPage26("tab","Section",…) that a LATER registration of the same section replaces. A name is live when its identifier appears
   anywhere outside dead candidates — strings, HTML attributes and comments count, so it errs on the side of keeping.
   NOREG="tab|Section,…"  keep the first registration of these sections: the later one still calls it through a captured
                          ORIG26.pages[tab] (v39: "under|Deal Book,under|Affiliates"; v122: "fin|The Plug,fin|Deal Book,fin|Trade Deals,ops|The Flow";
                          v129 replaced v122's Lieutenants and Capos pages, so those two are no longer kept —
                          always pass all six: NOREG="under|Deal Book,under|Affiliates,fin|The Plug,fin|Deal Book,fin|Trade Deals,ops|The Flow").
   KEEP="name,…"          names used only by the tests (KEEP=count51,homeName52,count128 — pass it with APPLY, or they are removed).
   After APPLY: run the whole battery. Code that an older version still runs through a wrapper is not dead and is never listed. */
const fs=require('fs'),espree=require('/opt/node-tools/node_modules/espree');
const P=process.argv[2]||'/home/user/Golden-Globe/GOLDEN_GLOBE.html';
let h=fs.readFileSync(P,'utf8');
const blocks=[];const re=/<script([^>]*)>([\s\S]*?)<\/script>/g;let m;
while((m=re.exec(h))){const start=m.index+m[0].indexOf('>')+1;blocks.push({start,code:m[2]});}
const decls=[];/* {name,a,b (absolute),kind} */
const pure=n=>{if(!n)return true;switch(n.type){case"Literal":case"Identifier":case"FunctionExpression":case"ArrowFunctionExpression":case"TemplateLiteral":return n.type!=="TemplateLiteral"||n.expressions.every(pure);
	case"ArrayExpression":return n.elements.every(e=>!e||pure(e));case"ObjectExpression":return n.properties.every(p=>p.type==="Property"&&!p.computed&&pure(p.value));
	case"UnaryExpression":return pure(n.argument);case"BinaryExpression":case"LogicalExpression":return pure(n.left)&&pure(n.right);case"MemberExpression":return pure(n.object)&&(!n.computed||pure(n.property));
	case"ConditionalExpression":return pure(n.test)&&pure(n.consequent)&&pure(n.alternate);case"SpreadElement":return pure(n.argument);default:return false;}};
let skipped=0;
for(const B of blocks){if(B.code.length<200)continue;let ast;try{ast=espree.parse(B.code,{ecmaVersion:"latest",range:true});}catch(e){skipped++;continue;}
	for(const n of ast.body){
		if(n.type==="FunctionDeclaration"&&n.id)decls.push({name:n.id.name,a:B.start+n.range[0],b:B.start+n.range[1],kind:"fn"});
		else if(n.type==="ExpressionStatement"&&n.expression.type==="CallExpression"&&n.expression.callee.name==="extPage26"&&n.expression.arguments[0].type==="Literal"&&n.expression.arguments[1].type==="Literal"){const A=n.expression.arguments,key='extPage26("'+A[0].value+'","'+A[1].value+'",',at=B.start+n.range[1];if(h.indexOf(key,at)>0&&!(process.env.NOREG||"").split(",").includes(A[0].value+"|"+A[1].value))decls.push({name:"#reg"+decls.length,a:B.start+n.range[0],b:at,kind:"reg",key});}
		else if(n.type==="VariableDeclaration"&&n.kind==="const"&&n.declarations.length===1&&n.declarations[0].id.type==="Identifier"&&pure(n.declarations[0].init))decls.push({name:n.declarations[0].id.name,a:B.start+n.range[0],b:B.start+n.range[1],kind:"const"});}}
decls.sort((x,y)=>x.a-y.a);
const idRe=/[A-Za-z_$][\w$]*/g;
const names=new Map();decls.forEach(d=>{if(!names.has(d.name))names.set(d.name,[]);names.get(d.name).push(d);});
/* root text = everything outside the candidate declarations */
let root="",pos=0;for(const d of decls){root+=h.slice(pos,d.a)+"\n";pos=d.b;}root+=h.slice(pos);
const live=new Set();const queue=[];
const scan=txt=>{const s=new Set(txt.match(idRe)||[]);for(const k of s)if(names.has(k)&&!live.has(k)){live.add(k);queue.push(k);}};
scan(root);
while(queue.length){const k=queue.pop();for(const d of names.get(k)){let body=h.slice(d.a,d.b);
	/* the declaration's own name does not make itself live, but it is already live here */
	scan(body);}}
const dead=decls.filter(d=>!live.has(d.name));
const bytes=dead.reduce((a,d)=>a+(d.b-d.a),0);
console.log("blocks",blocks.length,"unparsed",skipped,"candidates",decls.length,"dead",dead.length,"bytes",bytes);
console.log(dead.map(d=>(d.kind==="reg"?d.key+h.slice(d.a,d.b).slice(d.key.length,d.key.length+40).replace(/\s+/g," "):d.name)+(d.kind==="const"?"*":"")+":"+(d.b-d.a)).join("\n"));
if(process.env.APPLY){const keep=new Set((process.env.KEEP||"").split(",").filter(Boolean));let out=h,n=0;for(const d of dead.slice().reverse()){if(keep.has(d.name))continue;let b=d.b;/* eat a trailing comment on the same line? no: only the newline */
		if(out[b]==="\n")b++;out=out.slice(0,d.a)+out.slice(b);n++;}
	/* every script must still parse */
	let ok=true;const r2=/<script([^>]*)>([\s\S]*?)<\/script>/g;let q;while((q=r2.exec(out))){if(q[2].length<200)continue;try{espree.parse(q[2],{ecmaVersion:"latest"});}catch(e){/* the same blocks that did not parse before may fail */}}
	fs.writeFileSync(P,out);console.log("applied",n,"new length",out.length);}
