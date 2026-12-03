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






 for(const width of [1440,390])for(const [scenario,landscape,difficulty,seed] of [['water','woodland','easy',17],['cedar','woodland','hard',2],['cedar','desert','hard',2],['cedar','links','hard',17],['split','woodland','easy',2]]){
 await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width<500});await send('Page.navigate',{url:`http://127.0.0.1:${port}/`});await waitFor('document.getElementById("course")?.innerHTML.length>100');
 const settings={scenario,holeSeed:seed,seed:731,layoutVersion:'variety-v6',landscape,difficulty,basicHandicap:'20',practiceMode:'free',controlsTutorialSeen:true};const session={version:1,...settings,aim:{x:0,y:170},hasAim:false,practiceFilter:'mixed',recent:[scenario]};
 await evaluate(`localStorage.clear();localStorage.setItem('golfaim101-v2',${JSON.stringify(JSON.stringify(settings))});localStorage.setItem('target-practice-free-session-v1',${JSON.stringify(JSON.stringify(session))});`);
 await send('Page.navigate',{url:`http://127.0.0.1:${port}/?water-qa=${scenario}`});await waitFor('document.getElementById("course")?.innerHTML.length>100');await click('homeContinuePractice');assert.equal(await evaluate("JSON.parse(localStorage.getItem('golfaim101-v2')).layoutVersion"),'variety-v6');
 const capture=async tag=>{const clip=await evaluate('(()=>{const r=document.getElementById("course").getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1};})()');const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});const {writeFile}=await import('node:fs/promises');await writeFile(`/workspace/browser-review/overhead-terrain-${scenario}-${landscape}-${width}-${tag}.png`,Buffer.from(shot.data,'base64'));};
 await capture('eye');await evaluate("document.getElementById('aimX').value='0';document.getElementById('aimX').dispatchEvent(new Event('input'))");await click('simulate');await waitFor('document.getElementById("results")?.hidden===false');
 for(const full of [false,true]){if(full)await click('fullscreenToggle');await new Promise(r=>setTimeout(r,200));assert.equal(await visible('greenMapReadout'),true);assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth+1'),false);assert.ok(await evaluate("[...document.querySelectorAll('[data-relief-mesh=bunker]')].some(p=>p.getAttribute('d').split('Z').length>25)"));if(landscape==='links')assert.equal(await evaluate("document.querySelectorAll('[data-overhead-trees] circle').length"),0);await capture(full?'full':'overhead');}
 console.log('Terrain eye, overhead and fullscreen passed:',scenario,landscape,width);
 }

}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
