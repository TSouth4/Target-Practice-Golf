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






 for(const [width,height] of [[320,640],[390,844],[430,740]]){
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});await send('Page.navigate',{url:`http://127.0.0.1:${port}/review-example.html?case=peninsula`});await waitFor('document.getElementById("reviewCaseTitle")?.textContent.length>0');await click('fullscreenToggle');await new Promise(r=>setTimeout(r,150));
 const audit=await evaluate(`(()=>{const box=id=>document.getElementById(id).getBoundingClientRect().toJSON();return{overflow:document.documentElement.scrollWidth>innerWidth+1,map:box('greenMap'),carry:box('aimDepthWrap'),slider:box('aimY'),action:box('simulate'),heading:document.querySelector('.course-heading').getBoundingClientRect().toJSON(),course:box('course'),writing:getComputedStyle(document.getElementById('aimY')).writingMode,labels:[...document.querySelectorAll('.mobile-hazard-marker .hazard-label-box')].map(e=>getComputedStyle(e).stroke)};})()`);
 assert.equal(audit.overflow,false);assert.equal(audit.writing,'horizontal-tb');assert.ok(audit.map.width<120);assert.ok(audit.carry.width>width*.8);assert.ok(audit.slider.height>=40);assert.ok(audit.carry.bottom<=audit.action.top+2);assert.ok(audit.heading.right<=width);assert.ok(audit.map.top>=audit.heading.bottom,JSON.stringify(audit));assert.ok(audit.labels.every(s=>s==='none'));
 await evaluate("document.getElementById('carryDetails').open=true");assert.ok(await visible('carryDetailsText'));await evaluate("document.getElementById('carryDetails').open=false");
 const ob=await evaluate("document.querySelector('.mobile-hazard-marker[data-kind=ob]').getAttribute('aria-label')");assert.match(ob,/yd/);
 const shot=await send('Page.captureScreenshot',{format:'png'});await writeFile(`/workspace/browser-review/mobile-clean-${width}.png`,Buffer.from(shot.data,'base64'));
 await evaluate("document.getElementById('aimY').value='160';document.getElementById('aimY').dispatchEvent(new Event('input'));document.getElementById('aimX').value='0';document.getElementById('aimX').dispatchEvent(new Event('input'))");assert.equal(await evaluate("document.getElementById('simulate').disabled"),false);
 if(width!==430){await click('simulate');await waitFor('document.getElementById("results")?.hidden===false');assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth+1'),false);assert.ok(await evaluate("[...document.querySelectorAll('.course-view-controls button')].filter(e=>e.checkVisibility()).every(e=>e.getBoundingClientRect().right<=innerWidth)"));await click('retryThisHole');assert.equal(await evaluate("document.getElementById('aimY').disabled"),false);}
 await click('fullscreenToggle');assert.equal(await evaluate("document.getElementById('appRoot').classList.contains('immersive-mode')"),false);console.log('Compact portrait controls, hazard info and aim passed:',width,height);
 }

}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
