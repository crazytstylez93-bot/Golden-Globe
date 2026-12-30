/* v45b: the royal Organigram — parchment, ribbons, badges, a royal card on hover (filled / empty), the six Blood Rules on the right. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:2560,height:1440}});const p=await ctx.newPage();const errs=[];
p.on('pageerror',e=>errs.push(e.message+' @'+(e.stack||'').split('\n')[1]));p.on('dialog',d=>d.dismiss().catch(()=>{}));
await p.goto('file:///home/user/Golden-Globe/GOLDEN_GLOBE.html');await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(500);
await p.evaluate(()=>{const c=document.querySelector('#modal .ch');if(c)c.click();$("#modal").classList.remove("on");pause&&pause();storyShow=function(){};celebrate=function(){};paper=function(){};pay59=function(){};/* v63: the Path's step popup (v59) would cover the tree */
	["Tony Russo","Sal Greco","Mike Dunn"].forEach(n=>{if(typeof v130Fix==="function")v130Fix().mig=1;/* a fresh test game is no save from before v130: mig130 must not send a test man who shares his name with an official of the seed "back to the office" */if(!G.crew.includes(n))G.crew.push(n);G.trust[n]=90;});G.made=G.made||{};G.made["Tony Russo"]=1;G.made["Sal Greco"]=1;G.hc=G.hc||{};G.hc["Underboss"]="Tony Russo";});
const ok=(c,m)=>console.log((c?"OK   ":"FAIL ")+m);let r;
await p.evaluate(()=>manage("crew","Organigram"));await p.waitForTimeout(500);
r=await p.evaluate(()=>({ry:!!$("#v-crew .ry45b"),title:($(".ry45b .tt45b")||{}).textContent,rules:$$(".ry45b .bx45b").length,badges:$$(".ry45b .hn26>.bd45b").length,seats:$$(".ry45b [data-ps45b]").length,
	names:$$(".ry45b .bx45b b").map(x=>x.textContent),cnt:($(".cnt45b")||{}).textContent||"",sel:$$(".ry45b select[data-hc]").length,fits:$(".ry45b .tw26").scrollWidth<=$(".ry45b .tw26").clientWidth+2}));
console.log(JSON.stringify(r));
ok(r.ry&&/LA CATTEDRALE/.test(r.title),"the royal panel with its title");
ok(r.rules===6&&/NESSUN VOTO/i.test(r.names[0])&&/UN'ASSENZA/i.test(r.names[5]),"the six Blood Rules on the right");
ok(r.badges===10&&r.seats===10/* v344: seven chairs, two capos, a crown */,"every seat has a round badge and a card key ("+r.badges+")");
ok(/1 seat filled/.test(r.cnt),"the count of filled and vacant seats ("+r.cnt.trim()+")");
ok(r.sel>=6,"the seat menus are still there");
ok(r.fits,"the tree fits its column at 2560 px");
const hov=async k=>{for(let t=0;t<3;t++){const el=await p.$(`.ry45b [data-ps45b="${k}"]`);await el.scrollIntoViewIfNeeded();await el.hover();await p.waitForFunction(k=>{const c=$("#hc45b"),b=c&&c.querySelector(".hh45b b");return c&&c.classList.contains("on")&&b&&b.textContent===k;},k,{timeout:4000}).catch(()=>{});await p.waitForTimeout(300);if(await p.evaluate(()=>$("#hc45b").classList.contains("on")))break;await p.mouse.move(5,700);await p.waitForTimeout(700);/* the page may still move under the mouse just after it opened */}
	return p.evaluate(()=>{const c=$("#hc45b");return {on:c.classList.contains("on"),t:c.querySelector(".hh45b b").textContent,fl:c.querySelector(".fl45b").textContent.split(/\.\s/).length,
		on1:!!c.querySelector(".fx45b:not(.off).on"),off1:!!c.querySelector(".fx45b.off.on"),txt:c.innerText,r:c.getBoundingClientRect().right<=innerWidth};});};
r=await hov("Underboss");ok(r.on&&r.t==="Underboss"&&r.fl===4&&r.on1&&!r.off1&&/−5% risk/.test(r.txt)&&/SEATED/.test(r.txt)&&r.r,"Underboss card: seated, four lines, the filled boost lit");
await p.screenshot({path:'shots/v45b_card.png'});
const br=async k=>{await p.click(`.ry45b [data-vw308="${k}"]`);await p.waitForTimeout(400);};await br("br");/* v308: the branches stand behind their own button */
r=await hov("The Money Man");ok(r.on&&r.off1&&!r.on1&&/VACANT/.test(r.txt)&&/full rate/.test(r.txt),"The Money Man card: vacant, what is lost lit");
await br("tr");r=await hov("Capo California");ok(r.on&&/earns 2% of its crews/.test(r.txt)/* v308: a share instead of a wage */,"Capo card: the city boost and the pay");
await br("br");r=await hov("City Crown LA");ok(r.on&&/seizure risk/i.test(r.txt)/* v344 */,"City Crown card");
await br("tr");r=await hov("The Don");ok(r.on&&/Blood Rule I/.test(r.txt),"the Pope's card");
await p.mouse.move(5,700);await p.waitForTimeout(250);
r=await p.evaluate(()=>$("#hc45b").classList.contains("on"));ok(!r,"the card hides when the mouse leaves");
/* a seat change still works and redraws */
await p.evaluate(()=>{const s=$('.ry45b select[data-hc="Consigliere"]');s.value="Sal Greco";s.dispatchEvent(new Event("change",{bubbles:true}));});await p.waitForTimeout(400);
r=await p.evaluate(()=>({hc:G.hc.Consigliere,ry:!!$(".ry45b"),vac:$('.ry45b [data-ps45b="Consigliere"]').classList.contains("vac")}));
ok(r.hc==="Sal Greco"&&r.ry&&!r.vac,"picking the Consigliere seats him and the royal tree redraws");
await p.evaluate(()=>$(".ry45b").scrollIntoView());await p.screenshot({path:'shots/v45b_tree.png'});
ok(errs.length===0,"no page errors "+errs.join(" | "));
await b.close();})();
