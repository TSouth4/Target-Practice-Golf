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
 for(const [width,height] of [[1440,900],[390,844],[320,740],[800,360]]){
 await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<500});await send('Page.navigate',{url:`http://127.0.0.1:${port}/green-shape-preview.html`});await waitFor('document.getElementById("greenInfoOutline")');await evaluate("localStorage.setItem('readout-audit-sentinel','keep')");const saved=await evaluate('JSON.stringify({...localStorage})');
 for(const example of ['left','right','wide','kidney','pear','l-shape'])for(const wind of ['calm','right-forward','left-back']){
 await evaluate(`document.getElementById('studyExample').value=${JSON.stringify(example)};document.getElementById('studyWind').value=${JSON.stringify(wind)};document.getElementById('studyWind').dispatchEvent(new Event('change'));`);
 assert.equal(await evaluate('document.querySelectorAll("#studyYardages text").length'),5);
 const initial=await evaluate('document.getElementById("studyYardages").innerHTML');
 await evaluate("document.getElementById('studySide').value=18;document.getElementById('studySide').dispatchEvent(new Event('input'));document.getElementById('studyCarry').value=170;document.getElementById('studyCarry').dispatchEvent(new Event('input'));");assert.equal(await evaluate('document.getElementById("studyYardages").innerHTML'),initial,'Readout must not depend on aim');
 assert.equal(await evaluate('document.documentElement.scrollWidth>innerWidth+1'),false);assert.equal(await evaluate('/NaN|undefined|Infinity/.test(document.getElementById("studyYardages").innerHTML)'),false);assert.equal(await evaluate('!!document.querySelector("[data-wind-arrow]")'),wind!=='calm');
 for(const full of [false,true]){
 if(full)await click('studyFullscreen');assert.equal(await evaluate('document.getElementById("studyYardages").innerHTML'),initial);
 const fits=await evaluate('(()=>{const r=document.getElementById("studyReadout").getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.width>0&&r.width<=161;})()');assert.equal(fits,true);
 assert.equal(await evaluate('getComputedStyle(document.getElementById("studyReadout")).backgroundColor'),'rgba(0, 0, 0, 0)');
 const clear=await evaluate('(()=>{const r=document.getElementById("studyReadout").getBoundingClientRect(),g=document.getElementById("studyGreenEdge").getBoundingClientRect(),b=document.getElementById("studyFullscreen").getBoundingClientRect(),c=document.getElementById("studyCourse").getBoundingClientRect(),separate=q=>q.right<r.left||q.left>r.right||q.bottom<r.top||q.top>r.bottom;return separate(g)&&separate(b)&&r.left>=c.left&&r.right<=c.right&&r.top>=c.top&&r.bottom<=c.bottom;})()');assert.equal(clear,true);
 if(full){assert.equal(await evaluate('(()=>{const r=document.getElementById("studyReadout").getBoundingClientRect(),q=document.querySelector("#studyCourse > circle:last-of-type").getBoundingClientRect();return q.right<r.left||q.left>r.right||q.bottom<r.top||q.top>r.bottom;})()'),true);}
 if(width===390&&example==='left'&&wind==='right-forward'){
 const clip=full?{x:0,y:0,width,height,scale:1}:await evaluate('(()=>{const r=document.getElementById("studyStage").getBoundingClientRect();return{x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1};})()');const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip});await writeFile(`/workspace/browser-review/green-info-${example}-${width}-${full?'fullscreen':'normal'}.png`,Buffer.from(shot.data,'base64'));
 }
 if(!full){await evaluate("document.getElementById('studyYardages').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));");assert.equal(await visible('studyReadoutDetails'),true);await evaluate("document.getElementById('studyYardages').dispatchEvent(new KeyboardEvent('keydown',{key:' ',bubbles:true}));");assert.equal(await visible('studyReadoutDetails'),false);}
 if(full){const target=await evaluate('document.getElementById("studySide").value');await evaluate("document.querySelector('[data-wind-info]').dispatchEvent(new MouseEvent('click',{bubbles:true}))");assert.equal(await evaluate('document.getElementById("studySide").value'),target);assert.equal(await visible('studyReadoutDetails'),true);assert.match(await evaluate('document.getElementById("studyReadoutDetails").textContent'),/Front.*Flag.*Back/);await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await visible('studyReadoutDetails'),false);assert.equal(await evaluate('document.body.classList.contains("study-fullscreen")'),true);await send('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape'});assert.equal(await evaluate('document.body.classList.contains("study-fullscreen")'),false);}
 }
 if(width===390&&wind==='right-forward'){await click('studyCommit');await waitFor('!document.getElementById("studyResult").hidden');assert.equal(await evaluate('document.getElementById("studyYardages").innerHTML'),initial);assert.equal(await evaluate('/NaN|undefined|Infinity/.test(document.getElementById("studyResult").textContent)'),false);}
 assert.equal(await evaluate('JSON.stringify({...localStorage})'),saved);
 }
 console.log('Passed readout privacy, wind, normal/fullscreen, Escape and saved data:',width,height);
 }

}finally{ws?.close();browser.kill();server.close();await rm(profile,{recursive:true,force:true}).catch(()=>{});}
