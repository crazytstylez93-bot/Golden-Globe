/* Takes the comments out of GOLDEN_GLOBE.html (v261, the owner's word, Session 123). Comments cost loading and a search; what they said stands in docs/CODE_MAP.md and in Git.
   Kept: the version markers (the first line of a comment that begins with "=== vNN", "=== end vNN", "vNN:", "end vNN"), the short "(in place)" notes, the marks the tools look for (looks240).
   Proves its own work: every script has the same tokens as before, every style the same rules. Run it before a merge:  node tools/strip_comments.js        (DRY=1: only counts) */
const fs=require('fs'),path=require('path'),acorn=require('/opt/node-tools/node_modules/acorn');
const F=process.argv[2]||path.join(__dirname,'..','GOLDEN_GLOBE.html');const h=fs.readFileSync(F,'utf8');
const MARK=/^[\s=\-*]*(?:end\s+)?v\d+[a-z]?\b/i,KEEP=/looks240/;
function kept(t){if(KEEP.test(t))return t;if(!MARK.test(t))return null;const one=!/\n/.test(t);if(one&&/in place/i.test(t)&&t.length<=330)return t;
	let l=t.split('\n')[0].trimEnd();if(l.length>200)l=l.slice(0,197).replace(/\s+\S*$/,'')+' …';return l.startsWith(' ')?l+(l.endsWith(' ')?'':' '):l;}
const word=c=>!!c&&/[\w$\u0080-\uffff]/.test(c);
function cut(src,C){let o='',i=0;for(const [a,b,t] of C){o+=src.slice(i,a);i=b;const k=t==null?null:kept(t);if(k!=null){o+='/*'+k+'*/';if(/\n/.test(t)&&!/\n/.test(k)&&!/^[ \t]*\n/.test(src.slice(b,b+40)))o+='\n';continue;}
		const nl=/\n/.test(src.slice(a,b)),ls=o.lastIndexOf('\n')+1,alone=/^[ \t]*$/.test(o.slice(ls)),e=/^[ \t]*(\r?\n|$)/.exec(src.slice(b));
		if(alone&&e){o=o.slice(0,ls);i=b+e[0].length;}          /* a line of its own: the line goes */
		else if(e)o=o.replace(/[ \t]+$/,'');                     /* at the end of a line */
		else if(nl)o+='\n';else if(word(o.slice(-1))&&word(src[b])||/[+\-\/]$/.test(o)&&/^[+\-\/*]/.test(src.slice(b)))o+=' ';}
	return o+src.slice(i);}
const opt={ecmaVersion:'latest',allowReturnOutsideFunction:true};
const tree=s=>JSON.stringify(acorn.parse(s,opt),(k,v)=>k==='start'||k==='end'?undefined:typeof v==='bigint'?String(v):v);
function js(s){const C=[];acorn.parse(s,Object.assign({},opt,{onComment:(b,t,a,e)=>C.push([a,e,b?t:null])}));if(!C.length)return s;const o=cut(s,C);if(tree(s)!==tree(o))throw Error('the script changed: '+s.slice(0,80));return o;}
function cssC(s){const C=[];let i=0;while(i<s.length){const c=s[i];if(c==='"'||c==="'"){i++;while(i<s.length&&s[i]!==c){if(s[i]==='\\')i++;i++;}i++;}else if(/^url\(\s*[^"'\s]/i.test(s.slice(i,i+8))){i=s.indexOf(')',i)+1;}else if(c==='/'&&s[i+1]==='*'){const e=s.indexOf('*/',i+2)+2;C.push([i,e,s.slice(i+2,e-2)]);i=e;}else i++;}return C;}
const bare=s=>{let o='',i=0;for(const [a,b] of cssC(s)){o+=s.slice(i,a)+' ';i=b;}return (o+s.slice(i)).replace(/\s+/g,' ').replace(/\s*([{};,])\s*/g,'$1').trim();};
function css(s){const C=cssC(s);if(!C.length)return s;const o=cut(s,C);if(bare(s)!==bare(o))throw Error('the style changed: '+s.slice(0,80));return o;}
let n=0;const out=h.replace(/<(script|style)([^>]*)>([\s\S]*?)<\/\1>/g,(m,t,at,b)=>{if(/src=/.test(at)||t==='script'&&/type=(?!"?(text\/javascript|module))/.test(at))return m;const x=t==='script'?js(b):css(b);n++;return `<${t}${at}>${x}</${t}>`;});
const B=x=>Buffer.byteLength(x);console.log(`${n} blocks · ${B(h)} → ${B(out)} bytes (−${Math.round((B(h)-B(out))/1024)} KB) · lines ${h.split('\n').length} → ${out.split('\n').length}`);
if(!process.env.DRY)fs.writeFileSync(F,out);
