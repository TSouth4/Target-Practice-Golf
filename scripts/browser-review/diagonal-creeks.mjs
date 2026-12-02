import {hazardCallouts} from '../../dist/guidance.js';
import {conditionsFor} from '../../dist/conditions.js';
import {createRound} from '../../dist/rounds.js';
import {readCourse} from '../../dist/course.js';
import {SCENARIOS} from '../../dist/model.js';
import {generateScenario} from '../../dist/practice.js';
import {greenReadoutDescription} from '../../dist/green-wind-readout.js';
import {MODEL_VERSION} from '../../dist/progress.js';
// Browser QA using Chromium's built-in DevTools protocol; no npm dependency.
import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {readFile,mkdir,writeFile,mkdtemp,rm} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve('dist'),server=createServer(async(req,res)=>{try{const file=path.resolve(root,'.'+(new URL(req.url,'http://localhost').pathname==='/'?'/index.html':new URL(req.url,'http://localhost').pathname));if(!file.startsWith(root+path.sep))throw Error('Path');res.setHeader('Content-Type',file.endsWith('.html')?'text/html':file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':file.endsWith('.svg')?'image/svg+xml':'application/octet-stream');res.end(await readFile(file));}catch{res.statusCode=404;res.end('Not found');}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port,profile=await mkdtemp('/tmp/dispersion-chromium-');
const browser=spawn('/usr/bin/chromium',['--headless','--no-sandbox','--disable-gpu','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let ws;try{
 const endpoint=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Chromium startup timed out')),15000);let text='';browser.stderr.on('data',b=>{text+=b;const m=text.match(/DevTools listening on (ws:\/\/[^\s]+)/);if(m){clearTimeout(timer);resolve(m[1]);}});browser.on('error',reject);});
 ws=new WebSocket(endpoint);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j;});let id=0;const pending=new Map();ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.id){const p=pending.get(d.id);pending.delete(d.id);d.error?p.reject(Error(JSON.stringify(d.error))):p.resolve(d.result);}};
 const call=(method,params={},sessionId)=>new Promise((resolve,reject)=>{const n=++id;pending.set(n,{resolve,reject});ws.send(JSON.stringify({id:n,method,params,...(sessionId?{sessionId}:{})}));});
 const target=await call('Target.createTarget',{url:'about:blank'}),{sessionId}=await call('Target.attachToTarget',{targetId:target.targetId,flatten:true}),send=(m,p)=>call(m,p,sessionId);
 const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;};
 await mkdir('/workspace/browser-review',{recursive:true});

 const waitFor=async expression=>{for(let n=0;n<1200;n++){if(await evaluate(expression))return;await new Promise(r=>setTimeout(r,100));}throw Error('Timed out: '+expression);};
 const click=id=>evaluate(`document.getElementById(${JSON.stringify(id)}).click()`);
 const visible=id=>evaluate(`(()=>{const e=document.getElementById(${JSON.stringify(id)});return !!e&&e.checkVisibility({checkVisibilityCSS:true,checkOpacity:true});})()`);




 for(const width of [1440,390])for(const seed of [1,2,3,4,5]){
 const id='diagonal-creek',scene=generateScenario(SCENARIOS.find(s=>s.id===id),seed,'variety-v2'),snapshot={version:1,scenario:id,holeSeed:seed,seed:731,difficulty:'easy',layoutVersion:'variety-v2',landscape:'woodland',aim:{x:0,y:scene.aimY},hasAim:false,practiceFilter:'tee',recent:[id],encounter:'diagonal-'+seed};
 await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<500});await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');await evaluate(`localStorage.clear();localStorage.setItem('golfaim101-v2',JSON.stringify({controlsTutorialSeen:true,scenario:${JSON.stringify(id)},practiceMode:'free'}));localStorage.setItem('target-practice-free-session-v1',${JSON.stringify(JSON.stringify(snapshot))});`);await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinuePractice');
 const selector=width<500?'.mobile-hazard-marker[data-kind="water"]':'.hazard-callout[data-kind="water"]';assert.match(await evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent`),/ahead|AHEAD/);
 for(const full of [false,true]){if(full)await click('fullscreenToggle');await new Promise(r=>setTimeout(r,200));const values=[];
 for(const x of [-25,25]){await evaluate(`document.getElementById('aimX').value=${x};document.getElementById('aimX').dispatchEvent(new Event('input'))`);const state=await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2'))"),label=hazardCallouts(scene,'woodland',state.aim).find(h=>h.aimBased),text=await evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent`);assert.ok(text.includes(label.distance.split(' yd')[0]),text);assert.match(text,/aim line|AIM LINE/);values.push(label.distance);assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth+1'),false);
 const fit=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(selector)}),box=e.querySelector('rect:last-of-type').getBBox();return [...e.querySelectorAll('text')].every(t=>{const q=t.getBBox();return q.x>=box.x-1&&q.x+q.width<=box.x+box.width+1;});})()`);assert.equal(fit,true);
 }
 if(scene.creekSlope)assert.notEqual(values[0],values[1]);
 if(seed===3||seed===4){const shot=await send('Page.captureScreenshot',{format:'png'});const {writeFile}=await import('node:fs/promises');await writeFile(`/workspace/browser-review/diagonal-creek-${seed}-${width}-${full}.png`,Buffer.from(shot.data,'base64'));}
 }
 if(width===390&&seed===3){await click('simulate');await waitFor('document.getElementById("results")?.hidden===false');await click('retryThisHole');assert.equal(await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2')).holeSeed"),seed);assert.match(await evaluate(`document.querySelector(${JSON.stringify(selector)}).textContent`),/ahead|AHEAD/);}
 console.log('Diagonal creek label, both aim directions and retry passed:',width,seed,scene.creekSlope);
 }

}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
