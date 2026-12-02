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



 const profile={handicap:'5',limit:265,difficulty:'random',layoutVersion:'variety-v2',challengeVersion:'challenge-v1'};
 for(const width of (process.env.CHALLENGE_QA_ROUNDS_ONLY?[]:[1440,390]))for(const id of ['carry-choice','neck-choice','peninsula']){
 const seed=17,scene=generateScenario(SCENARIOS.find(s=>s.id===id),seed,'variety-v2'),snapshot={version:1,scenario:id,holeSeed:seed,seed:731,difficulty:'random',layoutVersion:'variety-v2',landscape:id==='peninsula'?'ocean':'woodland',aim:{x:0,y:scene.aimY},hasAim:false,practiceFilter:'mixed',recent:[id],encounter:'challenge-'+id};
 const weather=conditionsFor('random',seed^Array.from(id).reduce((h,c)=>Math.imul(h,31)+c.charCodeAt(0),7)^0x6137);
 await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<500});await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');
 await evaluate(`localStorage.clear();localStorage.setItem('golfaim101-v2',JSON.stringify({controlsTutorialSeen:true,layoutVersion:'variety-v2',scenario:${JSON.stringify(id)},basicHandicap:'5',difficulty:'random',practiceMode:'free'}));localStorage.setItem('target-practice-free-session-v1',${JSON.stringify(JSON.stringify(snapshot))});`);
 await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinuePractice');
 assert.equal(await evaluate("document.getElementById('difficulty').value"),'random');assert.equal(await evaluate("document.getElementById('holeName').textContent"),scene.name);const expected=greenReadoutDescription(scene,weather)+' Activate for details.';assert.equal(await evaluate("document.getElementById('greenMapReadout').getAttribute('aria-label')"),expected);
 for(const full of [false,true]){if(full)await click('fullscreenToggle');await new Promise(r=>setTimeout(r,200));assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth+1'),false);const shot=await send('Page.captureScreenshot',{format:'png'});const {writeFile}=await import('node:fs/promises');await writeFile(`/workspace/browser-review/challenge-${id}-${width}-${full}.png`,Buffer.from(shot.data,'base64'));}
 if(width===390){await evaluate("document.getElementById('aimX').value='0';document.getElementById('aimX').dispatchEvent(new Event('input'))");await click('simulate');await waitFor("!document.getElementById('results').hidden");assert.equal(await evaluate('/NaN|undefined/.test(document.getElementById("results").textContent)'),false);await click('retryThisHole');assert.equal(await evaluate("document.getElementById('greenMapReadout').getAttribute('aria-label')"),expected);assert.equal(await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2')).difficulty"),'random');}
 console.log('Challenge rendering, Random conditions and retry passed:',width,id);
 }
 // Resume a paired learning round at its first flag.
 if(!process.env.CHALLENGE_QA_ROUNDS_ONLY){
 const round=createRound('practice',1236,profile);round.index=3;round.answers=[0,1,2].map(index=>({index,kind:'balanced',score:90,regret:.04,dx:0,dy:0}));
 await evaluate(`localStorage.clear();localStorage.setItem('golfaim101-v2',JSON.stringify({controlsTutorialSeen:true,difficulty:'random',practiceMode:'round'}));localStorage.setItem('target-practice-round-v1',${JSON.stringify(JSON.stringify(round))});`);await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinue');
 assert.match(await evaluate("document.getElementById('roundStatus').textContent"),/Flag challenge.*front flag/);const outline=await evaluate("document.getElementById('greenInfoOutline').getAttribute('points')"),wind=await evaluate("document.querySelector('#greenMapReadout [data-wind-info]').getAttribute('aria-label')");
 await evaluate("document.getElementById('aimX').value='0';document.getElementById('aimX').dispatchEvent(new Event('input'))");await click('simulate');await waitFor("!document.getElementById('results').hidden");await click('tryAgain');assert.match(await evaluate("document.getElementById('roundStatus').textContent"),/Same hole.*back flag/);assert.equal(await evaluate("document.getElementById('greenInfoOutline').getAttribute('points')"),outline);assert.equal(await evaluate("document.querySelector('#greenMapReadout [data-wind-info]').getAttribute('aria-label')"),wind);
 await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinue');assert.match(await evaluate("document.getElementById('roundStatus').textContent"),/back flag/);
 await click('homeLogo');await click('homeCourse');await evaluate("document.getElementById('courseDifficulty').value='random'");await click('courseSetupStart');const saved=await evaluate("localStorage.getItem('target-practice-course-v1')");assert.ok(readCourse(saved));assert.equal(JSON.parse(saved).profile.difficulty,'random');console.log('Paired flag transition, resumption and Random course setup passed');
 }
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:true});await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');await evaluate("localStorage.clear();localStorage.setItem('golfaim101-v2',JSON.stringify({controlsTutorialSeen:true}))");await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeAssessment');await evaluate("document.getElementById('assessmentDifficulty').value='random'");await click('startAssessment');
 const assessment=await evaluate("JSON.parse(localStorage.getItem('target-practice-round-v1'))");assert.equal(assessment.profile.difficulty,'random');assert.deepEqual(await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2')).pattern.conditions"),assessment.schedule[0].conditions);
 await evaluate("document.getElementById('aimX').value='0';document.getElementById('aimX').dispatchEvent(new Event('input'))");await click('simulate');await waitFor('document.getElementById("roundContinue")?.hidden===false');assert.equal(await visible('results'),false);await click('roundContinue');assert.deepEqual(await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2')).pattern.conditions"),assessment.schedule[1].conditions);
 await send('Page.reload',{});await waitFor('document.getElementById("homeScreen")?.hidden===false');await click('homeContinue');assert.deepEqual(await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2')).pattern.conditions"),assessment.schedule[1].conditions);assert.equal(await visible('results'),false);console.log('Random assessment progression, withheld feedback and saved weather passed');


}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
