import test from 'node:test';import assert from 'node:assert/strict';
import {SCENARIOS,lie,inPoly,inGreen,heavyRoughAt} from '../dist/model.js';import {generateScenario} from '../dist/practice.js';
import {greenOutline} from '../dist/green-geometry.js';import {validPolygon,validateTeeScenario} from '../dist/tee-generator.js';
import {drawRelief,projectSurface} from '../dist/surfaces.js';import {LANDSCAPES} from '../dist/landscape.js';
const base=SCENARIOS.find(s=>s.id==='peninsula');
test('natural peninsula water has an organic canonical boundary, legal pin and front bailout',()=>{
 for(let seed=1;seed<=200;seed++){const s=generateScenario(base,seed,'variety-v4'),h=s.hazards.find(h=>h.kind==='water');assert.equal(h.shorelineVersion,'natural-peninsula-v1');assert.ok(h.poly.length>40&&h.poly.length<120);assert.equal(validPolygon(h.poly),true);assert.deepEqual(validateTeeScenario(s,{minimumReach:160}),[]);assert.equal(lie(s.pin,s),'green');assert.equal(lie(h.drop,s)==='water',false);for(const [x,y]of greenOutline(s.green))assert.equal(inPoly({x,y},h.poly),false);assert.deepEqual(s,generateScenario(base,seed,'variety-v4'));}
 const s=generateScenario(base,17,'variety-v4'),h=s.hazards.find(h=>h.kind==='water'),svg=drawRelief(s,p=>projectSurface(s,p,8),LANDSCAPES.ocean,true,true);assert.match(svg,/data-surface="water"/);assert.match(svg,/data-relief-mesh="water"/);
});
test('prior peninsula geometry is preserved and the new shoreline changes actual lie classification',()=>{
 const old=generateScenario(base,17,'variety-v3'),fresh=generateScenario(base,17,'variety-v4');assert.equal(old.shorelineShape,undefined);assert.equal(old.hazards.find(h=>h.kind==='water').poly.length,8);assert.deepEqual(old.green,fresh.green);let changed=0;for(let x=-70;x<=70;x+=2)for(let y=90;y<=240;y+=2)if((lie({x,y},old)==='water')!==(lie({x,y},fresh)==='water'))changed++;assert.ok(changed>20);
});
test('normal-course recovery patches occupy pre-existing rough, not fairway, green or another hazard',()=>{
 let patches=0;for(const style of ['woodland','desert','mountain'])for(const b of SCENARIOS)for(let seed=2;seed<=30;seed+=2){const s=generateScenario(b,seed,'variety-v4',{landscape:style,difficulty:'hard'});for(const h of s.hazards.filter(h=>h.heavyRough)){patches++;const underneath={...s,hazards:s.hazards.filter(q=>q!==h)},xs=h.poly.map(p=>p[0]),ys=h.poly.map(p=>p[1]);for(let x=Math.min(...xs);x<=Math.max(...xs);x+=2)for(let y=Math.min(...ys);y<=Math.max(...ys);y+=3){if(!inPoly({x,y},h.poly))continue;assert.equal(lie({x,y},underneath),'rough');assert.equal(inGreen({x,y},s),false);assert.equal(heavyRoughAt({x,y},s),h);}}}assert.ok(patches>100);
});
test('water and OB take precedence over heavy-grass metadata',()=>{
 const s={recoveryAreas:true,bounds:[-20,20],maxY:200,green:{x:0,y:180,rx:10,ry:10},fairway:[],hazards:[{kind:'water',poly:[[-10,100],[10,100],[10,120],[-10,120]]},{kind:'rough',heavyRough:true,poly:[[-30,90],[30,90],[30,140],[-30,140]]}]};assert.equal(heavyRoughAt({x:0,y:110},s),null);assert.equal(heavyRoughAt({x:25,y:130},s),null);assert.ok(heavyRoughAt({x:0,y:130},s));
});
test('overhead water triangles cover the scored polygon without bridging the peninsula',()=>{
 const area=ps=>Math.abs(ps.reduce((sum,a,i)=>{const b=ps[(i+1)%ps.length];return sum+a[0]*b[1]-b[0]*a[1];},0)/2);
 for(const seed of [1,17,49,101,200]){const s=generateScenario(base,seed,'variety-v4'),h=s.hazards.find(h=>h.kind==='water');const svg=drawRelief(s,p=>p,LANDSCAPES.ocean,true,true),path=svg.match(/data-relief-mesh="water" d="([^"]+)"/)[1],triangles=path.split('Z').filter(Boolean).map(t=>[...t.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]));assert.ok(triangles.length>50);const painted=triangles.reduce((sum,t)=>sum+area(t),0);assert.ok(Math.abs(painted-area(h.poly))<area(h.poly)*.005);for(const t of triangles){const p={x:t.reduce((sum,v)=>sum+v[0],0)/3,y:t.reduce((sum,v)=>sum+v[1],0)/3};assert.equal(inPoly(p,h.poly),true);}}
});
