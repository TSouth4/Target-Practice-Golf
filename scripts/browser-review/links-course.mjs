import {createCourse,readCourse} from '../../dist/course.js';
import {REVIEW_EXAMPLES} from '../../dist/review-examples.js';
import {hazardCallouts} from '../../dist/guidance.js';
import {conditionsFor} from '../../dist/conditions.js';
import {createRound} from '../../dist/rounds.js';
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






 await send('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:true});await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');
 const course=createCourse(1234,{handicap:'20',limit:225,difficulty:'hard',layoutVersion:'variety-v3',challengeVersion:'challenge-v2'},'links');
 await evaluate(`localStorage.clear();localStorage.setItem('golfaim101-v2',JSON.stringify({controlsTutorialSeen:true,difficulty:'hard',basicHandicap:'20',practiceMode:'round'}));localStorage.setItem('target-practice-round-v1',${JSON.stringify(JSON.stringify(course))});localStorage.setItem('target-practice-course-v1',${JSON.stringify(JSON.stringify(course))});`);await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinue');
 assert.equal(await evaluate("document.getElementById('environmentName').textContent"),'Scottish links');assert.equal(await evaluate("document.querySelectorAll('#vegetation > *').length"),0);assert.ok(await evaluate("document.querySelectorAll('[data-recovery-area=heavy]').length>0"));
 await click('fullscreenToggle');await new Promise(r=>setTimeout(r,200));await evaluate("document.getElementById('aimX').value='15';document.getElementById('aimX').dispatchEvent(new Event('input'))");await click('simulate');await waitFor('document.getElementById("courseOutcome")?.hidden===false');const saved=await evaluate("localStorage.getItem('target-practice-course-v1')");assert.ok(readCourse(saved));assert.equal(JSON.parse(saved).schedule[0].landscape,'links');
 await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinue');assert.equal(await evaluate("document.getElementById('environmentName').textContent"),'Scottish links');assert.equal(await evaluate("document.querySelectorAll('#vegetation > *').length"),0);assert.ok(await evaluate("document.querySelectorAll('[data-recovery-area=heavy]').length>0"));assert.deepEqual(JSON.parse(await evaluate("localStorage.getItem('target-practice-course-v1')")).review,JSON.parse(saved).review);console.log('Live Links course, full screen, finishing and resumption passed');

}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
