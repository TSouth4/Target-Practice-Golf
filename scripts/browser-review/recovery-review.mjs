import {REVIEW_EXAMPLES} from '../../dist/review-examples.js';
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





 for(const width of [1440,390]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<500});await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');await evaluate("localStorage.setItem('recovery-sentinel','keep');localStorage.setItem('target-practice-progress-v1','[]')");
 await send('Page.navigate',{url:`http://127.0.0.1:${port}/review-examples.html`});await waitFor('document.querySelectorAll("a.button").length===7');
 for(const c of REVIEW_EXAMPLES.filter(c=>!process.env.RECOVERY_QA_CASE||c.key===process.env.RECOVERY_QA_CASE)){
 await send('Page.navigate',{url:`http://127.0.0.1:${port}/review-example.html?case=${c.key}`});await waitFor(`document.getElementById('reviewCaseTitle')?.textContent===${JSON.stringify(c.title)}`);assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth+1'),false);
 if(['rough','links','desert'].includes(c.key)){assert.ok(await evaluate("document.querySelectorAll('[data-recovery-area=heavy]').length>0"));if(c.landscape==='links')assert.equal(await evaluate("document.getElementById('vegetation').children.length"),0);else assert.ok(await evaluate("document.getElementById('vegetation').children.length>0"));assert.match(await evaluate("document.getElementById('scenarioBrief').textContent"),/no automatic penalty/);}
 for(const full of [false,true]){if(full)await click('fullscreenToggle');await new Promise(r=>setTimeout(r,200));assert.ok(await evaluate("document.getElementById('course').getBoundingClientRect().height>150"));assert.equal(await visible('greenMapReadout'),true);if(['rough','links','desert'].includes(c.key)){const shot=await send('Page.captureScreenshot',{format:'png'});const {writeFile}=await import('node:fs/promises');await writeFile(`/workspace/browser-review/recovery-${c.key}-${width}-${full}.png`,Buffer.from(shot.data,'base64'));}}
 if(width===390&&c.key==='links'){await evaluate("document.getElementById('aimX').value='15';document.getElementById('aimX').dispatchEvent(new Event('input'))");await click('simulate');await waitFor('document.getElementById("results")?.hidden===false');assert.equal(await evaluate('/NaN|undefined/.test(document.getElementById("results").textContent)'),false);assert.equal(await evaluate("document.getElementById('roughLegendLabel').textContent"),'Rough / heavy rough');await click('retryThisHole');assert.ok(await evaluate("document.querySelectorAll('[data-recovery-area=heavy]').length>0"));}
 console.log('Fixed review case, environment, terrain and views passed:',width,c.key);
 }
 await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');assert.equal(await evaluate("localStorage.getItem('recovery-sentinel')"),'keep');assert.equal(await evaluate("localStorage.getItem('target-practice-progress-v1')"),'[]');
 }

}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
