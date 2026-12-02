import test from 'node:test';import assert from 'node:assert/strict';
import {SCENARIOS,inPoly,lie,basicPattern,evaluate,samples,DEFAULT_COSTS,outcome,shotAt} from '../dist/model.js';
import {generateScenario} from '../dist/practice.js';import {naturalWater} from '../dist/natural-shoreline.js';import {validateTeeScenario} from '../dist/tee-generator.js';
import {drawRelief} from '../dist/surfaces.js';import {LANDSCAPES} from '../dist/landscape.js';
import {createRound,readRound} from '../dist/rounds.js';import {createCourse,readCourse} from '../dist/course.js';
const area=ps=>Math.abs(ps.reduce((sum,a,i)=>{const b=ps[(i+1)%ps.length];return sum+a[0]*b[1]-b[0]*a[1];},0)/2);
test('all new water families get deterministic valid banks without widening danger into previously dry ground',()=>{
 let count=0;for(const base of SCENARIOS)for(let seed=0;seed<=100;seed++){
 const previous=generateScenario(base,seed,'variety-v4'),s=generateScenario(base,seed,'variety-v5');assert.deepEqual(validateTeeScenario(s,{minimumReach:s.type==='tee'?180:160}),validateTeeScenario(previous,{minimumReach:s.type==='tee'?180:160}));assert.deepEqual(s,generateScenario(base,seed,'variety-v5'));
 for(const [i,h] of s.hazards.entries()){if(h.kind!=='water')continue;count++;assert.match(h.shorelineVersion,/^natural-/);assert.ok(h.poly.length<200);assert.equal(lie(h.drop,s)==='water',false);const before=previous.hazards[i];if(s.id!=='peninsula'){assert.ok(area(h.poly)>area(before.poly)*.85);assert.ok(area(h.poly)<=area(before.poly)+.001);for(let j=0;j<h.poly.length;j++){const a=h.poly[j],b=h.poly[(j+1)%h.poly.length],p={x:(a[0]+b[0])/2,y:(a[1]+b[1])/2};assert.ok(inPoly(p,before.poly)||before.poly.some((a,i)=>{const b=before.poly[(i+1)%before.poly.length],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p.x-a[0])*dx+(p.y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p.x-a[0]-t*dx,p.y-a[1]-t*dy)<1e-7;}));}}
 }
 }assert.ok(count>1700);
});
test('overhead meshes match scored area across creek, pond, coast and peninsula water',()=>{
 for(const base of SCENARIOS)for(const seed of [3,17,49]){const s=generateScenario(base,seed,'variety-v5'),water=s.hazards.filter(h=>h.kind==='water'),svg=drawRelief(s,p=>p,LANDSCAPES.ocean,true,true),paths=[...svg.matchAll(/data-relief-mesh="water" d="([^"]+)"/g)];assert.equal(paths.length,water.length);for(let k=0;k<water.length;k++){const h=water[k],triangles=paths[k][1].split('Z').filter(Boolean).map(t=>[...t.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)].map(m=>[+m[1],+m[2]]));assert.ok(Math.abs(triangles.reduce((n,t)=>n+area(t),0)-area(h.poly))<area(h.poly)*.005);for(const t of triangles){const p={x:t.reduce((n,v)=>n+v[0],0)/3,y:t.reduce((n,v)=>n+v[1],0)/3};assert.equal(inPoly(p,h.poly),true);}}}
});
test('scoring uses the new banks and valid shoreline relief after a water finish',()=>{
 for(const id of ['water','diagonal-creek','shore-green','peninsula']){const s=generateScenario(SCENARIOS.find(b=>b.id===id),17,'variety-v5');const r=evaluate({x:0,y:s.aimY},basicPattern('20',s),s,DEFAULT_COSTS,samples(4000),true);assert.equal(r.points.filter(p=>p.kind==='water').length,r.counts.water);let water=0;for(const z of samples(4000)){const hit=outcome(shotAt({x:0,y:s.aimY},basicPattern('20',s),z,s),s);if(hit.kind==='water'){water++;assert.equal(lie(hit.drop,s)==='water',false);}}assert.equal(water,r.counts.water);assert.ok(Number.isFinite(r.expected));}
});
test('learning, assessment and course schedules retain new shoreline version on save/resume',()=>{
 const profile={handicap:'20',limit:225,layoutVersion:'variety-v5',challengeVersion:'challenge-v2'};
 for(const kind of ['practice','assessment']){const r=createRound(kind,27,profile);assert.deepEqual(readRound(JSON.stringify(r)),r);for(const slot of r.schedule){const s=generateScenario(SCENARIOS.find(b=>b.id===slot.id),slot.holeSeed,r.profile.layoutVersion);assert.ok(s.hazards.filter(h=>h.kind==='water').every(h=>h.shorelineVersion?.startsWith('natural-')));}}
 const c=createCourse(27,profile,'links');assert.deepEqual(readCourse(JSON.stringify(c)),c);for(const slot of c.schedule){const s=generateScenario(SCENARIOS.find(b=>b.id===slot.id),slot.holeSeed,c.profile.layoutVersion);assert.ok(s.hazards.filter(h=>h.kind==='water').every(h=>h.shorelineVersion?.startsWith('natural-')));}
});
test('fixed teaching scenes use matching natural water without changing the green',()=>{
 for(const base of SCENARIOS){const s=generateScenario(base,17),green=structuredClone(s.green);naturalWater(s,17);assert.deepEqual(s.green,green);assert.ok(s.hazards.filter(h=>h.kind==='water').every(h=>h.shorelineVersion?.startsWith('natural-')));}
});
