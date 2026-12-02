const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const file=process.argv[2];
for(const variant of ['plain','noanim']){const p=await (await b.newContext({viewport:{width:2560,height:1440}})).newPage();
await p.goto('file://'+file);await p.waitForFunction(()=>typeof G!=='undefined'&&G);await p.waitForTimeout(600);
await p.evaluate(v=>{pause();$('#modal').classList.remove('on');showTab('map');setLevel('world');if(v==='noanim'){const s=document.createElement('style');s.textContent='#map2 *{animation:none!important}';document.head.appendChild(s);}},variant);await p.waitForTimeout(1000);
const f=await p.evaluate(()=>new Promise(res=>{let n=0,last=performance.now(),worst=0;const st=last;function fr(t){const d=t-last;last=t;if(n>2)worst=Math.max(worst,d);if(++n<90)requestAnimationFrame(fr);else res({fps:+(n/((t-st)/1000)).toFixed(1),worst:+worst.toFixed(1),anims:document.getAnimations().length,nodes:document.querySelectorAll('#map2 *').length});}requestAnimationFrame(fr);}));
console.log(file.split('/').pop(),variant,JSON.stringify(f));await p.close();}
await b.close();})();
