import {createRound} from '../../dist/rounds.js';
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

 const overlap=(a,b)=>a.x<b.x+b.width&&a.x+a.width>b.x&&a.y<b.y+b.height&&a.y+a.height>b.y;
 for(const width of (process.env.GREEN_MAP_QA_MODE?[390]:[1440,390,320,844]))for(const mode of (process.env.GREEN_MAP_QA_MODE?[process.env.GREEN_MAP_QA_MODE]:['practice','learning','assessment','course','lesson'])){
 await send('Emulation.setDeviceMetricsOverride',{width,height:width===844?390:900,deviceScaleFactor:1,mobile:width<500});
 await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');
 await evaluate("localStorage.clear();localStorage.setItem('golfaim101-v2',JSON.stringify({controlsTutorialSeen:true}));");await send('Page.reload',{});await waitFor('!document.getElementById("homeScreen").hidden');
 await click(mode==='lesson'?'homeLessons':mode==='course'?'homeCourse':mode==='assessment'?'homeAssessment':mode==='learning'?'homeLearning':'homePractice');
 if(mode==='course')await click('courseSetupStart');
 if(mode==='assessment')await click('startAssessment');
 if(mode==='lesson')await evaluate("document.getElementById('lessonStart1').click()");
 await waitFor('!document.getElementById("practiceScreen").hidden');
 if(mode==='lesson'){await waitFor("!document.getElementById('tutorialNext').disabled");for(let i=0;i<8&&await evaluate("document.getElementById('appRoot').classList.contains('tutorial-explaining')");i++){await click('tutorialNext');await new Promise(r=>setTimeout(r,150));}}
 for(const full of [false,true]){
 if(full)await click('fullscreenToggle');
 await new Promise(r=>setTimeout(r,150));
 assert.equal(await visible('greenMapReadout'),true);assert.equal(await visible('greenYardageList'),false);assert.equal(await visible('conditionsBar'),false);
 const box=await evaluate("(()=>{const m=document.getElementById('greenMap').getBoundingClientRect(),v=document.querySelector('.course-viewport').getBoundingClientRect();return {m:m.toJSON(),v:v.toJSON(),wide:document.documentElement.scrollWidth>innerWidth+1};})()");
 if(mode==='course'&&full){const hud=await evaluate("document.getElementById('courseBar').getBoundingClientRect().toJSON()");assert.equal(overlap(box.m,hud),false,'Map overlaps round controls/score');}
 assert.equal(box.wide,false);assert.ok(box.m.width<=160);assert.ok(box.m.x>=box.v.x&&box.m.x+box.m.width<=box.v.x+box.v.width+1);assert.ok(box.m.y>=box.v.y&&box.m.y+box.m.height<=box.v.y+box.v.height+1);
 await evaluate("document.getElementById('greenMapReadout').dispatchEvent(new MouseEvent('click',{bubbles:true}))");assert.equal(await visible('greenMapDetails'),true);assert.match(await evaluate("document.getElementById('greenMapDetails').textContent"),/Front.*Flag.*Back.*ground/);await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await visible('greenMapDetails'),false);assert.equal(await evaluate("document.getElementById('appRoot').classList.contains('immersive-mode')"),full);
 assert.equal(await evaluate("document.querySelectorAll('#greenMap [data-target],#greenMap #idealCloud,#course .green-yardage-callout').length"),0);
 if(['practice','course'].includes(mode)&&width!==320)await send('Page.captureScreenshot',{format:'png'}).then(async r=>{const {writeFile}=await import('node:fs/promises');await writeFile(`/workspace/browser-review/green-map-${mode}-${width}-${full}.png`,Buffer.from(r.data,'base64'));});
 console.log('Green map passed:',width,mode,full);
 }
 if(width===390&&['assessment','course'].includes(mode)){
 const before=await evaluate("document.getElementById('greenMapReadout').innerHTML");
 await evaluate("(()=>{const e=document.getElementById('aimX');e.value='5';e.dispatchEvent(new Event('input',{bubbles:true}));})()");await click('simulate');
 await waitFor(mode==='assessment'?"!document.getElementById('roundContinue').hidden":"!document.getElementById('courseOutcome').hidden");
 assert.equal(await visible('greenMapReadout'),true);assert.equal(await evaluate("document.getElementById('greenMapReadout').innerHTML"),before);
 if(mode==='assessment'){assert.equal(await visible('results'),false);assert.equal(await evaluate("document.querySelectorAll('#course #idealCloud').length"),0);}
 console.log('Review and assessment secrecy passed:',mode);
 }
 }


}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
