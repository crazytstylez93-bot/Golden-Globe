/* Builds data/world21.json: country and US-state outlines (lon/lat, simplified) for the world → continent → state maps.
   Source: Natural Earth via world-atlas@2.0.2 (countries-110m) and us-atlas@3.0.1 (states-10m), public domain.
   Run: (in a folder with) npm i world-atlas@2.0.2 us-atlas@3.0.1 topojson-client@3.1.0, then node tools/build_world.js <node_modules dir> */
const fs=require("fs"),path=require("path"),NM=process.argv[2]||"node_modules",topo=require(path.join(NM,"topojson-client"));
const W=JSON.parse(fs.readFileSync(path.join(NM,"world-atlas/countries-110m.json"))),U=JSON.parse(fs.readFileSync(path.join(NM,"us-atlas/states-10m.json")));
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
function rings(geom){return geom.type==="Polygon"?geom.coordinates:geom.type==="MultiPolygon"?geom.coordinates.flat():[];}
function simp(ring,tol,rnd){const out=[];let last=null;ring.forEach(p=>{const q=[rnd(p[0]),rnd(p[1])];if(!last||Math.abs(q[0]-last[0])+Math.abs(q[1]-last[1])>=tol){out.push(q);last=q;}});return out.length>=3?out:[];}
/* continent of a country by its centre, with overrides for the edge cases */
const OVR={"Russia":"eu","Turkey":"as","Cyprus":"eu","Greenland":"na","Panama":"na","Trinidad and Tobago":"sa","Egypt":"af","Kazakhstan":"as","Georgia":"as","Armenia":"as","Azerbaijan":"as","Fiji":"oc","New Caledonia":"oc","Papua New Guinea":"oc","Solomon Is.":"oc","Vanuatu":"oc","Timor-Leste":"as","Indonesia":"as","Antarctica":"an","Fr. S. Antarctic Lands":"an","Falkland Is.":"sa","Madagascar":"af","Iceland":"eu","Sri Lanka":"as","Puerto Rico":"na","Venezuela":"sa","Guyana":"sa","Suriname":"sa","Colombia":"sa","Turkmenistan":"as","Uzbekistan":"as","Ukraine":"eu","Belarus":"eu","Moldova":"eu","Finland":"eu","Norway":"eu","Sweden":"eu","Estonia":"eu","Latvia":"eu","Lithuania":"eu","Bahamas":"na","Cuba":"na","Jamaica":"na","Haiti":"na","Dominican Rep.":"na"};
function centre(rs){let a=0,x=0,y=0;rs.forEach(r=>{for(let i=0;i<r.length-1;i++){const f=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];a+=f;x+=(r[i][0]+r[i+1][0])*f;y+=(r[i][1]+r[i+1][1])*f;}});return a?[x/(3*a),y/(3*a)]:rs[0][0];}
function cont(n,c){if(OVR[n])return OVR[n];const [lon,lat]=c;if(lat<-60)return "an";if(lon<-30)return lat>7.2?"na":"sa";if(lon>110&&lat<0)return "oc";if(lon>=-30&&lon<45&&lat>=36)return "eu";if(lon>=-20&&lon<52&&lat<36&&!(lon>34&&lat>12))return "af";return "as";}
const countries=topo.feature(W,W.objects.countries).features.map(f=>{const rs=rings(f.geometry).map(r=>simp(r,.15,r1)).filter(r=>r.length);const big=rings(f.geometry).sort((a,b)=>b.length-a.length);
	const c=centre([big[0]]);return {id:f.id||f.properties.name,n:f.properties.name,c:cont(f.properties.name,c),ctr:[r1(c[0]),r1(c[1])],r:rs};}).filter(c=>c.r.length);
const states=topo.feature(U,U.objects.states).features.map(f=>{const rs=rings(f.geometry).map(r=>simp(r,.04,r2)).filter(r=>r.length>=4);const big=rings(f.geometry).sort((a,b)=>b.length-a.length);return {n:f.properties.name,ctr:centre([big[0]]).map(r2),r:rs};}).filter(s=>s.r.length);
const out={countries,states};fs.writeFileSync(path.join(__dirname,"..","data","world21.json"),JSON.stringify(out));
console.log("countries",countries.length,"states",states.length,"bytes",JSON.stringify(out).length,"points",countries.reduce((s,c)=>s+c.r.reduce((t,r)=>t+r.length,0),0),states.reduce((s,c)=>s+c.r.reduce((t,r)=>t+r.length,0),0));
const by={};countries.forEach(c=>(by[c.c]=by[c.c]||[]).push(c.n));Object.entries(by).forEach(([k,v])=>console.log(k,v.length,v.join(", ").slice(0,400)));
