// Where is the face in every portrait of images/people? Writes tools/faces.json: file name -> [middle across 0-100, middle down 0-120, width of the face].
// The game draws a small frame round the face (v236). tools/pictures.py copies the list into images/people/people.js.
//
//   once:        mkdir /tmp/fa && cd /tmp/fa && npm init -y && npm i --ignore-scripts @vladmandic/face-api @tensorflow/tfjs-backend-wasm@4.22.0
//   new files:   FA=/tmp/fa/node_modules node tools/faces.js          (only the pictures without a row; ALL=1 measures every one again)
//   then:        python3 tools/pictures.py
//
// A face it cannot find is printed: measure it by eye and type its row into tools/faces.json ("hand" keeps a row from being measured again).
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const DIR=process.env.DIR||path.resolve(__dirname,'../images/people'),OUT=process.env.OUT||path.join(__dirname,'faces.json'),FA=path.resolve(process.env.FA||'/tmp/fa/node_modules');
const old=fs.existsSync(OUT)?JSON.parse(fs.readFileSync(OUT,'utf8')):{},hand=old.hand||{},faces=old.faces||{},score={};
const all=fs.readdirSync(DIR).filter(f=>/\.webp$/.test(f)).map(f=>f.slice(0,-5)).sort(),todo=all.filter(k=>!hand[k]&&(process.env.ALL||!faces[k]));
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url),f=u.startsWith('/img/')?path.join(DIR,path.basename(u)):u.startsWith('/m/')?path.join(FA,path.normalize(u.slice(2))):null;
	if(!f){r.setHeader('content-type','text/html');return r.end('<html></html>');}fs.readFile(f,(e,d)=>{if(e){r.statusCode=404;return r.end();}if(/wasm$/.test(f))r.setHeader('content-type','application/wasm');r.end(d);});});
srv.listen(0,'127.0.0.1',async()=>{const O='http://127.0.0.1:'+srv.address().port,b=await chromium.launch(),t0=Date.now();let nx=0;
	await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage();await p.goto(O+'/');await p.addScriptTag({url:O+'/m/@vladmandic/face-api/dist/face-api.js'});
		await p.evaluate(async()=>{const tf=faceapi.tf;tf.setWasmPaths('/m/@tensorflow/tfjs-backend-wasm/dist/');await tf.setBackend('wasm');await tf.ready();if(tf.getBackend()!=='wasm')throw new Error('no wasm backend');await faceapi.nets.ssdMobilenetv1.loadFromUri('/m/@vladmandic/face-api/model');});
		while(nx<todo.length){const k=todo[nx++];const d=await p.evaluate(async f=>{const i=new Image();i.src='/img/'+f;await i.decode();const c=document.createElement('canvas');c.width=500;c.height=600;c.getContext('2d').drawImage(i,0,0,500,600);
				const D=await faceapi.detectAllFaces(c,new faceapi.SsdMobilenetv1Options({minConfidence:.2,maxResults:8}));return D.map(d=>[d.score,(d.box.x+d.box.width/2)/5,(d.box.y+d.box.height/2)/5,d.box.width/5]);},k+'.webp');
			/* the leader is the largest sure face; the men behind him are smaller */
			d.sort((a,b)=>b[0]*Math.sqrt(b[3])-a[0]*Math.sqrt(a[3]));if(d[0]){faces[k]=d[0].slice(1).map(v=>+v.toFixed(1));score[k]=d[0][0];}else delete faces[k];}}));
	await b.close();srv.close();const have=new Set(all);Object.keys(faces).forEach(k=>{if(!have.has(k)||hand[k])delete faces[k];});
	const J=o=>"{"+Object.keys(o).sort().map(k=>"\n"+JSON.stringify(k)+":"+JSON.stringify(o[k])).join(",")+"\n}";fs.writeFileSync(OUT,'{"hand":'+J(hand)+',\n"faces":'+J(faces)+'}\n');
	console.log(todo.length+" measured in "+Math.round((Date.now()-t0)/1000)+" s; "+(Object.keys(faces).length+Object.keys(hand).length)+" of "+all.length+" pictures have a face");
	console.log("no face found: "+(all.filter(k=>!faces[k]&&!hand[k]).join(", ")||"none"));console.log("not sure (look at them): "+(Object.keys(score).filter(k=>score[k]<.5).map(k=>k+" "+score[k].toFixed(2)).join(", ")||"none"));});
